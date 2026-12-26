"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Heart, Star } from "lucide-react";
import { t, translations } from "@/i18n";

export function SectionHeading({
  eyebrow,
  title,
  seeAllHref,
  seeAllLabel,
}: {
  eyebrow?: string;
  title: string;
  seeAllHref?: string;
  seeAllLabel?: string;
}) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <div className="min-w-0">
        {eyebrow && (
          <p className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-mint-soft px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-brand-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            {eyebrow}
          </p>
        )}
        <h2 className="text-[1.25rem] font-extrabold leading-tight tracking-tight text-ink">
          {title}
        </h2>
      </div>
      {seeAllHref && (
        <Link
          href={seeAllHref}
          className="group inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3.5 py-2 text-[13px] font-bold text-brand-dark ring-1 ring-teal-900/10 transition hover:ring-brand/40 active:scale-95"
        >
          {seeAllLabel ?? t("common.seeAll")}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  const router = useRouter();
  return (
    <div className="flex items-center gap-3 px-4 pt-4">
      <button
        onClick={() => router.back()}
        aria-label={t("common.goBack")}
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-ink ring-1 ring-teal-900/10 transition active:scale-90"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <div className="min-w-0">
        <h1 className="truncate text-xl font-extrabold tracking-tight text-ink">{title}</h1>
        {subtitle && <p className="truncate text-[13px] text-slate-500">{subtitle}</p>}
      </div>
    </div>
  );
}

export function Rating({ value, reviews }: { value: number; reviews?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-[13px] font-bold text-ink">
      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
      {value.toFixed(1)}
      {reviews !== undefined && (
        <span className="font-medium text-slate-400">({reviews.toLocaleString(translations.meta.numberLocale)})</span>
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
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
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
      <Heart className={`h-4 w-4 ${active ? "fill-rose-500" : ""}`} />
    </button>
  );
}

export function DoctorPhoto({
  photoUrl,
  initials,
  avatarClass,
  name,
  className,
  size = 76,
}: {
  photoUrl: string;
  initials: string;
  avatarClass: string;
  name: string;
  className: string;
  /** Fixed pixel size. Inline styles keep the circle correct even if the
   *  stylesheet is stale/cached — a large source image can never blow up
   *  the layout and squeeze neighbouring text. */
  size?: number;
}) {
  const [failed, setFailed] = useState(false);
  const boxStyle = { width: size, height: size, minWidth: size, minHeight: size } as const;
  if (failed) {
    return (
      <span
        style={boxStyle}
        className={`grid shrink-0 place-items-center overflow-hidden rounded-full text-lg font-extrabold ${avatarClass} ${className}`}
        aria-hidden="true"
      >
        {initials}
      </span>
    );
  }
  return (
    <span
      style={boxStyle}
      className={`relative block shrink-0 overflow-hidden rounded-full ${className}`}
    >
      {/* Plain img: external CDN photo with initials fallback if offline/fails. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photoUrl}
        alt={name}
        width={size}
        height={size}
        loading="eager"
        ref={(img) => {
          // SSR images can fail before hydration attaches onError.
          if (img && img.complete && img.naturalWidth === 0) setFailed(true);
        }}
        onError={() => setFailed(true)}
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
    </span>
  );
}

export function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 rounded-full px-3.5 py-2 text-[13px] font-bold transition active:scale-95 ${
        active
          ? "bg-deep text-white shadow-md shadow-deep/25"
          : "bg-white text-slate-600 ring-1 ring-teal-900/10 hover:text-brand-dark"
      }`}
    >
      {children}
    </button>
  );
}

export function EmptyState({
  title,
  hint,
  actionHref,
  actionLabel,
}: {
  title: string;
  hint: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-teal-900/15 bg-white/70 px-6 py-10 text-center">
      <p className="font-bold text-ink">{title}</p>
      <p className="mt-1 text-sm text-slate-500">{hint}</p>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="mt-4 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-extrabold text-white shadow-md shadow-brand/25 transition active:scale-95"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

export const inputClass =
  "w-full rounded-2xl bg-white px-4 py-3 text-[15px] font-medium text-ink ring-1 ring-teal-900/10 outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-brand";
export const labelClass = "mb-1.5 block text-[13px] font-extrabold text-ink";
