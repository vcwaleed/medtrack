"use client";

import { CalendarCheck, Heart, MapPin, Trash2, User } from "lucide-react";
import { formatPkr, scrollToSection } from "@/lib/format";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import { SectionHeading } from "@/components/ui/shared";

export function BookingsProfile() {
  const bookings = useMedTrackStore((s) => s.bookings);
  const cancelBooking = useMedTrackStore((s) => s.cancelBooking);
  const favoriteDoctors = useMedTrackStore((s) => s.favoriteDoctorIds.length);
  const favoriteServices = useMedTrackStore((s) => s.favoriteServiceIds.length);

  return (
    <>
      <section id="bookings" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
          <SectionHeading
            eyebrow="Your appointments"
            title="My Bookings"
            description="Bookings you confirm on this page are saved on your device and stay here even offline."
          />
          {bookings.length === 0 ? (
            <div className="rounded-[1.75rem] border border-dashed border-teal-900/15 bg-white/70 px-6 py-10 text-center">
              <CalendarCheck className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-3 font-bold text-slate-800">No bookings yet</p>
              <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
                Book a doctor or a lab test above and it will appear here instantly.
              </p>
              <button
                onClick={() => scrollToSection("doctors")}
                className="mt-4 rounded-full bg-brand px-5 py-2.5 text-sm font-extrabold text-white shadow-md shadow-brand/30 transition hover:bg-brand-dark active:scale-[0.98]"
              >
                Find a Doctor
              </button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {bookings.map((booking) => (
                <article key={booking.id} className="card-shadow rounded-[1.75rem] bg-white p-5 ring-1 ring-teal-900/5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-brand">
                        {booking.kind === "doctor" ? "Doctor appointment" : "Lab test"}
                      </p>
                      <h3 className="mt-1 font-bold leading-snug text-slate-900">{booking.title}</h3>
                      <p className="mt-0.5 text-[13px] text-slate-500">{booking.subtitle}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                      Confirmed
                    </span>
                  </div>
                  <dl className="mt-4 space-y-1.5 text-sm text-slate-600">
                    <div className="flex justify-between"><dt>Date</dt><dd className="font-semibold text-slate-900">{booking.dateLabel}</dd></div>
                    <div className="flex justify-between"><dt>Time</dt><dd className="font-semibold text-slate-900">{booking.timeSlot}</dd></div>
                    <div className="flex justify-between"><dt>Visit type</dt><dd className="font-semibold text-slate-900">{booking.visitType}</dd></div>
                    <div className="flex justify-between"><dt>Amount</dt><dd className="font-semibold text-slate-900">{formatPkr(booking.pricePkr)}</dd></div>
                  </dl>
                  <button
                    onClick={() => cancelBooking(booking.id)}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-rose-50 px-3.5 py-2 text-sm font-bold text-rose-600 transition hover:bg-rose-100 active:scale-[0.98]"
                  >
                    <Trash2 className="h-4 w-4" /> Cancel booking
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="profile" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
          <div className="flex flex-col gap-5 card-shadow rounded-[2rem] bg-deep p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-brand to-mint text-white">
              <User className="h-8 w-8" />
            </span>
            <div className="flex-1">
              <h2 className="text-xl font-extrabold tracking-tight">Guest Profile</h2>
              <p className="mt-1 flex items-center gap-1 text-sm text-teal-50/75">
                <MapPin className="h-4 w-4" /> Islamabad, Pakistan · Account sign-in comes with the backend phase.
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-teal-50">
                <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
                {favoriteDoctors} favorite doctors · {favoriteServices} favorite services · {bookings.length} bookings
              </p>
            </div>
            <button
              onClick={() => scrollToSection("services")}
              className="shrink-0 rounded-2xl bg-warm px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-warm/30 transition hover:brightness-105 active:scale-[0.98]"
            >
              Book a Test
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
