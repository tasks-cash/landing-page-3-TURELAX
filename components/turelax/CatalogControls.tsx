"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { t, type Locale } from "@/lib/i18n/shared";

export interface FilterOption {
  slug: string;
  label: string;
}

/**
 * Catalog filters, search and sorting — updates URL search params so results
 * are server-rendered and shareable.
 */
export default function CatalogControls({
  locale = "fr",
  categories,
  collections,
  materials,
  current,
  basePath = "/produits",
  showCategory = true,
}: {
  locale?: Locale;
  categories: FilterOption[];
  collections: FilterOption[];
  materials: string[];
  current: {
    q?: string;
    category?: string;
    collection?: string;
    material?: string;
    sort?: string;
  };
  basePath?: string;
  showCategory?: boolean;
}) {
  const router = useRouter();
  const [q, setQ] = useState(current.q ?? "");
  const [open, setOpen] = useState(false);

  const apply = (patch: Record<string, string | undefined>) => {
    const params = new URLSearchParams();
    const merged = {
      q: current.q,
      category: current.category,
      collection: current.collection,
      material: current.material,
      sort: current.sort,
      ...patch,
    };
    for (const [key, value] of Object.entries(merged)) {
      if (value) params.set(key, value);
    }
    const qs = params.toString();
    router.push(qs ? `${basePath}?${qs}` : basePath);
  };

  const hasFilters = Boolean(current.category || current.collection || current.material || current.q);

  return (
    <div className="border-y border-black/[0.08] bg-white/60">
      <div className="tx-container flex flex-col gap-4 py-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <form
            className="relative flex-1"
            onSubmit={(e) => {
              e.preventDefault();
              apply({ q: q.trim() || undefined });
            }}
          >
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-[18px] w-[18px] -translate-y-1/2 text-muted"
              strokeWidth={1.6}
            />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t(locale, "catalog.searchPlaceholder")}
              className="tx-input h-12 !rounded-full !py-0 !pl-12 !pr-4"
              aria-label={t(locale, "nav.search")}
            />
          </form>

          <div className="flex items-center gap-3">
            <label className="tx-small hidden items-center gap-2 md:flex">
              <span className="text-[11px] font-bold tracking-[0.16em] uppercase">
                {t(locale, "catalog.sortBy")}
              </span>
              <select
                value={current.sort ?? "featured"}
                onChange={(e) => apply({ sort: e.target.value })}
                className="tx-select h-12 !w-auto !rounded-full !py-0 !pr-10 !pl-4 text-sm"
              >
                <option value="featured">{t(locale, "catalog.sortFeatured")}</option>
                <option value="name-asc">{t(locale, "catalog.sortNameAsc")}</option>
                <option value="name-desc">{t(locale, "catalog.sortNameDesc")}</option>
                <option value="newest">{t(locale, "catalog.sortNewest")}</option>
              </select>
            </label>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="tx-btn tx-btn-outline h-12 !px-5 !py-0 !text-[11px]"
              aria-expanded={open}
            >
              <SlidersHorizontal className="h-4 w-4" strokeWidth={1.7} />
              {t(locale, "catalog.filters")}
            </button>

            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setQ("");
                  apply({ q: undefined, category: undefined, collection: undefined, material: undefined });
                }}
                className="tx-btn tx-btn-ghost h-12 !py-0 !text-[11px]"
              >
                <X className="h-3.5 w-3.5" />
                {t(locale, "catalog.clearFilters")}
              </button>
            )}
          </div>
        </div>
        {open && (
          <div className="flex flex-col gap-4 border-t border-black/[0.06] pt-4">
            {showCategory && (
              <div>
                <p className="tx-label">{t(locale, "catalog.category")}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => apply({ category: undefined })}
                    className={`tx-chip ${!current.category ? "tx-chip-active" : ""}`}
                  >
                    {t(locale, "catalog.all")}
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => apply({ category: cat.slug })}
                      className={`tx-chip ${current.category === cat.slug ? "tx-chip-active" : ""}`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="tx-label">{t(locale, "catalog.collection")}</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => apply({ collection: undefined })}
                  className={`tx-chip ${!current.collection ? "tx-chip-active" : ""}`}
                >
                  {t(locale, "catalog.all")}
                </button>
                {collections.map((col) => (
                  <button
                    key={col.slug}
                    type="button"
                    onClick={() => apply({ collection: col.slug })}
                    className={`tx-chip ${current.collection === col.slug ? "tx-chip-active" : ""}`}
                  >
                    {col.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="tx-label">{t(locale, "catalog.material")}</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => apply({ material: undefined })}
                  className={`tx-chip ${!current.material ? "tx-chip-active" : ""}`}
                >
                  {t(locale, "catalog.all")}
                </button>
                {materials.map((mat) => (
                  <button
                    key={mat}
                    type="button"
                    onClick={() => apply({ material: mat })}
                    className={`tx-chip ${current.material === mat ? "tx-chip-active" : ""}`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}