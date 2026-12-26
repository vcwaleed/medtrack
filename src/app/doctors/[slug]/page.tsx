import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { BadgeCheck, BriefcaseMedical, CalendarCheck2, MapPin, Star, Users } from "lucide-react";
import { branchNames, doctors, getBranch, getDoctor, timeSlots } from "@/data/mock";
import { formatPkr } from "@/lib/format";
import { DoctorFavorite } from "@/components/ui/DoctorFavorite";
import { DoctorPhoto, PageHeader } from "@/components/ui/shared";
import { t, translations } from "@/i18n";

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) return {};
  return pageMetadata("seo.doctorTitle", "seo.doctorDescription", `/doctors/${slug}`, {
    name: doctor.name,
    specialty: doctor.specialty,
    fee: formatPkr(doctor.feePkr),
    rating: doctor.rating,
  });
}

export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) notFound();
  return (
    <div className="animate-fade-up">
      <PageHeader title={t("doctorDetail.title")} subtitle={doctor.specialty} />
      <section className="px-4 pt-4">
        <div className="card-shadow rounded-[1.9rem] bg-white p-5 text-center ring-1 ring-teal-900/5">
          <div className="relative mx-auto w-fit">
            <DoctorPhoto
              photoUrl={doctor.photoUrl}
              initials={doctor.initials}
              avatarClass={doctor.avatarClass}
              name={doctor.name}
              size={128}
              className="text-4xl ring-4 ring-mint-soft"
            />
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-deep px-2.5 py-1 text-[11px] font-extrabold text-white shadow">
              {t("doctorDetail.ratingReviews", { rating: doctor.rating.toFixed(1), count: doctor.reviews })}
            </span>
          </div>
          <h2 className="mt-5 flex items-center justify-center gap-1.5 text-[1.4rem] font-extrabold tracking-tight text-ink">
            {doctor.name}
            <BadgeCheck className="h-5 w-5 text-brand" />
          </h2>
          <p className="mt-0.5 font-bold text-brand-dark">{doctor.specialty}</p>
          <p className="mt-1 flex items-center justify-center gap-1 text-[13px] text-slate-500">
            <MapPin className="h-4 w-4" /> {branchNames(doctor)}
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {[
              { icon: BriefcaseMedical, value: t("common.yearsShort", { years: doctor.experienceYears }), label: t("doctorDetail.experience") },
              { icon: Star, value: doctor.rating.toFixed(1), label: t("doctorDetail.rating") },
              { icon: Users, value: `${doctor.reviews}`, label: t("doctorDetail.patients") },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="rounded-2xl bg-surface px-2 py-3 ring-1 ring-teal-900/5">
                <Icon className="mx-auto h-5 w-5 text-brand" />
                <p className="mt-1 font-extrabold text-ink">{value}</p>
                <p className="text-[11px] font-semibold text-slate-400">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-2xl bg-mint-soft px-4 py-3">
            <span className="text-sm font-semibold text-slate-600">{t("doctorDetail.consultationFee")}</span>
            <span className="text-lg font-extrabold text-ink">{formatPkr(doctor.feePkr)}</span>
          </div>
          <div className="mt-3 flex justify-center">
            <DoctorFavorite slug={doctor.slug} name={doctor.name} />
          </div>
        </div>
      </section>

      <section className="px-4 pt-6">
        <h3 className="text-lg font-extrabold tracking-tight text-ink">{t("doctorDetail.about")}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{doctor.about}</p>
      </section>

      <section className="px-4 pt-6">
        <h3 className="text-lg font-extrabold tracking-tight text-ink">{t("doctorDetail.availableAt")}</h3>
        <div className="mt-2.5 space-y-2.5">
          {doctor.branchSlugs.map((s) => {
            const branch = getBranch(s);
            if (!branch) return null;
            return (
              <Link
                key={s}
                href={`/locations/${s}`}
                className="card-shadow flex items-center gap-3 rounded-3xl bg-white p-4 ring-1 ring-teal-900/5 transition active:scale-[0.99]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mint-soft text-brand-dark">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold text-ink">{branch.name}</span>
                  <span className="block truncate text-[13px] text-slate-500">{branch.address}</span>
                </span>
                <span className="shrink-0 text-[12px] font-bold text-slate-400">{branch.timing}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="px-4 pt-6">
        <h3 className="text-lg font-extrabold tracking-tight text-ink">{t("doctorDetail.schedule")}</h3>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {translations.data.days.map((day) => (
            <span
              key={day}
              className={`rounded-full px-3 py-1.5 text-[12px] font-extrabold ${
                doctor.availableDays.includes(day)
                  ? "bg-deep text-white"
                  : "bg-white text-slate-300 ring-1 ring-teal-900/10"
              }`}
            >
              {day}
            </span>
          ))}
        </div>
        <p className="mt-3 text-[13px] font-semibold text-slate-500">
          {t("doctorDetail.typicalSlots", { slots: timeSlots.slice(0, 4).join(" · ") })}{" "}
          <span className="font-extrabold text-brand-dark">{doctor.nextSlot}</span>
        </p>
      </section>

      <div style={{ bottom: 16 }} className="sticky bottom-4 z-30 px-4 pt-6">
        <Link
          href={`/book/${doctor.slug}`}
          className="flex items-center justify-center gap-2 rounded-full bg-warm py-4 text-[15px] font-extrabold text-white shadow-xl shadow-warm/35 transition active:scale-[0.98]"
        >
          <CalendarCheck2 className="h-5 w-5" /> {t("doctorDetail.bookAppointment")} · {formatPkr(doctor.feePkr)}
        </Link>
      </div>
    </div>
  );
}
