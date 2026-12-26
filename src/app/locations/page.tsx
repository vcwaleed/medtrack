"use client";

import { useState } from "react";
import { branches } from "@/data/mock";
import { BranchCard } from "@/components/ui/cards";
import { Chip, EmptyState, PageHeader } from "@/components/ui/shared";

const filters = [
  { id: "all", label: "All Branches" },
  { id: "24x7", label: "24/7 Open" },
  { id: "lab", label: "With Lab" },
  { id: "emergency", label: "Emergency" },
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
      <PageHeader title="Hospital Locations" subtitle="MedTrack Hospital branches in Lahore" />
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
          <EmptyState title="No branch found" hint="Try another filter." />
        )}
      </div>
    </div>
  );
}
