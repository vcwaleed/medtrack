"use client";

import { useState } from "react";
import { branches } from "@/data/mock";
import { BranchCard } from "@/components/ui/cards";
import { Chip, EmptyState, PageHeader } from "@/components/ui/shared";
import { t } from "@/i18n";

const filters = [
  { id: "all", label: t("locations.filterAll") },
  { id: "24x7", label: t("locations.filter24x7") },
  { id: "lab", label: t("locations.filterLab") },
  { id: "emergency", label: t("locations.filterEmergency") },
] as const;

export default function LocationsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = branches.filter((b) =>
    filter === "all"
      ? true
      : filter === "24x7"
        ? b.open24x7
        : b.services.some((s) => s.toLowerCase() === filter),
  );
  return (
    <div className="animate-fade-up">
      <PageHeader title={t("locations.title")} subtitle={t("locations.subtitle")} />
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pt-4">
        {filters.map((f) => (
          <Chip key={f.id} active={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.label}
          </Chip>
        ))}
      </div>
      <div className="space-y-3 px-4 pt-4">
        {visible.map((b) => (
          <BranchCard key={b.slug} branch={b} />
        ))}
        {visible.length === 0 && (
          <EmptyState title={t("locations.emptyTitle")} hint={t("locations.emptyHint")} />
        )}
      </div>
    </div>
  );
}
