import type { Metadata } from "next";
import { getCategories } from "@/lib/catalog/queries";
import PageHero from "@/components/turelax/PageHero";
import QuoteRequestForm from "@/components/turelax/QuoteRequestForm";
import SectionHeading from "@/components/turelax/SectionHeading";
import { materialHighlights } from "@/lib/data/public-content";
import { getLocale, pick, t } from "@/lib/i18n";
import { dict } from "@/lib/i18n/dictionaries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Produits sur mesure — Personnalisez vos produits TURELAX",
  description:
    "Décrivez votre besoin : dimensions, matières, finitions et quantités. TURELAX prépare une proposition sur devis pour vos produits personnalisés.",
  alternates: { canonical: "/sur-mesure" },
};

export default async function SurMesurePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const locale = await getLocale();
  const categories = await getCategories();
  const sp = await searchParams;
  const ref = typeof sp.ref === "string" ? sp.ref : "";

  return (
    <main>
      <PageHero
        height="md"
        eyebrow={t(locale, "nav.custom")}
        title={t(locale, "custom.headline")}
        intro={t(locale, "custom.intro")}
        image="/images/turelax/band-custom.webp"
      />

      <section className="tx-section-tight">
        <div className="tx-container-narrow">
          <SectionHeading
            eyebrow={t(locale, "nav.custom")}
            title={t(locale, "custom.processTitle")}
            align="center"
          />

          <ol className="mt-12 grid gap-6 sm:grid-cols-2">
            {dict[locale].custom.steps.map((step, i) => (
              <li key={i} className="tx-card p-6">
                <p className="font-display text-3xl text-sand-deep">0{i + 1}</p>
                <p className="mt-2 text-sm font-semibold text-ink">{step}</p>
              </li>
            ))}
          </ol>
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

      <section className="tx-section">
        <div className="tx-container-narrow">
          <SectionHeading
            eyebrow={t(locale, "buttons.customRequest")}
            title={t(locale, "buttons.requestQuote")}
            intro={t(locale, "forms.requiredFields")}
          />
          <div className="mt-10">
            <QuoteRequestForm
              locale={locale}
              type="custom"
              categories={categories.map((c) => ({ slug: c.slug, label: String(pick(c.name, locale)) }))}
              prefill={ref ? { productRef: ref } : {}}
            />
          </div>
        </div>
      </section>
    </main>
  );
}