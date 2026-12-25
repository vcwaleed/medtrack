"use client";

import { useEffect, useMemo, useState } from "react";
import { Building2, CalendarCheck, Clock, Home, Video, X } from "lucide-react";
import { timeSlots } from "@/data/mock";
import { formatPkr, scrollToSection } from "@/lib/format";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import type { BookingTarget } from "@/types";

function nextDays(count: number) {
  const days: { label: string; weekday: string; day: string }[] = [];
  const now = new Date();
  for (let i = 0; i < count; i += 1) {
    const date = new Date(now);
    date.setDate(now.getDate() + i);
    const weekday = date.toLocaleDateString("en-PK", { weekday: "short" });
    const day = date.toLocaleDateString("en-PK", { day: "numeric", month: "short" });
    const prefix = i === 0 ? "Today" : i === 1 ? "Tomorrow" : weekday;
    days.push({ label: `${prefix}, ${day}`, weekday, day });
  }
  return days;
}

function BookingSheet({ target }: { target: BookingTarget }) {
  const closeBooking = useMedTrackStore((s) => s.closeBooking);
  const addBooking = useMedTrackStore((s) => s.addBooking);
  const days = useMemo(() => nextDays(7), []);
  const [dateLabel, setDateLabel] = useState(days[0].label);
  const [timeSlot, setTimeSlot] = useState<string | null>(null);
  const visitOptions =
    target.kind === "doctor"
      ? [
          { label: "In-Person", Icon: Building2 },
          { label: "Video Consultation", Icon: Video },
        ]
      : [
          { label: "Visit Lab", Icon: Building2 },
          { label: "Home Collection", Icon: Home },
        ];
  const [visitType, setVisitType] = useState(visitOptions[0].label);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBooking();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [closeBooking]);

  const confirm = () => {
    if (!timeSlot) return;
    addBooking({
      id: `${Date.now()}`,
      kind: target.kind,
      title: target.title,
      subtitle: target.subtitle,
      dateLabel,
      timeSlot,
      visitType,
      pricePkr: target.pricePkr,
      createdAt: new Date().toISOString(),
    });
    setTimeout(() => scrollToSection("bookings"), 350);
  };

  return (
    <div className="fixed inset-0 z-[65] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={`Book ${target.title}`}>
      <button className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px]" onClick={closeBooking} aria-label="Close booking" />
      <div className="animate-sheet relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] bg-white p-5 shadow-2xl sm:rounded-[2rem] sm:p-6">
        <div className="mb-1 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
              {target.kind === "doctor" ? "Doctor appointment" : "Lab test booking"}
            </p>
            <h3 className="mt-1 text-xl font-bold tracking-tight text-slate-900">{target.title}</h3>
            <p className="mt-0.5 text-sm text-slate-500">{target.subtitle}</p>
          </div>
          <button onClick={closeBooking} aria-label="Close" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200">
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mb-2 mt-5 flex items-center gap-1.5 text-sm font-bold text-slate-900">
          <CalendarCheck className="h-4 w-4 text-brand" /> Choose a date
        </p>
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          {days.map((day) => (
            <button
              key={day.label}
              onClick={() => setDateLabel(day.label)}
              className={`shrink-0 rounded-2xl border px-3.5 py-2.5 text-center transition active:scale-95 ${
                dateLabel === day.label
                  ? "border-deep bg-deep text-white shadow-md shadow-deep/25"
                  : "border-slate-200 bg-white text-slate-700 hover:border-brand/50"
              }`}
            >
              <span className="block text-[11px] font-semibold uppercase tracking-wide opacity-80">{day.weekday}</span>
              <span className="block text-sm font-bold">{day.day}</span>
            </button>
          ))}
        </div>

        <p className="mb-2 mt-5 flex items-center gap-1.5 text-sm font-bold text-slate-900">
          <Clock className="h-4 w-4 text-brand" /> Available time slots
        </p>
        <div className="grid grid-cols-4 gap-2">
          {timeSlots.map((slot) => (
            <button
              key={slot}
              onClick={() => setTimeSlot(slot)}
              className={`rounded-xl border px-1 py-2.5 text-[13px] font-semibold transition active:scale-95 ${
                timeSlot === slot
                  ? "border-brand bg-mint-soft text-brand-dark ring-1 ring-brand"
                  : "border-slate-200 text-slate-600 hover:border-brand/50"
              }`}
            >
              {slot}
            </button>
          ))}
        </div>

        <p className="mb-2 mt-5 text-sm font-bold text-slate-900">Visit type</p>
        <div className="grid grid-cols-2 gap-2">
          {visitOptions.map(({ label, Icon }) => (
            <button
              key={label}
              onClick={() => setVisitType(label)}
              className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-sm font-semibold transition active:scale-[0.98] ${
                visitType === label
                  ? "border-brand bg-mint-soft text-brand-dark ring-1 ring-brand"
                  : "border-slate-200 text-slate-600 hover:border-brand/50"
              }`}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between rounded-2xl bg-surface px-4 py-3 ring-1 ring-teal-900/5">
          <span className="text-sm text-slate-500">{target.kind === "doctor" ? "Consultation fee" : "Estimated price"}</span>
          <span className="text-lg font-bold text-slate-900">{formatPkr(target.pricePkr)}</span>
        </div>

        <button
          onClick={confirm}
          disabled={!timeSlot}
          className="mt-4 w-full rounded-2xl bg-brand py-3.5 text-base font-extrabold text-white shadow-md shadow-brand/30 transition hover:bg-brand-dark active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
        >
          {timeSlot ? `Confirm — ${dateLabel}, ${timeSlot}` : "Select a time slot to confirm"}
        </button>
        <p className="mt-3 text-center text-xs text-slate-400">
          Demo booking with mock data. No payment is taken.
        </p>
      </div>
    </div>
  );
}

export function BookingModal() {
  const target = useMedTrackStore((s) => s.bookingTarget);
  if (!target) return null;
  return <BookingSheet key={`${target.kind}-${target.id}`} target={target} />;
}
