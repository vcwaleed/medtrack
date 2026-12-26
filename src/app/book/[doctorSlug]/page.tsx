"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { CalendarCheck2, Video, Building2 } from "lucide-react";
import { branches, getDoctor, timeSlots } from "@/data/mock";
import { formatPkr, nextDays, uid } from "@/lib/format";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import { DoctorPhoto, EmptyState, PageHeader, inputClass, labelClass } from "@/components/ui/shared";
import { t } from "@/i18n";

export default function BookAppointmentPage() {
  const params = useParams<{ doctorSlug: string }>();
  const router = useRouter();
  const doctor = getDoctor(params.doctorSlug);
  const profile = useMedTrackStore((s) => s.profile);
  const addBookings = useMedTrackStore((s) => s.addBookings);

  const days = useMemo(() => nextDays(14), []);
  const [patientName, setPatientName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [age, setAge] = useState(profile.age);
  const [gender, setGender] = useState(profile.gender);
  const [branchSlug, setBranchSlug] = useState(doctor?.branchSlugs[0] ?? branches[0].slug);
  const [dateLabel, setDateLabel] = useState(days[0].label);
  const [timeSlot, setTimeSlot] = useState(timeSlots[4]);
  const [visitType, setVisitType] = useState(t("book.inPerson"));
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  if (!doctor) {
    return (
      <div className="px-4 pt-6">
        <EmptyState title={t("book.notFoundTitle")} hint={t("book.notFoundHint")} actionHref="/doctors" actionLabel={t("book.viewDoctors")} />
      </div>
    );
  }

  const confirm = () => {
    if (!patientName.trim()) return setError(t("common.errorPatientName"));
    if (phone.replace(/\D/g, "").length < 10) return setError(t("common.errorPhone"));
    if (!age.trim() || Number(age) <= 0 || Number(age) > 120) return setError(t("common.errorAge"));
    const branch = branches.find((b) => b.slug === branchSlug);
    addBookings(
      [
        {
          id: uid(),
          kind: "doctor",
          title: doctor.name,
          subtitle: `${doctor.specialty} · ${branch?.name ?? ""}${reason.trim() ? ` · ${reason.trim()}` : ""}`,
          branchSlug,
          doctorSlug: doctor.slug,
          dateLabel,
          timeSlot,
          visitType,
          pricePkr: doctor.feePkr,
          patientName: patientName.trim(),
          status: "upcoming",
          createdAt: new Date().toISOString(),
        },
      ],
      t("book.bookedToast", { name: doctor.name, date: dateLabel, time: timeSlot }),
    );
    router.push("/appointments");
  };

  return (
    <div className="animate-fade-up">
      <PageHeader title={t("book.title")} subtitle={t("book.subtitle")} />
      <section className="px-4 pt-4">
        <Link
          href={`/doctors/${doctor.slug}`}
          className="card-shadow flex items-center gap-3.5 rounded-[1.6rem] bg-white p-4 ring-1 ring-teal-900/5"
        >
          <DoctorPhoto
            photoUrl={doctor.photoUrl}
            initials={doctor.initials}
            avatarClass={doctor.avatarClass}
            name={doctor.name}
            size={64}
            className="ring-2 ring-mint-soft"
          />
          <span className="min-w-0 flex-1">
            <span className="block truncate font-extrabold tracking-tight text-ink">{doctor.name}</span>
            <span className="block text-[13px] font-semibold text-brand-dark">
              {doctor.specialty} · {t("common.yearsExperience", { years: doctor.experienceYears })}
            </span>
            <span className="block text-[13px] text-slate-500">{t("doctorDetail.ratingReviews", { rating: doctor.rating.toFixed(1), count: doctor.reviews })}</span>
          </span>
          <span className="shrink-0 font-extrabold text-ink">{formatPkr(doctor.feePkr)}</span>
        </Link>
      </section>

      <form
        className="space-y-4 px-4 pt-5"
        onSubmit={(e) => {
          e.preventDefault();
          confirm();
        }}
      >
        <div>
          <label htmlFor="patientName" className={labelClass}>{t("common.patientName")}</label>
          <input id="patientName" value={patientName} onChange={(e) => setPatientName(e.target.value)} placeholder={t("common.fullNamePlaceholder")} className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>{t("common.phoneNumber")}</label>
          <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t("common.phonePlaceholder")} inputMode="tel" className={inputClass} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="age" className={labelClass}>{t("book.age")}</label>
            <input id="age" value={age} onChange={(e) => setAge(e.target.value)} placeholder={t("book.agePlaceholder")} inputMode="numeric" className={inputClass} />
          </div>
          <div>
            <label htmlFor="gender" className={labelClass}>{t("book.gender")}</label>
            <select id="gender" value={gender} onChange={(e) => setGender(e.target.value)} className={inputClass}>
              <option>{t("common.genderMale")}</option>
              <option>{t("common.genderFemale")}</option>
              <option>{t("common.genderOther")}</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="branch" className={labelClass}>{t("common.hospitalBranch")}</label>
          <select id="branch" value={branchSlug} onChange={(e) => setBranchSlug(e.target.value)} className={inputClass}>
            {doctor.branchSlugs.map((s) => {
              const b = branches.find((x) => x.slug === s);
              return (
                <option key={s} value={s}>
                  {t("common.branchOption", { name: b?.name ?? "", area: b?.area ?? "" })}
                </option>
              );
            })}
          </select>
        </div>
        <div>
          <span className={labelClass}>{t("common.selectDate")}</span>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
            {days.map((d) => (
              <button
                type="button"
                key={d.label}
                onClick={() => setDateLabel(d.label)}
                aria-pressed={dateLabel === d.label}
                className={`flex w-16 shrink-0 flex-col items-center rounded-3xl px-2 py-3 transition active:scale-95 ${
                  dateLabel === d.label
                    ? "bg-deep text-white shadow-md shadow-deep/25"
                    : "bg-white text-slate-600 ring-1 ring-teal-900/10"
                }`}
              >
                <span className="text-[11px] font-extrabold uppercase">{d.weekday}</span>
                <span className="text-xl font-extrabold leading-tight">{d.dayNum}</span>
                <span className="text-[11px] font-semibold opacity-70">{d.month}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className={labelClass}>{t("common.selectTime")}</span>
          <div className="grid grid-cols-4 gap-2">
            {timeSlots.map((slot) => (
              <button
                type="button"
                key={slot}
                onClick={() => setTimeSlot(slot)}
                aria-pressed={timeSlot === slot}
                className={`rounded-full px-1 py-2.5 text-[12px] font-extrabold transition active:scale-95 ${
                  timeSlot === slot
                    ? "bg-brand text-white shadow-md shadow-brand/30"
                    : "bg-white text-slate-600 ring-1 ring-teal-900/10"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className={labelClass}>{t("book.visitType")}</span>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { id: t("book.inPerson"), icon: Building2, hint: t("book.inPersonHint") },
              { id: t("book.videoConsultation"), icon: Video, hint: t("book.videoHint") },
            ].map(({ id, icon: Icon, hint }) => (
              <button
                type="button"
                key={id}
                onClick={() => setVisitType(id)}
                aria-pressed={visitType === id}
                className={`rounded-3xl p-4 text-left transition active:scale-[0.98] ${
                  visitType === id
                    ? "bg-deep text-white shadow-md shadow-deep/25"
                    : "bg-white text-ink ring-1 ring-teal-900/10"
                }`}
              >
                <Icon className="h-6 w-6" />
                <span className="mt-2 block text-sm font-extrabold">{id}</span>
                <span className={`block text-[12px] ${visitType === id ? "text-teal-100/80" : "text-slate-500"}`}>{hint}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="reason" className={labelClass}>{t("book.reason")}</label>
          <textarea
            id="reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder={t("book.reasonPlaceholder")}
            rows={3}
            className={`${inputClass} resize-none`}
          />
        </div>
        <div className="card-shadow rounded-[1.6rem] bg-white p-4 ring-1 ring-teal-900/5">
          <div className="flex justify-between text-sm text-slate-600">
            <span>{t("book.consultationFee")}</span>
            <span className="font-bold text-ink">{formatPkr(doctor.feePkr)}</span>
          </div>
          <div className="mt-1.5 flex justify-between text-sm text-slate-600">
            <span>{t("book.bookingCharges")}</span>
            <span className="font-bold text-emerald-600">{t("common.free")}</span>
          </div>
          <div className="mt-3 flex justify-between border-t border-dashed border-teal-900/10 pt-3">
            <span className="font-extrabold text-ink">{t("book.payAtHospital")}</span>
            <span className="text-lg font-extrabold text-ink">{formatPkr(doctor.feePkr)}</span>
          </div>
          <p className="mt-1 text-[12px] text-slate-400">
            {dateLabel} · {timeSlot} · {visitType}
          </p>
        </div>
        {error && (
          <p role="alert" className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600 ring-1 ring-rose-100">
            {error}
          </p>
        )}
        <div style={{ bottom: 16 }} className="sticky bottom-4 z-30 pb-1">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-warm py-4 text-[15px] font-extrabold text-white shadow-xl shadow-warm/35 transition active:scale-[0.98]"
          >
            <CalendarCheck2 className="h-5 w-5" /> {t("book.confirm")}
          </button>
        </div>
      </form>
    </div>
  );
}
