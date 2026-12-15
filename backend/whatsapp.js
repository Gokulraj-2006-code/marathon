/**
 * Unified WhatsApp gateway for Run Beyond Limits 2027.
 *
 * Sends registration / payment messages automatically. Channels are tried in
 * order and the first working one wins:
 *
 *   1. Baileys          -> a real WhatsApp number linked via QR scan (no API keys)
 *   2. Meta Cloud API   -> official business API (server-to-server)
 *   3. Twilio WhatsApp  -> via the existing Twilio dependency
 *   4. mock             -> logs to console (default when nothing is configured)
 *
 * The QR-linked web client is the recommended channel for this project: it
 * needs no third-party subscription or headless browser, and the session
 * persists to disk so the QR is scanned only once.
 *
 * Nothing here throws — a messaging failure must never break a registration.
 */

import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import QRCode from "qrcode";

dotenv.config();

const {
  WA_ACCESS_TOKEN,
  WA_PHONE_NUMBER_ID,
  WA_API_VERSION = "v21.0",
  WA_DEFAULT_COUNTRY_CODE = "91",
  WA_TEMPLATE_NAME = "",
  WA_TEMPLATE_LANG = "en_US",
} = process.env;

const PLACEHOLDERS = new Set([
  "your_meta_system_user_token",
  "your_whatsapp_phone_number_id",
  "your_wa_access_token",
  "",
]);

const configured = (v) => !!v && !PLACEHOLDERS.has(String(v).trim().toLowerCase());

/* ------------------------------------------------------------------ */
/* Phone helpers                                                       */
/* ------------------------------------------------------------------ */

export function normalizePhone(phone) {
  if (phone === undefined || phone === null) return null;
  let digits = String(phone).replace(/\D/g, "");
  if (!digits) return null;

  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);

  const cc = WA_DEFAULT_COUNTRY_CODE;
  if (cc && digits.length === cc.length + 10 && digits.startsWith(cc)) return `+${digits}`;
  if (digits.length === 10) return `+${cc}${digits}`;
  if (digits.length > 10) return `+${digits}`;
  return null;
}

/* ------------------------------------------------------------------ */
/* Channel availability                                                */
/* ------------------------------------------------------------------ */

const cloudConfigured = () => configured(WA_ACCESS_TOKEN) && configured(WA_PHONE_NUMBER_ID);
const twilioConfigured = () =>
  configured(process.env.TWILIO_ACCOUNT_SID) && configured(process.env.TWILIO_AUTH_TOKEN);

/* ------------------------------------------------------------------ */
/* Baileys client (QR-linked real number, no browser required)         */
/* ------------------------------------------------------------------ */

const WEB_ENABLED = process.env.WHATSAPP_WEB_CLIENT !== "false";
const AUTH_DIR =
  process.env.WHATSAPP_AUTH_DIR || path.join(process.cwd(), ".baileys_auth");

let waClient = null; // active Baileys socket
let waStatus = WEB_ENABLED ? "starting" : "disabled";
let currentQR = null; // base64 data URL
let initPromise = null; // shared initialisation promise (prevents races)
let lastInitError = null; // surfaced in the admin tab for diagnostics
let retryAfter = 0; // cooldown timestamp after a failed init attempt
let consecutiveFailures = 0; // drives the auto-retry backoff
let retryTimer = null; // pending auto-retry timeout
let clientGeneration = 0; // invalidates events from replaced sockets
let loggedOutCode = 401; // DisconnectReason.loggedOut (set from Baileys)

async function createWebClient() {
  // Lazy import so a broken optional dependency cannot stop the API server.
  const baileys = await import("@whiskeysockets/baileys");
  const makeWASocket = baileys.default;
  const {
    useMultiFileAuthState,
    fetchLatestBaileysVersion,
    makeCacheableSignalKeyStore,
    Browsers,
  } = baileys;
  const pino = (await import("pino")).default;
  const logger = pino({ level: "silent" });

  loggedOutCode = baileys.DisconnectReason?.loggedOut ?? 401;

  if (!fs.existsSync(AUTH_DIR)) fs.mkdirSync(AUTH_DIR, { recursive: true });

  const { state, saveCreds } = await useMultiFileAuthState(AUTH_DIR);

  // Use the current WhatsApp Web build when reachable; otherwise Baileys'
  // bundled default is still accepted by the servers.
  let version;
  try {
    ({ version } = await fetchLatestBaileysVersion());
  } catch {
    version = undefined;
  }

  const sock = makeWASocket({
    ...(version ? { version } : {}),
    auth: {
      creds: state.creds,
      keys: makeCacheableSignalKeyStore(state.keys, logger),
    },
    logger,
    browser: Browsers.ubuntu("Chrome"),
    printQRInTerminal: false,
    syncFullHistory: false,
    markOnlineOnConnect: false,
    generateHighQualityLinkPreview: false,
    connectTimeoutMs: 60000,
    defaultQueryTimeoutMs: 60000,
    keepAliveIntervalMs: 30000,
    retryRequestDelayMs: 2000,
  });

  sock.ev.on("creds.update", saveCreds);
  return sock;
}

