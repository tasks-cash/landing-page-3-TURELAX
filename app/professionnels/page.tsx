import type { Metadata } from "next";
import Link from "next/link";
import { getCategories, getProducts } from "@/lib/catalog/queries";
import PageHero from "@/components/turelax/PageHero";
import QuoteRequestForm from "@/components/turelax/QuoteRequestForm";
import SectionHeading from "@/components/turelax/SectionHeading";
import ProductCard from "@/components/turelax/ProductCard";
import { getLocale, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Professionnels — Achat professionnel et gros TURELAX",
  description:
    "Détaillants, menuisiers, embailleurs, distributeurs : sélection de produits, devis par quantité, spécifications sur mesure et coordination de production.",
  alternates: { canonical: "/professionnels" },
};

const bullets = {
  fr: [
    "Sélection de produits adaptés à votre activité",
    "Devis par quantité et tarifs professionnels",
    "Spécifications sur mesure (dimensions, matières, finitions)",
    "Commandes professionnelles et coordination de production",
    "Livraison coordonnée selon votre destination",
  ],
  en: [
    "Product selection tailored to your business",
    "Quantity-based quotations and professional pricing",
    "Custom specifications (dimensions, materials, finishes)",
    "Professional orders and production coordination",
    "Delivery coordinated to your destination",
  ],
};

export default async function ProfessionnelsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const locale = await getLocale();
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const sp = await searchParams;
  const ref = typeof sp.ref === "string" ? sp.ref : "";

  return (
    <main>
      <PageHero
        height="md"
        eyebrow={t(locale, "nav.professionals")}
        title={t(locale, "wholesale.headline")}
        intro={t(locale, "wholesale.intro")}
        image="/images/turelax/band-professional.webp"
      />

      <section className="tx-section-tight">
        <div className="tx-container grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow={t(locale, "nav.professionals")}
              title={t(locale, "wholesale.headline")}
              intro={t(locale, "wholesale.intro")}
            />
            <ul className="mt-8 space-y-4">
              {bullets[locale === "en" ? "en" : "fr"].map((b) => (
                <li key={b} className="flex items-start gap-4 text-sm text-muted">
                  <span className="mt-2 h-1 w-8 shrink-0 bg-sand" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Link href="/produits" className="tx-btn tx-btn-outline">
                {t(locale, "buttons.browseCatalog")}
              </Link>
            </div>
          </div>

          <div>
            <h2 className="tx-display text-3xl text-ink">{t(locale, "buttons.requestQuote")}</h2>
            <div className="mt-6">
              <QuoteRequestForm
                locale={locale}
                type="wholesale"
                categories={categories.map((c) => ({ slug: c.slug, label: String(pick(c.name, locale)) }))}
                prefill={ref ? { productRef: ref } : {}}
              />
            </div>
          </div>
        </div>
      </section>

      {products.length > 0 && (
        <section className="border-t border-black/[0.08] bg-cream/50">
          <div className="tx-container py-16">
            <SectionHeading
              eyebrow={t(locale, "catalog.wholesale")}
              title={t(locale, "buttons.exploreProducts")}
              action={{ href: "/produits", label: t(locale, "common.viewAll") }}
            />
            <div className="tx-grid-products mt-10">
              {products.slice(0, 3).map((p) => (
                <ProductCard key={p.id} product={p} locale={locale} variant="professional" />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}