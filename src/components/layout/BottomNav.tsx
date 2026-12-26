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
      style={{ maxWidth: 430, width: "100%" }}
      className="fixed bottom-0 left-1/2 z-50 w-full max-w-[430px] -translate-x-1/2 border-t border-teal-900/10 bg-white/95 shadow-[0_-8px_30px_rgba(7,48,58,0.08)] backdrop-blur-xl"
    >
      <div style={{ paddingBottom: "env(safe-area-inset-bottom)" }} className="flex items-stretch px-1 pb-[env(safe-area-inset-bottom)]">
        {items.map(({ href, label, icon: Icon, badge }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-1 flex-col items-center gap-0.5 px-1 pb-2 pt-2.5 text-[10px] font-extrabold transition active:scale-95 ${
                active ? "text-brand-dark" : "text-slate-400 hover:text-brand-dark"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-0 h-0.5 w-8 rounded-full transition ${
                  active ? "bg-gradient-to-r from-brand to-mint" : "bg-transparent"
                }`}
              />
              <span className="relative">
                <Icon className="h-5.5 w-5.5" strokeWidth={active ? 2.4 : 2} />
                {badge > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-warm px-1 text-[10px] font-extrabold text-white ring-2 ring-white">
                    {badge}
                  </span>
                )}
              </span>
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
