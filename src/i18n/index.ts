import en from "./en.json";
import packageJson from "../../package.json";

/**
 * Lightweight i18n: every user-visible string lives in `en.json`.
 * `t("home.categories")` looks up a nested key and fills `{name}`-style
 * placeholders. Add another locale file (e.g. `ur.json`) with the same
 * shape and swap the import here to translate the whole site.
 */
export const translations = en;
export type Translations = typeof en;

type LeafPaths<T> = T extends string
  ? never
  : {
      [K in keyof T & string]: T[K] extends string
        ? K
        : `${K}.${LeafPaths<T[K]> & string}`;
    }[keyof T & string];

export type TranslationKey = LeafPaths<Translations>;

export function t(
  key: TranslationKey,
  values?: Record<string, string | number>,
): string {
  let node: unknown = translations;
  for (const part of key.split(".")) {
    node =
      node && typeof node === "object"
        ? (node as Record<string, unknown>)[part]
        : undefined;
  }
  const template = typeof node === "string" ? node : key;
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (_, name: string) =>
    name in values ? String(values[name]) : `{${name}}`,
  );
}

/** App version from package.json — shown in small text so it is always
 *  clear which build is on screen. Bump `version` in package.json per round. */
export const appVersion = packageJson.version;

export const versionLabel = () => t("common.version", { version: appVersion });
