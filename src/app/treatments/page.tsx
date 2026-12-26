"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, Search, X } from "lucide-react";
import { treatments } from "@/data/mock";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import { TreatmentCard } from "@/components/ui/cards";
import { EmptyState, PageHeader } from "@/components/ui/shared";
import { t } from "@/i18n";

function TreatmentsList() {
  const selected = useSearchParams().get("selected");
  const [query, setQuery] = useState("");
  const favoriteIds = useMedTrackStore((s) => s.favoriteTreatmentIds);
  const visible = [...treatments]
    .sort((a, b) => Number(favoriteIds.includes(b.id)) - Number(favoriteIds.includes(a.id)))
    .filter((t) => `${t.name} ${t.category}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="animate-fade-up">
      <PageHeader title={t("treatments.title")} subtitle={t("treatments.subtitle")} />
      {selected === "lab-tests" && (
        <div className="px-4 pt-4">
          <div
            style={{ borderRadius: 26, background: "linear-gradient(135deg, #07303a 0%, #0b4a52 55%, #07957f 130%)" }}
            className="flex items-center gap-3 rounded-[1.6rem] p-4 text-white shadow-lg shadow-deep/25"
          >
            <span style={{ width: 44, height: 44, minWidth: 44, minHeight: 44 }} className="grid shrink-0 place-items-center rounded-full bg-mint text-deep ring-4 ring-white/15">
              <Check className="h-6 w-6" strokeWidth={3} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-mint">{t("treatments.selectedCategory")}</p>
              <p className="truncate text-lg font-extrabold leading-tight tracking-tight">{t("treatments.labTests")}</p>
              <p className="truncate text-[12.5px] font-medium text-teal-100/85">
                {t("treatments.labTestsLine", { count: treatments.length })}
              </p>
            </div>
            <Link href="/treatments" aria-label={t("treatments.clearSelectedLabel")} style={{ width: 36, height: 36, minWidth: 36, minHeight: 36 }} className="grid shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 transition active:scale-90">
              <X className="h-5 w-5" />
            </Link>
          </div>
        </div>
      )}
      <div className="px-4 pt-4">
        <label className="flex items-center gap-2 rounded-full bg-white px-4 py-3 ring-1 ring-teal-900/10">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("treatments.searchPlaceholder")}
            aria-label={t("treatments.searchLabel")}
            className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-slate-400"
          />
        </label>
      </div>
      <div className="space-y-3 px-4 pt-4">
        {visible.map((t) => (
          <TreatmentCard key={t.id} treatment={t} />
        ))}
        {visible.length === 0 && (
          <EmptyState title={t("treatments.emptyTitle")} hint={t("treatments.emptyHint")} />
        )}
      </div>
    </div>
  );
}

export default function TreatmentsPage() {
  return (
    <Suspense fallback={<div className="skeleton mx-4 mt-6 h-40 rounded-[1.6rem]" />}>
      <TreatmentsList />
    </Suspense>
  );
}
