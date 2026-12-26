import type { Booking, Branch, Category, Doctor, Treatment } from "@/types";

export const hospital = {
  name: "MedTrack Hospital",
  city: "Lahore",
  tagline: "One hospital, four branches across Lahore",
};

export const heroPhotoUrl =
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&h=400&q=80";

export const branches: Branch[] = [
  { slug: "dha-lahore", name: "DHA Lahore", area: "DHA Phase 5", address: "Sector C, DHA Phase 5, Lahore", distanceKm: 1.8, rating: 4.9, reviews: 2840, open24x7: true, isOpen: true, timing: "Open 24 hours", phone: "042-35770001", services: ["Emergency", "OPD", "Lab", "MRI", "Pharmacy", "ICU"], flagship: true },
  { slug: "gulberg-lahore", name: "Gulberg Lahore", area: "Main Boulevard, Gulberg III", address: "Main Boulevard, Gulberg III, Lahore", distanceKm: 3.2, rating: 4.8, reviews: 1935, open24x7: true, isOpen: true, timing: "Open 24 hours", phone: "042-35770002", services: ["Emergency", "OPD", "Lab", "Ultrasound", "Pharmacy"] },
  { slug: "johar-town-lahore", name: "Johar Town Lahore", area: "Khokhar Chowk, Johar Town", address: "Khokhar Chowk, Johar Town, Lahore", distanceKm: 4.6, rating: 4.7, reviews: 1248, open24x7: false, isOpen: true, timing: "8:00 AM – 11:00 PM", phone: "042-35770003", services: ["OPD", "Lab", "X-Ray", "Dental", "Physiotherapy"] },
  { slug: "bahria-town-lahore", name: "Bahria Town Lahore", area: "Sector C, Bahria Town", address: "Sector C Commercial, Bahria Town, Lahore", distanceKm: 7.9, rating: 4.8, reviews: 986, open24x7: false, isOpen: true, timing: "8:00 AM – 10:00 PM", phone: "042-35770004", services: ["OPD", "Lab", "Home Sample", "Vaccination", "Pharmacy"] },
];

