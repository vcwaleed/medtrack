"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CalendarCheck2, ChevronRight, Droplet, Heart, MapPin, Pencil,
  ShoppingCart, Stethoscope,
} from "lucide-react";
import { useCartCount, useMedTrackStore, useUpcomingCount } from "@/store/useMedTrackStore";
import type { PatientProfile } from "@/types";
import { AppointmentsTabs } from "@/components/appointments/AppointmentsTabs";
import { PageHeader, inputClass, labelClass } from "@/components/ui/shared";

export default function ProfilePage() {
  const profile = useMedTrackStore((s) => s.profile);
  const updateProfile = useMedTrackStore((s) => s.updateProfile);
  const favoriteCount = useMedTrackStore(
    (s) => s.favoriteDoctorSlugs.length + s.favoriteTreatmentIds.length,
  );
  const cartCount = useCartCount();
  const upcomingCount = useUpcomingCount();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<PatientProfile>(profile);

  const initials = profile.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const set = (key: keyof PatientProfile) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setDraft((d) => ({ ...d, [key]: e.target.value }));

  return (
    <div className="animate-fade-up">
      <PageHeader title="My Profile" subtitle="Patient information & treatments" />
      <section className="px-4 pt-4">
        <div className="relative overflow-hidden rounded-[1.9rem] bg-gradient-to-br from-deep via-deep-2 to-brand p-5 text-white shadow-xl shadow-deep/25">
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-14 h-40 w-40 rounded-full bg-mint/25 blur-2xl" />
          <div className="relative flex items-center gap-4">
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-white/15 text-2xl font-extrabold ring-4 ring-white/25 backdrop-blur">
              {initials}
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-xl font-extrabold tracking-tight">{profile.name}</h2>
              <p className="truncate text-[13px] text-teal-50/85">{profile.phone}</p>
              <p className="truncate text-[13px] text-teal-50/85">{profile.email}</p>
              <p className="mt-1.5 flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-extrabold ring-1 ring-white/20">
                  <Droplet className="h-3.5 w-3.5" /> {profile.bloodGroup}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-extrabold ring-1 ring-white/20">
                  <MapPin className="h-3.5 w-3.5" /> {profile.city}
                </span>
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-extrabold ring-1 ring-white/20">
                  {profile.age} yrs · {profile.gender}
                </span>
              </p>
            </div>
            <button
              onClick={() => {
                setDraft(profile);
                setEditing((v) => !v);
              }}
              aria-label="Edit profile"
              className="grid h-10 w-10 shrink-0 place-items-center self-start rounded-full bg-white text-deep shadow transition active:scale-90"
            >
              <Pencil className="h-4.5 w-4.5" />
            </button>
          </div>
          <div className="relative mt-4 grid grid-cols-3 gap-2.5 text-center">
            {[
              { value: upcomingCount, label: "Upcoming" },
              { value: cartCount, label: "In Cart" },
              { value: favoriteCount, label: "Favorites" },
            ].map(({ value, label }) => (
              <div key={label} className="rounded-2xl bg-white/10 px-2 py-3 ring-1 ring-white/15 backdrop-blur">
                <p className="text-lg font-extrabold leading-none">{value}</p>
                <p className="mt-1 text-[11px] font-bold text-teal-50/75">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {editing && (
        <form
          className="card-shadow mx-4 mt-4 space-y-4 rounded-[1.6rem] bg-white p-4 ring-1 ring-teal-900/5"
          onSubmit={(e) => {
            e.preventDefault();
            updateProfile(draft);
            setEditing(false);
          }}
        >
          <h3 className="font-extrabold tracking-tight text-ink">Edit Profile</h3>
          <div>
            <label htmlFor="pName" className={labelClass}>Full Name</label>
            <input id="pName" value={draft.name} onChange={set("name")} className={inputClass} />
          </div>
          <div>
            <label htmlFor="pPhone" className={labelClass}>Phone</label>
            <input id="pPhone" value={draft.phone} onChange={set("phone")} className={inputClass} inputMode="tel" />
          </div>
          <div>
            <label htmlFor="pEmail" className={labelClass}>Email</label>
            <input id="pEmail" value={draft.email} onChange={set("email")} className={inputClass} inputMode="email" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="pBlood" className={labelClass}>Blood</label>
              <select id="pBlood" value={draft.bloodGroup} onChange={set("bloodGroup")} className={inputClass}>
                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="pAge" className={labelClass}>Age</label>
              <input id="pAge" value={draft.age} onChange={set("age")} className={inputClass} inputMode="numeric" />
            </div>
            <div>
              <label htmlFor="pGender" className={labelClass}>Gender</label>
              <select id="pGender" value={draft.gender} onChange={set("gender")} className={inputClass}>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="pCity" className={labelClass}>City</label>
            <input id="pCity" value={draft.city} onChange={set("city")} className={inputClass} />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-brand py-3.5 text-sm font-extrabold text-white shadow-md shadow-brand/30 transition active:scale-[0.98]"
          >
            Save Profile
          </button>
        </form>
      )}

      <nav className="card-shadow mx-4 mt-4 divide-y divide-teal-900/5 rounded-[1.6rem] bg-white ring-1 ring-teal-900/5" aria-label="Profile menu">
        {[
          { href: "/appointments", label: "My Appointments", icon: CalendarCheck2 },
          { href: "/cart", label: "My Cart", icon: ShoppingCart },
          { href: "/doctors", label: "Find a Doctor", icon: Stethoscope },
          { href: "/locations", label: "Hospital Branches", icon: MapPin },
          { href: "/treatments", label: "Treatments & Tests", icon: Heart },
        ].map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className="flex items-center gap-3 px-4 py-3.5 transition active:bg-surface">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mint-soft text-brand-dark">
              <Icon className="h-5 w-5" />
            </span>
            <span className="flex-1 font-bold text-ink">{label}</span>
            <ChevronRight className="h-5 w-5 text-slate-300" />
          </Link>
        ))}
      </nav>

      <section className="px-4 pt-7">
        <h3 className="mb-3.5 text-[1.3rem] font-extrabold tracking-tight text-ink">My Treatments</h3>
        <AppointmentsTabs />
      </section>
    </div>
  );
}
