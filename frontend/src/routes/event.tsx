import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, MapPin, Clock, Flag } from "lucide-react";
import { EVENT, CITIES, RACES } from "@/data/marathon";
import RaceCategories from "@/components/marathon/RaceCategories";
import EventTimeline from "@/components/marathon/EventTimeline";
import BibPickupSection from "@/components/marathon/BibPickupSection";

export const Route = createFileRoute("/event")({
  head: () => ({
    meta: [
      { title: "Event Details · Infinity Marathon 2027 – Run Beyond Limits" },
      { name: "description", content: "Official 2027 city schedule, race categories, participant information and bib collection updates for Infinity Marathon across 12 Indian cities." },
    ],
  }),
  component: EventPage,
});

function EventPage() {
  return (
    <div className="gradient-page min-h-screen text-charcoal">
      <section className="relative overflow-hidden bg-navy text-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-pink-300 mb-4">
            <Flag className="h-4 w-4" /> Official Event Information · 2027
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-black tracking-tight text-white max-w-3xl mx-auto">
            Infinity Marathon <span className="text-[#e9387c]">2027</span>
          </h1>
          <p className="mt-4 text-base md:text-xl text-slate-300 max-w-2xl mx-auto">
            Run Beyond Limits. Join participants in 12 Indian cities during May 2027.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-slate-200">
            <span className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2"><Calendar className="h-4 w-4 text-[#e9387c]" />{EVENT.date}</span>
            <span className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2"><Clock className="h-4 w-4 text-[#e9387c]" />Flag-off 5:30 AM IST</span>
            <span className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2"><MapPin className="h-4 w-4 text-[#e9387c]" />12 cities across India</span>
          </div>
          <div className="mt-8 flex justify-center">
            <Link to="/register" className="rounded-full bg-[#e9387c] hover:bg-[#d82a6e] text-white px-8 py-3.5 text-sm font-bold shadow-soft transition-all inline-flex items-center gap-2">Register Now</Link>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-charcoal">2027 City-wise Race Schedule</h2>
            <p className="mt-2 text-sm text-slate-500">All cities have the same three race categories. Venue details will be published when confirmed.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CITIES.map((city) => (
              <article key={city.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="font-bold text-lg text-charcoal">{city.name}, {city.state}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-600"><Calendar className="h-4 w-4 text-[#e9387c]" />{city.date}</p>
                <p className="mt-1 flex items-center gap-2 text-sm text-slate-600"><Clock className="h-4 w-4 text-[#e9387c]" />5:30 AM IST flag-off</p>
                <p className="mt-1 text-sm text-slate-500">Venue: To be announced</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold">Race Categories & Entry Fees</h2>
            <p className="mt-2 text-sm text-slate-500">Choose one of the three available distances.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {RACES.map((race) => (
              <article key={race.id} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                <p className="text-3xl font-black text-[#e9387c]">{race.distance} KM</p>
                <h3 className="mt-2 text-xl font-bold">{race.type}</h3>
                <p className="mt-1 text-sm text-slate-500">{race.subtype} · Minimum age {race.minAge}</p>
                <p className="mt-4 text-2xl font-extrabold">₹{race.fee}</p>
                <Link to="/register" className="mt-5 inline-flex rounded-full bg-[#e9387c] text-white px-5 py-2.5 text-sm font-semibold">Register</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EventTimeline />
      <BibPickupSection />
    </div>
  );
}
