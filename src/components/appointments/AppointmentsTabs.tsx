"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarClock, FileCheck2, FlaskConical, Stethoscope, XCircle } from "lucide-react";
import { pastTreatments } from "@/data/mock";
import { formatPkr } from "@/lib/format";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import type { Booking } from "@/types";
import { EmptyState } from "@/components/ui/shared";
import { t } from "@/i18n";

function BookingCard({ booking }: { booking: Booking }) {
  const cancelBooking = useMedTrackStore((s) => s.cancelBooking);
  const Icon = booking.kind === "doctor" ? Stethoscope : FlaskConical;
  const statusStyle =
    booking.status === "upcoming"
      ? "bg-mint-soft text-brand-dark"
      : booking.status === "completed"
        ? "bg-sky-50 text-sky-700"
        : "bg-rose-50 text-rose-600";
  return (
    <article className="card-shadow rounded-[1.6rem] bg-white p-4 ring-1 ring-teal-900/5">
      <div className="flex items-start gap-3.5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-deep to-brand text-white">
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-extrabold leading-snug tracking-tight text-ink">{booking.title}</h3>
            <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-extrabold capitalize ${statusStyle}`}>
              {t(
                booking.status === "upcoming"
                  ? "appointments.statusUpcoming"
                  : booking.status === "completed"
                    ? "appointments.statusCompleted"
                    : "appointments.statusCancelled",
              )}
            </span>
          </div>
          <p className="mt-0.5 text-[13px] text-slate-500">{booking.subtitle}</p>
          <p className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-slate-600">
            <CalendarClock className="h-4 w-4 text-brand" />
            {booking.dateLabel} · {booking.timeSlot} · {booking.visitType}
          </p>
          <p className="mt-1 text-[13px] text-slate-500">
            {t("appointments.patient")} <span className="font-semibold text-ink">{booking.patientName}</span>
            {" · "}
            <span className="font-extrabold text-ink">{formatPkr(booking.pricePkr)}</span>
          </p>
          {booking.reportStatus && (
            <p className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-[11px] font-bold text-slate-600 ring-1 ring-teal-900/5">
              <FileCheck2 className="h-3.5 w-3.5 text-brand" /> {booking.reportStatus}
            </p>
          )}
        </div>
      </div>
      {booking.status === "upcoming" && (
        <div className="mt-3.5 flex gap-2.5 border-t border-dashed border-teal-900/10 pt-3">
          <Link
            href={`/locations/${booking.branchSlug}`}
            className="flex-1 rounded-full bg-surface py-2.5 text-center text-sm font-extrabold text-brand-dark ring-1 ring-teal-900/10 transition active:scale-[0.98]"
          >
            {t("appointments.viewBranch")}
          </Link>
          <button
            onClick={() => cancelBooking(booking.id)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-rose-50 py-2.5 text-sm font-extrabold text-rose-600 ring-1 ring-rose-100 transition active:scale-[0.98]"
          >
            <XCircle className="h-4 w-4" /> {t("appointments.cancel")}
          </button>
        </div>
      )}
    </article>
  );
}

export function AppointmentsTabs() {
  const bookings = useMedTrackStore((s) => s.bookings);
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const upcoming = bookings.filter((b) => b.status === "upcoming");
  const past = [
    ...bookings.filter((b) => b.status !== "upcoming"),
    ...pastTreatments,
  ];
  const list = tab === "upcoming" ? upcoming : past;
  return (
    <div>
      <div className="grid grid-cols-2 gap-1 rounded-full bg-white p-1 ring-1 ring-teal-900/10" role="tablist" aria-label={t("appointments.tabsLabel")}>
        {(
          [
            { id: "upcoming", label: t("appointments.upcoming", { count: upcoming.length }) },
            { id: "past", label: t("appointments.past", { count: past.length }) },
          ] as const
        ).map(({ id, label }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`rounded-full py-2.5 text-sm font-extrabold transition active:scale-[0.98] ${
              tab === id ? "bg-deep text-white shadow-md shadow-deep/25" : "text-slate-500 hover:text-brand-dark"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-4 space-y-3">
        {list.map((b) => (
          <BookingCard key={b.id} booking={b} />
        ))}
        {list.length === 0 && (
          <EmptyState
            title={tab === "upcoming" ? t("appointments.emptyUpcomingTitle") : t("appointments.emptyPastTitle")}
            hint={
              tab === "upcoming"
                ? t("appointments.emptyUpcomingHint")
                : t("appointments.emptyPastHint")
            }
            actionHref={tab === "upcoming" ? "/doctors" : undefined}
            actionLabel={tab === "upcoming" ? t("appointments.bookAppointment") : undefined}
          />
        )}
      </div>
    </div>
  );
}
