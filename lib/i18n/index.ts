/**
 * TURELAX localization — French (default) / English.
 *
 * `dictionaries.ts` holds short UI strings.
 * DB content (products, categories, collections) stores `{ fr, en }` fields.
 *
 * Client-safe helpers are re-exported from `./shared`; `getLocale` is
 * server-only (uses `next/headers`) — never import this module from client
 * components, import `@/lib/i18n/shared` instead.
 */

import { cookies } from "next/headers";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type Locale } from "./shared";

export * from "./shared";

/** Server-side locale resolution (cookie → default). */
export async function getLocale(): Promise<Locale> {
  try {
    const store = await cookies();
    const value = store.get(LOCALE_COOKIE)?.value;
    return isLocale(value) ? value : DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}
