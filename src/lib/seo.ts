import type { Metadata } from "next";
import { t, translations, type TranslationKey } from "@/i18n";

/**
 * Canonical site URL for SEO (metadataBase, sitemap, robots, JSON-LD).
 * Set NEXT_PUBLIC_SITE_URL in production; falls back to the maker's domain.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://talhawaleed.online";

/** Per-page metadata built from en.json strings. */
export function pageMetadata(
  titleKey: TranslationKey,
  descriptionKey: TranslationKey,
  path: string,
  values?: Record<string, string | number>,
): Metadata {
  const title = t(titleKey, values);
  const description = t(descriptionKey, values);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: t("meta.siteName"),
      locale: "en_PK",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const seoKeywords = translations.meta.keywords;
