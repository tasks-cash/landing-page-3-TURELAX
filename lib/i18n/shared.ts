/**
 * TURELAX localization — pure helpers (client-safe).
 * Server-only helpers (cookie-based locale) live in `lib/i18n/index.ts`.
 */

import { site } from "@/lib/config/site";
import { dict } from "./dictionaries";

export type Locale = (typeof site.locales)[number];

export const DEFAULT_LOCALE: Locale = site.defaultLocale;
export const LOCALES: readonly Locale[] = site.locales;
export const LOCALE_COOKIE = site.localeCookie;

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** Pick a localized field from a `{ fr, en }` content object. */
export function pick<T>(
  value: { fr: T; en: T } | T | null | undefined,
  locale: Locale
): T | string {
  if (value == null) return "";
  if (typeof value === "object" && "fr" in (value as object) && "en" in (value as object)) {
    const localized = value as { fr: T; en: T };
    return (localized[locale] ?? localized.fr ?? localized.en) as T;
  }
  return value as T;
}

export type Dictionary = (typeof dict)["fr"];

/** UI string lookup with dot-path keys, e.g. `t(locale, "nav.products")`. */
export function t(locale: Locale, key: string): string {
  const parts = key.split(".");
  let node: unknown = dict[locale] ?? dict.fr;
  for (const part of parts) {
    if (node && typeof node === "object" && part in (node as Record<string, unknown>)) {
      node = (node as Record<string, unknown>)[part];
    } else {
      node = undefined;
      break;
    }
  }
  if (typeof node === "string") return node;
  // Fallback to French, then the key itself.
  let fallback: unknown = dict.fr;
  for (const part of parts) {
    if (fallback && typeof fallback === "object" && part in (fallback as Record<string, unknown>)) {
      fallback = (fallback as Record<string, unknown>)[part];
    } else {
      return key;
    }
  }
  return typeof fallback === "string" ? fallback : key;
}

/** EUR currency formatting for the current locale. */
export function formatPrice(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

/** Simple pluralized catalogue count — "1 produit" / "12 produits". */
export function formatProductCount(count: number, locale: Locale): string {
  return locale === "en"
    ? `${count} product${count === 1 ? "" : "s"}`
    : `${count} produit${count === 1 ? "" : "s"}`;
}

/** Result count line — "12 produits trouvés" (correct singular/plural). */
export function formatResultsFound(count: number, locale: Locale): string {
  return locale === "en"
    ? `${count} product${count === 1 ? "" : "s"} found`
    : `${count} produit${count === 1 ? "" : "s"} trouvé${count === 1 ? "" : "s"}`;
}

/** Bind a locale once and return a `t` function. */
export function translator(locale: Locale): (key: string) => string {
  return (key: string) => t(locale, key);
}
