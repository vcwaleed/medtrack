import type { Metadata } from "next";
import { AlertTriangle, ScrollText } from "lucide-react";
import { PageHeader } from "@/components/ui/shared";
import { t, translations } from "@/i18n";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "seo.termsTitle",
  "seo.termsDescription",
  "/terms",
);

export default function TermsPage() {
  const terms = translations.terms;
  return (
    <div className="animate-fade-up">
      <PageHeader title={t("terms.title")} subtitle={t("terms.subtitle")} />
      <section className="px-4 pt-4">
        <div className="card-shadow rounded-[1.6rem] bg-white p-5 ring-1 ring-teal-900/5">
          <span
            style={{ width: 48, height: 48 }}
            className="grid place-items-center rounded-2xl bg-mint-soft text-brand-dark"
          >
            <ScrollText className="h-6 w-6" />
          </span>
          <p className="mt-3 text-[12px] font-bold uppercase tracking-wide text-slate-400">
            {t("terms.updated")}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{t("terms.intro")}</p>
          <div className="mt-4 flex items-start gap-3 rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-100">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <p className="text-sm leading-relaxed text-amber-900">
              <span className="font-extrabold">{t("terms.emergencyTitle")}</span>{" "}
              {t("terms.emergencyBody")}
            </p>
          </div>
          <div className="mt-2 divide-y divide-teal-900/5">
            {terms.sections.map((section) => (
              <article key={section.heading} className="py-4">
                <h2 className="text-[15px] font-extrabold tracking-tight text-ink">
                  {section.heading}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{section.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
