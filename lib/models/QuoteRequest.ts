import mongoose, { Schema, models } from "mongoose";

export type QuoteRequestType = "quote" | "custom" | "wholesale" | "product_inquiry";
export type QuoteRequestStatus = "NEW" | "IN_REVIEW" | "REPLIED" | "CLOSED";

/**
 * Customer request — quotation, custom product, wholesale or product inquiry.
 *
 * Persisted with the existing MongoDB architecture and reviewed from the
 * administration dashboard. Not a CRM: only status + an internal note.
 */
const QuoteRequestSchema = new Schema(
  {
    type: {
      type: String,
      enum: ["quote", "custom", "wholesale", "product_inquiry"],
      default: "quote",
      index: true,
    },
    status: {
      type: String,
      enum: ["NEW", "IN_REVIEW", "REPLIED", "CLOSED"],
      default: "NEW",
      index: true,
    },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    company: { type: String, default: "" },
    /** Free-form category label or category slug (when known). */
    category: { type: String, default: "" },
    /** Product reference / SKU or product slug (when the request targets one). */
    productRef: { type: String, default: "" },
    productName: { type: String, default: "" },
    quantity: { type: String, default: "" },
    dimensions: { type: String, default: "" },
    materials: { type: String, default: "" },
    colorFinish: { type: String, default: "" },
    destination: { type: String, default: "" },
    requirements: { type: String, default: "" },
    /** Originating page path (e.g. /produits/bureau-chene). */
    source: { type: String, default: "" },
    locale: { type: String, default: "fr" },
    /** Internal staff note — never shown to the customer. */
    internalNote: { type: String, default: "" },
    handledAt: { type: Date },
  },
  { timestamps: true }
);

QuoteRequestSchema.index({ status: 1, createdAt: -1 });
QuoteRequestSchema.index({ email: 1 });

export const QuoteRequest =
  models.QuoteRequest || mongoose.model("QuoteRequest", QuoteRequestSchema);