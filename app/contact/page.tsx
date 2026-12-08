import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/turelax/PageHero";
import ContactForm from "@/components/turelax/ContactForm";
import { activeSocialLinks } from "@/lib/config/social";
import { company } from "@/lib/config/company";
import { getLocale, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact — TURELAX",
  description:
    "Contactez TURELAX : e-mail support@turelax.online, téléphone +33 7 51 19 28 90, formulaire de contact et demandes de devis.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const locale = await getLocale();
  const socials = activeSocialLinks();

  return (
    <main>
      <PageHero
        height="sm"
        eyebrow="TURELAX"
        title={t(locale, "contact.headline")}
        intro={t(locale, "contact.intro")}
        image="/images/turelax/hero-detail.webp"
      />

      <section className="tx-section-tight">
        <div className="tx-container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm locale={locale} />
          </div>

          <aside className="lg:col-span-5">
            <div className="tx-card p-8">
              <h2 className="tx-display text-2xl text-ink">{t(locale, "contact.direct")}</h2>

              <div className="mt-6 flex flex-col gap-3">
                <a href={company.emailUri} className="tx-btn tx-btn-primary">
                  {t(locale, "buttons.sendEmail")}
                </a>
                <a href={company.phoneUri} className="tx-btn tx-btn-outline">
                  {t(locale, "buttons.callUs")}
                </a>
              </div>

              <div className="mt-6 space-y-5">
                <a href={company.emailUri} className="flex items-start gap-4 group">
                  <Mail className="mt-0.5 h-5 w-5 text-sand-deep" strokeWidth={1.6} />
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] text-ink uppercase">
                      {t(locale, "buttons.sendEmail")}
                    </p>
                    <p className="text-sm text-muted transition-colors group-hover:text-ink">
                      {company.supportEmail}
                    </p>
                  </div>
                </a>

                <a href={company.phoneUri} className="flex items-start gap-4 group">
                  <Phone className="mt-0.5 h-5 w-5 text-sand-deep" strokeWidth={1.6} />
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] text-ink uppercase">
                      {t(locale, "buttons.callUs")}
                    </p>
                    <p className="text-sm text-muted transition-colors group-hover:text-ink">
                      {company.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 text-sand-deep" strokeWidth={1.6} />
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] text-ink uppercase">
                      {company.legalName}
                    </p>
                    <p className="text-sm text-muted">{company.address.full}</p>
                  </div>
                </div>
              </div>

              {socials.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3 border-t border-black/[0.08] pt-6">
                  {socials.map((s) => (
                    <a key={s.platform} href={s.url ?? "#"} target="_blank" rel="noopener noreferrer" className="tx-chip">
                      {s.label}
                    </a>
                  ))}
                </div>
              )}

              <a href="/devis" className="tx-btn tx-btn-primary mt-8 w-full">
                {t(locale, "buttons.requestQuote")}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}