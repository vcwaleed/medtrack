import Link from "next/link";
import { t, versionLabel } from "@/i18n";

/** Normal page footer (not fixed): brand, Terms, version, maker credit. */
export function Footer() {
  return (
    <footer className="mt-10 border-t border-teal-900/10 px-4 pb-8 pt-6 text-center text-[12px] leading-relaxed text-slate-400">
      <p className="text-sm font-extrabold tracking-tight text-ink">
        {t("common.brandFirst")}
        <span className="text-brand">{t("common.brandSecond")}</span>{" "}
        {t("common.hospital")}
      </p>
      <p className="mt-1">{t("footer.branches")}</p>
      <p className="mt-3">
        <Link
          href="/terms"
          className="font-extrabold text-brand-dark underline decoration-brand/40 underline-offset-4 transition hover:text-brand"
        >
          {t("footer.terms")}
        </Link>
      </p>
      <p className="mt-3 font-semibold">{versionLabel()}</p>
      <p className="mt-1">
        {t("footer.madeBy")}{" "}
        <a
          href="https://talhawaleed.online"
          target="_blank"
          rel="noopener noreferrer"
          className="font-extrabold text-brand-dark underline decoration-brand/40 underline-offset-4 transition hover:text-brand"
        >
          {t("footer.madeByName")}
        </a>
      </p>
      <p className="mt-2 text-[11px] text-slate-300">{t("footer.note")}</p>
    </footer>
  );
}
