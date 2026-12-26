"use client";

import Link from "next/link";
import { Bell, HeartPulse, MapPin, ShoppingCart } from "lucide-react";
import { useCartCount, useMedTrackStore } from "@/store/useMedTrackStore";

export function Header() {
  const cartCount = useCartCount();
  const showToast = useMedTrackStore((s) => s.showToast);
  const profileName = useMedTrackStore((s) => s.profile.name);
  const initials =
    profileName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "MT";
  return (
    <header className="sticky top-0 z-40 bg-surface/85 backdrop-blur-xl">
      <div className="flex items-center gap-1.5 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand to-mint text-white shadow-md shadow-brand/30">
            <HeartPulse className="h-5.5 w-5.5" />
          </span>
          <span className="leading-none">
            <span className="block text-[17px] font-extrabold tracking-tight text-ink">
              Med<span className="text-brand">Track</span>
            </span>
            <span className="mt-0.5 block text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">
              Hospital
            </span>
          </span>
        </Link>
        <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-mint-soft px-2.5 py-1.5 text-[12px] font-extrabold text-brand-dark">
          <MapPin className="h-3.5 w-3.5" /> Lahore
        </span>
        <Link
          href="/cart"
          aria-label="Open cart"
          className="relative grid h-9.5 w-9.5 place-items-center rounded-full bg-white text-ink ring-1 ring-teal-900/10 transition active:scale-90"
        >
          <ShoppingCart className="h-5 w-5" />
          {cartCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-warm px-1 text-[11px] font-extrabold text-white">
              {cartCount}
            </span>
          )}
        </Link>
        <button
          onClick={() => showToast("No new notifications. Your appointments will appear here.")}
          aria-label="Notifications"
          className="relative grid h-9.5 w-9.5 place-items-center rounded-full bg-white text-ink ring-1 ring-teal-900/10 transition active:scale-90"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-warm" />
        </button>
        <Link
          href="/profile"
          aria-label={`Open profile of ${profileName}`}
          className="grid h-9.5 w-9.5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-deep to-brand text-[13px] font-extrabold text-white shadow-md shadow-brand/30 ring-2 ring-white transition active:scale-90"
        >
          {initials}
        </Link>
      </div>
    </header>
  );
}
