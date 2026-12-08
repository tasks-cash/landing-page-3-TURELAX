import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCategories,
  getCategoryBySlug,
  getCollections,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/catalog/queries";
import ProductGallery from "@/components/turelax/ProductGallery";
import ProductCard from "@/components/turelax/ProductCard";
import FavoriteButton from "@/components/turelax/FavoriteButton";
import QuoteRequestForm from "@/components/turelax/QuoteRequestForm";
import Breadcrumbs from "@/components/turelax/Breadcrumbs";
import SectionHeading from "@/components/turelax/SectionHeading";
import { formatPrice, getLocale, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Produit" };
  return {
    title: `${product.name.fr} — ${product.sku}`,
    description: product.shortDescription.fr || product.description.fr,
    alternates: { canonical: `/produits/${product.slug}` },
    robots:
      product.publicationStatus === "published" ? { index: true, follow: true } : { index: false },
    openGraph: {
      title: `${product.name.fr} | TURELAX`,
      description: product.shortDescription.fr,
      images: product.coverImage ? [{ url: product.coverImage }] : [],
      url: `/produits/${product.slug}`,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getLocale();
  const product = await getProductBySlug(slug);
  if (!product || product.publicationStatus !== "published") notFound();

  const [related, category, collections] = await Promise.all([
    getRelatedProducts(product, 4),
    getCategoryBySlug(product.categorySlug),
    getCollections(),
  ]);
  const collectionNameBySlug = new Map(
    collections.map((c) => [c.slug, String(pick(c.name, locale))])
  );

  const name = String(pick(product.name, locale));
  const priceLabel =
    product.pricingMode === "fixed" && product.price != null
      ? formatPrice(product.price, locale)
      : t(locale, "catalog.priceOnRequest");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name.fr,
    sku: product.sku,
    description: product.shortDescription.fr,
    brand: { "@type": "Brand", name: "TURELAX" },
    category: category?.name.fr ?? product.categorySlug,
    material: product.materials.join(", "),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumbs
        items={[
          { href: "/", label: t(locale, "nav.home") },
          { href: "/produits", label: t(locale, "nav.products") },
          ...(category
            ? [{ href: `/categories/${category.slug}`, label: String(pick(category.name, locale)) }]
            : []),
          { label: name },
        ]}
      />

      <section className="tx-container pt-6 pb-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 xl:col-span-8">
            <ProductGallery
              images={product.gallery.length ? product.gallery : [product.coverImage]}
              title={name}
            />
          </div>
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {product.isDemo && (
                  <span className="tx-tag tx-tag-sand">{t(locale, "catalog.conceptBadge")}</span>
                )}
                {product.collectionSlugs.map((s) => (
                  <Link
                    key={s}
                    href={`/collections/${s}`}
                    className="text-[11px] font-semibold tracking-[0.16em] text-sand-deep uppercase transition-colors hover:text-ink"
                  >
                    {collectionNameBySlug.get(s) ?? s.replace(/-/g, " ")}
                  </Link>
                ))}
              </div>

              <h1 className="tx-display mt-5 text-4xl leading-[1.05] md:text-5xl">{name}</h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                {product.sku && (
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                    {t(locale, "product.reference")} : {product.sku}
                  </p>
                )}
                {category && (
                  <Link
                    href={`/categories/${category.slug}`}
                    className="text-[11px] font-semibold tracking-[0.16em] text-sand-deep uppercase"
                  >
                    {String(pick(category.name, locale))}
                  </Link>
                )}
              </div>

              <p className="tx-body mt-6">{String(pick(product.shortDescription, locale))}</p>

              {product.isDemo && (
                <p className="tx-small mt-4 border-l-2 border-sand pl-4">
                  {t(locale, "catalog.demoNote")}
                </p>
              )}

              <dl className="mt-7 space-y-4 border-y border-black/[0.08] py-6 text-sm">
                {product.materials.length > 0 && (
                  <div className="flex gap-4">
                    <dt className="w-32 shrink-0 text-[11px] font-bold tracking-[0.14em] text-ink uppercase">
                      {t(locale, "product.materials")}
                    </dt>
                    <dd className="text-muted">{product.materials.join(", ")}</dd>
                  </div>
                )}
                {product.dimensions && (
                  <div className="flex gap-4">
                    <dt className="w-32 shrink-0 text-[11px] font-bold tracking-[0.14em] text-ink uppercase">
                      {t(locale, "product.dimensions")}
                    </dt>
                    <dd className="text-muted">{product.dimensions}</dd>
                  </div>
                )}
                {product.finishes.length > 0 && (
                  <div className="flex gap-4">
                    <dt className="w-32 shrink-0 text-[11px] font-bold tracking-[0.14em] text-ink uppercase">
                      {t(locale, "product.finishes")}
                    </dt>
                    <dd className="text-muted">{product.finishes.join(", ")}</dd>
                  </div>
                )}
                {product.colors.length > 0 && (
                  <div className="flex gap-4">
                    <dt className="w-32 shrink-0 text-[11px] font-bold tracking-[0.14em] text-ink uppercase">
                      {t(locale, "product.colors")}
                    </dt>
                    <dd className="text-muted">{product.colors.join(", ")}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-6">
                <p className="text-[11px] font-bold tracking-[0.16em] text-ink uppercase">
                  {t(locale, "product.pricing")}
                </p>
                <p className="font-display mt-2 text-3xl text-ink">{priceLabel}</p>
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <a href="#devis" className="tx-btn tx-btn-primary w-full">
                  {t(locale, "product.quoteCta")}
                </a>
                <div className="flex flex-col gap-3">
                  <a href="/sur-mesure" className="tx-btn tx-btn-outline !px-4 !text-[11px]">
                    {t(locale, "buttons.customize")}
                  </a>
                  <a href="/professionnels" className="tx-btn tx-btn-outline !px-4 !text-[11px]">
                    {t(locale, "buttons.proPricing")}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <FavoriteButton
                    productSlug={product.slug}
                    label={t(locale, "buttons.saveFavorite")}
                  />
                  <Link href="/contact" className="tx-link !text-[11px]">
                    {t(locale, "buttons.contactUs")}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-black/[0.08] bg-white">
        <div className="tx-container grid gap-14 py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="tx-eyebrow">{t(locale, "product.overview")}</p>
            <p className="font-display mt-5 text-2xl leading-relaxed text-ink md:text-[1.75rem]">
              {String(pick(product.description, locale))}
            </p>

            {String(pick(product.designNotes, locale)) && (
              <div className="mt-12">
                <h2 className="tx-display text-3xl text-ink">{t(locale, "product.designChars")}</h2>
                <p className="tx-body mt-4">{String(pick(product.designNotes, locale))}</p>
              </div>
            )}

            {product.attributes.length > 0 && (
              <div className="mt-12">
                <h2 className="tx-display text-3xl text-ink">{t(locale, "product.specs")}</h2>
                <table className="mt-5 w-full border-collapse text-sm">
                  <tbody>
                    {product.dimensions && (
                      <tr className="border-b border-black/[0.07]">
                        <th className="w-1/2 py-3.5 text-left text-[11px] font-bold tracking-[0.14em] text-ink uppercase">
                          {t(locale, "product.dimensions")}
                        </th>
                        <td className="py-3.5 text-muted">{product.dimensions}</td>
                      </tr>
                    )}
                    {product.attributes.map((attr) => (
                      <tr key={attr.key} className="border-b border-black/[0.07]">
                        <th className="py-3.5 text-left text-[11px] font-bold tracking-[0.14em] text-ink uppercase">
                          {String(pick(attr.label, locale))}
                        </th>
                        <td className="py-3.5 text-muted">{String(pick(attr.value, locale))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5">
            <div className="tx-card bg-cream/60 p-8">
              <h2 className="tx-display text-2xl text-ink">
                {t(locale, "product.customPossibilities")}
              </h2>
              <p className="tx-body mt-4">
                {String(pick(product.customizationNotes, locale)) ||
                  String(pick(product.customizationNotes, "fr"))}
              </p>
              <ul className="mt-6 space-y-3 text-sm text-muted">
                <li className="flex gap-3">
                  <span className="mt-2 h-1 w-6 shrink-0 bg-sand" />
                  {t(locale, "forms.dimensions")}
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1 w-6 shrink-0 bg-sand" />
                  {t(locale, "forms.materials")}
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1 w-6 shrink-0 bg-sand" />
                  {t(locale, "forms.colorFinish")}
                </li>
              </ul>
              <a href="/sur-mesure" className="tx-link mt-7">
                {t(locale, "buttons.customize")}
              </a>
            </div>

            {product.wholesaleAvailable && (
              <div className="tx-card mt-6 p-8">
                <h2 className="tx-display text-2xl text-ink">{t(locale, "product.proPurchasing")}</h2>
                <p className="tx-body mt-4">
                  {t(locale, "wholesale.intro")}
                </p>
                <a href="/professionnels" className="tx-link mt-6">
                  {t(locale, "buttons.proPricing")}
                </a>
              </div>
            )}
          </aside>
        </div>
      </section>

      <section id="devis" className="border-t border-black/[0.08] bg-cream/50">
        <div className="tx-container-narrow py-16">
          <SectionHeading
            eyebrow={t(locale, "product.quoteCta")}
            title={t(locale, "product.quoteFor").replace("{product}", name)}
            intro={t(locale, "forms.requiredFields")}
          />
          <div className="mt-10">
            <QuoteRequestForm
              locale={locale}
              type="quote"
              prefill={{ productRef: product.sku || product.slug }}
            />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="tx-section-tight">
          <div className="tx-container">
            <SectionHeading
              eyebrow={t(locale, "product.relatedProducts")}
              title={t(locale, "product.relatedProducts")}
              action={{ href: "/produits", label: t(locale, "common.viewAll") }}
            />
            <div className="tx-grid-products mt-10">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}