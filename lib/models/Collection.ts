import mongoose, { Schema, models } from "mongoose";
import { LocalizedTextSchema } from "./Category";

const CollectionSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: LocalizedTextSchema, required: true },
    /** Short editorial introduction shown on cards and headers. */
    intro: { type: LocalizedTextSchema, default: {} },
    /** Longer editorial story shown on the collection page. */
    story: { type: LocalizedTextSchema, default: {} },
    coverImage: { type: String, default: "" },
    gallery: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    exclusivePreview: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

CollectionSchema.index({ published: 1, displayOrder: 1 });

export type CollectionDocument = mongoose.InferSchemaType<typeof CollectionSchema>;
export const Collection = models.Collection || mongoose.model("Collection", CollectionSchema);