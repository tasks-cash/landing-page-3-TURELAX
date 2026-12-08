import type { Metadata } from "next";
import { getCategories } from "@/lib/catalog/queries";
import PageHero from "@/components/turelax/PageHero";
import QuoteRequestForm from "@/components/turelax/QuoteRequestForm";
import { company } from "@/lib/config/company";
import { getLocale, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Demander un devis — TURELAX",
  description:
    "Demandez un devis pour un produit, un projet sur mesure ou une commande professionnelle. Réponse par e-mail de l'équipe TURELAX.",
  alternates: { canonical: "/devis" },
};

export default async function DevisPage() {
  const locale = await getLocale();
  const categories = await getCategories();

  return (
    <main>
      <PageHero
        height="sm"
        eyebrow="TURELAX"
        title={t(locale, "buttons.requestQuote")}
        intro={t(locale, "catalog.intro")}
        image="/images/turelax/hero-detail.webp"
      />

      <section className="tx-section-tight">
        <div className="tx-container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <QuoteRequestForm
              locale={locale}
              type="quote"
              categories={categories.map((c) => ({ slug: c.slug, label: String(pick(c.name, locale)) }))}
            />
          </div>

          <aside className="lg:col-span-5">
            <div className="tx-card bg-cream/60 p-8">
              <h2 className="tx-display text-2xl text-ink">{t(locale, "contact.direct")}</h2>
              <div className="mt-5 space-y-3 text-sm">
                <a href={company.emailUri} className="block text-muted transition-colors hover:text-ink">
                  {company.supportEmail}
                </a>
                <a href={company.phoneUri} className="block text-muted transition-colors hover:text-ink">
                  {company.phoneDisplay}
                </a>
                <p className="text-muted">{company.address.full}</p>
              </div>
              <p className="tx-small mt-6">{t(locale, "forms.requiredFields")}</p>
            </div>

            <div className="tx-card mt-6 p-8">
              <h2 className="tx-display text-2xl text-ink">{t(locale, "nav.custom")}</h2>
              <p className="tx-body mt-3">{t(locale, "custom.intro")}</p>
              <a href="/sur-mesure" className="tx-link mt-5">
                {t(locale, "buttons.customRequest")}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}