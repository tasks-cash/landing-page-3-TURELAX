"use client";

import { usePathname } from "next/navigation";
import PublicNavbar from "@/components/shared/PublicNavbar";
import PublicFooter from "@/components/Footer";
import ContactDock from "@/components/ContactDock";
import type { Locale } from "@/lib/i18n/shared";

const PORTAL_PREFIXES = ["/client", "/admin", "/dashboard"];
const AUTH_ROUTES = ["/login", "/register", "/forgot-password", "/reset-password"];

function isPortalRoute(pathname: string) {
  return PORTAL_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

function isAuthRoute(pathname: string) {
  return AUTH_ROUTES.includes(pathname);
}

export default function PublicLayoutShell({
  children,
  locale = "fr",
}: {
  children: React.ReactNode;
  locale?: Locale;
}) {
  const pathname = usePathname();
  const showPublicChrome = !isPortalRoute(pathname) && !isAuthRoute(pathname);

  return (
    <>
      {showPublicChrome && <PublicNavbar locale={locale} />}
      {children}
      {showPublicChrome && <PublicFooter locale={locale} />}
      {showPublicChrome && <ContactDock />}
    </>
  );
}