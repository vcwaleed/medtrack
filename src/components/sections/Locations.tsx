"use client";

import { useState } from "react";
import { Building2, Check, Clock, FlaskConical, MapPin, Navigation, Stethoscope } from "lucide-react";
import { facilities } from "@/data/mock";
import { useMedTrackStore, type LocationFilter } from "@/store/useMedTrackStore";
import { EmptyState, Rating, SectionHeading } from "@/components/ui/shared";
import type { FacilityType } from "@/types";

const chips: { label: string; value: LocationFilter }[] = [
  { label: "All", value: "all" },
  { label: "Hospitals", value: "hospital" },
  { label: "Labs", value: "lab" },
  { label: "24/7", value: "24x7" },
];

const typeMeta: Record<FacilityType, { label: string; Icon: typeof Building2; tile: string }> = {
  hospital: { label: "Hospital", Icon: Building2, tile: "bg-mint-soft text-brand-dark" },
  lab: { label: "Diagnostic Lab", Icon: FlaskConical, tile: "bg-sky-50 text-sky-700" },
  clinic: { label: "Clinic", Icon: Stethoscope, tile: "bg-warm-soft text-orange-600" },
};

export function Locations() {
  const query = useMedTrackStore((s) => s.searchQuery).trim().toLowerCase();
  const filter = useMedTrackStore((s) => s.locationFilter);
  const setFilter = useMedTrackStore((s) => s.setLocationFilter);
  const selectedId = useMedTrackStore((s) => s.selectedLocationId);
  const selectLocation = useMedTrackStore((s) => s.selectLocation);
  const [expanded, setExpanded] = useState(false);

  const visible = facilities
    .filter((facility) => {
      const matchesFilter =
        filter === "all" ||
        (filter === "24x7" ? facility.open24x7 : facility.type === filter);
      const haystack = `${facility.name} ${facility.area} ${facility.services.join(" ")}`.toLowerCase();
      return matchesFilter && (!query || haystack.includes(query));
    })
    .sort((a, b) => a.distanceKm - b.distanceKm);

  const isFiltering = Boolean(query) || filter !== "all";
  const shown = expanded || isFiltering ? visible : visible.slice(0, 3);

  return (
    <section id="locations" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <SectionHeading
          eyebrow="Nearby care"
          title="Locations Near You"
          onSeeAll={
            !isFiltering && visible.length > 3 ? () => setExpanded((v) => !v) : undefined
          }
          seeAllLabel={expanded ? "Show less" : `See all ${visible.length}`}
        />

        <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {chips.map((chip) => (
            <button
              key={chip.value}
              onClick={() => setFilter(chip.value)}
              aria-pressed={filter === chip.value}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-bold transition active:scale-95 ${
                filter === chip.value
                  ? "bg-deep text-white shadow-md shadow-deep/25"
                  : "bg-white text-slate-600 ring-1 ring-teal-900/10 hover:text-brand-dark hover:ring-brand/40"
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <EmptyState title="No locations match your search" hint="Try a different name, area or filter." />
        ) : (
          <div className="flex flex-col gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {shown.map((facility) => {
              const meta = typeMeta[facility.type];
              const selected = selectedId === facility.id;
              return (
                <article
                  key={facility.id}
                  className={`card-shadow card-shadow-hover flex flex-col rounded-3xl bg-white p-4 transition duration-300 hover:-translate-y-0.5 ${
                    selected ? "ring-2 ring-brand" : "ring-1 ring-teal-900/5"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${meta.tile}`}>
                      <meta.Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-extrabold leading-snug tracking-tight text-ink">
                        {facility.name}
                      </h3>
                      <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-400">
                        {meta.label}
                        {facility.open24x7 && <span className="text-brand"> · 24/7</span>}
                      </p>
                    </div>
                    <span
                      className={`flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                        facility.isOpen
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-rose-50 text-rose-600"
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${facility.isOpen ? "bg-emerald-500" : "bg-rose-500"}`} />
                      {facility.isOpen ? "Open" : "Closed"}
                    </span>
                  </div>

                  <p className="mt-3 flex items-center gap-1.5 text-[13px] font-medium text-slate-500">
                    <MapPin className="h-4 w-4 shrink-0 text-brand" />
                    <span className="truncate">{facility.area}</span>
                    <span className="ml-auto shrink-0 rounded-full bg-mint-soft px-2 py-0.5 text-[11px] font-extrabold text-brand-dark">
                      {facility.distanceKm.toFixed(1)} km
                    </span>
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <Rating value={facility.rating} reviews={facility.reviews} />
                    <span className="inline-flex items-center gap-1 text-[13px] font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5" /> {facility.timing}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {facility.services.slice(0, 3).map((service) => (
                      <span
                        key={service}
                        className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-bold text-slate-600 ring-1 ring-teal-900/5"
                      >
                        {service}
                      </span>
                    ))}
                    {facility.services.length > 3 && (
                      <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-bold text-slate-400 ring-1 ring-teal-900/5">
                        +{facility.services.length - 3} more
                      </span>
                    )}
                  </div>

                  <div className="mt-auto flex gap-2 pt-4">
                    <button
                      onClick={() => selectLocation(facility.id, facility.name)}
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-sm font-extrabold transition active:scale-[0.97] ${
                        selected
                          ? "bg-mint-soft text-brand-dark ring-1 ring-brand"
                          : "bg-deep text-white shadow-md shadow-deep/20 hover:bg-deep-2"
                      }`}
                    >
                      {selected && <Check className="h-4 w-4" />}
                      {selected ? "Selected" : "Select"}
                    </button>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${facility.name} ${facility.area}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Get directions to ${facility.name}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-2.5 text-sm font-extrabold text-slate-700 ring-1 ring-teal-900/5 transition hover:bg-mint-soft hover:text-brand-dark active:scale-[0.97]"
                    >
                      <Navigation className="h-4 w-4" /> Directions
                    </a>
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
