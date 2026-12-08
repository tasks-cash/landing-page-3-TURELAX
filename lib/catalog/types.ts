/**
 * Catalog shared types — plain, serializable shapes used by public pages,
 * components and the admin area. DB documents are mapped to these shapes in
 * `lib/catalog/queries.ts`; the demo dataset in `lib/data/catalog-demo.ts`
 * already conforms.
 */

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface CatalogCategory {
  id: string;
  slug: string;
  name: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  coverImage: string;
  displayOrder: number;
  visible: boolean;
  featured: boolean;
}

export interface CatalogCollection {
  id: string;
  slug: string;
  name: LocalizedText;
  intro: LocalizedText;
  story: LocalizedText;
  coverImage: string;
  gallery: string[];
  featured: boolean;
  exclusivePreview: boolean;
  published: boolean;
  displayOrder: number;
}

export interface CatalogAttribute {
  key: string;
  label: LocalizedText;
  value: LocalizedText;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  sku: string;
  name: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  designNotes: LocalizedText;
  customizationNotes: LocalizedText;
  categoryId: string;
  categorySlug: string;
  collectionIds: string[];
  collectionSlugs: string[];
  coverImage: string;
  hoverImage: string;
  gallery: string[];
  videoUrl: string;
  materials: string[];
  finishes: string[];
  colors: string[];
  dimensions: string;
  attributes: CatalogAttribute[];
  price: number | null;
  currency: string;
  pricingMode: "quote" | "fixed";
  customizable: boolean;
  wholesaleAvailable: boolean;
  minimumQuantity: number | null;
  featured: boolean;
  exclusivePreview: boolean;
  displayOrder: number;
  publicationStatus: "draft" | "published";
  isDemo: boolean;
}

export type ProductSort = "featured" | "name-asc" | "name-desc" | "newest";

export interface CatalogFilters {
  q?: string;
  category?: string;
  collection?: string;
  material?: string;
  sort?: ProductSort;
}