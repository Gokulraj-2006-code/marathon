export const EVENT = {
  name: "Infinity Marathon 2027 – Run Beyond Limits",
  tagline: "Run Beyond Limits",
  subtag: "Push Your Endurance",
  date: "May 1–30, 2027 (city-wise schedule)",
  dateISO: "2027-05-01T05:30:00+05:30",
  location: "12 cities across India",
  organiser: "Magnum Events",
  legalName: "Kottakallil Anoop",
  tradeName: "Magnum Events",
  address: "Sastri Nagar, Tholambra, Peravoor, Kerala 670673, India",
  email: "info@infinitymiles.com",
  phone: "+91 98477 81928",
  supportEmail: "support@infinitymiles.com",
};

export const CITIES = [
  { id: "vadodara", name: "Vadodara", state: "Gujarat", venue: "Venue to be announced", date: "Saturday, May 1, 2027", dateISO: "2027-05-01T05:30:00+05:30", flagOff: "5:30 AM", color: "from-rose-500 to-pink-600", accent: "magenta" as const },
  { id: "chennai", name: "Chennai", state: "Tamil Nadu", venue: "Venue to be announced", date: "Saturday, May 1, 2027", dateISO: "2027-05-01T05:30:00+05:30", flagOff: "5:30 AM", color: "from-violet-500 to-purple-600", accent: "gold" as const },
  { id: "mumbai", name: "Mumbai", state: "Maharashtra", venue: "Venue to be announced", date: "Sunday, May 2, 2027", dateISO: "2027-05-02T05:30:00+05:30", flagOff: "5:30 AM", color: "from-amber-500 to-orange-500", accent: "cream" as const },
  { id: "kolkata", name: "Kolkata", state: "West Bengal", venue: "Venue to be announced", date: "Sunday, May 2, 2027", dateISO: "2027-05-02T05:30:00+05:30", flagOff: "5:30 AM", color: "from-rose-500 to-pink-600", accent: "magenta" as const },
  { id: "surat", name: "Surat", state: "Gujarat", venue: "Venue to be announced", date: "Sunday, May 9, 2027", dateISO: "2027-05-09T05:30:00+05:30", flagOff: "5:30 AM", color: "from-violet-500 to-purple-600", accent: "gold" as const },
  { id: "delhi", name: "Delhi", state: "Delhi", venue: "Venue to be announced", date: "Sunday, May 9, 2027", dateISO: "2027-05-09T05:30:00+05:30", flagOff: "5:30 AM", color: "from-amber-500 to-orange-500", accent: "cream" as const },
  { id: "bengaluru", name: "Bengaluru", state: "Karnataka", venue: "Venue to be announced", date: "Sunday, May 16, 2027", dateISO: "2027-05-16T05:30:00+05:30", flagOff: "5:30 AM", color: "from-rose-500 to-pink-600", accent: "magenta" as const },
  { id: "jaipur", name: "Jaipur", state: "Rajasthan", venue: "Venue to be announced", date: "Sunday, May 16, 2027", dateISO: "2027-05-16T05:30:00+05:30", flagOff: "5:30 AM", color: "from-violet-500 to-purple-600", accent: "gold" as const },
  { id: "hyderabad", name: "Hyderabad", state: "Telangana", venue: "Venue to be announced", date: "Sunday, May 23, 2027", dateISO: "2027-05-23T05:30:00+05:30", flagOff: "5:30 AM", color: "from-amber-500 to-orange-500", accent: "cream" as const },
  { id: "pune", name: "Pune", state: "Maharashtra", venue: "Venue to be announced", date: "Sunday, May 23, 2027", dateISO: "2027-05-23T05:30:00+05:30", flagOff: "5:30 AM", color: "from-rose-500 to-pink-600", accent: "magenta" as const },
  { id: "goa", name: "Goa", state: "Goa", venue: "Venue to be announced", date: "Sunday, May 30, 2027", dateISO: "2027-05-30T05:30:00+05:30", flagOff: "5:30 AM", color: "from-violet-500 to-purple-600", accent: "gold" as const },
  { id: "ahmedabad", name: "Ahmedabad", state: "Gujarat", venue: "Venue to be announced", date: "Sunday, May 30, 2027", dateISO: "2027-05-30T05:30:00+05:30", flagOff: "5:30 AM", color: "from-amber-500 to-orange-500", accent: "cream" as const },
];

export type Race = {
  id: string;
  distance: string;
  type: string;
  subtype: string;
  minAge: string;
  fee: string;
  popular?: boolean;
  accent: "magenta" | "gold" | "cream";
};

// Existing entry prices are retained: ₹999, ₹799 and ₹499.
export const RACES: Race[] = [
  { id: "21k", distance: "21.1", type: "Half Marathon", subtype: "Timed Run", minAge: "18 Years", fee: "999", accent: "magenta" },
  { id: "10k", distance: "10", type: "10 KM Run", subtype: "Timed Run", minAge: "16 Years", fee: "799", popular: true, accent: "gold" },
  { id: "5k", distance: "5", type: "5 KM Run", subtype: "Non Timed Run", minAge: "12 Years", fee: "499", accent: "cream" },
];

/**
 * Human-readable race name. The 5K/10K `type` values already contain the
 * distance ("5 KM Run"), so prefixing `distance` again printed "5 KM 5 KM Run".
 * The half marathon's type is just "Half Marathon", so it still needs the
 * distance prefix.
 */
export function raceLabel(race: Race): string {
  return /KM/i.test(race.type) ? race.type : `${race.distance} KM ${race.type}`;
}

export const FAQS = [
  { q: "Who can participate in Infinity Marathon 2027?", a: "Runners can choose from the 21.1K, 10K and 5K races. Age eligibility details will be published in the event rules before registration." },
  { q: "Which cities is Infinity Marathon happening in?", a: "Infinity Marathon 2027 is scheduled across 12 cities in India during May 2027: Vadodara, Chennai, Mumbai, Kolkata, Surat, Delhi, Bengaluru, Jaipur, Hyderabad, Pune, Goa and Ahmedabad." },
  { q: "Is there a virtual run option?", a: "Currently, the event is planned as an in-person running event." },
  { q: "What is included in the registration fee?", a: "Event inclusions will be confirmed in the registration details for each city." },
  { q: "Where and when can I collect my bib?", a: "Bib collection details, including venue and timings, will be shared with registered participants for their selected city." },
  { q: "Is the race timed?", a: "Race timing arrangements will be confirmed in the event details for each distance and city." },
  { q: "How do I register?", a: "Select your city and race distance on the registration page when registration opens." },
  { q: "Is there an age limit?", a: "Age eligibility requirements will be published in the event rules before registration." },
  { q: "Can I transfer my registration?", a: "Registrations are non-transferable. Please contact the organiser on +91 98477 81928 for assistance." },
  { q: "What happens at the event?", a: "Event-day schedules and participant instructions will be shared for each city before race day." },
];
