"use client";

import Link from "next/link";
import CompanyLogo from "@/components/shared/CompanyLogo";
import { company } from "@/lib/config/company";
import { t } from "@/lib/i18n/shared";
import useLocale from "@/components/turelax/useLocale";

/**
 * Editorial side panel of the authentication split-screen — brand wordmark,
 * slogan over material photography and direct contact. No invented stats.
 */
export default function LoginHeroPanel() {
  const locale = useLocale();

  return (
    <div className="login-hero-panel relative flex min-h-[38vh] flex-col justify-end overflow-hidden lg:min-h-screen">
      <img
        src="/images/turelax/hero-detail.webp"
        alt=""
        className="tx-img absolute inset-0"
      />
      <div className="tx-overlay-hero" />

      <div className="relative z-10 p-8 text-white lg:p-12 xl:p-16">
        <Link href="/" aria-label={`${company.brand} — Accueil`}>
          <CompanyLogo tone="paper" />
        </Link>

        <p className="font-display mt-10 max-w-md text-3xl leading-tight text-white lg:text-5xl">
          {t(locale, "common.slogan")}
        </p>
        <p className="tx-small mt-5 max-w-md !text-white/80">
          {t(locale, "catalog.intro")}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-semibold tracking-[0.16em] text-white/80 uppercase">
          <a href={company.emailUri} className="transition-colors hover:text-white">
            {company.supportEmail}
          </a>
          <a href={company.phoneUri} className="transition-colors hover:text-white">
            {company.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
