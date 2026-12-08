"use client";

import { useEffect, useState } from "react";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type Locale } from "@/lib/i18n/shared";

/**
 * Client-side locale (reads the `turelax_locale` cookie) for client components
 * that cannot use the server-side `getLocale()`. Updates live when the visitor
 * switches language (the switcher dispatches `turelax:locale-changed`).
 */
export default function useLocale(): Locale {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const read = () => {
      const match = document.cookie.match(
        new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]*)`)
      );
      const value = match ? decodeURIComponent(match[1]) : "";
      setLocale(isLocale(value) ? value : DEFAULT_LOCALE);
    };
    read();
    window.addEventListener("turelax:locale-changed", read);
    window.addEventListener("focus", read);
    return () => {
      window.removeEventListener("turelax:locale-changed", read);
      window.removeEventListener("focus", read);
    };
  }, []);

  return locale;
}