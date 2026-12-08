import mongoose, { Schema, models } from "mongoose";

export type ReadyMadeStoreStatus = "ready_to_sell" | "coming_soon" | "draft" | "sold";

const ReadyMadeStoreSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, index: true },
    category: { type: String, required: true, trim: true, index: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    gallery: { type: [String], default: [] },
    screenshots: { type: [String], default: [] },
    features: { type: [String], default: [] },
    includedPages: { type: [String], default: [] },
    technologies: { type: [String], default: [] },
    deliveryTime: { type: String, default: "3–7 business days" },
    customizationOptions: { type: [String], default: [] },
    status: {
      type: String,
      enum: ["ready_to_sell", "coming_soon", "draft", "sold"],
      default: "ready_to_sell",
      index: true,
    },
    price: { type: Number, default: 0 },
    priceLabel: { type: String, default: "Contact for price" },
    featured: { type: Boolean, default: false, index: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ReadyMadeStoreSchema.index({ featured: -1, sortOrder: 1, createdAt: -1 });
ReadyMadeStoreSchema.index({ category: 1, status: 1 });

export const ReadyMadeStore =
  models.ReadyMadeStore || mongoose.model("ReadyMadeStore", ReadyMadeStoreSchema);
