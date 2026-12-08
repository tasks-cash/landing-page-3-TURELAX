import type { Metadata } from "next";
import Link from "next/link";
import { getCategories, getCollections, getMaterials, getProducts } from "@/lib/catalog/queries";
import type { ProductSort } from "@/lib/catalog/types";
import CatalogControls from "@/components/turelax/CatalogControls";
import ProductCard from "@/components/turelax/ProductCard";
import { formatResultsFound, getLocale, pick, t } from "@/lib/i18n";
import { site } from "@/lib/config/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Produits — Mobilier, bois, palettes, emballages",
    description: site.seo.description.fr,
    alternates: { canonical: "/produits" },
    openGraph: { title: "Produits | TURELAX", description: site.seo.description.fr, url: "/produits" },
  };
}

type SP = Record<string, string | string[] | undefined>;

function str(v: string | string[] | undefined): string | undefined {
  return typeof v === "string" && v.trim() ? v.trim() : undefined;
}

export default async function ProduitsPage({ searchParams }: { searchParams: Promise<SP> }) {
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
      <header className="relative overflow-hidden bg-cream pt-32 pb-16">
        <div className="tx-container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="tx-eyebrow">TURELAX</p>
            <h1 className="tx-display tx-h1 mt-6 max-w-3xl">{t(locale, "catalog.title")}</h1>
            <p className="tx-lead mt-6 max-w-2xl">{t(locale, "catalog.intro")}</p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
              {collections.slice(0, 3).map((col) => (
                <Link
                  key={col.slug}
                  href={`/collections/${col.slug}`}
                  className="tx-link !text-[11px]"
                >
                  {String(pick(col.name, locale))}
                </Link>
              ))}
              <Link href="/categories" className="tx-link !text-[11px]">
                {t(locale, "nav.categories")}
              </Link>
            </div>
          </div>

          <div className="hidden grid-cols-2 gap-4 lg:grid">
            <div className="tx-media aspect-[3/4]">
              <img src="/images/turelax/hero-detail.webp" alt="" className="tx-img" loading="lazy" />
            </div>
            <div className="tx-media mt-10 aspect-[3/4]">
              <img
                src="/images/turelax/hero-editorial.webp"
                alt=""
                className="tx-img"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </header>

      <CatalogControls
        locale={locale}
        categories={categories.map((c) => ({ slug: c.slug, label: String(pick(c.name, locale)) }))}
        collections={collections.map((c) => ({ slug: c.slug, label: String(pick(c.name, locale)) }))}
        materials={materials}
        current={{ q, category, collection, material, sort }}
      />

      <section className="tx-section-tight">
        <div className="tx-container">
          <p className="tx-small mb-8">
            {formatResultsFound(products.length, locale)}
          </p>

          {products.length === 0 ? (
            <div className="tx-card mx-auto max-w-xl p-10 text-center">
              <h2 className="font-display text-2xl text-ink">{t(locale, "catalog.noResults")}</h2>
              <p className="tx-body mt-3">{t(locale, "catalog.noResultsHint")}</p>
              <Link href="/produits" className="tx-btn tx-btn-outline mt-6">
                {t(locale, "catalog.clearFilters")}
              </Link>
            </div>
          ) : (
            <div className="tx-grid-products">
              {products.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  locale={locale}
                  variant={i === 0 && product.featured ? "featured" : "standard"}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-forest py-16 text-white">
        <div className="tx-container flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="tx-eyebrow !text-white/70">{t(locale, "nav.professionals")}</p>
            <h2 className="tx-display mt-4 max-w-xl text-3xl text-white md:text-4xl">
              {t(locale, "wholesale.headline")}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/devis" className="tx-btn tx-btn-light">
              {t(locale, "buttons.requestQuote")}
            </Link>
            <Link href="/sur-mesure" className="tx-btn tx-btn-outline !border-white/40 !text-white">
              {t(locale, "nav.custom")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}