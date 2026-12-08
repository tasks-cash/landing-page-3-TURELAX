/**
 * Catalog data access — single entry point for public pages and components.
 *
 * Behaviour (V1.1 — no automatic seeding):
 * 1. Queries read from MongoDB (dedicated `turelax` database). Catalog GET
 *    requests NEVER write to the database — deleted products stay deleted.
 * 2. Demonstration data is persisted only through the explicit development
 *    command `npm run seed:catalog` (idempotent upsert by slug).
 * 3. If the database is unreachable during development, the in-memory demo
 *    dataset is rendered as a read-only preview; in production an empty
 *    result is returned instead.
 * 4. All demo entries keep `isDemo: true` and are clearly labelled as concepts.
 */

import { connectDB } from "@/lib/db/mongodb";
import { Category } from "@/lib/models/Category";
import { Collection } from "@/lib/models/Collection";
import { Product } from "@/lib/models/Product";
import { demoCatalog } from "@/lib/data/catalog-demo";
import type {
  CatalogCategory,
  CatalogCollection,
  CatalogFilters,
  CatalogProduct,
} from "./types";

/* ── Mapping helpers ───────────────────────────────────────────────────── */

function text(value: unknown): { fr: string; en: string } {
  const v = value as { fr?: string; en?: string } | null | undefined;
  return { fr: v?.fr ?? "", en: v?.en ?? "" };
}

