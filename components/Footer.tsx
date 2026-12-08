import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import CompanyLogo from "@/components/shared/CompanyLogo";
import { company } from "@/lib/config/company";
import { footerNav } from "@/lib/config/navigation";
import { activeSocialLinks } from "@/lib/config/social";
import { t, type Locale } from "@/lib/i18n/shared";

const SOCIAL_ICON_PATHS: Record<string, string> = {
  whatsapp: "M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Z",
  x: "M4 4l16 16M20 4L4 20",
  telegram: "M21 4 3 11l5 2 2 6 3-4 5 4 3-15Z",
  instagram: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm8-2h.01M4 6h16v12H4z",
  tiktok: "M14 4v9a4 4 0 1 1-3-3.9M14 4c.5 2.5 2 4 4.5 4.2",
  youtube: "M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Zm6 2.5v3l4-1.5-4-1.5Z",
};

export default function Footer({ locale = "fr" }: { locale?: Locale }) {
  const year = new Date().getFullYear();
  const socials = activeSocialLinks();
  const columns = [
    { title: t(locale, "footer.catalog"), links: footerNav.catalog },
    { title: t(locale, "footer.services"), links: footerNav.services },
    { title: t(locale, "footer.company"), links: footerNav.company },
    { title: t(locale, "footer.legal"), links: footerNav.legal },
  ];

  return (
    <footer className="border-t border-black/[0.08] bg-cream/70">
      <div className="tx-section-tight">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <CompanyLogo variant="footer" />
            <p className="tx-lead mt-6 max-w-sm !text-[1.05rem]">{t(locale, "footer.intro")}</p>
            <div className="mt-7 space-y-3">
              <a
                href={company.emailUri}
                className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-ink"
              >
                <Mail className="h-4 w-4 text-sand-deep" strokeWidth={1.6} />
                {company.supportEmail}
              </a>
              <a
                href={company.phoneUri}
                className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-ink"
              >
                <Phone className="h-4 w-4 text-sand-deep" strokeWidth={1.6} />
                {company.phoneDisplay}
              </a>
              <p className="flex items-start gap-3 text-sm text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sand-deep" strokeWidth={1.6} />
                {company.address.full}
              </p>
            </div>
            {socials.length > 0 && (
              <div className="mt-7 flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.url ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <path d={SOCIAL_ICON_PATHS[s.platform] ?? ""} />
                    </svg>
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-[11px] font-bold tracking-[0.22em] text-ink uppercase">
                  {col.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted transition-colors hover:text-ink"
                      >
                        {link.label[locale] ?? link.label.fr}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-black/10 pt-8 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} TURELAX — {t(locale, "footer.rights")}
          </p>
          <p>{company.companyLine}</p>
        </div>
      </div>
    </footer>
  );
}