export const doctors: Doctor[] = [
  { slug: "dr-ayesha-khan", name: "Dr. Ayesha Khan", specialty: "Cardiologist", experienceYears: 14, rating: 4.9, reviews: 612, feePkr: 3500, nextSlot: "Today, 4:30 PM", branchSlugs: ["dha-lahore", "bahria-town-lahore"], initials: "AK", avatarClass: "bg-teal-100 text-teal-800", photoUrl: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&h=400&q=80", about: "Consultant cardiologist specialising in preventive heart care, hypertension and echocardiography. Known for clear, unhurried consultations.", availableDays: ["Mon", "Tue", "Wed", "Thu", "Sat"] },
  { slug: "dr-bilal-ahmed", name: "Dr. Bilal Ahmed", specialty: "General Physician", experienceYears: 11, rating: 4.8, reviews: 498, feePkr: 2000, nextSlot: "Today, 6:00 PM", branchSlugs: ["gulberg-lahore", "bahria-town-lahore"], initials: "BA", avatarClass: "bg-sky-100 text-sky-800", photoUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&h=400&q=80", about: "General physician for everyday illness, diabetes and blood-pressure management, with a focus on practical lifestyle plans.", availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] },
  { slug: "dr-fatima-noor", name: "Dr. Fatima Noor", specialty: "Dermatologist", experienceYears: 9, rating: 4.9, reviews: 731, feePkr: 3000, nextSlot: "Tomorrow, 11:00 AM", branchSlugs: ["dha-lahore", "johar-town-lahore"], initials: "FN", avatarClass: "bg-rose-100 text-rose-800", photoUrl: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=400&h=400&q=80", about: "Dermatologist treating acne, eczema, hair fall and pigmentation with evidence-based skin care routines.", availableDays: ["Mon", "Wed", "Fri", "Sat"] },
  { slug: "dr-omar-farooq", name: "Dr. Omar Farooq", specialty: "Orthopedic Surgeon", experienceYears: 17, rating: 4.7, reviews: 389, feePkr: 4000, nextSlot: "Today, 7:30 PM", branchSlugs: ["dha-lahore", "gulberg-lahore"], initials: "OF", avatarClass: "bg-amber-100 text-amber-800", photoUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&h=400&q=80", about: "Orthopedic surgeon for joint pain, sports injuries and fracture care, from physiotherapy-first plans to surgery when needed.", availableDays: ["Tue", "Thu", "Sat"] },
  { slug: "dr-hira-shahid", name: "Dr. Hira Shahid", specialty: "Gynecologist", experienceYears: 12, rating: 4.9, reviews: 845, feePkr: 3200, nextSlot: "Tomorrow, 2:00 PM", branchSlugs: ["gulberg-lahore", "dha-lahore"], initials: "HS", avatarClass: "bg-violet-100 text-violet-800", photoUrl: "https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&w=400&h=400&q=80", about: "Gynecologist providing antenatal care, ultrasound guidance and women's health consultations in a comfortable setting.", availableDays: ["Mon", "Tue", "Thu", "Fri"] },
  { slug: "dr-usman-tariq", name: "Dr. Usman Tariq", specialty: "Pediatrician", experienceYears: 10, rating: 4.8, reviews: 456, feePkr: 2500, nextSlot: "Today, 5:15 PM", branchSlugs: ["johar-town-lahore", "bahria-town-lahore"], initials: "UT", avatarClass: "bg-emerald-100 text-emerald-800", photoUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&h=400&q=80", about: "Pediatrician for newborn care, vaccination schedules and childhood illness, loved by parents for patient explanations.", availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] },
  { slug: "dr-sana-iqbal", name: "Dr. Sana Iqbal", specialty: "Neurologist", experienceYears: 13, rating: 4.8, reviews: 402, feePkr: 3800, nextSlot: "Today, 5:45 PM", branchSlugs: ["dha-lahore", "gulberg-lahore"], initials: "SI", avatarClass: "bg-indigo-100 text-indigo-800", photoUrl: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=400&h=400&q=80", about: "Neurologist treating migraine, epilepsy, stroke follow-up and nerve pain with careful, detailed assessments.", availableDays: ["Mon", "Wed", "Thu", "Sat"] },
  { slug: "dr-ali-hassan", name: "Dr. Ali Hassan", specialty: "Dental Surgeon", experienceYears: 8, rating: 4.9, reviews: 527, feePkr: 2200, nextSlot: "Today, 3:30 PM", branchSlugs: ["johar-town-lahore", "dha-lahore"], initials: "AH", avatarClass: "bg-cyan-100 text-cyan-800", photoUrl: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=400&h=400&q=80", about: "Dental surgeon for painless root canals, crowns, implants and complete family dental care.", availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] },
  { slug: "dr-mariam-aslam", name: "Dr. Mariam Aslam", specialty: "Ophthalmologist", experienceYears: 15, rating: 4.9, reviews: 468, feePkr: 3000, nextSlot: "Tomorrow, 10:00 AM", branchSlugs: ["gulberg-lahore", "bahria-town-lahore"], initials: "MA", avatarClass: "bg-sky-100 text-sky-800", photoUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&h=400&q=80", about: "Eye specialist for cataract, LASIK assessment, diabetic eye screening and children's vision care.", availableDays: ["Tue", "Wed", "Fri", "Sat"] },
];

export const treatments: Treatment[] = [
  { id: "cbc", name: "Complete Blood Count (CBC)", category: "Blood Test", pricePkr: 900, originalPricePkr: 1200, turnaround: "Reports in 6 hrs", icon: "droplet", popular: true },
  { id: "home-sample", name: "Home Sample Collection", category: "At Home", pricePkr: 500, originalPricePkr: 700, turnaround: "Pickup in 2 hrs", icon: "home", popular: true },
  { id: "mri", name: "MRI Scan", category: "Imaging", pricePkr: 18000, originalPricePkr: 22000, turnaround: "Reports in 24 hrs", icon: "scan", popular: true },
  { id: "dental", name: "Dental Checkup", category: "Dental", pricePkr: 2500, originalPricePkr: 3500, turnaround: "Same-day slot", icon: "smile" },
  { id: "physio", name: "Physiotherapy Session", category: "Therapy", pricePkr: 3000, originalPricePkr: 4000, turnaround: "Same-day slot", icon: "activity" },
  { id: "vaccination", name: "Vaccination", category: "Preventive", pricePkr: 4500, originalPricePkr: 5500, turnaround: "Walk-in available", icon: "syringe" },
  { id: "hba1c", name: "HbA1c (Diabetes Test)", category: "Blood Test", pricePkr: 1600, originalPricePkr: 2200, turnaround: "Reports in 8 hrs", icon: "flask" },
  { id: "ultrasound", name: "Ultrasound Abdomen", category: "Imaging", pricePkr: 4500, originalPricePkr: 6000, turnaround: "Reports in 4 hrs", icon: "waves" },
];

export const categories: Category[] = [
  { slug: "cardiology", name: "Cardiology", specialty: "Cardiologist", tagline: "Heart care & ECG", icon: "heart" },
  { slug: "dermatology", name: "Dermatology", specialty: "Dermatologist", tagline: "Skin, hair & acne", icon: "sparkles" },
  { slug: "pediatrics", name: "Pediatrics", specialty: "Pediatrician", tagline: "Children & newborns", icon: "baby" },
  { slug: "gynecology", name: "Gynecology", specialty: "Gynecologist", tagline: "Women's health", icon: "venus" },
  { slug: "orthopedics", name: "Orthopedics", specialty: "Orthopedic Surgeon", tagline: "Bones & joints", icon: "bone" },
  { slug: "neurology", name: "Neurology", specialty: "Neurologist", tagline: "Brain & nerves", icon: "brain" },
  { slug: "dental", name: "Dental", specialty: "Dental Surgeon", tagline: "Teeth & gums", icon: "smile" },
  { slug: "eye-care", name: "Eye Care", specialty: "Ophthalmologist", tagline: "Vision & cataract", icon: "eye" },
  { slug: "general-physician", name: "General Physician", specialty: "General Physician", tagline: "Everyday illness", icon: "stethoscope" },
  { slug: "lab-tests", name: "Lab Tests", specialty: "", tagline: "Reports in hours", icon: "flask", href: "/treatments?selected=lab-tests" },
];

export const categoryHref = (category: Category) =>
  category.href ?? `/doctors?specialty=${encodeURIComponent(category.specialty)}`;
export const doctorsInCategory = (category: Category) =>
  category.specialty ? doctors.filter((d) => d.specialty === category.specialty) : [];

export const timeSlots = ["9:00 AM", "10:30 AM", "12:00 PM", "2:00 PM", "4:30 PM", "6:00 PM", "7:30 PM", "8:45 PM"];

export const pastTreatments: Booking[] = [
  { id: "past-1", kind: "treatment", title: "Complete Blood Count (CBC)", subtitle: "Blood Test · DHA Lahore", branchSlug: "dha-lahore", dateLabel: "Sat, 20 Dec 2026", timeSlot: "10:30 AM", visitType: "Visit Lab", pricePkr: 900, patientName: "Ahmed Raza", status: "completed", reportStatus: "Report ready", createdAt: "2026-12-20T10:30:00" },
  { id: "past-2", kind: "doctor", title: "Dr. Bilal Ahmed", subtitle: "General Physician · Gulberg Lahore", branchSlug: "gulberg-lahore", doctorSlug: "dr-bilal-ahmed", dateLabel: "Tue, 16 Dec 2026", timeSlot: "6:00 PM", visitType: "In-Person", pricePkr: 2000, patientName: "Ahmed Raza", status: "completed", reportStatus: "Prescription saved", createdAt: "2026-12-16T18:00:00" },
  { id: "past-3", kind: "treatment", title: "HbA1c (Diabetes Test)", subtitle: "Blood Test · DHA Lahore", branchSlug: "dha-lahore", dateLabel: "Fri, 5 Dec 2026", timeSlot: "9:00 AM", visitType: "Home Collection", pricePkr: 1600, patientName: "Ahmed Raza", status: "completed", reportStatus: "Report ready", createdAt: "2026-12-05T09:00:00" },
];

export const getBranch = (slug: string) => branches.find((b) => b.slug === slug);
export const getDoctor = (slug: string) => doctors.find((d) => d.slug === slug);
export const getTreatment = (id: string) => treatments.find((t) => t.id === id);
export const doctorsByBranch = (slug: string) => doctors.filter((d) => d.branchSlugs.includes(slug));
export const branchNames = (doctor: Doctor) => doctor.branchSlugs.map((s) => getBranch(s)?.name ?? s).join(" · ");
