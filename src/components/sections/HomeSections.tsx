"use client";

import Link from "next/link";
import { CalendarCheck2, FlaskConical, Search, Siren, Stethoscope } from "lucide-react";
import { branches, doctors, heroPhotoUrl, treatments } from "@/data/mock";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import { BranchCard, DoctorRow, TreatmentCard } from "@/components/ui/cards";
import { EmptyState, SectionHeading } from "@/components/ui/shared";

const matches = (query: string, ...fields: string[]) =>
  !query || fields.join(" ").toLowerCase().includes(query.toLowerCase());

export function HomeSections() {
  const searchQuery = useMedTrackStore((s) => s.searchQuery);
  const setSearchQuery = useMedTrackStore((s) => s.setSearchQuery);
  const favoriteTreatmentIds = useMedTrackStore((s) => s.favoriteTreatmentIds);

  const visibleBranches = branches
    .filter((b) => matches(searchQuery, b.name, b.area, b.services.join(" ")))
    .slice(0, searchQuery ? undefined : 3);
  const visibleDoctors = doctors
    .filter((d) => matches(searchQuery, d.name, d.specialty))
    .slice(0, searchQuery ? undefined : 3);
  const sortedTreatments = [...treatments].sort(
    (a, b) =>
      Number(favoriteTreatmentIds.includes(b.id)) -
      Number(favoriteTreatmentIds.includes(a.id)),
  );
  const visibleTreatments = sortedTreatments
    .filter((t) => matches(searchQuery, t.name, t.category))
    .slice(0, searchQuery ? undefined : 3);

  return (
    <>
      {/* Small banner */}
      <section className="animate-fade-up px-4 pt-2">
        <div className="relative overflow-hidden rounded-[1.9rem] bg-gradient-to-br from-deep via-deep-2 to-brand p-5 text-white shadow-xl shadow-deep/25">
          <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full bg-mint/25 blur-2xl" />
          <div className="relative flex items-start gap-4">
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-bold text-teal-100/80">Assalam-o-Alaikum,</p>
              <h1 className="mt-1 text-[1.45rem] font-extrabold leading-[1.15] tracking-tight">
                Book doctors &amp; lab tests in minutes
              </h1>
              <p className="mt-1.5 text-[13px] leading-snug text-teal-50/80">
                MedTrack Hospital — 4 branches across Lahore.
              </p>
            </div>
            <div className="relative shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroPhotoUrl}
                alt="MedTrack Hospital doctor"
                className="h-24 w-24 rounded-full object-cover object-top ring-4 ring-white/25"
              />
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[10px] font-extrabold text-deep shadow">
                ★ 4.9 rated
              </span>
            </div>
          </div>
          <label className="relative mt-5 flex items-center gap-2 rounded-full bg-white p-1.5 pl-4 shadow-lg">
            <Search className="h-5 w-5 shrink-0 text-slate-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search doctor, branch, test…"
              aria-label="Search doctors, branches and tests"
              className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="shrink-0 rounded-full bg-surface px-3 py-2 text-[12px] font-extrabold text-brand-dark"
              >
                Clear
              </button>
            )}
          </label>
          <div className="relative mt-3.5 grid grid-cols-2 gap-2.5">
            <Link
              href="/doctors"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-warm px-4 py-3 text-sm font-extrabold text-white shadow-md shadow-warm/30 transition active:scale-[0.98]"
            >
              <CalendarCheck2 className="h-4.5 w-4.5" /> Book Appointment
            </Link>
            <Link
              href="/treatments"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/15 px-4 py-3 text-sm font-extrabold text-white ring-1 ring-white/30 backdrop-blur transition active:scale-[0.98]"
            >
              <FlaskConical className="h-4.5 w-4.5" /> Book Lab Test
            </Link>
          </div>
        </div>
        <div className="no-scrollbar -mx-4 mt-3.5 flex gap-2 overflow-x-auto px-4">
          {[
            { label: "Book Blood Test", href: "/treatments", icon: FlaskConical },
            { label: "Find Cardiologist", href: "/doctors?specialty=Cardiologist", icon: Stethoscope },
            { label: "Emergency 24/7", href: "/locations/dha-lahore", icon: Siren },
          ].map(({ label, href, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[13px] font-bold text-brand-dark ring-1 ring-teal-900/10 transition active:scale-95"
            >
              <Icon className="h-4 w-4" /> {label}
            </Link>
          ))}
        </div>
      </section>

      {/* 3 branch locations */}
      <section className="animate-fade-up-1 px-4 pt-7">
        <SectionHeading eyebrow="Our branches" title="Hospital Locations" seeAllHref="/locations" seeAllLabel="See all 4" />
        <div className="space-y-3">
          {visibleBranches.map((b) => (
            <BranchCard key={b.slug} branch={b} />
          ))}
          {visibleBranches.length === 0 && (
            <EmptyState title="No branch matches your search" hint="Try DHA, Gulberg or Johar Town." />
          )}
        </div>
      </section>

      {/* Doctors, circle pictures, vertical list */}
      <section className="animate-fade-up-2 px-4 pt-7">
        <SectionHeading eyebrow="Top-rated specialists" title="Our Doctors" seeAllHref="/doctors" seeAllLabel="See all 6" />
        <div className="space-y-3">
          {visibleDoctors.map((d) => (
            <DoctorRow key={d.slug} doctor={d} />
          ))}
          {visibleDoctors.length === 0 && (
            <EmptyState title="No doctor matches your search" hint="Try a name or specialty like Cardiologist." />
          )}
        </div>
      </section>

      {/* 3 treatments */}
      <section className="animate-fade-up-3 px-4 pt-7">
        <SectionHeading eyebrow="Labs & diagnostics" title="Treatments & Tests" seeAllHref="/treatments" seeAllLabel="See all 8" />
        <div className="space-y-3">
          {visibleTreatments.map((t) => (
            <TreatmentCard key={t.id} treatment={t} />
          ))}
          {visibleTreatments.length === 0 && (
            <EmptyState title="No treatment matches your search" hint="Try CBC, MRI or Dental." />
          )}
        </div>
      </section>
    </>
  );
}
