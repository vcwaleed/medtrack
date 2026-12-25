"use client";

import { useState } from "react";
import { Building2, CalendarCheck, Home, Stethoscope, User } from "lucide-react";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import { scrollToSection } from "@/lib/format";

const items = [
  { label: "Home", target: "home", Icon: Home },
  { label: "Locations", target: "locations", Icon: Building2 },
  { label: "Doctors", target: "doctors", Icon: Stethoscope },
  { label: "Bookings", target: "bookings", Icon: CalendarCheck },
  { label: "Profile", target: "profile", Icon: User },
];

export function BottomNav() {
  const [active, setActive] = useState("home");
  const bookingsCount = useMedTrackStore((s) => s.bookings.length);

  return (
    <nav
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 lg:hidden"
      aria-label="Mobile"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 rounded-[1.75rem] bg-deep/95 p-1.5 shadow-2xl shadow-deep/40 ring-1 ring-white/10 backdrop-blur-xl">
        {items.map(({ label, target, Icon }) => {
          const isActive = active === target;
          return (
            <button
              key={target}
              onClick={() => {
                setActive(target);
                scrollToSection(target);
              }}
              className={`relative flex flex-col items-center gap-0.5 rounded-3xl py-2 text-[10.5px] font-extrabold transition duration-300 active:scale-95 ${
                isActive ? "bg-white text-deep shadow-md" : "text-teal-50/60 hover:text-white"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <span className="relative">
                <Icon className={`h-5 w-5 ${isActive ? "text-brand" : ""}`} />
                {target === "bookings" && bookingsCount > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-warm px-0.5 text-[10px] font-extrabold text-white ring-2 ring-deep">
                    {bookingsCount}
                  </span>
                )}
              </span>
              {label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
