import type { Metadata } from "next";
import Link from "next/link";
import { getCategories, getCollections, getMaterials, getProducts } from "@/lib/catalog/queries";
import CatalogControls from "@/components/turelax/CatalogControls";
import ProductCard from "@/components/turelax/ProductCard";
import { formatProductCount, getLocale, pick, t } from "@/lib/i18n";
import type { ProductSort } from "@/lib/catalog/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Rechercher — TURELAX",
  description: "Recherchez un produit, une catégorie, une collection, une matière ou une référence TURELAX.",
  alternates: { canonical: "/recherche" },
};

type SP = Record<string, string | string[] | undefined>;
const str = (v: string | string[] | undefined) =>
  typeof v === "string" && v.trim() ? v.trim() : undefined;

export default async function RecherchePage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const locale = await getLocale();
  const q = str(sp.q);
  const category = str(sp.category);
  const collection = str(sp.collection);
  const material = str(sp.material);
  const sort = str(sp.sort) as ProductSort | undefined;

  const [products, categories, collections, materials] = await Promise.all([
    getProducts({ q, category, collection, material, sort }),
    getCategories(),
    getCollections(),
    getMaterials(),
  ]);

  return (
    <main>
      <header className="bg-cream pt-32 pb-12">
        <div className="tx-container">
          <p className="tx-eyebrow">TURELAX</p>
          <h1 className="tx-display tx-h1 mt-5">{t(locale, "search.headline")}</h1>
          {q && (
            <p className="tx-lead mt-4">
              {t(locale, "search.resultsFor").replace("{query}", q)} —{" "}
              {formatProductCount(products.length, locale)}
            </p>
          )}
        </div>
      </header>

      <CatalogControls
        locale={locale}
        categories={categories.map((c) => ({ slug: c.slug, label: String(pick(c.name, locale)) }))}
        collections={collections.map((c) => ({ slug: c.slug, label: String(pick(c.name, locale)) }))}
        materials={materials}
        current={{ q, category, collection, material, sort }}
        basePath="/recherche"
      />

      <section className="tx-section-tight">
        <div className="tx-container">
          {products.length === 0 ? (
            <div className="tx-card mx-auto max-w-xl p-10 text-center">
              <h2 className="font-display text-2xl text-ink">
                {q
                  ? t(locale, "search.noResults").replace("{query}", q)
                  : t(locale, "catalog.noResults")}
              </h2>
              <p className="tx-body mt-3">{t(locale, "catalog.noResultsHint")}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/produits" className="tx-btn tx-btn-primary">
                  {t(locale, "buttons.browseCatalog")}
                </Link>
                <Link href="/sur-mesure" className="tx-btn tx-btn-outline">
                  {t(locale, "buttons.customRequest")}
                </Link>
              </div>
            </div>
          ) : (
            <div className="tx-grid-products">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} locale={locale} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}