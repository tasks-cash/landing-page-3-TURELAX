/**
 * Shared validation / payload builders for the admin catalogue API routes.
 * (Kept out of route files — Next.js restricts route exports.)
 */

import { isNonEmptyString } from "./validate";
import { Category } from "@/lib/models/Category";
import { Collection } from "@/lib/models/Collection";

export function str(v: unknown): string {
  return isNonEmptyString(v) ? v.trim() : "";
}

/** Resolve category / collection slugs to ObjectIds for product writes. */
export async function resolveProductRefs(body: Record<string, unknown>) {
  const categorySlug = isNonEmptyString(body.categorySlug) ? body.categorySlug.trim() : "";
  const category = categorySlug ? await Category.findOne({ slug: categorySlug }).lean() : null;
  const collectionSlugs = Array.isArray(body.collectionSlugs)
    ? body.collectionSlugs.filter((s): s is string => isNonEmptyString(s))
    : [];
  const collections = await Collection.find({ slug: { $in: collectionSlugs } }).lean();
  return {
    categoryId: category ? category._id : null,
    collectionIds: collections.map((c) => c._id),
  };
}

export function localized(v: unknown): { fr: string; en: string } {
  const value = v as { fr?: unknown; en?: unknown } | null | undefined;
  return {
    fr: isNonEmptyString(value?.fr) ? value.fr.trim() : "",
    en: isNonEmptyString(value?.en) ? value.en.trim() : "",
  };
}

function list(v: unknown): string[] {
  return Array.isArray(v) ? v.filter(isNonEmptyString).map((s) => s.trim()) : [];
}

export function productPayload(body: Record<string, unknown>) {
  return {
    slug: str(body.slug),
    sku: str(body.sku),
    name: localized(body.name),
    shortDescription: localized(body.shortDescription),
    description: localized(body.description),
    designNotes: localized(body.designNotes),
    customizationNotes: localized(body.customizationNotes),
    coverImage: str(body.coverImage),
    hoverImage: str(body.hoverImage),
    gallery: list(body.gallery),
    videoUrl: str(body.videoUrl),
    materials: list(body.materials),
    finishes: list(body.finishes),
    colors: list(body.colors),
    dimensions: str(body.dimensions),
    attributes: Array.isArray(body.attributes)
      ? body.attributes.map((a) => {
          const attr = a as Record<string, unknown>;
          return {
            key: str(attr.key) || "detail",
            label: localized(attr.label),
            value: localized(attr.value),
          };
        })
      : [],
    price: typeof body.price === "number" ? body.price : null,
    currency: str(body.currency) || "EUR",
    pricingMode: body.pricingMode === "fixed" ? "fixed" : "quote",
    customizable: body.customizable !== false,
    wholesaleAvailable: body.wholesaleAvailable !== false,
    minimumQuantity: typeof body.minimumQuantity === "number" ? body.minimumQuantity : null,
    featured: Boolean(body.featured),
    exclusivePreview: Boolean(body.exclusivePreview),
    displayOrder: Number(body.displayOrder) || 0,
    publicationStatus: body.publicationStatus === "published" ? "published" : "draft",
    isDemo: Boolean(body.isDemo),
  };
}

export function categoryPayload(body: Record<string, unknown>) {
  return {
    slug: str(body.slug),
    name: localized(body.name),
    shortDescription: localized(body.shortDescription),
    description: localized(body.description),
    coverImage: str(body.coverImage),
    displayOrder: Number(body.displayOrder) || 0,
    visible: body.visible !== false,
    featured: Boolean(body.featured),
  };
}

export function collectionPayload(body: Record<string, unknown>) {
  return {
    slug: str(body.slug),
    name: localized(body.name),
    intro: localized(body.intro),
    story: localized(body.story),
    coverImage: str(body.coverImage),
    gallery: list(body.gallery),
    featured: Boolean(body.featured),
    exclusivePreview: Boolean(body.exclusivePreview),
    published: body.published !== false,
    displayOrder: Number(body.displayOrder) || 0,
  };
}