/**
 * Single public entry point for Hostinger "Web App" hosting.
 *
 * Why this exists:
 *   The app is two processes - a TanStack Start SSR frontend and an Express
 *   API. Hostinger launches exactly one start command, so previously only
 *   `frontend/.output/server/index.mjs` ran and every /api/* request fell
 *   through to the SSR router and returned the 404 HTML page.
 *
 * This launcher starts both children on private ports and puts a tiny
 * reverse proxy in front of them on the public PORT:
 *
 *   /api/*      -> backend  (127.0.0.1:API_PORT)
 *   everything  -> frontend (127.0.0.1:WEB_PORT)
 *
 * No dependencies, no build step, works on Windows and Linux.
 */
import http from "node:http";
import net from "node:net";
import path from "node:path";
import { spawn } from "node:child_process";

const PUBLIC_PORT = Number(process.env.PORT || 3000);
const API_PORT = Number(process.env.API_PORT || 5000);
const WEB_PORT = Number(process.env.WEB_PORT || 3001);

const children = [];

function launch(name, args, extraEnv, cwd) {
  const child = spawn(process.execPath, args, {
    cwd: cwd || process.cwd(),
    env: { ...process.env, ...extraEnv },
    stdio: ["ignore", "inherit", "inherit"],
  });
  children.push(child);
  child.on("exit", (code, signal) => {
    console.error(`[launcher] ${name} exited (code=${code} signal=${signal}) - shutting down so the platform restarts us`);
    shutdown(code ?? 1);
  });
  return child;
}

function shutdown(code) {
  for (const child of children) {
    try {
      child.kill();
    } catch {
      /* ignore */
    }
  }
  process.exit(code);
}

process.on("SIGTERM", () => shutdown(0));
process.on("SIGINT", () => shutdown(0));

const ROOT = process.cwd();

// The backend loads its .env from its own directory, so it must run with that
// cwd. On Hostinger only process-level env vars are guaranteed, but a .env
// inside backend/ still works and keeps local runs identical.
launch("backend", ["server.js"], { PORT: String(API_PORT) }, path.join(ROOT, "backend"));
launch("frontend", ["frontend/.output/server/index.mjs"], {
  PORT: String(WEB_PORT),
  NITRO_PORT: String(WEB_PORT),
}, ROOT);

/** Wait until a local port accepts connections (max `timeoutMs`). */
function waitForPort(port, timeoutMs = 60000) {
  const started = Date.now();
  return new Promise((resolve) => {
    const attempt = () => {
      const socket = net.connect(port, "127.0.0.1");
      socket.once("connect", () => {
        socket.destroy();
        resolve(true);
      });
      socket.once("error", () => {
        socket.destroy();
        if (Date.now() - started > timeoutMs) resolve(false);
        else setTimeout(attempt, 500);
      });
    };
    attempt();
  });
}

function proxy(req, res, port) {
  const headers = { ...req.headers };
  headers["x-forwarded-host"] = req.headers.host || "";
  headers["x-forwarded-proto"] = req.headers["x-forwarded-proto"] || "https";
  headers["x-forwarded-for"] = req.socket.remoteAddress || "";

  const upstream = http.request(
    { host: "127.0.0.1", port, path: req.url, method: req.method, headers },
    (upstreamRes) => {
      res.writeHead(upstreamRes.statusCode || 502, upstreamRes.headers);
      upstreamRes.pipe(res);
    }
  );

  upstream.on("error", (err) => {
    console.error(`[launcher] upstream ${port} error: ${err.message}`);
    if (!res.headersSent) {
      res.writeHead(502, { "content-type": "text/plain; charset=utf-8" });
    }
    res.end("Bad gateway");
  });

  req.pipe(upstream);
}

const [apiReady, webReady] = await Promise.all([waitForPort(API_PORT), waitForPort(WEB_PORT)]);
console.log(`[launcher] backend ready=${apiReady} frontend ready=${webReady}`);

// The backend also serves two standalone mobile pages that the frontend build
// does not have: /verify (runner entry pass opened from the WhatsApp QR) and
// /scan (booth scanner). Without this the QR link in every message 404s.
const BACKEND_PAGES = new Set(["/verify", "/scan"]);

http
  .createServer((req, res) => {
    const url = req.url || "/";
    const [pathOnly] = url.split("?");
    const isApi = url === "/api" || url.startsWith("/api/");
    const isBackendPage =
      BACKEND_PAGES.has(pathOnly.replace(/\/+$/, "") || "/");
    proxy(req, res, isApi || isBackendPage ? API_PORT : WEB_PORT);
  })
  .listen(PUBLIC_PORT, () => {
    console.log(`[launcher] listening on 0.0.0.0:${PUBLIC_PORT} (api -> ${API_PORT}, web -> ${WEB_PORT})`);
  });
