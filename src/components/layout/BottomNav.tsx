"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarCheck2, Home, MapPin, ShoppingCart, Stethoscope, UserRound,
} from "lucide-react";
import { useCartCount, useUpcomingCount } from "@/store/useMedTrackStore";
import { t } from "@/i18n";

/**
 * Main navigation — second row inside the sticky header.
 * (This file used to hold the fixed bottom bar; the user asked for
 * everything in the header and no below footer, so it moved up.)
 */
export function HeaderNav() {
  const pathname = usePathname();
  const cartCount = useCartCount();
  const upcomingCount = useUpcomingCount();
  const items = [
    { href: "/", label: t("nav.home"), icon: Home, badge: 0 },
    { href: "/locations", label: t("nav.locations"), icon: MapPin, badge: 0 },
    { href: "/doctors", label: t("nav.doctors"), icon: Stethoscope, badge: 0 },
    { href: "/cart", label: t("nav.cart"), icon: ShoppingCart, badge: cartCount },
    { href: "/appointments", label: t("nav.bookings"), icon: CalendarCheck2, badge: upcomingCount },
    { href: "/profile", label: t("nav.profile"), icon: UserRound, badge: 0 },
  ];
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <nav aria-label={t("nav.mainLabel")} className="border-t border-teal-900/5 px-2 pb-2 pt-1.5">
      <div className="flex items-stretch">
        {items.map(({ href, label, icon: Icon, badge }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              style={{ height: 50 }}
              className={`relative flex h-[50px] flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl px-0.5 text-[10px] font-extrabold transition active:scale-95 ${
                active
                  ? "bg-mint-soft text-brand-dark"
                  : "text-slate-400 hover:text-brand-dark"
              }`}
            >
              <span className="relative">
                <Icon style={{ width: 20, height: 20 }} className="h-5 w-5" strokeWidth={active ? 2.4 : 2} />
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
