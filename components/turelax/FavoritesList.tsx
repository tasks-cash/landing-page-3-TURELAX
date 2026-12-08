"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/turelax/ProductCard";
import { readFavorites, writeFavorites } from "@/components/turelax/FavoriteButton";
import type { CatalogProduct } from "@/lib/catalog/types";
import { formatProductCount, t, type Locale } from "@/lib/i18n/shared";

/** Favorites list — anonymous favorites use local storage (non-sensitive ids). */
export default function FavoritesList({ locale = "fr" }: { locale?: Locale }) {
  const [products, setProducts] = useState<CatalogProduct[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const ids = readFavorites();
      if (ids.length === 0) {
        if (!cancelled) setProducts([]);
        return;
      }
      try {
        const res = await fetch(`/api/catalog/products?slugs=${encodeURIComponent(ids.join(","))}`);
        const data = await res.json();
        if (!cancelled) setProducts(Array.isArray(data.products) ? data.products : []);
      } catch {
        if (!cancelled) setProducts([]);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const clear = () => {
    writeFavorites([]);
    setProducts([]);
  };

  if (products === null) {
    return <div className="skeleton h-64 w-full" aria-hidden="true" />;
  }

  if (products.length === 0) {
    return (
      <div className="tx-card mx-auto max-w-xl p-10 text-center">
        <h2 className="font-display text-2xl text-ink">{t(locale, "favorites.empty")}</h2>
        <p className="tx-body mt-3">{t(locale, "favorites.emptyHint")}</p>
        <Link href="/produits" className="tx-btn tx-btn-primary mt-6">
          {t(locale, "favorites.browse")}
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <p className="tx-small">
          {formatProductCount(products.length, locale)}
        </p>
        <button type="button" onClick={clear} className="tx-link !text-[11px]">
          {t(locale, "catalog.clearFilters")}
        </button>
      </div>
      <div className="tx-grid-products">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} locale={locale} />
        ))}
      </div>
    </div>
  );
}