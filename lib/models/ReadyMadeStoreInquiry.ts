import mongoose, { Schema, models } from "mongoose";

export type ReadyMadeStoreInquiryStatus = "new" | "contacted" | "closed";

const ReadyMadeStoreInquirySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, index: true },
    phone: { type: String, default: "" },
    telegram: { type: String, default: "" },
    storeSlug: { type: String, required: true, trim: true, index: true },
    storeTitle: { type: String, default: "" },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ["new", "contacted", "closed"],
      default: "new",
      index: true,
    },
  },
  { timestamps: true }
);

ReadyMadeStoreInquirySchema.index({ status: 1, createdAt: -1 });

export const ReadyMadeStoreInquiry =
  models.ReadyMadeStoreInquiry ||
  mongoose.model("ReadyMadeStoreInquiry", ReadyMadeStoreInquirySchema);
