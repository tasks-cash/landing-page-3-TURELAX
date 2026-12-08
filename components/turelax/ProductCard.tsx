import Link from "next/link";
import type { CatalogProduct } from "@/lib/catalog/types";
import { pick, t, type Locale } from "@/lib/i18n/shared";
import { formatPrice } from "@/lib/i18n/shared";
import FavoriteButton from "./FavoriteButton";

export type ProductCardVariant =
  | "standard"
  | "featured"
  | "collection"
  | "material"
  | "concept"
  | "professional";

/**
 * TURELAX product card — one reusable component with a small set of
 * presentation variants. Calm, image-first, premium.
 */
export default function ProductCard({
  product,
  locale = "fr",
  variant = "standard",
}: {
  product: CatalogProduct;
  locale?: Locale;
  variant?: ProductCardVariant;
}) {
  const name = String(pick(product.name, locale));
  const shortDescription = String(pick(product.shortDescription, locale));
  const isLarge = variant === "featured" || variant === "concept";
  const priceLabel =
    product.pricingMode === "fixed" && product.price != null
      ? formatPrice(product.price, locale)
      : t(locale, "catalog.priceOnRequest");

  return (
    <article
      className={`tx-card tx-card-hover group flex h-full flex-col overflow-hidden ${
        isLarge ? "sm:col-span-2" : ""
      }`}
    >
      <Link
        href={`/produits/${product.slug}`}
        className={`tx-media tx-img-hover relative block ${isLarge ? "aspect-[16/10]" : "aspect-[4/5]"}`}
      >
        <img
          src={product.coverImage || "/images/turelax/hero-main.webp"}
          alt={name}
          loading="lazy"
          className={`tx-img absolute inset-0 ${
            product.hoverImage ? "opacity-100 transition-opacity duration-700 group-hover:opacity-0" : ""
          }`}
        />
        {product.hoverImage && (
          <img
            src={product.hoverImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="tx-img absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        )}

        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
          {product.isDemo && (
            <span className="tx-tag tx-tag-sand">{t(locale, "catalog.conceptBadge")}</span>
          )}
          {product.featured && !product.isDemo && (
            <span className="tx-tag tx-tag-ink">{t(locale, "catalog.featured")}</span>
          )}
          {product.exclusivePreview && (
            <span className="tx-tag tx-tag-forest">{t(locale, "catalog.exclusive")}</span>
          )}
        </div>

        <div className="absolute top-3 right-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <FavoriteButton productSlug={product.slug} label={t(locale, "buttons.saveFavorite")} />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-bold tracking-[0.2em] text-sand-deep uppercase">
            {product.categorySlug ? product.categorySlug.replace(/-/g, " ") : ""}
          </p>
          {product.sku && (
            <p className="text-[10px] font-medium tracking-[0.12em] text-muted uppercase">
              {product.sku}
            </p>
          )}
        </div>

        <h3
          className={`mt-2.5 font-display leading-tight text-ink ${
            isLarge ? "text-2xl md:text-3xl" : "text-xl"
          }`}
        >
          <Link href={`/produits/${product.slug}`} className="transition-colors hover:text-sand-deep">
            {name}
          </Link>
        </h3>

        {(variant !== "material" || shortDescription) && (
          <p className="tx-small mt-2 line-clamp-2">{shortDescription}</p>
        )}

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-2">
            {product.customizable && (
              <span className="tx-chip !cursor-default !text-[10px]">
                {t(locale, "catalog.customizable")}
              </span>
            )}
            {product.wholesaleAvailable && (
              <span className="tx-chip !cursor-default !text-[10px]">
                {t(locale, "catalog.wholesale")}
              </span>
            )}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-black/[0.07] pt-4">
            <p className="text-sm font-semibold tracking-[0.06em] text-ink">{priceLabel}</p>
            <Link href={`/produits/${product.slug}`} className="tx-link !text-[11px]">
              {t(locale, "buttons.viewDetails")}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}