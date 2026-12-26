import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { Building2, CalendarCheck2, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { branches, doctorsByBranch, getBranch, treatments } from "@/data/mock";
import { DoctorRow, TreatmentCard } from "@/components/ui/cards";
import { PageHeader, Rating, SectionHeading } from "@/components/ui/shared";
import { t } from "@/i18n";

export function generateStaticParams() {
  return branches.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const branch = getBranch(slug);
  if (!branch) return {};
  return pageMetadata("seo.branchTitle", "seo.branchDescription", `/locations/${slug}`, {
    name: branch.name,
    address: branch.address,
    timing: branch.timing,
  });
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const branch = getBranch(slug);
  if (!branch) notFound();
  const branchDoctors = doctorsByBranch(slug);
  return (
    <div className="animate-fade-up">
      <PageHeader title={branch.name} subtitle={t("locations.branchSubtitle")} />
      <section className="px-4 pt-4">
        <div className="relative overflow-hidden rounded-[1.9rem] bg-gradient-to-br from-deep via-deep-2 to-brand p-5 text-white shadow-xl shadow-deep/25">
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-14 h-40 w-40 rounded-full bg-mint/25 blur-2xl" />
          <div className="relative flex items-start gap-4">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white/15 ring-2 ring-white/30 backdrop-blur">
              <Building2 className="h-8 w-8" />
            </span>
            <div className="min-w-0">
              <h2 className="text-[1.35rem] font-extrabold leading-tight tracking-tight">
                {branch.name}
                {branch.flagship && (
                  <span className="ml-2 align-middle rounded-full bg-warm px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white">
                    {t("locations.flagship")}
                  </span>
                )}
              </h2>
              <p className="mt-1 flex items-start gap-1 text-[13px] leading-snug text-teal-50/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {branch.address} · {t("common.distanceAway", { distance: branch.distanceKm })}
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-teal-50/90">
                <Clock className="h-4 w-4" /> {branch.timing}
                <span className={`ml-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-extrabold ${branch.isOpen ? "bg-emerald-400/20 text-emerald-200" : "bg-rose-400/20 text-rose-200"}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${branch.isOpen ? "bg-emerald-300" : "bg-rose-300"}`} />
                  {branch.isOpen ? t("locations.openNow") : t("locations.closed")}
                </span>
              </p>
            </div>
          </div>
          <div className="relative mt-4 flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15 backdrop-blur">
            <span className="text-white [&_span]:text-white">
              <Rating value={branch.rating} reviews={branch.reviews} />
            </span>
            <span className="text-[12px] font-bold text-teal-50/80">{t("locations.doctorsHereCount", { count: branchDoctors.length })}</span>
          </div>
          <div className="relative mt-3.5 grid grid-cols-2 gap-2.5">
            <a
              href={`tel:${branch.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-extrabold text-deep shadow transition active:scale-[0.98]"
            >
              <Phone className="h-4 w-4" /> {branch.phone}
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t("locations.mapsQuery", { address: branch.address }))}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/15 px-4 py-3 text-sm font-extrabold text-white ring-1 ring-white/30 backdrop-blur transition active:scale-[0.98]"
            >
              <Navigation className="h-4 w-4" /> {t("locations.directions")}
            </a>
          </div>
        </div>
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {branch.services.map((s) => (
            <span key={s} className="rounded-full bg-white px-3 py-1.5 text-[12px] font-bold text-slate-600 ring-1 ring-teal-900/10">
              {s}
            </span>
          ))}
        </div>
      </section>

      <section className="px-4 pt-7">
        <SectionHeading
          title={t("locations.doctors")}
          seeAllHref={`/doctors?branch=${branch.slug}`}
        />
        <div className="space-y-3">
          {branchDoctors.map((d) => (
            <DoctorRow key={d.slug} doctor={d} />
          ))}
        </div>
      </section>

      <section className="px-4 pt-7">
        <SectionHeading title={t("locations.treatments")} seeAllHref="/treatments" />
        <div className="space-y-3">
          {treatments.slice(0, 3).map((t) => (
            <TreatmentCard key={t.id} treatment={t} />
          ))}
        </div>
      </section>

      <div style={{ bottom: 16 }} className="sticky bottom-4 z-30 px-4 pt-6">
        <Link
          href={`/doctors?branch=${branch.slug}`}
          className="flex items-center justify-center gap-2 rounded-full bg-warm py-4 text-[15px] font-extrabold text-white shadow-xl shadow-warm/35 transition active:scale-[0.98]"
        >
          <CalendarCheck2 className="h-5 w-5" /> {t("locations.bookAtBranch", { name: branch.name })}
        </Link>
      </div>
    </div>
  );
}
