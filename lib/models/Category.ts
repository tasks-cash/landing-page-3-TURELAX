import mongoose, { Schema, models } from "mongoose";

/** Bilingual text field (`{ fr, en }`) used across the catalog. */
export const LocalizedTextSchema = {
  fr: { type: String, default: "" },
  en: { type: String, default: "" },
};

export interface LocalizedText {
  fr: string;
  en: string;
}

const CategorySchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: LocalizedTextSchema, required: true },
    shortDescription: { type: LocalizedTextSchema, default: {} },
    description: { type: LocalizedTextSchema, default: {} },
    coverImage: { type: String, default: "" },
    displayOrder: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

CategorySchema.index({ visible: 1, displayOrder: 1 });

export type CategoryDocument = mongoose.InferSchemaType<typeof CategorySchema>;
export const Category = models.Category || mongoose.model("Category", CategorySchema);