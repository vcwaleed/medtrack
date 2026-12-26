"use client";

import Link from "next/link";
import {
  Activity, ArrowRight, Baby, BadgeCheck, Bone, Brain, Building2, CalendarClock, Clock,
  Droplet, Eye, FlaskConical, HeartPulse, Home, MapPin, Navigation, Phone, Plus, ScanLine,
  ShoppingCart, Smile, Sparkles, Star, Stethoscope, Syringe, Venus, Waves,
} from "lucide-react";
import type { Branch, Category, Doctor, Treatment } from "@/types";
import { branchNames, categoryHref, doctorsInCategory } from "@/data/mock";
import { formatPkr } from "@/lib/format";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import { DoctorPhoto, FavoriteButton, Rating } from "./shared";
import { t } from "@/i18n";

const treatmentIcons: Record<string, typeof Droplet> = {
  droplet: Droplet, scan: ScanLine, smile: Smile, home: Home,
  activity: Activity, syringe: Syringe, flask: FlaskConical, waves: Waves,
};
const treatmentTints: Record<string, string> = {
  droplet: "from-sky-400 to-cyan-500", scan: "from-violet-400 to-purple-500",
  smile: "from-amber-400 to-orange-400", home: "from-emerald-400 to-teal-500",
  activity: "from-teal-400 to-emerald-500", syringe: "from-rose-400 to-pink-500",
  flask: "from-cyan-400 to-sky-500", waves: "from-indigo-400 to-blue-500",
};
const treatmentSoft: Record<string, string> = {
  droplet: "bg-sky-50", scan: "bg-violet-50", smile: "bg-amber-50",
  home: "bg-emerald-50", activity: "bg-teal-50", syringe: "bg-rose-50",
  flask: "bg-cyan-50", waves: "bg-indigo-50",
};

const categoryIcons: Record<string, typeof HeartPulse> = {
  heart: HeartPulse, sparkles: Sparkles, baby: Baby, venus: Venus,
  bone: Bone, brain: Brain, smile: Smile, eye: Eye,
  stethoscope: Stethoscope, flask: FlaskConical,
};
const categoryTints: Record<string, string> = {
  heart: "bg-rose-50 text-rose-600 ring-rose-100",
  sparkles: "bg-amber-50 text-amber-600 ring-amber-100",
  baby: "bg-sky-50 text-sky-600 ring-sky-100",
  venus: "bg-pink-50 text-pink-600 ring-pink-100",
  bone: "bg-orange-50 text-orange-600 ring-orange-100",
  brain: "bg-violet-50 text-violet-600 ring-violet-100",
  smile: "bg-cyan-50 text-cyan-600 ring-cyan-100",
  eye: "bg-indigo-50 text-indigo-600 ring-indigo-100",
  stethoscope: "bg-teal-50 text-teal-600 ring-teal-100",
  flask: "bg-emerald-50 text-emerald-600 ring-emerald-100",
};

/**
 * Category in capsule (pill) shape.
 * - Default: compact capsule chip for the home horizontal scroll row —
 *   icon in a small tinted circle + category name/count text inside the pill.
 * - `wide`: full-width capsule row for the /categories vertical scroll list —
 *   icon circle left, name + doctor count, arrow right.
 */
