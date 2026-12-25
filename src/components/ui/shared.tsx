"use client";

import { useState } from "react";
import { ArrowRight, Heart, Star } from "lucide-react";
import { scrollToSection } from "@/lib/format";

export function SectionHeading({
  eyebrow,
  title,
  description,
  seeAllTarget,
  onSeeAll,
  seeAllLabel = "See all",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  seeAllTarget?: string;
  onSeeAll?: () => void;
  seeAllLabel?: string;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4 sm:mb-5">
      <div className="min-w-0">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-mint-soft px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-brand-dark">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          {eyebrow}
        </p>
        <h2 className="mt-2 text-[1.4rem] font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-500">{description}</p>
        )}
      </div>
      {(onSeeAll || seeAllTarget) && (
        <button
          onClick={() => (onSeeAll ? onSeeAll() : scrollToSection(seeAllTarget!))}
          className="group inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3.5 py-2 text-[13px] font-bold text-brand-dark ring-1 ring-teal-900/10 transition hover:ring-brand/40 active:scale-95"
        >
          {seeAllLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      )}
    </div>
  );
}

export function Rating({ value, reviews }: { value: number; reviews?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-bold text-ink">
      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
      {value.toFixed(1)}
      {reviews !== undefined && (
        <span className="font-medium text-slate-400">({reviews.toLocaleString("en-PK")})</span>
      )}
    </span>
  );
}

export function FavoriteButton({
  active,
  label,
  onToggle,
}: {
  active: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={(event) => {
        event.stopPropagation();
        onToggle();
      }}
      aria-label={label}
      aria-pressed={active}
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition active:scale-90 ${
        active
          ? "bg-rose-50 text-rose-500 ring-1 ring-rose-100"
          : "bg-slate-100/80 text-slate-400 hover:bg-rose-50 hover:text-rose-500"
      }`}
    >
      <Heart className={`h-4.5 w-4.5 ${active ? "fill-rose-500" : ""}`} />
    </button>
  );
}

export function DoctorPhoto({
  photoUrl,
  initials,
  avatarClass,
  name,
  className,
}: {
  photoUrl: string;
  initials: string;
  avatarClass: string;
  name: string;
  className: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span
        className={`grid shrink-0 place-items-center text-xl font-extrabold ${avatarClass} ${className}`}
        aria-hidden="true"
      >
        {initials}
      </span>
    );
  }
  return (
    // Plain img: external CDN photo with initials fallback if offline/fails.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photoUrl}
      alt={name}
      loading="eager"
      onError={() => setFailed(true)}
      className={`shrink-0 object-cover object-top ${className}`}
    />
  );
}

export function EmptyState({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-teal-900/15 bg-white/70 px-6 py-10 text-center">
      <p className="font-bold text-ink">{title}</p>
      <p className="mt-1 text-sm text-slate-500">{hint}</p>
    </div>
  );
}
