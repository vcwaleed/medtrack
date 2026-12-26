"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck2, Home, MapPin, ShoppingCart, UserRound } from "lucide-react";
import { useCartCount, useUpcomingCount } from "@/store/useMedTrackStore";

export function BottomNav() {
  const pathname = usePathname();
  const cartCount = useCartCount();
  const upcomingCount = useUpcomingCount();
  const items = [
    { href: "/", label: "Home", icon: Home, badge: 0 },
    { href: "/locations", label: "Locations", icon: MapPin, badge: 0 },
    { href: "/cart", label: "Cart", icon: ShoppingCart, badge: cartCount },
    { href: "/appointments", label: "Bookings", icon: CalendarCheck2, badge: upcomingCount },
    { href: "/profile", label: "Profile", icon: UserRound, badge: 0 },
  ];
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <nav
      aria-label="Main"
      className="fixed bottom-3 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-[406px] -translate-x-1/2"
    >
      <div className="flex items-stretch justify-between gap-1 rounded-[1.75rem] bg-deep/95 p-1.5 shadow-2xl shadow-deep/40 ring-1 ring-white/10 backdrop-blur">
        {items.map(({ href, label, icon: Icon, badge }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-1 flex-col items-center gap-0.5 rounded-[1.35rem] px-1 py-2 text-[10px] font-extrabold transition active:scale-95 ${
                active ? "bg-white text-deep" : "text-teal-100/70 hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" />
              {label}
              {badge > 0 && (
                <span className="absolute right-2 top-1 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-warm px-1 text-[10px] font-extrabold text-white">
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
