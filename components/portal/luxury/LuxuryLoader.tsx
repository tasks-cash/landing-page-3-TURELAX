"use client";

import useLocale from "@/components/turelax/useLocale";
import { t } from "@/lib/i18n/shared";

export default function LuxuryLoader() {
  const locale = useLocale();
  return (
    <div className="lux-loader flex min-h-[60vh] flex-col items-center justify-center gap-5">
      <div className="lux-loader-ring" aria-hidden="true" />
      <p className="lux-label animate-pulse">{t(locale, "common.loading")}</p>
    </div>
  );
}
