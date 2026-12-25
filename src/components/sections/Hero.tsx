"use client";

import {
  CalendarCheck, FlaskConical, MapPin, Search, Siren, Star, Stethoscope, X,
} from "lucide-react";
import { services } from "@/data/mock";
import { scrollToSection } from "@/lib/format";
import { useMedTrackStore } from "@/store/useMedTrackStore";

const HERO_PHOTO =
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80";

export function Hero() {
  const query = useMedTrackStore((s) => s.searchQuery);
  const setQuery = useMedTrackStore((s) => s.setSearchQuery);
  const setLocationFilter = useMedTrackStore((s) => s.setLocationFilter);
  const openBooking = useMedTrackStore((s) => s.openBooking);

  const bookService = (id: string) => {
    const service = services.find((s) => s.id === id) ?? services[0];
    openBooking({
      kind: "service",
      id: service.id,
      title: service.name,
      subtitle: `${service.category} · ${service.turnaround}`,
      pricePkr: service.pricePkr,
    });
  };

  const quickActions = [
    { label: "Book Blood Test", Icon: FlaskConical, onClick: () => bookService("cbc") },
    {
      label: "Find Cardiologist",
      Icon: Stethoscope,
      onClick: () => {
        setQuery("Cardiologist");
        scrollToSection("doctors");
      },
    },
    {
      label: "Emergency 24/7",
      Icon: Siren,
      onClick: () => {
        setQuery("");
        setLocationFilter("24x7");
        scrollToSection("locations");
      },
    },
  ];

  const searchForm = (
    <form
      className="flex w-full max-w-xl items-center gap-1.5 rounded-full bg-white p-1 shadow-lg shadow-black/20"
      onSubmit={(event) => {
        event.preventDefault();
        scrollToSection("doctors");
      }}
    >
      <Search className="ml-2.5 h-4.5 w-4.5 shrink-0 text-slate-400" />
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search doctor, test, clinic…"
        aria-label="Search doctors, tests and clinics"
        className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-ink outline-none placeholder:font-medium placeholder:text-slate-400"
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          aria-label="Clear search"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
      <button
        type="submit"
        className="shrink-0 rounded-full bg-brand px-4 py-2 text-sm font-extrabold text-white transition hover:bg-brand-dark active:scale-[0.97]"
      >
        Search
      </button>
    </form>
  );

  const ctaRow = (
    <div className="flex w-full gap-2 sm:w-auto">
      <button
        onClick={() => scrollToSection("doctors")}
        className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-warm px-4 py-2.5 text-[13px] font-extrabold text-white shadow-lg shadow-warm/30 transition hover:brightness-105 active:scale-[0.97] sm:flex-none sm:px-5 sm:text-sm"
      >
        <CalendarCheck className="h-4 w-4" /> Book Appointment
      </button>
      <button
        onClick={() => scrollToSection("services")}
        className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white/10 px-4 py-2.5 text-[13px] font-extrabold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20 active:scale-[0.97] sm:flex-none sm:px-5 sm:text-sm"
      >
        <FlaskConical className="h-4 w-4" /> Book Lab Test
      </button>
    </div>
  );

  return (
    <section id="home" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
        {/* Greeting */}
        <div className="animate-fade-up flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-slate-500">
            Assalam-o-Alaikum 👋{" "}
            <span className="font-extrabold text-ink">How can we help you today?</span>
          </p>
          <button
            onClick={() => scrollToSection("locations")}
            className="flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1.5 text-xs font-bold text-brand-dark shadow-sm ring-1 ring-teal-900/10 transition active:scale-95 sm:hidden"
          >
            <MapPin className="h-3.5 w-3.5 text-brand" /> Islamabad
          </button>
        </div>

        {/* Small banner */}
        <div className="animate-fade-up-1 card-shadow relative mt-3 overflow-hidden rounded-[1.75rem] bg-deep text-white">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-mint/20 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 left-1/4 h-40 w-40 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="relative flex items-center gap-4 px-5 py-5 sm:gap-8 sm:px-8 sm:py-7">
            <div className="min-w-0 flex-1">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-mint ring-1 ring-white/15">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-mint opacity-75" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-mint" />
                </span>
                Slots open today
              </p>
              <h1 className="mt-2 text-[1.35rem] font-extrabold leading-[1.12] tracking-tight sm:text-4xl">
                Book doctors &amp; lab tests in{" "}
                <span className="bg-gradient-to-r from-mint to-sky-300 bg-clip-text text-transparent">
                  minutes
                </span>
              </h1>
              <p className="mt-1.5 hidden max-w-md text-sm text-teal-50/85 sm:block">
                Top-rated doctors and nearby labs in Islamabad, with home sample collection.
              </p>
              {/* Search + CTAs inside copy column on desktop */}
              <div className="mt-4 hidden flex-col items-start gap-3 sm:flex">
                {searchForm}
                {ctaRow}
              </div>
            </div>

            {/* Doctor image in a circle */}
            <div className="relative shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HERO_PHOTO}
                alt="Doctor smiling in a clinic"
                className="h-24 w-24 rounded-full object-cover object-[center_15%] ring-4 ring-mint/50 sm:h-44 sm:w-44 lg:h-52 lg:w-52"
              />
              <span className="animate-float absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold text-ink shadow-lg">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> 4.9 rated
              </span>
            </div>
          </div>

          {/* Search + CTAs full width on mobile */}
          <div className="relative flex flex-col gap-2.5 px-5 pb-5 sm:hidden">
            {searchForm}
            {ctaRow}
          </div>
        </div>

        {/* Slim quick-action row */}
        <div className="animate-fade-up-2 no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-0.5 sm:mx-0 sm:px-0">
          {quickActions.map(({ label, Icon, onClick }) => (
            <button
              key={label}
              onClick={onClick}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[13px] font-bold text-brand-dark ring-1 ring-teal-900/10 transition hover:ring-brand/40 active:scale-95"
            >
              <Icon className="h-4 w-4 text-brand" /> {label}
            </button>
          ))}
          {query.trim() && (
            <span className="inline-flex shrink-0 items-center rounded-full bg-mint-soft px-3.5 py-2 text-[13px] font-bold text-brand-dark">
              Results for “{query.trim()}” below
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
