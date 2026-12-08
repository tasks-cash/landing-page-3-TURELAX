import mongoose, { Schema, models } from "mongoose";
import { LocalizedTextSchema } from "./Category";

/**
 * TURELAX product.
 *
 * Commercial notes:
 * - `pricingMode: "quote"` products always display "Prix sur devis" and have
 *   no active purchase button (V1 has no live checkout).
 * - `isDemo: true` marks demonstration/concept entries — clearly labelled as
 *   concepts, never presented as available inventory.
 * - Flexible `attributes` allow category-specific specs without migrations.
 */
const ProductAttributeSchema = new Schema(
  {
    key: { type: String, required: true },
    label: { type: LocalizedTextSchema, default: {} },
    value: { type: LocalizedTextSchema, default: {} },
  },
  { _id: false }
);

const ProductSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    sku: { type: String, default: "" },
    name: { type: LocalizedTextSchema, required: true },
    shortDescription: { type: LocalizedTextSchema, default: {} },
    description: { type: LocalizedTextSchema, default: {} },
    designNotes: { type: LocalizedTextSchema, default: {} },
    customizationNotes: { type: LocalizedTextSchema, default: {} },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", index: true },
    collectionIds: { type: [{ type: Schema.Types.ObjectId, ref: "Collection" }], default: [] },
    coverImage: { type: String, default: "" },
    /** Cover shown when hovering the product card (optional). */
    hoverImage: { type: String, default: "" },
    gallery: { type: [String], default: [] },
    videoUrl: { type: String, default: "" },
    materials: { type: [String], default: [] },
    finishes: { type: [String], default: [] },
    colors: { type: [String], default: [] },
    dimensions: { type: String, default: "" },
    attributes: { type: [ProductAttributeSchema], default: [] },
    price: { type: Number, default: null },
    currency: { type: String, default: "EUR" },
    pricingMode: { type: String, enum: ["quote", "fixed"], default: "quote" },
    customizable: { type: Boolean, default: true },
    wholesaleAvailable: { type: Boolean, default: true },
    minimumQuantity: { type: Number, default: null },
    featured: { type: Boolean, default: false },
    exclusivePreview: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
    publicationStatus: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
      index: true,
    },
    /** Demonstration entry — concept visuals, not available inventory. */
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

ProductSchema.index({ publicationStatus: 1, displayOrder: 1 });
ProductSchema.index({ "name.fr": "text", "name.en": "text", sku: "text", materials: "text" });

export type ProductDocument = mongoose.InferSchemaType<typeof ProductSchema>;
export const Product = models.Product || mongoose.model("Product", ProductSchema);