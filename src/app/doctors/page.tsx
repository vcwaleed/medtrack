"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { doctors, getBranch } from "@/data/mock";
import { DoctorRow } from "@/components/ui/cards";
import { Chip, EmptyState, PageHeader } from "@/components/ui/shared";

function DoctorsList() {
  const params = useSearchParams();
  const branchSlug = params.get("branch");
  const branch = branchSlug ? getBranch(branchSlug) : undefined;
  const specialties = ["All", ...Array.from(new Set(doctors.map((d) => d.specialty)))];
  const [specialty, setSpecialty] = useState(params.get("specialty") ?? "All");
  const [query, setQuery] = useState("");
  const visible = doctors.filter(
    (d) =>
      (!branchSlug || d.branchSlugs.includes(branchSlug)) &&
      (specialty === "All" || d.specialty === specialty) &&
      `${d.name} ${d.specialty}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="animate-fade-up">
      <PageHeader
        title={branch ? `Doctors — ${branch.name}` : "Our Doctors"}
        subtitle="Tap a doctor picture to see full profile"
      />
      <div className="px-4 pt-4">
        <label className="flex items-center gap-2 rounded-full bg-white px-4 py-3 ring-1 ring-teal-900/10">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search doctor or specialty…"
            aria-label="Search doctors"
            className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-slate-400"
          />
        </label>
      </div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pt-3.5">
        {specialties.map((s) => (
          <Chip key={s} active={specialty === s} onClick={() => setSpecialty(s)}>
            {s}
          </Chip>
        ))}
      </div>
      <div className="space-y-3 px-4 pt-4">
        {visible.map((d) => (
          <DoctorRow key={d.slug} doctor={d} />
        ))}
        {visible.length === 0 && (
          <EmptyState title="No doctor found" hint="Try another specialty or search." />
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
