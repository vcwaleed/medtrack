import { t, translations } from "@/i18n";

export function formatPkr(amount: number): string {
  return `${t("common.currency")} ${amount.toLocaleString(translations.meta.numberLocale)}`;
}

export interface DayOption {
  label: string; // "Sat, 27 Dec 2026"
  weekday: string; // "Sat"
  dayNum: string; // "27"
  month: string; // "Dec"
}

export function nextDays(count: number): DayOption[] {
  const fmt = (d: Date, opts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(translations.meta.locale, opts).format(d);
  return Array.from({ length: count }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      label: `${fmt(d, { weekday: "short" })}, ${fmt(d, { day: "numeric", month: "short", year: "numeric" })}`,
      weekday: i === 0 ? t("common.today") : fmt(d, { weekday: "short" }),
      dayNum: fmt(d, { day: "numeric" }),
      month: fmt(d, { month: "short" }),
    };
  });
}

export const uid = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
