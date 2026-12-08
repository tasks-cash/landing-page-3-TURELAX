import type { Metadata } from "next";
import Link from "next/link";
import { getCategories, getProducts } from "@/lib/catalog/queries";
import PageHero from "@/components/turelax/PageHero";
import SectionHeading from "@/components/turelax/SectionHeading";
import { formatProductCount, getLocale, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Catégories — Mobilier, bois, palettes, emballages",
  description:
    "Explorez les catégories TURELAX : mobilier, produits en bois, palettes et créations, emballages, équipements professionnels, maison et jardin.",
  alternates: { canonical: "/categories" },
};

export default async function CategoriesPage() {
  const locale = await getLocale();
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  const countFor = (slug: string) => products.filter((p) => p.categorySlug === slug).length;

  return (
    <main>
      <PageHero
        height="sm"
        eyebrow="TURELAX"
        title={t(locale, "nav.categories")}
        intro={t(locale, "catalog.intro")}
        image="/images/turelax/band-materials.webp"
      />

      <section className="tx-section-tight">
        <div className="tx-container">
          <div className="grid gap-8 md:grid-cols-2">
            {categories.map((cat, i) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className={`tx-card tx-card-hover group relative overflow-hidden ${
                  i === 0 ? "md:col-span-2" : ""
                }`}
              >
                <div className={`tx-media tx-img-hover ${i === 0 ? "aspect-[21/9]" : "aspect-[16/10]"}`}>
                  <img
                    src={cat.coverImage || "/images/turelax/hero-main.webp"}
                    alt={String(pick(cat.name, locale))}
                    className="tx-img"
                    loading="lazy"
                  />
                  <div className="tx-overlay-hero" />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <p className="text-[11px] font-bold tracking-[0.2em] text-white/80 uppercase">
                      {formatProductCount(countFor(cat.slug), locale)}
                    </p>
                    <h2 className="tx-display mt-2 text-3xl text-white md:text-4xl">
                      {String(pick(cat.name, locale))}
                    </h2>
                    <p className="tx-small mt-2 max-w-xl !text-white/85">
                      {String(pick(cat.shortDescription, locale))}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-black/[0.08] bg-cream/60">
        <div className="tx-container py-16">
          <SectionHeading
            eyebrow={t(locale, "nav.products")}
            title={t(locale, "buttons.exploreProducts")}
            intro={t(locale, "catalog.intro")}
            action={{ href: "/produits", label: t(locale, "common.viewAll") }}
          />
        </div>
      </section>
    </main>
  );
}