"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Booking, BookingTarget } from "@/types";

export type LocationFilter = "all" | "hospital" | "lab" | "24x7";

interface MedTrackState {
  // Persisted
  favoriteDoctorIds: string[];
  favoriteServiceIds: string[];
  bookings: Booking[];
  // Session UI state
  searchQuery: string;
  locationFilter: LocationFilter;
  selectedLocationId: string | null;
  bookingTarget: BookingTarget | null;
  toast: string | null;
  toggleFavoriteDoctor: (id: string) => void;
  toggleFavoriteService: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setLocationFilter: (filter: LocationFilter) => void;
  selectLocation: (id: string, name: string) => void;
  openBooking: (target: BookingTarget) => void;
  closeBooking: () => void;
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
  showToast: (message: string) => void;
  clearToast: () => void;
}

const toggle = (list: string[], id: string) =>
  list.includes(id) ? list.filter((item) => item !== id) : [...list, id];

export const useMedTrackStore = create<MedTrackState>()(
  persist(
    (set) => ({
      favoriteDoctorIds: [],
      favoriteServiceIds: ["cbc", "home-sample"],
      bookings: [],
      searchQuery: "",
      locationFilter: "all",
      selectedLocationId: null,
      bookingTarget: null,
      toast: null,
      toggleFavoriteDoctor: (id) =>
        set((s) => ({ favoriteDoctorIds: toggle(s.favoriteDoctorIds, id) })),
      toggleFavoriteService: (id) =>
        set((s) => ({ favoriteServiceIds: toggle(s.favoriteServiceIds, id) })),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setLocationFilter: (locationFilter) => set({ locationFilter }),
      selectLocation: (id, name) =>
        set({ selectedLocationId: id, toast: `${name} selected as your location` }),
      openBooking: (bookingTarget) => set({ bookingTarget }),
      closeBooking: () => set({ bookingTarget: null }),
      addBooking: (booking) =>
        set((s) => ({
          bookings: [booking, ...s.bookings],
          bookingTarget: null,
          toast: `Booked: ${booking.title} — ${booking.dateLabel}, ${booking.timeSlot}`,
        })),
      cancelBooking: (id) =>
        set((s) => ({
          bookings: s.bookings.filter((b) => b.id !== id),
          toast: "Booking cancelled",
        })),
      showToast: (toast) => set({ toast }),
      clearToast: () => set({ toast: null }),
    }),
    {
      name: "medtrack-store",
      partialize: (s) => ({
        favoriteDoctorIds: s.favoriteDoctorIds,
        favoriteServiceIds: s.favoriteServiceIds,
        bookings: s.bookings,
      }),
    },
  ),
);
