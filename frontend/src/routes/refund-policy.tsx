import { createFileRoute, Link } from "@tanstack/react-router";
import { RefreshCcw, AlertOctagon, CloudRain, Clock, HelpCircle, ShieldCheck } from "lucide-react";
import { EVENT } from "@/data/marathon";

export const Route = createFileRoute("/refund-policy")({
  head: () => ({
    meta: [
      { title: "Cancellation & Refund Policy · Infinity Marathon 2027 – Run Beyond Limits" },
      { name: "description", content: "Official Cancellation and Refund policy, Force Majeure clauses, and Razorpay dispute protocols for Infinity Marathon 2027 – Run Beyond Limits." },
    ],
  }),
  component: RefundPolicyPage,
});

function RefundPolicyPage() {
  return (
    <div className="gradient-page min-h-screen py-10 md:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb & Title */}
        <div className="mb-8 text-center md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-navy/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
            <RefreshCcw className="h-3.5 w-3.5" /> Financial Terms & Cancellation Framework
          </div>
          <h1 className="mt-3 font-display text-3xl md:text-5xl font-black text-charcoal">
            Cancellation & Refund Policy
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Effective Date: November 17, 2026
          </p>
        </div>

        {/* Highlight Card: No-Refund Rule */}
        <div className="mb-8 rounded-2xl border-l-4 border-l-amber-500 border border-slate-200 bg-white p-5 shadow-soft">
          <div className="flex items-start gap-3">
            <AlertOctagon className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
            <div className="text-xs md:text-sm text-slate-700 leading-relaxed">
              <strong className="text-charcoal font-semibold block mb-0.5">Registration Policy Summary</strong>
              Cancellation and refund requests will be handled in accordance with the terms set out in this policy and applicable law. Online payment options will be made available on this website once the payment gateway setup is completed. For questions about registration or payments, please contact the organiser.
            </div>
          </div>
        </div>

        {/* Policy Body */}
        <div className="space-y-6 text-slate-700 text-sm md:text-base leading-relaxed bg-white rounded-3xl p-6 md:p-10 shadow-elevated border border-slate-100">
          
          {/* Section 1 */}
          <section className="border-b border-slate-100 pb-6">
            <h2 className="font-display text-xl md:text-2xl font-bold text-charcoal flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-navy/10 text-navy text-sm font-black">1</span>
              General Registration Policy
            </h2>
            <p className="mt-3">
              The 21.1 KM, 10 KM and 5 KM registrations are intended for the selected city and race date. Requests to cancel, change a category, or transfer a registration must be sent to the organiser and will be handled under the final policy published before online payments are enabled. Do not assume that a cancellation or transfer is approved until the organiser confirms it in writing.
            </p>
          </section>

          {/* Section 2 */}
          <section className="border-b border-slate-100 pb-6">
            <h2 className="font-display text-xl md:text-2xl font-bold text-charcoal flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-navy/10 text-navy text-sm font-black">2</span>
              Event Cancellation by Organizer
            </h2>
            <p className="mt-3">
              If the organiser cancels or materially changes an event date or location, the organiser will notify registered participants and communicate the available options, including any refund required by applicable law. The specific refund method and timeline will be published before online payments are enabled.
            </p>
            <p className="mt-3">Any approved refund will be returned through the original payment method where possible. The processing time will depend on the payment provider and banking network and will be communicated when the refund is initiated.</p>
          </section>

          {/* Section 3 */}
          <section className="border-b border-slate-100 pb-6">
            <h2 className="font-display text-xl md:text-2xl font-bold text-charcoal flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-navy/10 text-navy text-sm font-black">3</span>
              Act of God & Force Majeure Clause
            </h2>
            <p className="mt-3">
              Neither the Organizer nor any sponsoring entity shall be held liable for failure to stage or complete the race due to circumstances beyond reasonable control ("Force Majeure Events").
            </p>
            <div className="mt-3 rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs md:text-sm text-slate-700 flex items-start gap-3">
              <CloudRain className="h-5 w-5 text-navy shrink-0 mt-0.5" />
              <div>
                Force Majeure includes, without limitation: severe floods, cyclones, earthquakes, extreme heat warnings, pandemic or epidemic restrictions, government lock-downs, civic curfews, police orders, or sudden loss of venue/road permits for national security reasons.
              </div>
            </div>
            <p className="mt-3">
              If a Force Majeure event occurs:
            </p>
            <ul className="mt-2 list-disc list-inside space-y-1 text-xs md:text-sm pl-1">
              <li>The Organizer reserves the right to postpone or reschedule the event to a viable future date.</li>
              <li>Confirmed registrations will be automatically rolled over to the revised event date without extra charges.</li>
              <li>If a Force Majeure event affects the race, the organiser will notify participants and explain any rescheduling or refund options in accordance with applicable law and the final event policy. No blanket no-refund promise is made in this draft.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="border-b border-slate-100 pb-6">
            <h2 className="font-display text-xl md:text-2xl font-bold text-charcoal flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-navy/10 text-navy text-sm font-black">4</span>
              Technical Glitches & Duplicate Payment Claims
            </h2>
            <p className="mt-3">
              If an applicant experiences a browser drop, network glitch, or accidental multiple debit for a single registration:
            </p>
            <ol className="mt-3 space-y-2 list-decimal list-inside pl-1 text-sm md:text-base">
              <li>Please contact <a href={`mailto:${EVENT.supportEmail}`} className="text-navy font-semibold hover:underline">{EVENT.supportEmail}</a> or call <a href={`tel:${EVENT.phone}`} className="text-navy font-semibold hover:underline">{EVENT.phone}</a> with your transaction reference ID. Do not email unmasked card details, PINs or passwords.</li>
              <li>Our finance team will cross-reference the payment logs with Razorpay.</li>
              <li>Upon verifying the duplicate debit, the surplus amount will be refunded directly to your original payment method within the timeframe confirmed by the payment provider and communicated to the participant.</li>
            </ol>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="font-display text-xl md:text-2xl font-bold text-charcoal flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-navy/10 text-navy text-sm font-black">5</span>
              Helpdesk & Refund Inquiries
            </h2>
            <p className="mt-3">
              For any payment clarification or transaction status inquiry, please connect with our accounts team:
            </p>
            <div className="mt-3 rounded-xl bg-slate-50 p-4 border border-slate-200 text-xs md:text-sm space-y-1">
              <p><strong>Accounts & Settlement Desk</strong></p>
              <p>Magnum Events (trade name of Kottakallil Anoop)</p>
              
              <p>Phone / WhatsApp: <a href={`tel:${EVENT.phone}`} className="text-navy font-semibold">{EVENT.phone}</a></p><p>Email: <a href={`mailto:${EVENT.supportEmail}`} className="text-navy font-semibold">{EVENT.supportEmail}</a></p>
              <p>Support hours: To be announced</p>
            </div>
          </section>

        </div>

        {/* Quick Navigation Footer Links */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs md:text-sm text-slate-500">
          <Link to="/terms-and-conditions" className="hover:text-navy font-semibold underline">Terms & Conditions</Link>
          <Link to="/privacy-policy" className="hover:text-navy font-semibold underline">Privacy Policy</Link>
          <Link to="/shipping-policy" className="hover:text-navy font-semibold underline">Shipping & Delivery Policy</Link>
          <Link to="/contact-us" className="hover:text-navy font-semibold underline">Contact Us</Link>
        </div>

      </div>
    </div>
  );
}