function attachClientHandlers(sock, generation) {
  sock.ev.on("connection.update", async (update) => {
    // Ignore events from a socket that has already been replaced.
    if (generation !== clientGeneration) return;

    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      waStatus = "qr_pending";
      lastInitError = null;
      // A QR proves the connection reached WhatsApp; QR-expiry closes (408)
      // must not count towards the failure limit or the tab would stop
      // refreshing the code after a few minutes of waiting.
      consecutiveFailures = 0;
      retryAfter = 0;
      try {
        currentQR = await QRCode.toDataURL(qr, { width: 320, margin: 1 });
      } catch (err) {
        currentQR = null;
        lastInitError = err.message;
      }
      console.log("[WhatsApp] A new QR code is ready - open the admin WhatsApp tab to scan it.");
    }

    if (connection === "open") {
      waStatus = "connected";
      currentQR = null;
      lastInitError = null;
      consecutiveFailures = 0;
      retryAfter = 0;
      console.log("[WhatsApp] Web client connected - automated messages enabled.");
      return;
    }

    if (connection === "close") {
      if (generation !== clientGeneration) return;

      const statusCode = lastDisconnect?.error?.output?.statusCode;
      waClient = null;
      initPromise = null;
      currentQR = null;

      if (statusCode === loggedOutCode) {
        waStatus = "disconnected";
        lastInitError = "WhatsApp logged out this linked device - scan a new QR code.";
        // Stale credentials can never reconnect; clear them so the next start
        // shows a fresh QR instead of failing forever.
        try {
          fs.rmSync(AUTH_DIR, { recursive: true, force: true });
        } catch {
          /* ignore */
        }
        console.warn("[WhatsApp] Linked device was logged out - session cleared.");
        return;
      }

      console.warn(`[WhatsApp] Connection closed (code ${statusCode ?? "unknown"}).`);

      if (process.env.WHATSAPP_AUTO_RECONNECT === "true" && WEB_ENABLED) {
        waStatus = "starting";
        consecutiveFailures += 1;
        scheduleAutoRetry();
      } else {
        waStatus = "disconnected";
      }
    }
  });
}

/** Keep retrying in the background (bounded) so the tab self-heals. */
function scheduleAutoRetry(delayOverride) {
  if (retryTimer || !WEB_ENABLED || consecutiveFailures >= 8) return;
  const delay =
    delayOverride ?? Math.min(30000, 5000 * Math.max(1, consecutiveFailures));
  retryTimer = setTimeout(() => {
    retryTimer = null;
    if (!waClient && WEB_ENABLED) initWebClient(true).catch(() => {});
  }, delay);
}

/**
 * Start (or reuse) the Baileys socket.
 * @param {boolean} force - ignore the failure cooldown (manual user action)
 */
async function initWebClient(force = false) {
  // Guard against concurrent calls: the first caller wins and everyone else
  // reuses the same promise.
  if (initPromise) return initPromise;
  if (!force && Date.now() < retryAfter) return waClient;

  initPromise = (async () => {
    if (waClient || !WEB_ENABLED) return waClient;

    const generation = ++clientGeneration;
    waStatus = "starting";
    currentQR = null;

    let sock = null;
    let attemptError = null;

    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        sock = await createWebClient();
        attachClientHandlers(sock, generation);
        waClient = sock;
        lastInitError = null;
        attemptError = null;
        break;
      } catch (err) {
        attemptError = err;
        waClient = null;
        sock = null;
        if (attempt === 1) await new Promise((r) => setTimeout(r, 1500));
      }
    }

    if (attemptError || !sock) {
      const message = attemptError?.message || "Unknown WhatsApp client error";
      console.error("[WhatsApp] Web client init failed:", message);
      lastInitError = message;
      waStatus = "error";
      waClient = null;
      consecutiveFailures += 1;
      retryAfter = Date.now() + Math.min(30000, 5000 * consecutiveFailures);
      scheduleAutoRetry();
    } else {
      consecutiveFailures = 0;
      retryAfter = 0;
    }

    initPromise = null;
    return waClient;
  })();

  return initPromise;
}

