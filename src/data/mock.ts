import type { Booking, Branch, Category, Doctor, Treatment } from "@/types";
import { translations } from "@/i18n";

/**
 * Mock data structure only — every visible word (names, taglines,
 * specialties, services, timings…) comes from `src/i18n/en.json`
 * under `data.*`, keyed by slug/id, so the site text can be edited
 * or translated in one place.
 */
const text = translations.data;

export const hospital = {
  name: text.hospital.name,
  city: text.hospital.city,
  tagline: text.hospital.tagline,
};

export const heroPhotoUrl =
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&h=400&q=80";

const branchBase = [
  { slug: "dha-lahore", distanceKm: 1.8, rating: 4.9, reviews: 2840, open24x7: true, isOpen: true, phone: "042-35770001", flagship: true },
  { slug: "gulberg-lahore", distanceKm: 3.2, rating: 4.8, reviews: 1935, open24x7: true, isOpen: true, phone: "042-35770002" },
  { slug: "johar-town-lahore", distanceKm: 4.6, rating: 4.7, reviews: 1248, open24x7: false, isOpen: true, phone: "042-35770003" },
  { slug: "bahria-town-lahore", distanceKm: 7.9, rating: 4.8, reviews: 986, open24x7: false, isOpen: true, phone: "042-35770004" },
] as const;

export const branches: Branch[] = branchBase.map((b) => ({
  ...b,
  ...text.branches[b.slug],
}));

