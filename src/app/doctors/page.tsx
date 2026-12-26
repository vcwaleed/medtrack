"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Search, X } from "lucide-react";
import { categories, doctors, getBranch } from "@/data/mock";
import { DoctorRow } from "@/components/ui/cards";
import { EmptyState, PageHeader } from "@/components/ui/shared";
import { t } from "@/i18n";

function DoctorsList() {
  const params = useSearchParams();
  const branchSlug = params.get("branch");
  const branch = branchSlug ? getBranch(branchSlug) : undefined;
  const doctorCategories = categories.filter((c) => c.specialty);
  const [specialty, setSpecialty] = useState(params.get("specialty") ?? "All");
  const [query, setQuery] = useState("");
  const selectedCategory = doctorCategories.find((c) => c.specialty === specialty);
  const visible = doctors.filter(
    (d) =>
      (!branchSlug || d.branchSlugs.includes(branchSlug)) &&
      (specialty === "All" || d.specialty === specialty) &&
      `${d.name} ${d.specialty}`.toLowerCase().includes(query.toLowerCase()),
  );

  const capsule = (active: boolean) =>
    `inline-flex shrink-0 snap-start items-center gap-1.5 rounded-full px-4 text-[13px] font-extrabold transition active:scale-95 ${
      active
        ? "bg-brand text-white shadow-md shadow-brand/30"
        : "bg-white text-slate-600 ring-1 ring-teal-900/10 hover:text-brand-dark"
    }`;

  return (
    <div className="animate-fade-up">
      <PageHeader
        title={
          selectedCategory
            ? selectedCategory.name
            : branch
              ? t("doctors.atBranchTitle", { name: branch.name })
              : t("doctors.title")
        }
        subtitle={
          selectedCategory
            ? t("doctors.selectedSubtitle")
            : t("doctors.subtitle")
        }
      />

      {selectedCategory && (
        <div className="px-4 pt-4">
          <div
            style={{ borderRadius: 26, background: "linear-gradient(135deg, #07303a 0%, #0b4a52 55%, #07957f 130%)" }}
            className="flex items-center gap-3 rounded-[1.6rem] p-4 text-white shadow-lg shadow-deep/25"
          >
            <span
              style={{ width: 44, height: 44, minWidth: 44, minHeight: 44 }}
              className="grid shrink-0 place-items-center rounded-full bg-mint text-deep ring-4 ring-white/15"
            >
              <Check className="h-6 w-6" strokeWidth={3} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-mint">
                {t("doctors.selectedCategory")}
              </p>
              <p className="truncate text-lg font-extrabold leading-tight tracking-tight">
                {selectedCategory.name}
              </p>
              <p className="truncate text-[12.5px] font-medium text-teal-100/85">
                {selectedCategory.tagline} · {t(visible.length === 1 ? "common.doctorAvailableOne" : "common.doctorAvailableMany", { count: visible.length })}
              </p>
            </div>
            <button
              onClick={() => setSpecialty("All")}
              aria-label={t("doctors.clearSelectedLabel")}
              style={{ width: 36, height: 36, minWidth: 36, minHeight: 36 }}
              className="grid shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 transition active:scale-90"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      <div className="px-4 pt-4">
        <label className="flex items-center gap-2 rounded-full bg-white px-4 py-3 ring-1 ring-teal-900/10">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("doctors.searchPlaceholder")}
            aria-label={t("doctors.searchLabel")}
            className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-slate-400"
          />
        </label>
      </div>

      {/* Category capsules — the selected one is filled with a check */}
      <div
        style={{ display: "flex", overflowX: "auto" }}
        className="no-scrollbar snap-x gap-2 px-4 pb-1 pt-3.5"
        aria-label={t("doctors.categoriesLabel")}
      >
        <button
          onClick={() => setSpecialty("All")}
          aria-pressed={specialty === "All"}
          style={{ height: 44, minHeight: 44, borderRadius: 999 }}
          className={capsule(specialty === "All")}
        >
          {specialty === "All" && <Check className="h-4 w-4" strokeWidth={3} />}
          {t("doctors.allDoctors")}
        </button>
        {doctorCategories.map((category) => {
          const active = specialty === category.specialty;
          return (
            <button
              key={category.slug}
              onClick={() => setSpecialty(category.specialty)}
              aria-pressed={active}
              style={{ height: 44, minHeight: 44, borderRadius: 999 }}
              className={capsule(active)}
            >
              {active && <Check className="h-4 w-4" strokeWidth={3} />}
              {category.name}
            </button>
          );
        })}
      </div>

      <div className="space-y-3 px-4 pt-3">
        {visible.map((d) => (
          <DoctorRow key={d.slug} doctor={d} />
        ))}
        {visible.length === 0 && (
          <EmptyState title={t("doctors.emptyTitle")} hint={t("doctors.emptyHint")} />
        )}
      </div>
    </div>
  );
}

export default function DoctorsPage() {
  return (
    <Suspense fallback={<div className="skeleton mx-4 mt-6 h-40 rounded-[1.6rem]" />}>
      <DoctorsList />
    </Suspense>
  );
}
