"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Menu, Search, User, X } from "lucide-react";
import CompanyLogo from "@/components/shared/CompanyLogo";
import { mainNav, utilityNav } from "@/lib/config/navigation";
import { t, type Locale } from "@/lib/i18n/shared";
import { LOCALE_COOKIE } from "@/lib/config/site";

function setLocaleCookie(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export default function PublicNavbar({ locale = "fr" }: { locale?: Locale }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [favCount, setFavCount] = useState(0);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("turelax_favorites");
      const ids: string[] = raw ? JSON.parse(raw) : [];
      setFavCount(Array.isArray(ids) ? ids.length : 0);
    } catch {
      setFavCount(0);
    }
  }, [pathname]);

  const switchLocale = (next: Locale) => {
    setLocaleCookie(next);
    window.dispatchEvent(new Event("turelax:locale-changed"));
    router.refresh();
  };

  const other: Locale = locale === "fr" ? "en" : "fr";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "border-b border-black/[0.07] bg-paper/95 backdrop-blur-xl"
          : "border-b border-transparent bg-paper/70 backdrop-blur-sm"
      }`}
    >
      <div className="hidden border-b border-black/[0.06] bg-cream/60 md:block">
        <div className="tx-container flex items-center justify-between py-1.5 text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
          <p>{t(locale, "common.slogan")}</p>
          <div className="flex items-center gap-5">
            <a href="mailto:support@turelax.online" className="transition-colors hover:text-ink">
              support@turelax.online
            </a>
            <a href="tel:+33751192890" className="transition-colors hover:text-ink">
              +33 7 51 19 28 90
            </a>
          </div>
        </div>
      </div>

      <nav className="tx-container flex h-[4.4rem] items-center justify-between gap-4">
        <CompanyLogo variant="compact" showText />

        <ul className="hidden items-center gap-1 lg:flex">
          {mainNav.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative px-3.5 py-2 text-[13px] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {link.label[locale] ?? link.label.fr}
                  <span
                    className={`absolute inset-x-3 bottom-1 h-px origin-left bg-sand transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-1.5">
          <Link
            href={utilityNav.search}
            aria-label={t(locale, "nav.search")}
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream"
          >
            <Search className="h-[17px] w-[17px]" strokeWidth={1.6} />
          </Link>
          <Link
            href={utilityNav.favorites}
            aria-label={t(locale, "nav.favorites")}
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream"
          >
            <Heart className="h-[17px] w-[17px]" strokeWidth={1.6} />
            {favCount > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-forest px-1 text-[9px] font-bold text-white">
                {favCount}
              </span>
            )}
          </Link>
          <Link
            href={utilityNav.account}
            aria-label={t(locale, "nav.account")}
            className="hidden h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream sm:flex"
          >
            <User className="h-[17px] w-[17px]" strokeWidth={1.6} />
          </Link>

          <button
            type="button"
            onClick={() => switchLocale(other)}
            className="ml-1 hidden h-9 items-center rounded-full border border-black/15 px-3 text-[11px] font-bold tracking-[0.14em] text-ink transition-colors hover:border-ink sm:flex"
            aria-label={t(locale, "nav.language")}
          >
            {locale === "fr" ? "FR / EN" : "EN / FR"}
          </button>

          <span className="ml-2 hidden md:block">
            <Link
              href={utilityNav.quote}
              className="tx-btn tx-btn-primary !px-5 !py-2.5 !text-[11px]"
            >
              {t(locale, "buttons.requestQuote")}
            </Link>
          </span>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream lg:hidden"
            aria-label={t(locale, "nav.menu")}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      {mobileOpen && (
        <div className="border-t border-black/[0.07] bg-paper lg:hidden">
          <div className="tx-container flex flex-col gap-1 py-5">
            {mainNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-black/[0.05] py-3.5 text-sm font-semibold tracking-[0.14em] text-ink uppercase"
              >
                {link.label[locale] ?? link.label.fr}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <Link href={utilityNav.quote} className="tx-btn tx-btn-primary justify-center">
                {t(locale, "buttons.requestQuote")}
              </Link>
              <div className="flex items-center justify-between">
                <div className="flex gap-3">
                  <Link href={utilityNav.search} className="tx-link">
                    {t(locale, "nav.search")}
                  </Link>
                  <Link href={utilityNav.favorites} className="tx-link">
                    {t(locale, "nav.favorites")}
                  </Link>
                  <Link href={utilityNav.account} className="tx-link">
                    {t(locale, "nav.account")}
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={() => switchLocale(other)}
                  className="rounded-full border border-black/15 px-3 py-1.5 text-[11px] font-bold tracking-[0.14em]"
                >
                  {locale === "fr" ? "FR / EN" : "EN / FR"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      </nav>
    </header>
  );
}