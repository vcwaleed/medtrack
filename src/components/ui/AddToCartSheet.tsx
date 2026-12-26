"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, CalendarClock, CheckCircle2, Home, Minus, Plus } from "lucide-react";
import type { Treatment } from "@/types";
import { branches, timeSlots } from "@/data/mock";
import { formatPkr, nextDays } from "@/lib/format";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import { inputClass, labelClass } from "./shared";
import { t } from "@/i18n";

/** Strong confirm colour, shared by the add-to-cart page and cart checkout. */
export const confirmButtonStyle = {
  height: 56,
  borderRadius: 999,
  background: "linear-gradient(135deg, #059669 0%, #07957f 55%, #056857 100%)",
  boxShadow: "0 14px 28px -10px rgba(5, 104, 87, 0.55)",
} as const;

/**
 * Add-to-cart PAGE form (replaces the old bottom sheet, per user request).
 * Date, time, branch, collection and patient details come preselected;
 * the user can change any of them, and the item is only added when they
 * tap "OK, Add to Cart". Back/cancel adds nothing.
 */
export function AddToCartForm({ treatment }: { treatment: Treatment }) {
  const router = useRouter();
  const addToCart = useMedTrackStore((s) => s.addToCart);
  const profile = useMedTrackStore((s) => s.profile);
  const days = useMemo(() => nextDays(7), []);
  // Preselected: tomorrow, first time slot, nearest (first) branch, Visit Lab.
  const [dateLabel, setDateLabel] = useState(days[1].label);
  const [timeSlot, setTimeSlot] = useState(timeSlots[0]);
  const [branchSlug, setBranchSlug] = useState(branches[0].slug);
  const [collection, setCollection] = useState(t("common.visitLab"));
  const [qty, setQty] = useState(1);
  const [patientName, setPatientName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [error, setError] = useState("");

  const confirm = () => {
    if (!patientName.trim()) return setError(t("common.errorPatientName"));
    if (phone.replace(/\D/g, "").length < 10) return setError(t("common.errorPhone"));
    addToCart(treatment.id, treatment.name, {
      qty,
      dateLabel,
      timeSlot,
      branchSlug,
      collection,
      patientName: patientName.trim(),
      phone: phone.trim(),
    });
    router.push("/cart");
  };

  const chip = (active: boolean) =>
    `shrink-0 rounded-full px-3 py-2 text-[12.5px] font-extrabold transition active:scale-95 ${
      active
        ? "bg-brand text-white shadow-md shadow-brand/30"
        : "bg-white text-slate-600 ring-1 ring-teal-900/10"
    }`;

  return (
    <form
      className="space-y-4 px-4 pt-4"
      onSubmit={(e) => {
        e.preventDefault();
        confirm();
      }}
    >
      <section
        style={{ borderRadius: 26 }}
        className="card-shadow rounded-[1.6rem] bg-white p-4 ring-1 ring-teal-900/5"
      >
        <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-brand-dark">
          {t("addToCart.title")}
        </p>
        <h2 className="mt-0.5 text-lg font-extrabold leading-snug tracking-tight text-ink">
          {treatment.name}
        </h2>
        <p className="mt-0.5 text-[12.5px] font-semibold text-slate-500">
          {t("addToCart.summary", { category: treatment.category, turnaround: treatment.turnaround })}
        </p>
        <div className="mt-3 flex items-center justify-between border-t border-dashed border-teal-900/10 pt-3">
          <span className="text-sm font-semibold text-slate-600">{t("addToCart.price")}</span>
          <span className="text-lg font-extrabold text-ink">{formatPkr(treatment.pricePkr)}</span>
        </div>
      </section>

      <div>
        <span className={labelClass}>{t("common.availableDate")}</span>
        <div style={{ display: "flex", overflowX: "auto" }} className="no-scrollbar -mx-4 gap-2 px-4 pb-1">
          {days.map((d) => (
            <button
              type="button"
              key={d.label}
              onClick={() => setDateLabel(d.label)}
              aria-pressed={dateLabel === d.label}
              style={{ width: 64, minWidth: 64, borderRadius: 20 }}
              className={`flex shrink-0 flex-col items-center px-2 py-2 transition active:scale-95 ${
                dateLabel === d.label
                  ? "bg-brand text-white shadow-md shadow-brand/30"
                  : "bg-white text-slate-600 ring-1 ring-teal-900/10"
              }`}
            >
              <span className="text-[11px] font-extrabold uppercase">{d.weekday}</span>
              <span className="text-lg font-extrabold leading-tight">{d.dayNum}</span>
              <span className="text-[11px] font-semibold opacity-70">{d.month}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className={labelClass}>{t("common.availableTime")}</span>
        <div className="flex flex-wrap gap-2">
          {timeSlots.map((slot) => (
            <button
              type="button"
              key={slot}
              onClick={() => setTimeSlot(slot)}
              aria-pressed={timeSlot === slot}
              className={chip(timeSlot === slot)}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className={labelClass}>{t("common.hospitalBranch")}</span>
        <div className="grid grid-cols-2 gap-2">
          {branches.map((b) => (
            <button
              type="button"
              key={b.slug}
              onClick={() => setBranchSlug(b.slug)}
              aria-pressed={branchSlug === b.slug}
              style={{ minHeight: 44, borderRadius: 999 }}
              className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap px-2 py-2 text-[12.5px] font-extrabold transition active:scale-95 ${
                branchSlug === b.slug
                  ? "bg-brand text-white shadow-md shadow-brand/30"
                  : "bg-white text-slate-600 ring-1 ring-teal-900/10"
              }`}
            >
              <Building2 className="h-4 w-4 shrink-0" /> {b.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className={labelClass}>{t("common.collection")}</span>
        <div className="grid grid-cols-2 gap-2">
          {[t("common.visitLab"), t("common.homeCollection")].map((option) => (
            <button
              type="button"
              key={option}
              onClick={() => setCollection(option)}
              aria-pressed={collection === option}
              style={{ minHeight: 44, borderRadius: 999 }}
              className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap px-2 py-2 text-[12.5px] font-extrabold transition active:scale-95 ${
                collection === option
                  ? "bg-brand text-white shadow-md shadow-brand/30"
                  : "bg-white text-slate-600 ring-1 ring-teal-900/10"
              }`}
            >
              {option === t("common.visitLab") ? (
                <Building2 className="h-4 w-4" />
              ) : (
                <Home className="h-4 w-4" />
              )}
              {option}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="addPatientName" className={labelClass}>
          {t("common.patientName")}
        </label>
        <input
          id="addPatientName"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          placeholder={t("common.fullNamePlaceholder")}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="addPhone" className={labelClass}>
          {t("common.phoneNumber")}
        </label>
        <input
          id="addPhone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder={t("common.phonePlaceholder")}
          inputMode="tel"
          className={inputClass}
        />
      </div>

      <div className="flex items-center justify-between rounded-3xl bg-white px-4 py-2.5 ring-1 ring-teal-900/5">
        <span className="text-[13px] font-extrabold text-ink">{t("common.quantity")}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-surface p-1 ring-1 ring-teal-900/10">
          <button
            type="button"
            onClick={() => setQty(Math.max(1, qty - 1))}
            aria-label={t("common.decreaseQuantity")}
            style={{ width: 32, height: 32 }}
            className="grid place-items-center rounded-full bg-white text-ink transition active:scale-90"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-7 text-center font-extrabold text-ink">{qty}</span>
          <button
            type="button"
            onClick={() => setQty(Math.min(9, qty + 1))}
            aria-label={t("common.increaseQuantity")}
            style={{ width: 32, height: 32 }}
            className="grid place-items-center rounded-full bg-brand text-white transition active:scale-90"
          >
            <Plus className="h-4 w-4" />
          </button>
        </span>
      </div>

      <section
        style={{ borderRadius: 26 }}
        className="card-shadow rounded-[1.6rem] bg-white p-4 ring-1 ring-teal-900/5"
      >
        <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-slate-500">
          <CalendarClock className="h-4 w-4 shrink-0 text-brand" />
          {dateLabel} · {timeSlot} · {branches.find((b) => b.slug === branchSlug)?.name} · {collection}
        </p>
        <div className="mt-3 flex justify-between border-t border-dashed border-teal-900/10 pt-3">
          <span className="font-extrabold text-ink">{t("addToCart.total")}</span>
          <span className="text-lg font-extrabold text-ink">
            {formatPkr(treatment.pricePkr * qty)}
          </span>
        </div>
      </section>

      {error && (
        <p
          role="alert"
          className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600 ring-1 ring-rose-100"
        >
          {error}
        </p>
      )}

      <div className="space-y-2 pb-1">
        <button
          type="submit"
          style={confirmButtonStyle}
          className="flex w-full items-center justify-center gap-2 text-[15px] font-extrabold text-white transition active:scale-[0.98]"
        >
          <CheckCircle2 className="h-5 w-5" />
          {t("addToCart.confirmWithPrice", { price: formatPkr(treatment.pricePkr * qty) })}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          style={{ height: 48, borderRadius: 999 }}
          className="w-full bg-white text-sm font-extrabold text-slate-500 ring-1 ring-teal-900/10 transition active:scale-[0.98]"
        >
          {t("common.cancel")}
        </button>
      </div>
    </form>
  );
}
