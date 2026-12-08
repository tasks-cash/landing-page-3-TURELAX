import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/turelax/PageHero";
import { aboutContent, materialHighlights } from "@/lib/data/public-content";
import { company } from "@/lib/config/company";
import { getLocale, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "À propos — TURELAX",
  description:
    "TURELAX est une marque de commerce premium : mobilier, produits en bois, palettes, emballages et équipements professionnels. Du design à la réalité.",
  alternates: { canonical: "/a-propos" },
};

export default async function AProposPage() {
  const locale = await getLocale();

  return (
    <main>
      <PageHero
        height="md"
        eyebrow="TURELAX"
        title={t(locale, "common.slogan")}
        intro={String(pick(aboutContent.intro, locale))}
        image="/images/turelax/hero-editorial.webp"
      />

      <section className="tx-section-tight">
        <div className="tx-container-narrow">
          <p className="font-display text-2xl leading-relaxed text-ink md:text-[1.8rem]">
            {String(pick(aboutContent.body, locale))}
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            <div className="tx-card p-6">
              <p className="tx-eyebrow">{t(locale, "nav.products")}</p>
              <p className="tx-small mt-3">{t(locale, "catalog.intro")}</p>
            </div>
            <div className="tx-card p-6">
              <p className="tx-eyebrow">{t(locale, "nav.custom")}</p>
              <p className="tx-small mt-3">{t(locale, "custom.intro")}</p>
            </div>
            <div className="tx-card p-6">
              <p className="tx-eyebrow">{t(locale, "nav.professionals")}</p>
              <p className="tx-small mt-3">{t(locale, "wholesale.intro")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-black/[0.08] bg-cream/50">
        <div className="tx-container grid grid-cols-2 gap-6 py-12 md:grid-cols-4">
          {materialHighlights.map((mat) => (
            <div key={mat.image} className="tx-media aspect-square">
              <img src={mat.image} alt={String(pick(mat.name, locale))} className="tx-img" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section className="tx-section-tight">
        <div className="tx-container-narrow">
          <h2 className="tx-display text-3xl text-ink">
            {locale === "fr" ? "Activités déclarées" : "Declared activities"}
          </h2>
          <p className="tx-body mt-4">{String(pick(aboutContent.activities, locale))}</p>

          <div className="tx-card mt-10 p-8">
            <h3 className="tx-display text-2xl text-ink">
              {company.legalName} {company.shortLegalForm}
            </h3>
            <dl className="mt-4 grid gap-3 text-sm text-muted sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-bold tracking-[0.14em] text-ink uppercase">SIREN</dt>
                <dd>{company.registration.sirenDisplay}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold tracking-[0.14em] text-ink uppercase">SIRET</dt>
                <dd>{company.registration.siretDisplay}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold tracking-[0.14em] text-ink uppercase">RCS</dt>
                <dd>{company.registration.rcsNumberDisplay}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold tracking-[0.14em] text-ink uppercase">APE / NAF</dt>
                <dd>{company.registration.ape}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[11px] font-bold tracking-[0.14em] text-ink uppercase">
                  {locale === "fr" ? "Siège social" : "Registered office"}
                </dt>
                <dd>{company.address.full}</dd>
              </div>
              {company.registration.vatStatus === "verified" && (
                <div className="sm:col-span-2">
                  <dt className="text-[11px] font-bold tracking-[0.14em] text-ink uppercase">
                    {locale === "fr" ? "TVA" : "VAT"}
                  </dt>
                  <dd>{company.registration.vatNumber}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="tx-btn tx-btn-primary">
              {t(locale, "buttons.contactUs")}
            </Link>
            <Link href="/legal/mentions-legales" className="tx-btn tx-btn-outline">
              {t(locale, "nav.legal")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}