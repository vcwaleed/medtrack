export interface Branch {
  slug: string;
  name: string;
  area: string;
  address: string;
  distanceKm: number;
  rating: number;
  reviews: number;
  open24x7: boolean;
  isOpen: boolean;
  timing: string;
  phone: string;
  services: string[];
  flagship?: boolean;
}

export interface Doctor {
  slug: string;
  name: string;
  specialty: string;
  experienceYears: number;
  rating: number;
  reviews: number;
  feePkr: number;
  nextSlot: string;
  branchSlugs: string[];
  initials: string;
  avatarClass: string;
  photoUrl: string;
  about: string;
  availableDays: string[];
}

export interface Category {
  slug: string;
  name: string;
  specialty: string;
  tagline: string;
  icon: string;
  href?: string;
}

export interface Treatment {
  id: string;
  name: string;
  category: string;
  pricePkr: number;
  originalPricePkr?: number;
  turnaround: string;
  icon: string;
  popular?: boolean;
}

export interface CartItem {
  treatmentId: string;
  qty: number;
  /** Chosen on the add-to-cart page; optional for carts saved before it existed. */
  dateLabel?: string;
  timeSlot?: string;
  branchSlug?: string;
  collection?: string;
  patientName?: string;
  phone?: string;
}

export type BookingStatus = "upcoming" | "completed" | "cancelled";

export interface Booking {
  id: string;
  kind: "doctor" | "treatment";
  title: string;
  subtitle: string;
  branchSlug: string;
  doctorSlug?: string;
  dateLabel: string;
  timeSlot: string;
  visitType: string;
  pricePkr: number;
  patientName: string;
  status: BookingStatus;
  reportStatus?: string;
  createdAt: string;
}

export interface PatientProfile {
  name: string;
  phone: string;
  email: string;
  bloodGroup: string;
  city: string;
  age: string;
  gender: string;
}
