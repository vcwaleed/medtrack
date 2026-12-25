"use client";

import { Bell, ChevronDown, HeartPulse, MapPin } from "lucide-react";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import { scrollToSection } from "@/lib/format";

const navItems = [
  { label: "Home", target: "home" },
  { label: "Locations", target: "locations" },
  { label: "Doctors", target: "doctors" },
  { label: "Lab Tests", target: "services" },
  { label: "Bookings", target: "bookings" },
];

export function Header() {
  const showToast = useMedTrackStore((s) => s.showToast);
  const bookingsCount = useMedTrackStore((s) => s.bookings.length);

  return (
    <header className="sticky top-0 z-40 border-b border-teal-900/5 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
        <button
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-2.5 text-left"
          aria-label="MedTrack home"
        >
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand to-deep text-white shadow-md shadow-brand/30">
            <HeartPulse className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-ink">
              Med<span className="text-brand">Track</span>
            </span>
            <span className="hidden text-[11px] font-semibold text-slate-400 sm:block">
              Doctors &amp; lab tests
            </span>
          </span>
        </button>

        <button
          onClick={() => scrollToSection("locations")}
          className="ml-2 hidden items-center gap-1.5 rounded-full bg-mint-soft px-3 py-1.5 text-xs font-extrabold text-brand-dark transition hover:bg-teal-100 md:flex"
        >
          <MapPin className="h-3.5 w-3.5 text-brand" />
          Islamabad
          <ChevronDown className="h-3.5 w-3.5 opacity-60" />
        </button>

        <nav
          className="ml-auto hidden items-center gap-1 rounded-full bg-surface p-1 ring-1 ring-teal-900/5 lg:flex"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <button
              key={item.target}
              onClick={() => scrollToSection(item.target)}
              className="relative rounded-full px-3.5 py-2 text-sm font-bold text-slate-500 transition hover:bg-white hover:text-deep hover:shadow-sm"
            >
              {item.label}
              {item.target === "bookings" && bookingsCount > 0 && (
                <span className="ml-1.5 inline-grid h-5 min-w-5 place-items-center rounded-full bg-warm px-1 text-[11px] font-extrabold text-white">
                  {bookingsCount}
                </span>
              )}
            </button>
          ))}
        </nav>

        <button
          onClick={() => showToast("No new notifications. Your booking updates will appear here.")}
          className="relative ml-auto grid h-10 w-10 place-items-center rounded-full bg-surface text-slate-600 ring-1 ring-teal-900/5 transition hover:bg-mint-soft hover:text-brand-dark active:scale-95 lg:ml-2"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-warm ring-2 ring-white" />
        </button>

        <button
          onClick={() => scrollToSection("doctors")}
          className="hidden rounded-full bg-deep px-5 py-2.5 text-sm font-extrabold text-white shadow-md shadow-deep/25 transition hover:bg-brand active:scale-[0.97] md:block"
        >
          Book Appointment
        </button>
      </div>
    </header>
  );
}