export function CategoryTile({ category, wide = false }: { category: Category; wide?: boolean }) {
  const Icon = categoryIcons[category.icon] ?? Stethoscope;
  const count = doctorsInCategory(category).length;
  const tint = categoryTints[category.icon] ?? "bg-teal-50 text-teal-600 ring-teal-100";
  const countLabel =
    count > 0
      ? t(count === 1 ? "common.doctorCountOne" : "common.doctorCountMany", { count })
      : category.tagline;

  if (wide) {
    return (
      <Link
        href={categoryHref(category)}
        style={{ minHeight: 72, borderRadius: 999 }}
        className="card-shadow card-shadow-hover group flex min-h-[4.5rem] items-center gap-3 rounded-full bg-white py-2 pl-2 pr-3 ring-1 ring-teal-900/5 transition active:scale-[0.99]"
      >
        <span style={{ width: 52, height: 52, minWidth: 52, minHeight: 52 }} className={`grid h-[3.25rem] w-[3.25rem] shrink-0 place-items-center rounded-full ring-1 transition-transform group-hover:scale-105 ${tint}`}>
          <Icon className="h-6 w-6" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-extrabold leading-tight tracking-tight text-ink">
            {category.name}
          </span>
          <span className="mt-0.5 block truncate text-[12px] font-medium text-slate-500">
            {count > 0
              ? t("categories.availableLine", { countLabel, tagline: category.tagline })
              : t("categories.taglineLine", { tagline: category.tagline, bookInMinutes: t("categories.bookInMinutes") })}
          </span>
        </span>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface text-brand-dark ring-1 ring-teal-900/5 transition group-hover:bg-mint-soft">
          <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={categoryHref(category)}
      style={{ height: 52, minHeight: 52, borderRadius: 999 }}
      className="card-shadow card-shadow-hover group inline-flex h-[52px] shrink-0 snap-start items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 ring-1 ring-teal-900/5 transition active:scale-[0.97]"
    >
      <span style={{ width: 40, height: 40, minWidth: 40, minHeight: 40 }} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ring-1 transition-transform group-hover:scale-105 ${tint}`}>
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block whitespace-nowrap text-[13.5px] font-extrabold leading-tight tracking-tight text-ink">
          {category.name}
        </span>
        <span className="block whitespace-nowrap text-[11px] font-medium leading-tight text-slate-500">
          {countLabel}
        </span>
      </span>
    </Link>
  );
}

/** Final capsule in the home categories scroll row. "See all" goes
 *  straight to the doctors page, as the user asked. */
export function CategorySeeAllCapsule({ total }: { total: number }) {
  return (
    <Link
      href="/doctors"
      style={{ height: 52, minHeight: 52, borderRadius: 999 }}
      className="group inline-flex h-[52px] shrink-0 snap-start items-center gap-2.5 rounded-full bg-deep py-1.5 pl-4 pr-1.5 text-white shadow-md shadow-deep/25 transition active:scale-[0.97]"
    >
      <span>
        <span className="block whitespace-nowrap text-[13.5px] font-extrabold leading-tight tracking-tight">
          {t("common.seeAll")}
        </span>
        <span className="block whitespace-nowrap text-[11px] font-medium leading-tight text-teal-100/80">
          {t("categories.seeAllCount", { count: total })}
        </span>
      </span>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/15">
        <ArrowRight className="h-5 w-5 text-mint transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export function BranchCard({ branch }: { branch: Branch }) {
  const actionClass =
    "inline-flex flex-1 items-center justify-center gap-1.5 rounded-full text-[12px] font-extrabold transition active:scale-95";
  return (
    <article
      style={{ borderRadius: 22 }}
      className="card-shadow card-shadow-hover relative overflow-hidden rounded-[1.4rem] bg-white ring-1 ring-teal-900/5 transition"
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-mint to-warm" />
      <Link href={`/locations/${branch.slug}`} className="block px-3.5 pb-2.5 pt-3.5 active:opacity-90">
        <div className="flex items-center gap-3">
          <span
            style={{ width: 44, height: 44, minWidth: 44, minHeight: 44, borderRadius: 15 }}
            className="grid shrink-0 place-items-center bg-gradient-to-br from-deep via-deep-2 to-brand text-white shadow-md shadow-brand/30"
          >
            <Building2 className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <h3 className="truncate text-[15px] font-extrabold tracking-tight text-ink">{branch.name}</h3>
              {branch.flagship && (
                <span className="shrink-0 rounded-full bg-warm px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-white">{t("locations.flagship")}</span>
              )}
              {branch.open24x7 && (
                <span className="shrink-0 rounded-full bg-mint-soft px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-brand-dark ring-1 ring-emerald-100">{t("locations.open24x7")}</span>
              )}
            </div>
            <p className="mt-0.5 flex items-center gap-1 truncate text-[12px] text-slate-500">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-brand" />
              <span className="truncate">{branch.area}</span>
            </p>
          </div>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-brand-dark ring-1 ring-teal-900/5">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-semibold text-slate-500">
          <Rating value={branch.rating} reviews={branch.reviews} />
          <span aria-hidden="true">·</span>
          <span>{t("common.distanceKm", { distance: branch.distanceKm })}</span>
          <span aria-hidden="true">·</span>
          <span className={`inline-flex items-center gap-1 font-bold ${branch.isOpen ? "text-emerald-600" : "text-rose-500"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${branch.isOpen ? "bg-emerald-500" : "bg-rose-500"}`} />
            {branch.isOpen ? t("locations.openNow") : t("locations.closed")}
          </span>
          <span className="inline-flex items-center gap-1 font-medium">
            <Clock className="h-3.5 w-3.5" /> {branch.timing}
          </span>
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {branch.services.slice(0, 2).map((service) => (
            <span key={service} className="rounded-full bg-mint-soft px-2 py-0.5 text-[11px] font-bold text-brand-dark ring-1 ring-emerald-100/60">{service}</span>
          ))}
          {branch.services.length > 2 && (
            <span className="rounded-full bg-surface px-2 py-0.5 text-[11px] font-bold text-slate-500 ring-1 ring-teal-900/5">
              {t("common.moreCount", { count: branch.services.length - 2 })}
            </span>
          )}
        </div>
      </Link>
      <div className="flex gap-2 border-t border-dashed border-teal-900/10 px-3.5 py-2.5">
        <a href={`tel:${branch.phone}`} style={{ height: 34, borderRadius: 999 }} className={`${actionClass} bg-surface text-ink ring-1 ring-teal-900/10`}>
          <Phone className="h-3.5 w-3.5 text-brand" /> {t("locations.call")}
        </a>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t("locations.mapsQuery", { address: branch.address }))}`}
          target="_blank"
          rel="noreferrer"
          style={{ height: 34, borderRadius: 999 }}
          className={`${actionClass} bg-surface text-ink ring-1 ring-teal-900/10`}
        >
          <Navigation className="h-3.5 w-3.5 text-brand" /> {t("locations.directions")}
        </a>
        <Link
          href={`/locations/${branch.slug}`}
          style={{ height: 34, borderRadius: 999, background: "linear-gradient(135deg, #059669 0%, #07957f 55%, #056857 100%)" }}
          className={`${actionClass} text-white shadow-md shadow-brand/30`}
        >
          {t("locations.view")}
        </Link>
      </div>
    </article>
  );
}

export function DoctorRow({ doctor }: { doctor: Doctor }) {
  const favorite = useMedTrackStore((s) => s.favoriteDoctorSlugs.includes(doctor.slug));
  const toggleFavorite = useMedTrackStore((s) => s.toggleFavoriteDoctor);
  const availableToday = doctor.nextSlot.toLowerCase().startsWith(t("common.today").toLowerCase());
  return (
    <article style={{ borderRadius: 26 }} className="card-shadow card-shadow-hover relative overflow-hidden rounded-[1.6rem] bg-white ring-1 ring-teal-900/5 transition">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-brand to-mint" />
      <div className="p-4 pl-5">
        <div className="flex items-start gap-3.5">
          <Link href={`/doctors/${doctor.slug}`} aria-label={t("common.viewItem", { name: doctor.name })} className="relative shrink-0">
            <DoctorPhoto photoUrl={doctor.photoUrl} initials={doctor.initials} avatarClass={doctor.avatarClass} name={doctor.name} size={76} className="ring-4 ring-mint-soft" />
            <span aria-hidden="true" className={`absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full ring-2 ring-white ${availableToday ? "bg-emerald-500" : "bg-amber-400"}`} />
          </Link>
          <div className="min-w-0 flex-1 pt-0.5">
            <Link href={`/doctors/${doctor.slug}`} className="flex items-center gap-1 font-extrabold tracking-tight text-ink">
              <span className="truncate">{doctor.name}</span>
              <BadgeCheck className="h-4 w-4 shrink-0 text-brand" />
            </Link>
            <span className="mt-1 inline-block rounded-full bg-mint-soft px-2 py-0.5 text-[11px] font-extrabold text-brand-dark">{doctor.specialty}</span>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] font-semibold text-slate-500">
              <span className="inline-flex items-center gap-1 text-ink">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {doctor.rating.toFixed(1)}
                <span className="font-medium text-slate-400">({doctor.reviews})</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>{t("common.yearsExperience", { years: doctor.experienceYears })}</span>
            </p>
            <p className="mt-0.5 flex items-center gap-1 truncate text-[12px] text-slate-500">
              <MapPin className="h-3.5 w-3.5 shrink-0" /> {branchNames(doctor)}
            </p>
          </div>
          <FavoriteButton active={favorite} label={t(favorite ? "common.removeItem" : "common.saveItem", { name: doctor.name })} onToggle={() => toggleFavorite(doctor.slug)} />
        </div>
        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-dashed border-teal-900/10 pt-3">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-extrabold text-emerald-700 ring-1 ring-emerald-100">
              <CalendarClock className="h-3.5 w-3.5" />
              {availableToday ? t("doctors.availableToday") : doctor.nextSlot}
            </p>
            <p className="mt-1 text-[12px] text-slate-500">
              {t("doctors.fee")} <span className="text-[15px] font-extrabold text-ink">{formatPkr(doctor.feePkr)}</span>
            </p>
          </div>
          <Link href={`/book/${doctor.slug}`} className="shrink-0 rounded-full bg-gradient-to-r from-warm to-orange-400 px-4 py-2 text-[13px] font-extrabold text-white shadow-md shadow-warm/30 transition active:scale-95">
            {t("doctors.bookNow")}
          </Link>
        </div>
      </div>
    </article>
  );
}

