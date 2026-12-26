"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { treatments } from "@/data/mock";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import { TreatmentCard } from "@/components/ui/cards";
import { EmptyState, PageHeader } from "@/components/ui/shared";

export default function TreatmentsPage() {
  const [query, setQuery] = useState("");
  const favoriteIds = useMedTrackStore((s) => s.favoriteTreatmentIds);
  const visible = [...treatments]
    .sort((a, b) => Number(favoriteIds.includes(b.id)) - Number(favoriteIds.includes(a.id)))
    .filter((t) => `${t.name} ${t.category}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="animate-fade-up">
      <PageHeader title="Treatments & Tests" subtitle="Add tests to cart and checkout in minutes" />
      <div className="px-4 pt-4">
        <label className="flex items-center gap-2 rounded-full bg-white px-4 py-3 ring-1 ring-teal-900/10">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search CBC, MRI, Dental…"
            aria-label="Search treatments"
            className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-slate-400"
          />
        </label>
      </div>
      <div className="space-y-3 px-4 pt-4">
        {visible.map((t) => (
          <TreatmentCard key={t.id} treatment={t} />
        ))}
        {visible.length === 0 && (
          <EmptyState title="No treatment found" hint="Try another search." />
        )}
      </div>
    </div>
  );
}