const doctorBase = [
  { slug: "dr-ayesha-khan", experienceYears: 14, rating: 4.9, reviews: 612, feePkr: 3500, branchSlugs: ["dha-lahore", "bahria-town-lahore"], initials: "AK", avatarClass: "bg-teal-100 text-teal-800", photoUrl: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&h=400&q=80", availableDays: ["Mon", "Tue", "Wed", "Thu", "Sat"] },
  { slug: "dr-bilal-ahmed", experienceYears: 11, rating: 4.8, reviews: 498, feePkr: 2000, branchSlugs: ["gulberg-lahore", "bahria-town-lahore"], initials: "BA", avatarClass: "bg-sky-100 text-sky-800", photoUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&h=400&q=80", availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] },
  { slug: "dr-fatima-noor", experienceYears: 9, rating: 4.9, reviews: 731, feePkr: 3000, branchSlugs: ["dha-lahore", "johar-town-lahore"], initials: "FN", avatarClass: "bg-rose-100 text-rose-800", photoUrl: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=400&h=400&q=80", availableDays: ["Mon", "Wed", "Fri", "Sat"] },
  { slug: "dr-omar-farooq", experienceYears: 17, rating: 4.7, reviews: 389, feePkr: 4000, branchSlugs: ["dha-lahore", "gulberg-lahore"], initials: "OF", avatarClass: "bg-amber-100 text-amber-800", photoUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&h=400&q=80", availableDays: ["Tue", "Thu", "Sat"] },
  { slug: "dr-hira-shahid", experienceYears: 12, rating: 4.9, reviews: 845, feePkr: 3200, branchSlugs: ["gulberg-lahore", "dha-lahore"], initials: "HS", avatarClass: "bg-violet-100 text-violet-800", photoUrl: "https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&w=400&h=400&q=80", availableDays: ["Mon", "Tue", "Thu", "Fri"] },
  { slug: "dr-usman-tariq", experienceYears: 10, rating: 4.8, reviews: 456, feePkr: 2500, branchSlugs: ["johar-town-lahore", "bahria-town-lahore"], initials: "UT", avatarClass: "bg-emerald-100 text-emerald-800", photoUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&h=400&q=80", availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] },
  { slug: "dr-sana-iqbal", experienceYears: 13, rating: 4.8, reviews: 402, feePkr: 3800, branchSlugs: ["dha-lahore", "gulberg-lahore"], initials: "SI", avatarClass: "bg-indigo-100 text-indigo-800", photoUrl: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=400&h=400&q=80", availableDays: ["Mon", "Wed", "Thu", "Sat"] },
  { slug: "dr-ali-hassan", experienceYears: 8, rating: 4.9, reviews: 527, feePkr: 2200, branchSlugs: ["johar-town-lahore", "dha-lahore"], initials: "AH", avatarClass: "bg-cyan-100 text-cyan-800", photoUrl: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=400&h=400&q=80", availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] },
  { slug: "dr-mariam-aslam", experienceYears: 15, rating: 4.9, reviews: 468, feePkr: 3000, branchSlugs: ["gulberg-lahore", "bahria-town-lahore"], initials: "MA", avatarClass: "bg-sky-100 text-sky-800", photoUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&h=400&q=80", availableDays: ["Tue", "Wed", "Fri", "Sat"] },
] as const;

export const doctors: Doctor[] = doctorBase.map((d) => ({
  ...d,
  branchSlugs: [...d.branchSlugs],
  availableDays: [...d.availableDays],
  ...text.doctors[d.slug],
}));

const treatmentBase = [
  { id: "cbc", pricePkr: 900, originalPricePkr: 1200, icon: "droplet", popular: true },
  { id: "home-sample", pricePkr: 500, originalPricePkr: 700, icon: "home", popular: true },
  { id: "mri", pricePkr: 18000, originalPricePkr: 22000, icon: "scan", popular: true },
  { id: "dental", pricePkr: 2500, originalPricePkr: 3500, icon: "smile" },
  { id: "physio", pricePkr: 3000, originalPricePkr: 4000, icon: "activity" },
  { id: "vaccination", pricePkr: 4500, originalPricePkr: 5500, icon: "syringe" },
  { id: "hba1c", pricePkr: 1600, originalPricePkr: 2200, icon: "flask" },
  { id: "ultrasound", pricePkr: 4500, originalPricePkr: 6000, icon: "waves" },
] as const;

export const treatments: Treatment[] = treatmentBase.map((t) => ({
  ...t,
  ...text.treatments[t.id],
}));

const categoryBase = [
  { slug: "cardiology", icon: "heart" },
  { slug: "dermatology", icon: "sparkles" },
  { slug: "pediatrics", icon: "baby" },
  { slug: "gynecology", icon: "venus" },
  { slug: "orthopedics", icon: "bone" },
  { slug: "neurology", icon: "brain" },
  { slug: "dental", icon: "smile" },
  { slug: "eye-care", icon: "eye" },
  { slug: "general-physician", icon: "stethoscope" },
  { slug: "lab-tests", icon: "flask", href: "/treatments?selected=lab-tests" },
] as const;

export const categories: Category[] = categoryBase.map((c) => ({
  ...c,
  ...text.categories[c.slug],
}));

export const categoryHref = (category: Category) =>
  category.href ?? `/doctors?specialty=${encodeURIComponent(category.specialty)}`;
export const doctorsInCategory = (category: Category) =>
  category.specialty ? doctors.filter((d) => d.specialty === category.specialty) : [];

export const timeSlots = ["9:00 AM", "10:30 AM", "12:00 PM", "2:00 PM", "4:30 PM", "6:00 PM", "7:30 PM", "8:45 PM"];

const pastBase = [
  { id: "past-1", kind: "treatment", branchSlug: "dha-lahore", timeSlot: "10:30 AM", pricePkr: 900, patientName: "Ahmed Raza", status: "completed", createdAt: "2026-12-20T10:30:00" },
  { id: "past-2", kind: "doctor", branchSlug: "gulberg-lahore", doctorSlug: "dr-bilal-ahmed", timeSlot: "6:00 PM", pricePkr: 2000, patientName: "Ahmed Raza", status: "completed", createdAt: "2026-12-16T18:00:00" },
  { id: "past-3", kind: "treatment", branchSlug: "dha-lahore", timeSlot: "9:00 AM", pricePkr: 1600, patientName: "Ahmed Raza", status: "completed", createdAt: "2026-12-05T09:00:00" },
] as const;

export const pastTreatments: Booking[] = pastBase.map((p) => ({
  ...p,
  ...text.pastTreatments[p.id],
}));

export const getBranch = (slug: string) => branches.find((b) => b.slug === slug);
export const getDoctor = (slug: string) => doctors.find((d) => d.slug === slug);
export const getTreatment = (id: string) => treatments.find((t) => t.id === id);
export const doctorsByBranch = (slug: string) => doctors.filter((d) => d.branchSlugs.includes(slug));
export const branchNames = (doctor: Doctor) => doctor.branchSlugs.map((s) => getBranch(s)?.name ?? s).join(" · ");
