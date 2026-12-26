"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { categories } from "@/data/mock";
import { CategoryTile } from "@/components/ui/cards";
import { EmptyState, PageHeader } from "@/components/ui/shared";
import { t } from "@/i18n";

export default function CategoriesPage() {
  const [query, setQuery] = useState("");
  const visible = categories.filter((c) =>
    `${c.name} ${c.tagline} ${c.specialty}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="animate-fade-up">
      <PageHeader
        title={t("categories.title")}
        subtitle={t("categories.subtitle")}
      />
      <div className="px-4 pt-4">
        <label className="flex items-center gap-2 rounded-full bg-white px-4 py-3 ring-1 ring-teal-900/10">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("categories.searchPlaceholder")}
            aria-label={t("categories.searchLabel")}
            className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-slate-400"
          />
        </label>
      </div>
      {/* Vertical scroll list of full-width capsule rows */}
      <div className="flex flex-col gap-3 px-4 pt-4">
        {visible.map((category) => (
          <CategoryTile key={category.slug} category={category} wide />
        ))}
      </div>
      {visible.length === 0 && (
        <div className="px-4 pt-4">
          <EmptyState title={t("categories.emptyTitle")} hint={t("categories.emptyHint")} />
        </div>
      )}
      <p className="px-4 pt-6 text-center text-[12px] leading-relaxed text-slate-400">
        {t("categories.footerLineOne")}
        <br />
        {t("categories.footerLineTwo")}
      </p>
    </div>
  );
}
