import type { Metadata } from "next";
import Link from "next/link";
import { getCollections, getProducts } from "@/lib/catalog/queries";
import PageHero from "@/components/turelax/PageHero";
import { formatProductCount, getLocale, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Collections — Éditoriaux de design TURELAX",
  description:
    "Découvrez les collections TURELAX : Bois naturel, Nordic Living, Bureau moderne, Créations sur palettes, Matières signature et plus encore.",
  alternates: { canonical: "/collections" },
};

export default async function CollectionsPage() {
  const locale = await getLocale();
  const [collections, products] = await Promise.all([getCollections(), getProducts()]);

  return (
    <main>
      <PageHero
        height="sm"
        eyebrow="TURELAX"
        title={t(locale, "nav.collections")}
        intro={t(locale, "catalog.intro")}
        image="/images/turelax/hero-editorial.webp"
      />

      <section className="tx-section-tight">
        <div className="tx-container flex flex-col gap-14">
          {collections.map((col, i) => {
            const count = products.filter((p) => p.collectionSlugs.includes(col.slug)).length;
            const reversed = i % 2 === 1;
            return (
              <article key={col.id} className="grid items-center gap-10 lg:grid-cols-2">
                <div className={`tx-media tx-img-hover aspect-[4/3] ${reversed ? "lg:order-2" : ""}`}>
                  <img
                    src={col.coverImage || "/images/turelax/hero-main.webp"}
                    alt={String(pick(col.name, locale))}
                    className="tx-img"
                    loading="lazy"
                  />
                  {col.exclusivePreview && (
                    <span className="tx-tag tx-tag-sand absolute top-4 left-4">
                      {t(locale, "catalog.exclusive")}
                    </span>
                  )}
                </div>
                <div className={reversed ? "lg:order-1" : ""}>
                  <p className="tx-eyebrow">
                    {formatProductCount(count, locale)}
                  </p>
                  <h2 className="tx-display tx-h3 mt-4">{String(pick(col.name, locale))}</h2>
                  <p className="tx-lead mt-4">{String(pick(col.intro, locale))}</p>
                  <div className="mt-7 flex flex-wrap gap-4">
                    <Link href={`/collections/${col.slug}`} className="tx-btn tx-btn-primary">
                      {t(locale, "common.discover")}
                    </Link>
                    <Link href={`/produits?collection=${col.slug}`} className="tx-link self-center">
                      {t(locale, "buttons.exploreProducts")}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}