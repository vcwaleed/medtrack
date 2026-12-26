"use client";

import Link from "next/link";
import { Bell, HeartPulse, MapPin } from "lucide-react";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import { HeaderNav } from "@/components/layout/BottomNav";
import { t } from "@/i18n";

export function Header() {
  const showToast = useMedTrackStore((s) => s.showToast);
  return (
    <header className="sticky top-0 z-40 bg-surface/85 backdrop-blur-xl">
      <div className="flex items-center gap-1.5 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand to-mint text-white shadow-md shadow-brand/30">
            <HeartPulse className="h-5.5 w-5.5" />
          </span>
          <span className="leading-none">
            <span className="block text-[17px] font-extrabold tracking-tight text-ink">
              {t("common.brandFirst")}
              <span className="text-brand">{t("common.brandSecond")}</span>
            </span>
            <span className="mt-0.5 block text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">
              {t("common.hospital")}
            </span>
          </span>
        </Link>
        <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-mint-soft px-2.5 py-1.5 text-[12px] font-extrabold text-brand-dark">
          <MapPin className="h-3.5 w-3.5" /> {t("common.city")}
        </span>
        <button
          onClick={() => showToast(t("header.noNotifications"))}
          aria-label={t("header.notifications")}
          className="relative grid h-9.5 w-9.5 place-items-center rounded-full bg-white text-ink ring-1 ring-teal-900/10 transition active:scale-90"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-warm" />
        </button>
      </div>
      <HeaderNav />
    </header>
  );
}