function str(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function mapCategory(doc: Record<string, unknown>): CatalogCategory {
  return {
    id: String(doc._id ?? doc.id ?? ""),
    slug: str(doc.slug),
    name: text(doc.name),
    shortDescription: text(doc.shortDescription),
    description: text(doc.description),
    coverImage: str(doc.coverImage),
    displayOrder: Number(doc.displayOrder ?? 0),
    visible: doc.visible !== false,
    featured: Boolean(doc.featured),
  };
}

export function mapCollection(doc: Record<string, unknown>): CatalogCollection {
  return {
    id: String(doc._id ?? doc.id ?? ""),
    slug: str(doc.slug),
    name: text(doc.name),
    intro: text(doc.intro),
    story: text(doc.story),
    coverImage: str(doc.coverImage),
    gallery: Array.isArray(doc.gallery) ? doc.gallery.map(str) : [],
    featured: Boolean(doc.featured),
    exclusivePreview: Boolean(doc.exclusivePreview),
    published: doc.published !== false,
    displayOrder: Number(doc.displayOrder ?? 0),
  };
}

export function mapProduct(
  doc: Record<string, unknown>,
  categorySlug = "",
  collectionSlugs: string[] = []
): CatalogProduct {
  return {
    id: String(doc._id ?? doc.id ?? ""),
    slug: str(doc.slug),
    sku: str(doc.sku),
    name: text(doc.name),
    shortDescription: text(doc.shortDescription),
    description: text(doc.description),
    designNotes: text(doc.designNotes),
    customizationNotes: text(doc.customizationNotes),
    categoryId: String(doc.categoryId ?? ""),
    categorySlug,
    collectionIds: Array.isArray(doc.collectionIds) ? doc.collectionIds.map(String) : [],
    collectionSlugs,
    coverImage: str(doc.coverImage),
    hoverImage: str(doc.hoverImage),
    gallery: Array.isArray(doc.gallery) ? doc.gallery.map(str) : [],
    videoUrl: str(doc.videoUrl),
    materials: Array.isArray(doc.materials) ? doc.materials.map(str) : [],
    finishes: Array.isArray(doc.finishes) ? doc.finishes.map(str) : [],
    colors: Array.isArray(doc.colors) ? doc.colors.map(str) : [],
    dimensions: str(doc.dimensions),
    attributes: Array.isArray(doc.attributes)
      ? doc.attributes.map((a) => {
          const attr = a as Record<string, unknown>;
          return {
            key: str(attr.key),
            label: text(attr.label),
            value: text(attr.value),
          };
        })
      : [],
    price: typeof doc.price === "number" ? doc.price : null,
    currency: str(doc.currency) || "EUR",
    pricingMode: doc.pricingMode === "fixed" ? "fixed" : "quote",
    customizable: doc.customizable !== false,
    wholesaleAvailable: doc.wholesaleAvailable !== false,
    minimumQuantity: typeof doc.minimumQuantity === "number" ? doc.minimumQuantity : null,
    featured: Boolean(doc.featured),
    exclusivePreview: Boolean(doc.exclusivePreview),
    displayOrder: Number(doc.displayOrder ?? 0),
    publicationStatus: doc.publicationStatus === "published" ? "published" : "draft",
    isDemo: Boolean(doc.isDemo),
  };
}
/* ── Seeding ───────────────────────────────────────────────────────────── */
//
// Automatic seeding on public requests was REMOVED (V1.1 §10): catalog GET
// requests never write to the database, so deleted products are never
// recreated. Demonstration data enters the database only through the
// explicit, idempotent development command:
//
//     npm run seed:catalog        (databases: turelax / turelax_test only)
//
/* ── Query helpers ─────────────────────────────────────────────────────── */

interface DbBundle {
  categories: CatalogCategory[];
  collections: CatalogCollection[];
  products: CatalogProduct[];
}

async function loadFromDb(): Promise<DbBundle> {
  // Open the connection before querying so a cold server process can serve
  // the catalog without requiring a prior login or other DB-touching request.
  await connectDB();
  const [catDocs, colDocs, prodDocs] = await Promise.all([
    Category.find().sort({ displayOrder: 1 }).lean(),
    Collection.find().sort({ displayOrder: 1 }).lean(),
    Product.find().sort({ displayOrder: 1 }).lean(),
  ]);
  const categories = catDocs.map((d) => mapCategory(d as Record<string, unknown>));
  const collections = colDocs.map((d) => mapCollection(d as Record<string, unknown>));
  const catSlugById = new Map(categories.map((c) => [c.id, c.slug]));
  const colSlugById = new Map(collections.map((c) => [c.id, c.slug]));
  const products = prodDocs.map((d) => {
    const raw = d as Record<string, unknown>;
    const collectionIds = Array.isArray(raw.collectionIds) ? raw.collectionIds.map(String) : [];
    return mapProduct(
      raw,
      catSlugById.get(String(raw.categoryId ?? "")) ?? "",
      collectionIds.map((id) => colSlugById.get(id) ?? "").filter(Boolean)
    );
  });
  return { categories, collections, products };
}

async function loadCatalog(): Promise<DbBundle> {
  try {
    return await loadFromDb();
  } catch (err) {
    // Database unreachable. In development we render the in-memory demo
    // dataset as a read-only preview (no writes, nothing persisted). In
    // production we return empty results so deleted or unpublished products
    // can never appear. Run `npm run seed:catalog` to persist demo data.
    if (process.env.NODE_ENV === "development") {
      console.error("[catalog] falling back to in-memory demo preview:", (err as Error).message);
      return {
        categories: demoCatalog.categories,
        collections: demoCatalog.collections,
        products: demoCatalog.products,
      };
    }
    console.error("[catalog] database unavailable:", (err as Error).message);
    return { categories: [], collections: [], products: [] };
  }
}

/* ── Public API ────────────────────────────────────────────────────────── */

export async function getCategories(): Promise<CatalogCategory[]> {
  const { categories } = await loadCatalog();
  return categories.filter((c) => c.visible);
}

export async function getAllCategories(): Promise<CatalogCategory[]> {
  return (await loadCatalog()).categories;
}

export async function getCategoryBySlug(slug: string): Promise<CatalogCategory | null> {
  const { categories } = await loadCatalog();
  return categories.find((c) => c.slug === slug) ?? null;
}

export async function getCollections(): Promise<CatalogCollection[]> {
  const { collections } = await loadCatalog();
  return collections.filter((c) => c.published);
}

export async function getAllCollections(): Promise<CatalogCollection[]> {
  return (await loadCatalog()).collections;
}

export async function getCollectionBySlug(slug: string): Promise<CatalogCollection | null> {
  const { collections } = await loadCatalog();
  return collections.find((c) => c.slug === slug) ?? null;
}

function matchesQuery(p: CatalogProduct, q: string): boolean {
  const needle = q.toLowerCase().trim();
  if (!needle) return true;
  const haystack = [
    p.name.fr,
    p.name.en,
    p.sku,
    p.shortDescription.fr,
    p.shortDescription.en,
    p.categorySlug,
    ...p.collectionSlugs,
    ...p.materials,
    ...p.finishes,
    ...p.colors,
    ...p.attributes.map((a) => `${a.label.fr} ${a.label.en} ${a.value.fr} ${a.value.en}`),
  ]
    .join(" ")
    .toLowerCase();
  return needle.split(/\s+/).every((word) => haystack.includes(word));
}

export async function getProducts(filters: CatalogFilters = {}): Promise<CatalogProduct[]> {
  const { products } = await loadCatalog();
  let list = products.filter((p) => p.publicationStatus === "published");

  const categoryFilter = filters.category;
  const collectionFilter = filters.collection;
  const materialFilter = filters.material;
  if (categoryFilter) list = list.filter((p) => p.categorySlug === categoryFilter);
  if (collectionFilter) list = list.filter((p) => p.collectionSlugs.includes(collectionFilter));
  if (materialFilter) {
    const mat = materialFilter.toLowerCase();
    list = list.filter((p) => p.materials.some((m) => m.toLowerCase().includes(mat)));
  }
  const query = filters.q;
  if (query) list = list.filter((p) => matchesQuery(p, query));

  const sort = filters.sort ?? "featured";
  list = [...list].sort((a, b) => {
    switch (sort) {
      case "name-asc":
        return a.name.fr.localeCompare(b.name.fr, "fr");
      case "name-desc":
        return b.name.fr.localeCompare(a.name.fr, "fr");
      case "newest":
        return b.slug.localeCompare(a.slug);
      case "featured":
      default:
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return a.displayOrder - b.displayOrder;
    }
  });
  return list;
}

export async function getFeaturedProducts(limit = 6): Promise<CatalogProduct[]> {
  const list = await getProducts({ sort: "featured" });
  return list.filter((p) => p.featured).slice(0, limit);
}

export async function getProductBySlug(slug: string): Promise<CatalogProduct | null> {
  const { products } = await loadCatalog();
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getRelatedProducts(
  product: CatalogProduct,
  limit = 4
): Promise<CatalogProduct[]> {
  const list = await getProducts({ sort: "featured" });
  return list
    .filter(
      (p) =>
        p.slug !== product.slug &&
        (p.categorySlug === product.categorySlug ||
          p.collectionSlugs.some((s) => product.collectionSlugs.includes(s)))
    )
    .slice(0, limit);
}

/** Distinct material labels across the published catalogue. */
export async function getMaterials(): Promise<string[]> {
  const list = await getProducts();
  const seen = new Set<string>();
  for (const p of list) for (const m of p.materials) seen.add(m);
  return [...seen].sort((a, b) => a.localeCompare(b, "fr"));
}

export async function getProductsByCollection(slug: string): Promise<CatalogProduct[]> {
  return getProducts({ collection: slug });
}

export async function getProductsByCategory(slug: string): Promise<CatalogProduct[]> {
  return getProducts({ category: slug });
}