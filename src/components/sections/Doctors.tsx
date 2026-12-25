"use client";

import { useMemo, useState } from "react";
import { BadgeCheck, CalendarClock } from "lucide-react";
import { doctors } from "@/data/mock";
import { formatPkr } from "@/lib/format";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import {
  DoctorPhoto, EmptyState, FavoriteButton, Rating, SectionHeading,
} from "@/components/ui/shared";

export function Doctors() {
  const query = useMedTrackStore((s) => s.searchQuery).trim().toLowerCase();
  const favorites = useMedTrackStore((s) => s.favoriteDoctorIds);
  const toggleFavorite = useMedTrackStore((s) => s.toggleFavoriteDoctor);
  const openBooking = useMedTrackStore((s) => s.openBooking);
  const [specialty, setSpecialty] = useState("All");
  const [expanded, setExpanded] = useState(false);

  const specialties = useMemo(
    () => ["All", ...Array.from(new Set(doctors.map((d) => d.specialty)))],
    [],
  );

  const visible = doctors.filter((doctor) => {
    const haystack = `${doctor.name} ${doctor.specialty} ${doctor.hospital}`.toLowerCase();
    const matchesSearch = !query || haystack.includes(query);
    const matchesSpecialty = specialty === "All" || doctor.specialty === specialty;
    return matchesSearch && matchesSpecialty;
  });

  const isFiltering = Boolean(query) || specialty !== "All";
  const shown = expanded || isFiltering ? visible : visible.slice(0, 3);

  return (
    <section id="doctors" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <SectionHeading
          eyebrow="Top-rated specialists"
          title="Our Doctors"
          onSeeAll={
            !isFiltering && visible.length > 3 ? () => setExpanded((v) => !v) : undefined
          }
          seeAllLabel={expanded ? "Show less" : `See all ${visible.length}`}
        />

        <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {specialties.map((item) => (
            <button
              key={item}
              onClick={() => setSpecialty(item)}
              aria-pressed={specialty === item}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-bold transition active:scale-95 ${
                specialty === item
                  ? "bg-deep text-white shadow-md shadow-deep/25"
                  : "bg-white text-slate-600 ring-1 ring-teal-900/10 hover:text-brand-dark hover:ring-brand/40"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <EmptyState
            title="No doctors match your search"
            hint="Try a specialty like Cardiologist or Dermatologist, or clear the filters."
          />
        ) : (
          <div className="flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:gap-4 xl:grid-cols-3">
            {shown.map((doctor) => {
              const isFavorite = favorites.includes(doctor.id);
              return (
                <article
                  key={doctor.id}
                  className="card-shadow card-shadow-hover flex items-center gap-4 rounded-3xl bg-white p-4 ring-1 ring-teal-900/5 transition duration-300 hover:-translate-y-0.5"
                >
                  {/* Doctor image in a circle */}
                  <div className="relative shrink-0">
                    <DoctorPhoto
                      photoUrl={doctor.photoUrl}
                      initials={doctor.initials}
                      avatarClass={doctor.avatarClass}
                      name={doctor.name}
                      className="h-20 w-20 rounded-full ring-4 ring-mint-soft sm:h-24 sm:w-24"
                    />
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2 py-0.5 shadow-md ring-1 ring-teal-900/5">
                      <Rating value={doctor.rating} />
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col self-stretch py-0.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="flex items-center gap-1.5 truncate font-extrabold tracking-tight text-ink sm:text-[1.05rem]">
                          {doctor.name}
                          <BadgeCheck className="h-4.5 w-4.5 shrink-0 fill-brand text-white" />
                        </h3>
                        <p className="text-sm font-bold text-brand">{doctor.specialty}</p>
                      </div>
                      <FavoriteButton
                        active={isFavorite}
                        label={`${isFavorite ? "Remove" : "Save"} ${doctor.name} as favorite`}
                        onToggle={() => toggleFavorite(doctor.id)}
                      />
                    </div>

                    <p className="mt-1 truncate text-[13px] font-medium text-slate-500">
                      {doctor.experienceYears} yrs exp · {doctor.reviews.toLocaleString("en-PK")} reviews · {doctor.hospital}
                    </p>
                    <p className="mt-1.5 inline-flex w-fit items-center gap-1.5 rounded-full bg-mint-soft px-2.5 py-1 text-xs font-extrabold text-brand-dark">
                      <CalendarClock className="h-3.5 w-3.5" /> Next: {doctor.nextSlot}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                      <p className="leading-tight">
                        <span className="block text-base font-extrabold tracking-tight text-ink sm:text-lg">
                          {formatPkr(doctor.feePkr)}
                        </span>
                        <span className="block text-[11px] font-semibold text-slate-400">
                          consultation fee
                        </span>
                      </p>
                      <button
                        onClick={() =>
                          openBooking({
                            kind: "doctor",
                            id: doctor.id,
                            title: doctor.name,
                            subtitle: `${doctor.specialty} · ${doctor.hospital}`,
                            pricePkr: doctor.feePkr,
                          })
                        }
                        className="shrink-0 rounded-full bg-brand px-5 py-2.5 text-sm font-extrabold text-white shadow-md shadow-brand/30 transition hover:bg-brand-dark active:scale-[0.97]"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
