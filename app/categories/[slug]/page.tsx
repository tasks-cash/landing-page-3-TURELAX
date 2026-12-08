import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCategories,
  getCategoryBySlug,
  getCollections,
  getMaterials,
  getProducts,
} from "@/lib/catalog/queries";
import PageHero from "@/components/turelax/PageHero";
import Breadcrumbs from "@/components/turelax/Breadcrumbs";
import ProductCard from "@/components/turelax/ProductCard";
import CatalogControls from "@/components/turelax/CatalogControls";
import type { ProductSort } from "@/lib/catalog/types";
import { formatResultsFound, getLocale, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Catégorie" };
  return {
    title: category.name.fr,
    description: category.shortDescription.fr || category.description.fr,
    alternates: { canonical: `/categories/${category.slug}` },
    openGraph: {
      title: `${category.name.fr} | TURELAX`,
      description: category.shortDescription.fr,
      url: `/categories/${category.slug}`,
    },
  };
}

type SP = Record<string, string | string[] | undefined>;
const str = (v: string | string[] | undefined) =>
  typeof v === "string" && v.trim() ? v.trim() : undefined;

export default async function CategoryDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SP>;
}) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const locale = await getLocale();
  const category = await getCategoryBySlug(slug);
  if (!category || !category.visible) notFound();

  const q = str(sp.q);
  const collection = str(sp.collection);
  const material = str(sp.material);
  const sort = str(sp.sort) as ProductSort | undefined;

  const [products, categories, collections, materials] = await Promise.all([
    getProducts({ category: slug, q, collection, material, sort }),
    getCategories(),
    getCollections(),
    getMaterials(),
  ]);

  const name = String(pick(category.name, locale));

  return (
    <main>
      <Breadcrumbs
        items={[
          { href: "/", label: t(locale, "nav.home") },
          { href: "/categories", label: t(locale, "nav.categories") },
          { label: name },
        ]}
      />

      <PageHero
        height="sm"
        eyebrow={t(locale, "nav.categories")}
        title={name}
        intro={String(pick(category.description, locale))}
        image={category.coverImage}
      />

      <CatalogControls
        locale={locale}
        categories={categories.map((c) => ({ slug: c.slug, label: String(pick(c.name, locale)) }))}
        collections={collections.map((c) => ({ slug: c.slug, label: String(pick(c.name, locale)) }))}
        materials={materials}
        current={{ q, category: slug, collection, material, sort }}
        basePath={`/categories/${slug}`}
        showCategory={false}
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
              <Link href={`/categories/${slug}`} className="tx-btn tx-btn-outline mt-6">
                {t(locale, "catalog.clearFilters")}
              </Link>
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

      <section className="bg-forest py-14 text-white">
        <div className="tx-container flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="tx-display max-w-xl text-3xl text-white">{t(locale, "custom.headline")}</h2>
          <Link href="/devis" className="tx-btn tx-btn-light">
            {t(locale, "buttons.requestQuote")}
          </Link>
        </div>
      </section>
    </main>
  );
}