async function sendViaWeb(to, message) {
  if (!waClient) return { ok: false, error: "web_client_not_ready" };
  const jid = `${String(to).replace(/\D/g, "")}@s.whatsapp.net`;
  await waClient.sendMessage(jid, { text: message });
  return { ok: true };
}

/* ------------------------------------------------------------------ */
/* Meta Cloud API + Twilio                                             */
/* ------------------------------------------------------------------ */

async function sendViaCloudApi(to, message) {
  const res = await fetch(
    `https://graph.facebook.com/${WA_API_VERSION}/${WA_PHONE_NUMBER_ID}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WA_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to,
        type: "text",
        text: { preview_url: false, body: message },
      }),
    }
  );
  const text = await res.text();
  if (!res.ok) {
    const err = new Error(`Meta Cloud API ${res.status}: ${text}`);
    err.status = res.status;
    err.raw = text;
    throw err;
  }
  return JSON.parse(text || "{}");
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function sendViaTwilio(to, message) {
  const twilio = (await import("twilio")).default;
  const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
  const from = process.env.TWILIO_WHATSAPP_FROM || "whatsapp:+14155238886";
  const r = await client.messages.create({ body: message, from, to: `whatsapp:${to}` });
  return { sid: r.sid, status: r.status };
}

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

export function getWhatsAppStatus() {
  return {
    status: waStatus,
    qr: currentQR,
    error: lastInitError,
    webEnabled: WEB_ENABLED,
    channels: {
      web: waStatus === "connected",
      cloud: cloudConfigured(),
      twilio: twilioConfigured(),
    },
  };
}

export async function ensureWebClientStarted(force = false) {
  return initWebClient(force);
}

export async function disconnectWebClient() {
  // Invalidate the current socket's handlers before closing it so its close
  // event cannot overwrite the state of a socket started right afterwards.
  clientGeneration += 1;

  if (retryTimer) {
    clearTimeout(retryTimer);
    retryTimer = null;
  }

  if (waClient) {
    const sock = waClient;
    waClient = null;
    try {
      await sock.end(undefined);
    } catch {
      /* ignore */
    }
  }

  initPromise = null;
  waStatus = "disconnected";
  currentQR = null;
  lastInitError = null;
}

/**
 * Send a WhatsApp message. Tries channels in priority order and never throws.
 * @returns {Promise<{ok:boolean, provider:string, to?:string, mock?:boolean, error?:string, id?:string}>}
 */
export async function sendWhatsAppMessage(phone, message) {
  const to = normalizePhone(phone);

  if (!to) {
    console.warn(`[WhatsApp] Invalid phone number: ${phone}`);
    return { ok: false, error: "invalid_phone" };
  }

  // 1. Linked WhatsApp Web session (a real number, no API keys needed)
  if (WEB_ENABLED && waStatus === "connected") {
    try {
      await sendViaWeb(to, message);
      console.log(`[WhatsApp] Sent to ${to} via web client`);
      return { ok: true, provider: "web", to };
    } catch (err) {
      console.warn(`[WhatsApp] Web client send failed: ${err.message} — trying other channels.`);
    }
  }

  // 2. Meta Cloud API
  if (cloudConfigured()) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await sendViaCloudApi(to, message);
        const id = res?.messages?.[0]?.id;
        console.log(`[WhatsApp] Sent to ${to} via Meta Cloud API (id: ${id})`);
        return { ok: true, provider: "cloud", to, id };
      } catch (err) {
        if (attempt < 3 && !(err.status >= 400 && err.status < 500)) {
          await sleep(400 * attempt);
          continue;
        }
        console.error(`[WhatsApp] Meta Cloud API failed: ${err.message}`);
        break;
      }
    }
  }

  // 3. Twilio WhatsApp
  if (twilioConfigured()) {
    try {
      const r = await sendViaTwilio(to, message);
      console.log(`[WhatsApp] Sent to ${to} via Twilio (sid: ${r.sid})`);
      return { ok: true, provider: "twilio", to, id: r.sid };
    } catch (err) {
      console.error(`[WhatsApp] Twilio failed: ${err.message}`);
    }
  }

  // 4. Mock — log so the flow is still observable without credentials.
  console.log(`\n[WhatsApp Mock -> ${to}]\n${message}\n`);
  return { ok: true, provider: "mock", to, mock: true };
}

/* ------------------------------------------------------------------ */
/* Domain messages                                                     */
/* ------------------------------------------------------------------ */

export const raceLabel = (raceId) =>
  raceId === "5k" ? "5K Fun Run" : raceId === "10k" ? "10K Challenge" : "Half Marathon (21.1 KM)";

export const cityLabel = (cityId) =>
  String(cityId || "").charAt(0).toUpperCase() + String(cityId || "").slice(1);

export function buildRegistrationMessage(participant) {
  return `Hello ${participant.fullName}! 🎉

You have successfully registered for *Run Beyond Limits 2027*.

📍 City: ${cityLabel(participant.cityId)}
🏃 Category: ${raceLabel(participant.raceId)}
👕 T-Shirt: ${participant.size}

Your registration is confirmed and your spot is reserved. Payment instructions will be sent to your email shortly.

Once payment is confirmed you will receive your *BIB number* and a link to download your participation certificate.

See you on race day! 💪

— Run Beyond Limits 2027 Team`;
}

export function buildPaymentMessage(participant, baseUrl) {
  const link = `${baseUrl}/api/certificate/download/${participant._id}`;
  return `Congratulations ${participant.fullName}! 🎉

Your payment for *Run Beyond Limits 2027* is confirmed.

🏅 BIB Number: *${participant.bibNumber}*
🏃 Category: ${raceLabel(participant.raceId)}
📍 City: ${cityLabel(participant.cityId)}

🏆 Your finisher certificate is ready:
${link}

See you on race day! 🏁

— Run Beyond Limits 2027 Team`;
}

export async function sendRegistrationWhatsApp(participant) {
  return sendWhatsAppMessage(participant.phone, buildRegistrationMessage(participant));
}

export async function sendPaymentWhatsApp(participant, baseUrl) {
  return sendWhatsAppMessage(
    participant.phone,
    buildPaymentMessage(participant, baseUrl || process.env.BASE_URL || "http://localhost:5000")
  );
}

/* ------------------------------------------------------------------ */
/* Images (entry QR code) + booth verification messages                */
/* ------------------------------------------------------------------ */

async function sendImageViaWeb(to, buffer, filename, caption) {
  if (!waClient) return { ok: false, error: "web_client_not_ready" };
  const jid = `${String(to).replace(/\D/g, "")}@s.whatsapp.net`;
  await waClient.sendMessage(jid, {
    image: buffer,
    mimetype: "image/png",
    fileName: filename,
    ...(caption ? { caption } : {}),
  });
  return { ok: true };
}

async function sendImageViaCloudApi(to, buffer, filename, caption) {
  // The Cloud API only sends media by media-id or public URL, so upload first.
  const form = new FormData();
  form.append("messaging_product", "whatsapp");
  form.append("type", "image/png");
  form.append("file", new Blob([buffer], { type: "image/png" }), filename);
  const up = await fetch(`https://graph.facebook.com/${WA_API_VERSION}/${WA_PHONE_NUMBER_ID}/media`, {
    method: "POST",
    headers: { Authorization: `Bearer ${WA_ACCESS_TOKEN}` },
    body: form,
  });
  const upText = await up.text();
  if (!up.ok) throw new Error(`Meta media upload ${up.status}: ${upText}`);
  const mediaId = JSON.parse(upText || "{}").id;
  if (!mediaId) throw new Error("Meta media upload returned no id");

  const res = await fetch(`https://graph.facebook.com/${WA_API_VERSION}/${WA_PHONE_NUMBER_ID}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${WA_ACCESS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to,
      type: "image",
      image: { id: mediaId, ...(caption ? { caption } : {}) },
    }),
  });
  const text = await res.text();
  if (!res.ok) {
    const err = new Error(`Meta Cloud API ${res.status}: ${text}`);
    err.status = res.status;
    throw err;
  }
  return JSON.parse(text || "{}");
}

/**
 * Send a WhatsApp image (used for the runner's entry QR code).
 * Same channel fallback as sendWhatsAppMessage; Twilio media needs a public
 * URL we do not have, so it delivers the caption text (details + link) instead.
 * Never throws.
 */
export async function sendWhatsAppImage(phone, imageBuffer, filename, caption) {
  const to = normalizePhone(phone);

  if (!to) {
    console.warn(`[WhatsApp] Invalid phone number: ${phone}`);
    return { ok: false, error: "invalid_phone" };
  }

  // 1. Linked WhatsApp Web session (a real number, no API keys needed)
  if (WEB_ENABLED && waStatus === "connected") {
    try {
      await sendImageViaWeb(to, imageBuffer, filename, caption);
      console.log(`[WhatsApp] Image ${filename} sent to ${to} via web client`);
      return { ok: true, provider: "web", to };
    } catch (err) {
      console.warn(`[WhatsApp] Web image send failed: ${err.message} — trying other channels.`);
    }
  }

  // 2. Meta Cloud API (upload media -> send by id)
  if (cloudConfigured()) {
    try {
      const res = await sendImageViaCloudApi(to, imageBuffer, filename, caption);
      const id = res?.messages?.[0]?.id;
      console.log(`[WhatsApp] Image sent to ${to} via Meta Cloud API (id: ${id})`);
      return { ok: true, provider: "cloud", to, id };
    } catch (err) {
      console.error(`[WhatsApp] Meta Cloud image failed: ${err.message}`);
    }
  }

  // 3. Twilio — no public URL for the QR, so send the details/link as text
  if (twilioConfigured()) {
    try {
      const r = await sendViaTwilio(to, caption || "Entry QR — Run Beyond Limits 2027");
      console.log(`[WhatsApp] QR details sent to ${to} via Twilio (sid: ${r.sid})`);
      return { ok: true, provider: "twilio", to, id: r.sid, textOnly: true };
    } catch (err) {
      console.error(`[WhatsApp] Twilio QR fallback failed: ${err.message}`);
    }
  }

  // 4. Mock — log so the flow is still observable without credentials.
  console.log(`\n[WhatsApp Mock Image -> ${to}] ${filename} (${imageBuffer?.length || 0} bytes)\n${caption}\n`);
  return { ok: true, provider: "mock", to, mock: true };
}

/** Link that opens the booth verification page for this runner. */
export function buildVerifyUrl(participant) {
  const base = String(process.env.BASE_URL || "http://localhost:5000").replace(/\/+$/, "");
  return `${base}/verify?code=${encodeURIComponent(participant?.verifyCode || "")}`;
}

/** Short human-readable registration id, e.g. RBL-00266. */
export function regId(participant) {
  return `RBL-${String(participant?._id ?? 0).padStart(5, "0")}`;
}

/** Text that travels with the QR image (readable even without scanning). */
export function buildQrCaption(participant) {
  return `🎟️ *Entry QR — Run Beyond Limits 2027*

Name: ${participant.fullName}
Registration ID: ${regId(participant)}
T-Shirt: ${participant.size}
Category: ${raceLabel(participant.raceId)}

Scan this QR at the registration booth on race day for verification.

${buildVerifyUrl(participant)}`;
}

/** ONE message after registration: confirmation text + entry QR in a single WhatsApp. */
export function buildRegistrationQrCaption(participant) {
  return `Hello ${participant.fullName}! 🎉

You have successfully registered for *Run Beyond Limits 2027*.

📍 City: ${cityLabel(participant.cityId)}
🏃 Category: ${raceLabel(participant.raceId)}
👕 T-Shirt: ${participant.size}

Your registration is confirmed and your spot is reserved. Payment instructions will be sent to your email shortly.

Once payment is confirmed you will receive your *BIB number* and a link to download your participation certificate.

🎟️ *Your Entry QR Code is below*
Registration ID: ${regId(participant)}
Show this QR at the registration booth on race day for instant verification.

See you on race day! 💪
— Run Beyond Limits 2027 Team`;
}

/** Sent automatically right after the booth verifies the runner. */
export function buildVerificationMessage(participant) {
  return `✅ *Verification successful!*

Hi ${participant.fullName}, your identity has been verified for *Run Beyond Limits 2027*.

You're all set — see you at the start line! 🏁

— Run Beyond Limits 2027 Team`;
}

/** Generate the runner's entry QR and send it — fires right after registration. */
export async function sendVerifyQrWhatsApp(participant, caption) {
  if (!participant?.verifyCode) return { ok: false, error: "no_verify_code" };
  const buffer = await QRCode.toBuffer(buildVerifyUrl(participant), {
    width: 512,
    margin: 2,
    color: { dark: "#0f172a", light: "#ffffff" },
  });
  return sendWhatsAppImage(
    participant.phone,
    buffer,
    `rbl-entry-qr-${participant._id ?? "new"}.png`,
    caption || buildQrCaption(participant)
  );
}