import mongoose, { Schema, models } from "mongoose";

const QuoteSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: "Project" },
    quoteNumber: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: String,
    amount: { type: Number, required: true },
    status: { type: String, enum: ["draft", "sent", "accepted", "rejected", "expired"], default: "sent" },
    validUntil: Date,
    items: [{ description: String, qty: Number, price: Number }],
  },
  { timestamps: true }
);

export const Quote = models.Quote || mongoose.model("Quote", QuoteSchema);
