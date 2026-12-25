export type FacilityType = "hospital" | "lab" | "clinic";

export interface Facility {
  id: string;
  name: string;
  type: FacilityType;
  area: string;
  distanceKm: number;
  rating: number;
  reviews: number;
  open24x7: boolean;
  isOpen: boolean;
  timing: string;
  services: string[];
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experienceYears: number;
  rating: number;
  reviews: number;
  feePkr: number;
  nextSlot: string;
  hospital: string;
  initials: string;
  avatarClass: string;
  photoUrl: string;
}

export interface MedicalService {
  id: string;
  name: string;
  category: string;
  pricePkr: number;
  turnaround: string;
  icon: string;
  popular?: boolean;
}

export type BookingKind = "doctor" | "service";

export interface BookingTarget {
  kind: BookingKind;
  id: string;
  title: string;
  subtitle: string;
  pricePkr: number;
}

export interface Booking {
  id: string;
  kind: BookingKind;
  title: string;
  subtitle: string;
  dateLabel: string;
  timeSlot: string;
  visitType: string;
  pricePkr: number;
  createdAt: string;
}
