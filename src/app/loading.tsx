import { t } from "@/i18n";

export default function Loading() {
  return (
    <div className="space-y-4 px-4 pt-6" aria-label={t("common.loading")}>
      <div className="skeleton h-44 rounded-[1.9rem]" />
      <div className="skeleton h-6 w-1/2 rounded-full" />
      <div className="skeleton h-32 rounded-[1.6rem]" />
      <div className="skeleton h-32 rounded-[1.6rem]" />
    </div>
  );
}
