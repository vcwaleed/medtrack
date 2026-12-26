"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Building2, CalendarClock, CheckCircle2, Home, Minus, Plus, X } from "lucide-react";
import type { Treatment } from "@/types";
import { branches, timeSlots } from "@/data/mock";
import { formatPkr, nextDays } from "@/lib/format";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import { labelClass } from "./shared";

/** Strong confirm colour, shared by the sheet and cart checkout. */
export const confirmButtonStyle = {
  height: 56,
  borderRadius: 999,
  background: "linear-gradient(135deg, #059669 0%, #07957f 55%, #056857 100%)",
  boxShadow: "0 14px 28px -10px rgba(5, 104, 87, 0.55)",
} as const;

/**
 * Bottom sheet shown before adding a test to cart. Date, time, branch and
 * collection come preselected; the user can change any of them, and the
 * item is only added when they tap "OK, Add to Cart".
 */
export function AddToCartSheet({
  treatment,
  onClose,
}: {
  treatment: Treatment;
  onClose: () => void;
}) {
  const addToCart = useMedTrackStore((s) => s.addToCart);
  const days = useMemo(() => nextDays(7), []);
  // Preselected: tomorrow, first time slot, nearest (first) branch, Visit Lab.
  const [dateLabel, setDateLabel] = useState(days[1].label);
  const [timeSlot, setTimeSlot] = useState(timeSlots[0]);
  const [branchSlug, setBranchSlug] = useState(branches[0].slug);
  const [collection, setCollection] = useState("Visit Lab");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const confirm = () => {
    addToCart(treatment.id, treatment.name, { qty, dateLabel, timeSlot, branchSlug, collection });
    onClose();
  };

  const chip = (active: boolean) =>
    `shrink-0 rounded-full px-3 py-2 text-[12.5px] font-extrabold transition active:scale-95 ${
      active
        ? "bg-brand text-white shadow-md shadow-brand/30"
        : "bg-surface text-slate-600 ring-1 ring-teal-900/10"
    }`;

  // Portal to body: page containers use a transform animation, which would
  // otherwise trap the sheet under the bottom navigation.
  return createPortal(
    <div style={{ zIndex: 65 }} className="fixed inset-0" role="dialog" aria-modal="true" aria-label={`Add ${treatment.name} to cart`}>
      <button aria-label="Close sheet" onClick={onClose} className="absolute inset-0 h-full w-full bg-deep/60 backdrop-blur-[2px]" />
      <div
        style={{ maxWidth: 430, maxHeight: "92dvh", borderTopLeftRadius: 28, borderTopRightRadius: 28 }}
        className="animate-fade-up absolute inset-x-0 bottom-0 mx-auto overflow-y-auto bg-white px-5 pb-5 pt-2.5 shadow-2xl"
      >
        <span aria-hidden="true" className="mx-auto mb-2 block h-1.5 w-12 rounded-full bg-slate-200" />
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-brand-dark">Add to cart</p>
            <h3 className="mt-0.5 font-extrabold leading-snug tracking-tight text-ink">{treatment.name}</h3>
            <p className="mt-0.5 text-[12px] font-semibold text-slate-500">
              {treatment.category} · {treatment.turnaround} · {formatPkr(treatment.pricePkr)}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{ width: 36, height: 36, minWidth: 36, minHeight: 36 }}
            className="grid shrink-0 place-items-center rounded-full bg-surface text-ink ring-1 ring-teal-900/10 transition active:scale-90"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-3 space-y-3">
          <div>
            <span className={labelClass}>Available Date</span>
            <div style={{ display: "flex", overflowX: "auto" }} className="no-scrollbar -mx-5 gap-2 px-5 pb-1">
              {days.map((d) => (
                <button
                  key={d.label}
                  onClick={() => setDateLabel(d.label)}
                  aria-pressed={dateLabel === d.label}
                  style={{ width: 64, minWidth: 64, borderRadius: 20 }}
                  className={`flex shrink-0 flex-col items-center px-2 py-1.5 transition active:scale-95 ${
                    dateLabel === d.label
                      ? "bg-brand text-white shadow-md shadow-brand/30"
                      : "bg-surface text-slate-600 ring-1 ring-teal-900/10"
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
            <span className={labelClass}>Available Time</span>
            <div className="flex flex-wrap gap-2">
              {timeSlots.map((slot) => (
                <button key={slot} onClick={() => setTimeSlot(slot)} aria-pressed={timeSlot === slot} className={chip(timeSlot === slot)}>
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className={labelClass}>Hospital Branch</span>
            <div className="grid grid-cols-2 gap-2">
              {branches.map((b) => (
                <button
                  key={b.slug}
                  onClick={() => setBranchSlug(b.slug)}
                  aria-pressed={branchSlug === b.slug}
                  style={{ minHeight: 40, borderRadius: 999 }}
                  className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap px-2 py-2 text-[12.5px] font-extrabold transition active:scale-95 ${
                    branchSlug === b.slug
                      ? "bg-brand text-white shadow-md shadow-brand/30"
                      : "bg-surface text-slate-600 ring-1 ring-teal-900/10"
                  }`}
                >
                  <Building2 className="h-4 w-4 shrink-0" /> {b.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className={labelClass}>Collection</span>
            <div className="grid grid-cols-2 gap-2">
              {["Visit Lab", "Home Collection"].map((option) => (
                <button
                  key={option}
                  onClick={() => setCollection(option)}
                  aria-pressed={collection === option}
                  style={{ minHeight: 40, borderRadius: 999 }}
                  className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap px-2 py-2 text-[12.5px] font-extrabold transition active:scale-95 ${
                    collection === option
                      ? "bg-brand text-white shadow-md shadow-brand/30"
                      : "bg-surface text-slate-600 ring-1 ring-teal-900/10"
                  }`}
                >
                  {option === "Visit Lab" ? <Building2 className="h-4 w-4" /> : <Home className="h-4 w-4" />}
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-3xl bg-surface px-4 py-2 ring-1 ring-teal-900/5">
            <span className="text-[13px] font-extrabold text-ink">Quantity</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white p-1 ring-1 ring-teal-900/10">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                aria-label="Decrease quantity"
                style={{ width: 32, height: 32 }}
                className="grid place-items-center rounded-full bg-surface text-ink transition active:scale-90"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-7 text-center font-extrabold text-ink">{qty}</span>
              <button
                onClick={() => setQty(Math.min(9, qty + 1))}
                aria-label="Increase quantity"
                style={{ width: 32, height: 32 }}
                className="grid place-items-center rounded-full bg-brand text-white transition active:scale-90"
              >
                <Plus className="h-4 w-4" />
              </button>
            </span>
          </div>

          <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-slate-500">
            <CalendarClock className="h-4 w-4 shrink-0 text-brand" />
            {dateLabel} · {timeSlot} · {branches.find((b) => b.slug === branchSlug)?.name} · {collection}
          </p>

          <button
            onClick={confirm}
            style={confirmButtonStyle}
            className="flex w-full items-center justify-center gap-2 text-[15px] font-extrabold text-white transition active:scale-[0.98]"
          >
            <CheckCircle2 className="h-5 w-5" /> OK, Add to Cart · {formatPkr(treatment.pricePkr * qty)}
          </button>
          <button
            onClick={onClose}
            style={{ height: 48, borderRadius: 999 }}
            className="w-full text-sm font-extrabold text-slate-500 ring-1 ring-teal-900/10 transition active:scale-[0.98]"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
