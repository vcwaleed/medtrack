"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Booking, CartItem, PatientProfile } from "@/types";

interface MedTrackState {
  favoriteDoctorSlugs: string[];
  favoriteTreatmentIds: string[];
  cart: CartItem[];
  bookings: Booking[];
  profile: PatientProfile;
  searchQuery: string;
  toast: string | null;
  toggleFavoriteDoctor: (slug: string) => void;
  toggleFavoriteTreatment: (id: string) => void;
  addToCart: (
    treatmentId: string,
    name: string,
    options?: { qty?: number; dateLabel?: string; timeSlot?: string; branchSlug?: string; collection?: string },
  ) => void;
  setCartQty: (treatmentId: string, qty: number) => void;
  removeFromCart: (treatmentId: string) => void;
  clearCart: () => void;
  addBookings: (bookings: Booking[], toast: string) => void;
  cancelBooking: (id: string) => void;
  updateProfile: (profile: PatientProfile) => void;
  setSearchQuery: (query: string) => void;
  showToast: (message: string) => void;
  clearToast: () => void;
}

const toggle = (list: string[], id: string) =>
  list.includes(id) ? list.filter((item) => item !== id) : [...list, id];

export const useMedTrackStore = create<MedTrackState>()(
  persist(
    (set) => ({
      favoriteDoctorSlugs: [],
      favoriteTreatmentIds: ["cbc", "home-sample"],
      cart: [],
      bookings: [],
      profile: {
        name: "Ahmed Raza",
        phone: "0300 1234567",
        email: "ahmed.raza@example.com",
        bloodGroup: "O+",
        city: "Lahore",
        age: "32",
        gender: "Male",
      },
      searchQuery: "",
      toast: null,
      toggleFavoriteDoctor: (slug) =>
        set((s) => ({ favoriteDoctorSlugs: toggle(s.favoriteDoctorSlugs, slug) })),
      toggleFavoriteTreatment: (id) =>
        set((s) => ({ favoriteTreatmentIds: toggle(s.favoriteTreatmentIds, id) })),
      addToCart: (treatmentId, name, options) =>
        set((s) => {
          const qty = options?.qty ?? 1;
          const existing = s.cart.find((i) => i.treatmentId === treatmentId);
          return {
            cart: existing
              ? s.cart.map((i) =>
                  i.treatmentId === treatmentId
                    ? { ...i, qty: i.qty + qty, dateLabel: options?.dateLabel ?? i.dateLabel, timeSlot: options?.timeSlot ?? i.timeSlot, branchSlug: options?.branchSlug ?? i.branchSlug, collection: options?.collection ?? i.collection }
                    : i,
                )
              : [...s.cart, { treatmentId, qty, dateLabel: options?.dateLabel, timeSlot: options?.timeSlot, branchSlug: options?.branchSlug, collection: options?.collection }],
            toast: `${name} added to cart`,
          };
        }),
      setCartQty: (treatmentId, qty) =>
        set((s) => ({
          cart:
            qty <= 0
              ? s.cart.filter((i) => i.treatmentId !== treatmentId)
              : s.cart.map((i) => (i.treatmentId === treatmentId ? { ...i, qty } : i)),
        })),
      removeFromCart: (treatmentId) =>
        set((s) => ({ cart: s.cart.filter((i) => i.treatmentId !== treatmentId) })),
      clearCart: () => set({ cart: [] }),
      addBookings: (bookings, toast) =>
        set((s) => ({ bookings: [...bookings, ...s.bookings], toast })),
      cancelBooking: (id) =>
        set((s) => ({
          bookings: s.bookings.map((b) => (b.id === id ? { ...b, status: "cancelled" as const } : b)),
          toast: "Appointment cancelled",
        })),
      updateProfile: (profile) => set({ profile, toast: "Profile saved" }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      showToast: (toast) => set({ toast }),
      clearToast: () => set({ toast: null }),
    }),
    {
      name: "medtrack-store-v4",
      partialize: (s) => ({
        favoriteDoctorSlugs: s.favoriteDoctorSlugs,
        favoriteTreatmentIds: s.favoriteTreatmentIds,
        cart: s.cart,
        bookings: s.bookings,
        profile: s.profile,
      }),
      skipHydration: true,
    },
  ),
);

export const useCartCount = () =>
  useMedTrackStore((s) => s.cart.reduce((sum, i) => sum + i.qty, 0));
export const useUpcomingCount = () =>
  useMedTrackStore((s) => s.bookings.filter((b) => b.status === "upcoming").length);