export function TreatmentCard({ treatment }: { treatment: Treatment }) {
  const favorite = useMedTrackStore((s) => s.favoriteTreatmentIds.includes(treatment.id));
  const toggleFavorite = useMedTrackStore((s) => s.toggleFavoriteTreatment);
  const inCart = useMedTrackStore((s) => s.cart.find((i) => i.treatmentId === treatment.id)?.qty ?? 0);
  const Icon = treatmentIcons[treatment.icon] ?? Droplet;
  const discount = treatment.originalPricePkr && treatment.originalPricePkr > treatment.pricePkr
    ? Math.round((1 - treatment.pricePkr / treatment.originalPricePkr) * 100) : 0;
  return (
    <article style={{ borderRadius: 26 }} className="card-shadow card-shadow-hover overflow-hidden rounded-[1.6rem] bg-white ring-1 ring-teal-900/5 transition">
      <div className={`flex items-center gap-3 px-4 pb-3 pt-4 ${treatmentSoft[treatment.icon] ?? "bg-teal-50"}`}>
        <span style={{ width: 48, height: 48, minWidth: 48, minHeight: 48 }} className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-md ${treatmentTints[treatment.icon] ?? "from-teal-400 to-emerald-500"}`}>
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-extrabold leading-snug tracking-tight text-ink">{treatment.name}</h3>
          <p className="mt-0.5 flex items-center gap-1 text-[12px] font-semibold text-slate-500">
            <Clock className="h-3.5 w-3.5" /> {treatment.category} · {treatment.turnaround}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <FavoriteButton active={favorite} label={t(favorite ? "common.removeItem" : "common.saveItem", { name: treatment.name })} onToggle={() => toggleFavorite(treatment.id)} />
          {treatment.popular && (
            <span className="rounded-full bg-deep px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white">{t("treatments.popular")}</span>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <p className="min-w-0">
          <span className="text-base font-extrabold text-ink">{formatPkr(treatment.pricePkr)}</span>
          {discount > 0 && (
            <>
              <span className="ml-1.5 text-[12px] font-semibold text-slate-400 line-through">{formatPkr(treatment.originalPricePkr!)}</span>
              <span className="ml-1.5 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[11px] font-extrabold text-emerald-700 ring-1 ring-emerald-100">{t("common.offPercent", { percent: discount })}</span>
            </>
          )}
        </p>
        <Link href={`/treatments/${treatment.id}/add`} className="inline-flex shrink-0 items-center gap-1 rounded-full bg-deep px-3.5 py-2 text-[13px] font-extrabold text-white shadow-md shadow-deep/25 transition active:scale-95">
          {inCart > 0 ? <ShoppingCart className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {inCart > 0 ? t("treatments.inCart", { count: inCart }) : t("treatments.addToCart")}
        </Link>
      </div>
    </article>
  );
}
