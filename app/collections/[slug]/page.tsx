import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCollectionBySlug,
  getCollections,
  getProductsByCollection,
} from "@/lib/catalog/queries";
import PageHero from "@/components/turelax/PageHero";
import Breadcrumbs from "@/components/turelax/Breadcrumbs";
import ProductCard from "@/components/turelax/ProductCard";
import SectionHeading from "@/components/turelax/SectionHeading";
import { getLocale, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);
  if (!collection) return { title: "Collection" };
  return {
    title: collection.name.fr,
    description: collection.intro.fr || collection.story.fr,
    alternates: { canonical: `/collections/${collection.slug}` },
    openGraph: {
      title: `${collection.name.fr} | TURELAX`,
      description: collection.intro.fr,
      url: `/collections/${collection.slug}`,
    },
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getLocale();
  const collection = await getCollectionBySlug(slug);
  if (!collection || !collection.published) notFound();

  const [products, collections] = await Promise.all([
    getProductsByCollection(slug),
    getCollections(),
  ]);
  const related = collections.filter((c) => c.slug !== slug).slice(0, 3);
  const name = String(pick(collection.name, locale));

  return (
    <main>
      <Breadcrumbs
        items={[
          { href: "/", label: t(locale, "nav.home") },
          { href: "/collections", label: t(locale, "nav.collections") },
          { label: name },
        ]}
      />

      <PageHero
        height="lg"
        eyebrow={t(locale, "nav.collections")}
        title={name}
        intro={String(pick(collection.intro, locale))}
        image={collection.coverImage}
      />

      <section className="border-b border-black/[0.08] bg-white">
        <div className="tx-container-narrow py-16">
          <p className="tx-eyebrow">{name}</p>
          <p className="font-display mt-6 text-2xl leading-relaxed text-ink md:text-[1.8rem]">
            {String(pick(collection.story, locale))}
          </p>
        </div>
      </section>

      {collection.gallery.length > 0 && (
        <section className="tx-container py-12">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {[collection.coverImage, ...collection.gallery].slice(0, 3).map((img, i) => (
              <div key={`${img}-${i}`} className="tx-media tx-img-hover aspect-[4/3]">
                <img src={img} alt="" className="tx-img" loading="lazy" />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="tx-section-tight">
        <div className="tx-container">
          <SectionHeading
            eyebrow={t(locale, "product.gallery")}
            title={t(locale, "buttons.exploreProducts")}
            action={{ href: `/produits?collection=${slug}`, label: t(locale, "common.viewAll") }}
          />
          {products.length === 0 ? (
            <div className="tx-card mt-10 p-10 text-center">
              <p className="tx-body">{t(locale, "catalog.noResults")}</p>
              <Link href="/produits" className="tx-btn tx-btn-outline mt-6">
                {t(locale, "buttons.browseCatalog")}
              </Link>
            </div>
          ) : (
            <div className="tx-grid-products mt-10">
              {products.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  locale={locale}
                  variant={i === 0 ? "featured" : "standard"}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-cream/70">
        <div className="tx-container py-16">
          <SectionHeading
            eyebrow={t(locale, "product.relatedCollections")}
            title={t(locale, "product.relatedCollections")}
            action={{ href: "/collections", label: t(locale, "common.viewAll") }}
          />
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {related.map((col) => (
              <Link key={col.id} href={`/collections/${col.slug}`} className="tx-card tx-card-hover group">
                <div className="tx-media tx-img-hover aspect-[4/3]">
                  <img
                    src={col.coverImage || "/images/turelax/hero-main.webp"}
                    alt={String(pick(col.name, locale))}
                    className="tx-img"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl text-ink">{String(pick(col.name, locale))}</h3>
                  <p className="tx-small mt-2 line-clamp-2">{String(pick(col.intro, locale))}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start gap-5 border-t border-black/10 pt-12 md:flex-row md:items-center md:justify-between">
            <h2 className="tx-display tx-h3 max-w-xl">{t(locale, "product.quoteCta")}</h2>
            <Link href="/devis" className="tx-btn tx-btn-primary">
              {t(locale, "buttons.requestQuote")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}