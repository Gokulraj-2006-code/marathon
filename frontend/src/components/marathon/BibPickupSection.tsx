import { MapPin, Calendar, Clock, Phone, Mail, Flag } from "lucide-react";
import { motion } from "framer-motion";
import { EVENT, CITIES } from "@/data/marathon";
import SectionHeader from "./SectionHeader";

export default function BibPickupSection() {
  return (
    <section className="py-10 md:py-16 bg-[#F8FAFC] border-b border-border relative overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Pick-up & Helpdesk"
          heading="Bib Pickup & Helpdesk"
          subheading="City-wise collection arrangements will be shared with registered runners. Race-day flag-off is scheduled for 5:30 AM IST."
        />
        <div className="grid gap-5 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl bg-white border border-slate-200/80 p-5 md:p-6 shadow-sm"
          >
            <h3 className="font-display text-lg md:text-xl font-bold text-orange">Bib Collection</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2.5"><MapPin className="h-4.5 w-4.5 mt-0.5 text-orange shrink-0" /> Collection venue: to be announced for each city</li>
              <li className="flex items-start gap-2.5"><Calendar className="h-4.5 w-4.5 mt-0.5 text-orange shrink-0" /> Collection date: city-wise schedule to be announced</li>
              <li className="flex items-start gap-2.5"><Clock className="h-4.5 w-4.5 mt-0.5 text-orange shrink-0" /> Collection hours: to be announced</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="rounded-2xl bg-white border border-slate-200/80 p-5 md:p-6 shadow-sm"
          >
            <h3 className="font-display text-lg md:text-xl font-bold text-orange">Race Day Helpdesk</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2.5"><MapPin className="h-4.5 w-4.5 mt-0.5 text-orange shrink-0" /> Venue: to be announced for each city</li>
              <li className="flex items-start gap-2.5"><Calendar className="h-4.5 w-4.5 mt-0.5 text-orange shrink-0" /> City-wise race dates listed below</li>
              <li className="flex items-start gap-2.5"><Flag className="h-4.5 w-4.5 mt-0.5 text-orange shrink-0" /> Flag-off: 5:30 AM IST</li>
              <li className="flex items-start gap-2.5"><Clock className="h-4.5 w-4.5 mt-0.5 text-orange shrink-0" /> Helpdesk/reporting opening time: to be announced</li>
            </ul>
          </motion.div>
        </div>
        <div className="mt-5 rounded-2xl bg-white border border-slate-200/80 p-5 md:p-6 shadow-sm">
          <h3 className="font-display text-base md:text-lg font-bold text-charcoal">2027 City-wise Race Schedule</h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {CITIES.map((city) => (
              <div key={city.id} className="rounded-xl bg-slate-50 px-3.5 py-3 text-sm">
                <p className="font-semibold text-charcoal">{city.name}</p>
                <p className="text-slate-600">{city.date}</p>
                <p className="text-xs text-slate-500">Venue: to be announced</p>
              </div>
            ))}
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-5 rounded-2xl bg-white border border-slate-200/80 p-5 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-sm"
        >
          <div>
            <p className="text-orange font-semibold text-xs uppercase tracking-widest">Need Help?</p>
            <p className="mt-0.5 font-display text-lg md:text-xl font-bold text-charcoal">We're here for you.</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a href={`tel:${EVENT.phone}`} className="inline-flex items-center gap-2 rounded-full bg-orange text-white px-4.5 py-2 text-sm font-semibold hover:scale-105 transition shadow-sm">
              <Phone className="h-4 w-4" /> {EVENT.phone}
            </a>
            <a href={`mailto:${EVENT.email}`} className="inline-flex items-center gap-2 rounded-full border border-slate-300 text-slate-600 px-4.5 py-2 text-sm font-semibold hover:bg-slate-50 transition">
              <Mail className="h-4 w-4" /> {EVENT.email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
