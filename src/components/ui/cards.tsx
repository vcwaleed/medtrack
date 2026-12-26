"use client";

import Link from "next/link";
import {
  Activity, BadgeCheck, Building2, CalendarClock, Clock, Droplet, FlaskConical,
  Home, MapPin, Plus, ScanLine, ShoppingCart, Smile, Syringe, Waves,
} from "lucide-react";
import type { Branch, Doctor, Treatment } from "@/types";
import { branchNames } from "@/data/mock";
import { formatPkr } from "@/lib/format";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import { DoctorPhoto, FavoriteButton, Rating } from "./shared";

const treatmentIcons: Record<string, typeof Droplet> = {
  droplet: Droplet, scan: ScanLine, smile: Smile, home: Home,
  activity: Activity, syringe: Syringe, flask: FlaskConical, waves: Waves,
};
const treatmentTints: Record<string, string> = {
  droplet: "bg-sky-100 text-sky-700", scan: "bg-violet-100 text-violet-700",
  smile: "bg-amber-100 text-amber-700", home: "bg-emerald-100 text-emerald-700",
  activity: "bg-teal-100 text-teal-700", syringe: "bg-rose-100 text-rose-700",
  flask: "bg-cyan-100 text-cyan-700", waves: "bg-indigo-100 text-indigo-700",
};

export function BranchCard({ branch }: { branch: Branch }) {
  return (
    <Link
      href={`/locations/${branch.slug}`}
      className="card-shadow card-shadow-hover block rounded-[1.6rem] bg-white p-4 ring-1 ring-teal-900/5 transition active:scale-[0.99]"
    >
      <div className="flex items-start gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-deep to-brand text-white">
          <Building2 className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-extrabold tracking-tight text-ink">
              {branch.name}
            </h3>
            {branch.flagship && (
              <span className="shrink-0 rounded-full bg-warm-soft px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-orange-700">
                Flagship
              </span>
            )}
          </div>
          <p className="mt-0.5 flex items-center gap-1 truncate text-[13px] text-slate-500">
            <MapPin className="h-3.5 w-3.5 shrink-0" /> {branch.area} · {branch.distanceKm} km away
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
            <Rating value={branch.rating} reviews={branch.reviews} />
            <span className={`inline-flex items-center gap-1 text-[12px] font-bold ${branch.isOpen ? "text-emerald-600" : "text-rose-500"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${branch.isOpen ? "bg-emerald-500" : "bg-rose-500"}`} />
              {branch.isOpen ? "Open Now" : "Closed"}
            </span>
            <span className="inline-flex items-center gap-1 text-[12px] font-medium text-slate-500">
              <Clock className="h-3.5 w-3.5" /> {branch.timing}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {branch.services.slice(0, 5).map((s) => (
          <span key={s} className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-bold text-slate-600 ring-1 ring-teal-900/5">
            {s}
          </span>
        ))}
      </div>
    </Link>
  );
}

export function DoctorRow({ doctor }: { doctor: Doctor }) {
  const favorite = useMedTrackStore((s) => s.favoriteDoctorSlugs.includes(doctor.slug));
  const toggleFavorite = useMedTrackStore((s) => s.toggleFavoriteDoctor);
  return (
    <article className="card-shadow card-shadow-hover rounded-[1.6rem] bg-white p-4 ring-1 ring-teal-900/5 transition">
      <div className="flex items-start gap-3.5">
        <Link href={`/doctors/${doctor.slug}`} aria-label={`View ${doctor.name}`} className="relative shrink-0">
          <DoctorPhoto
            photoUrl={doctor.photoUrl}
            initials={doctor.initials}
            avatarClass={doctor.avatarClass}
            name={doctor.name}
            className="h-[4.5rem] w-[4.5rem] ring-2 ring-mint-soft"
          />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-deep px-1.5 py-0.5 text-[10px] font-extrabold text-white">
            ★ {doctor.rating.toFixed(1)}
          </span>
        </Link>
        <div className="min-w-0 flex-1 pt-0.5">
          <Link href={`/doctors/${doctor.slug}`} className="flex items-center gap-1 font-extrabold tracking-tight text-ink">
            <span className="truncate">{doctor.name}</span>
            <BadgeCheck className="h-4 w-4 shrink-0 text-brand" />
          </Link>
          <p className="text-[13px] font-semibold text-brand-dark">
            {doctor.specialty} · {doctor.experienceYears} yrs exp
          </p>
          <p className="mt-0.5 truncate text-[12px] text-slate-500">{branchNames(doctor)}</p>
          <p className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-mint-soft px-2 py-0.5 text-[11px] font-bold text-brand-dark">
            <CalendarClock className="h-3.5 w-3.5" /> Next: {doctor.nextSlot}
          </p>
        </div>
        <FavoriteButton
          active={favorite}
          label={`${favorite ? "Remove" : "Save"} ${doctor.name}`}
          onToggle={() => toggleFavorite(doctor.slug)}
        />
      </div>
      <div className="mt-3.5 flex items-center justify-between border-t border-dashed border-teal-900/10 pt-3">
        <p className="text-sm text-slate-500">
          Fee <span className="text-base font-extrabold text-ink">{formatPkr(doctor.feePkr)}</span>
        </p>
        <Link
          href={`/book/${doctor.slug}`}
          className="rounded-full bg-warm px-5 py-2.5 text-sm font-extrabold text-white shadow-md shadow-warm/30 transition active:scale-95"
        >
          Book Now
        </Link>
      </div>
    </article>
  );
}

export function TreatmentCard({ treatment }: { treatment: Treatment }) {
  const favorite = useMedTrackStore((s) => s.favoriteTreatmentIds.includes(treatment.id));
  const toggleFavorite = useMedTrackStore((s) => s.toggleFavoriteTreatment);
  const addToCart = useMedTrackStore((s) => s.addToCart);
  const inCart = useMedTrackStore(
    (s) => s.cart.find((i) => i.treatmentId === treatment.id)?.qty ?? 0,
  );
  const Icon = treatmentIcons[treatment.icon] ?? Droplet;
  return (
    <article className="card-shadow card-shadow-hover rounded-[1.6rem] bg-white p-4 ring-1 ring-teal-900/5 transition">
      <div className="flex items-start gap-3.5">
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${treatmentTints[treatment.icon] ?? "bg-teal-100 text-teal-700"}`}>
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-extrabold leading-snug tracking-tight text-ink">{treatment.name}</h3>
          <p className="mt-0.5 text-[12px] font-semibold text-slate-500">
            {treatment.category} · {treatment.turnaround}
          </p>
          {treatment.popular && (
            <span className="mt-1.5 inline-block rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-sky-700">
              Popular
            </span>
          )}
        </div>
        <FavoriteButton
          active={favorite}
          label={`${favorite ? "Remove" : "Save"} ${treatment.name}`}
          onToggle={() => toggleFavorite(treatment.id)}
        />
      </div>
      <div className="mt-3.5 flex items-center justify-between border-t border-dashed border-teal-900/10 pt-3">
        <p className="text-base font-extrabold text-ink">
          {formatPkr(treatment.pricePkr)}
          <span className="ml-1 text-[11px] font-semibold text-slate-400">est.</span>
        </p>
        <button
          onClick={() => addToCart(treatment.id, treatment.name)}
          className="inline-flex items-center gap-1.5 rounded-full bg-deep px-4 py-2.5 text-sm font-extrabold text-white shadow-md shadow-deep/25 transition active:scale-95"
        >
          {inCart > 0 ? <ShoppingCart className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {inCart > 0 ? `In Cart (${inCart})` : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
