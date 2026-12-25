"use client";

import { useState } from "react";
import {
  Activity, ArrowRight, Clock, Droplet, FlaskConical, Home, ScanLine, Smile, Syringe,
  Waves, type LucideIcon,
} from "lucide-react";
import { services } from "@/data/mock";
import { formatPkr } from "@/lib/format";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import { EmptyState, FavoriteButton, SectionHeading } from "@/components/ui/shared";

const icons: Record<string, LucideIcon> = {
  droplet: Droplet,
  scan: ScanLine,
  smile: Smile,
  home: Home,
  activity: Activity,
  syringe: Syringe,
  flask: FlaskConical,
  waves: Waves,
};

const tileClasses: Record<string, string> = {
  droplet: "bg-rose-50 text-rose-600",
  scan: "bg-sky-50 text-sky-700",
  smile: "bg-amber-50 text-amber-600",
  home: "bg-warm-soft text-orange-600",
  activity: "bg-emerald-50 text-emerald-700",
  syringe: "bg-violet-50 text-violet-700",
  flask: "bg-mint-soft text-brand-dark",
  waves: "bg-cyan-50 text-cyan-700",
};

export function Services() {
  const query = useMedTrackStore((s) => s.searchQuery).trim().toLowerCase();
  const favorites = useMedTrackStore((s) => s.favoriteServiceIds);
  const toggleFavorite = useMedTrackStore((s) => s.toggleFavoriteService);
  const openBooking = useMedTrackStore((s) => s.openBooking);
  const [expanded, setExpanded] = useState(false);

  const visible = services
    .filter((service) => {
      const haystack = `${service.name} ${service.category}`.toLowerCase();
      return !query || haystack.includes(query);
    })
    .sort((a, b) => Number(favorites.includes(b.id)) - Number(favorites.includes(a.id)));

  const shown = expanded || query ? visible : visible.slice(0, 3);

  return (
    <section id="services" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <SectionHeading
          eyebrow="Labs & diagnostics"
          title="Treatments & Tests"
          onSeeAll={
            !query && visible.length > 3 ? () => setExpanded((v) => !v) : undefined
          }
          seeAllLabel={expanded ? "Show less" : `See all ${visible.length}`}
        />

        {shown.length === 0 ? (
          <EmptyState title="No treatments match your search" hint="Try CBC, MRI, dental or vaccination." />
        ) : (
          <div className="flex flex-col gap-3 sm:grid sm:grid-cols-3 sm:gap-4">
            {shown.map((service) => {
              const Icon = icons[service.icon] ?? FlaskConical;
              const isFavorite = favorites.includes(service.id);
              return (
                <article
                  key={service.id}
                  className="card-shadow card-shadow-hover group flex items-center gap-3.5 rounded-3xl bg-white p-4 ring-1 ring-teal-900/5 transition duration-300 hover:-translate-y-0.5 sm:flex-col sm:items-stretch"
                >
                  <div className="flex items-start justify-between gap-2 sm:w-full">
                    <span
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:scale-110 ${
                        tileClasses[service.icon] ?? "bg-mint-soft text-brand-dark"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="hidden sm:block">
                      <FavoriteButton
                        active={isFavorite}
                        label={`${isFavorite ? "Remove" : "Save"} ${service.name} as favorite`}
                        onToggle={() => toggleFavorite(service.id)}
                      />
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 sm:mt-3">
                    <h3 className="flex flex-wrap items-center gap-x-2 gap-y-1 font-extrabold leading-snug tracking-tight text-ink">
                      <span>{service.name}</span>
                      {service.popular && (
                        <span className="shrink-0 rounded-full bg-warm-soft px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-orange-600">
                          Popular
                        </span>
                      )}
                    </h3>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-semibold text-slate-500">
                      {service.category} ·
                      <Clock className="h-3.5 w-3.5 text-brand" /> {service.turnaround}
                    </p>
                    <p className="mt-1.5 text-[15px] font-extrabold tracking-tight text-ink sm:text-lg">
                      {formatPkr(service.pricePkr)}{" "}
                      <span className="text-[11px] font-semibold text-slate-400">est. price</span>
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-2 sm:mt-3 sm:flex-row sm:items-center">
                    <span className="sm:hidden">
                      <FavoriteButton
                        active={isFavorite}
                        label={`${isFavorite ? "Remove" : "Save"} ${service.name} as favorite`}
                        onToggle={() => toggleFavorite(service.id)}
                      />
                    </span>
                    <button
                      onClick={() =>
                        openBooking({
                          kind: "service",
                          id: service.id,
                          title: service.name,
                          subtitle: `${service.category} · ${service.turnaround}`,
                          pricePkr: service.pricePkr,
                        })
                      }
                      aria-label={`Book ${service.name}`}
                      className="inline-flex items-center gap-1 rounded-full bg-deep py-2.5 pl-4 pr-3 text-[13px] font-extrabold text-white shadow-md shadow-deep/20 transition hover:bg-brand active:scale-[0.96] sm:w-full sm:justify-center"
                    >
                      Book Test
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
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
