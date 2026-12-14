import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, Lock, Eye, Database, Camera, Mail, CheckCircle2 } from "lucide-react";
import { EVENT } from "@/data/marathon";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy · Infinity Marathon 2027 – Run Beyond Limits" },
      { name: "description", content: "Privacy policy, data collection disclosures, Razorpay payment security protocols, and media consent clauses for Infinity Marathon 2027 – Run Beyond Limits." },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <div className="gradient-page min-h-screen py-10 md:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb & Title */}
        <div className="mb-8 text-center md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-navy/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
            <Shield className="h-3.5 w-3.5" /> Data Protection & Privacy Framework
          </div>
          <h1 className="mt-3 font-display text-3xl md:text-5xl font-black text-charcoal">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Effective Date: November 17, 2026
          </p>
        </div>

        {/* Highlight Card: Security & Encryption */}
        <div className="mb-8 rounded-2xl border-l-4 border-l-emerald border border-slate-200 bg-white p-5 shadow-soft">
          <div className="flex items-start gap-3">
            <Lock className="h-5 w-5 text-emerald shrink-0 mt-0.5" />
            <div className="text-xs md:text-sm text-slate-700 leading-relaxed">
              <strong className="text-charcoal font-semibold block mb-0.5">Payment Data Handling</strong>
              Online payments, when available, are handled by Razorpay Software Private Limited. The registration form does not ask you to enter your full card number, CVV, netbanking password or UPI PIN. Razorpay may collect and process payment details under its own terms and privacy policy. Our server receives payment and order references needed to verify the transaction and update your registration. We do not claim to control the payment information collected directly by Razorpay.
            </div>
          </div>
        </div>

        {/* Policy Body */}
        <div className="space-y-6 text-slate-700 text-sm md:text-base leading-relaxed bg-white rounded-3xl p-6 md:p-10 shadow-elevated border border-slate-100">
          
          {/* Section 1 */}
          <section className="border-b border-slate-100 pb-6">
            <h2 className="font-display text-xl md:text-2xl font-bold text-charcoal flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-navy/10 text-navy text-sm font-black">1</span>
              Scope & Overview
            </h2>
            <p className="mt-3">
              This Privacy Policy explains how <strong>Magnum Events (trade name of Kottakallil Anoop)</strong> ("We", "Our", or "Us") collects, processes, stores, and protects personal information gathered through the <strong>Infinity Marathon 2027 – Run Beyond Limits</strong> marathon registration portal ({EVENT.name}). This policy describes the personal information requested through registration and how it may be used to administer the event.
            </p>
          </section>

          {/* Section 2 */}
          <section className="border-b border-slate-100 pb-6">
            <h2 className="font-display text-xl md:text-2xl font-bold text-charcoal flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-navy/10 text-navy text-sm font-black">2</span>
              Data Collection Disclosures
            </h2>
            <p className="mt-3">
              During participant registration, ticket acquisition, or venue check-in, we collect the following specific data points:
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                <p className="font-bold text-charcoal text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Database className="h-3.5 w-3.5 text-navy" /> Identity & Profile
                </p>
                <ul className="mt-2 space-y-1 text-xs md:text-sm text-slate-600">
                  <li>• Full legal name</li>
                  <li>• Date of Birth (for category age limits)</li>
                  <li>• Gender & T-shirt size preference</li>
                  
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                <p className="font-bold text-charcoal text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Database className="h-3.5 w-3.5 text-navy" /> Contact & Communication
                </p>
                <ul className="mt-2 space-y-1 text-xs md:text-sm text-slate-600">
                  <li>• Active mobile telephone number</li>
                  <li>• Email address (for electronic tickets/invoices)</li>
                  <li>• Residential postal address & pincode</li>
                  <li>• WhatsApp contact number, if supplied</li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                <p className="font-bold text-charcoal text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Shield className="h-3.5 w-3.5 text-rose-600" /> Medical & Emergency
                </p>
                <ul className="mt-2 space-y-1 text-xs md:text-sm text-slate-600">
                  <li>• Health or medical declaration submitted during registration</li>
                  <li>• Emergency contact person's name</li>
                  <li>• Emergency contact phone number</li>
                  <li>• Medical fitness declaration checkbox</li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                <p className="font-bold text-charcoal text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Eye className="h-3.5 w-3.5 text-orange" /> Timing & Race Performance
                </p>
                <ul className="mt-2 space-y-1 text-xs md:text-sm text-slate-600">
                  <li>• Allocated Bib Number & RFID tag ID</li>
                  <li>• Race results or timing information, if timing services are provided</li>
                  <li>• Official ranking and finisher certificates</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="border-b border-slate-100 pb-6">
            <h2 className="font-display text-xl md:text-2xl font-bold text-charcoal flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-navy/10 text-navy text-sm font-black">3</span>
              Payment Processing Protocols via Razorpay
            </h2>
            <p className="mt-3">
              Where online payment is enabled, payment checkout is provided through <strong>Razorpay Software Private Limited</strong>.
            </p>
            <ul className="mt-3 space-y-2 text-sm md:text-base">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald shrink-0 mt-1" />
                <span><strong>No Sensitive Card Storage:</strong> Payment details are entered into Razorpay’s checkout experience and are handled under Razorpay’s security and privacy practices. Our application receives transaction identifiers and the payment signature needed to verify the order; we do not ask for card PINs, CVVs or UPI PINs in our own forms.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald shrink-0 mt-1" />
                <span><strong>Cryptographic Server Handshake:</strong> Our server receives payment and order identifiers (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">razorpay_payment_id</code>) and verifies the Razorpay checkout signature using HMAC-SHA256 before marking a registration as paid.</span>
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="border-b border-slate-100 pb-6">
            <h2 className="font-display text-xl md:text-2xl font-bold text-charcoal flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-navy/10 text-navy text-sm font-black">4</span>
              Media Consent & Photography Clause
            </h2>
            <p className="mt-3">
              Event photography or video recording may take place at public event areas. The organiser may use event images for event reporting and promotion where permitted by applicable law. Any consent required for identifiable promotional use will be requested separately where applicable.
            </p>
            <div className="mt-3 rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs md:text-sm text-slate-700 flex items-start gap-3">
              <Camera className="h-5 w-5 text-navy shrink-0 mt-0.5" />
              <div>
                If you have a question about the use of an identifiable image, contact the organiser using the published event support channel.
              </div>
            </div>
          </section>

          {/* Section 5 */}
          <section className="border-b border-slate-100 pb-6">
            <h2 className="font-display text-xl md:text-2xl font-bold text-charcoal flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-navy/10 text-navy text-sm font-black">5</span>
              Data Retention & Sharing
            </h2>
            <p className="mt-3">
              Personal information may be shared with service providers who help operate registration and the event, including payment processing, website hosting and storage, participant communications, race timing, event safety teams, and public authorities where required by law. Access should be limited to what is needed for the relevant service.
            </p>
            <ul className="mt-2 list-disc list-inside space-y-1 text-xs md:text-sm pl-1">
              
              
              
            </ul>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="font-display text-xl md:text-2xl font-bold text-charcoal flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-navy/10 text-navy text-sm font-black">6</span>
              Grievance Officer & Data Inquiries
            </h2>
            <p className="mt-3">
              For privacy questions or requests about personal information, contact the organiser by phone or WhatsApp using the number below.
            </p>
            <div className="mt-3 rounded-xl bg-slate-50 p-4 border border-slate-200 text-xs md:text-sm space-y-1">
              <p><strong>Event organiser:</strong> Magnum Events (trade name of Kottakallil Anoop)</p>
              <p><strong>Privacy contact:</strong> <a href={`tel:${EVENT.phone}`} className="text-navy font-semibold">{EVENT.phone}</a></p>
            </div>
          </section>

        </div>

        {/* Quick Navigation Footer Links */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs md:text-sm text-slate-500">
          <Link to="/terms-and-conditions" className="hover:text-navy font-semibold underline">Terms & Conditions</Link>
          <Link to="/refund-policy" className="hover:text-navy font-semibold underline">Cancellation & Refund Policy</Link>
          <Link to="/shipping-policy" className="hover:text-navy font-semibold underline">Shipping & Delivery Policy</Link>
          <Link to="/contact-us" className="hover:text-navy font-semibold underline">Contact Us</Link>
        </div>

      </div>
    </div>
  );
}
