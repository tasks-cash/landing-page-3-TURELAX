import mongoose, { Schema, models } from "mongoose";

const PaymentSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    orderId: { type: Schema.Types.ObjectId, ref: "Order", index: true },
    invoiceId: { type: Schema.Types.ObjectId, ref: "Invoice" },
    /** "payment" adds to received funds, "refund" subtracts from them. */
    kind: {
      type: String,
      enum: ["payment", "refund"],
      default: "payment",
    },
    method: {
      type: String,
      enum: [
        "payoneer",
        "stripe",
        "bank_transfer",
        "custom",
        "cash",
        "paypal",
        "card",
        "other",
      ],
      required: true,
    },
    amount: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    status: {
      type: String,
      enum: ["pending", "completed", "failed", "refunded"],
      default: "pending",
    },
    date: { type: Date, default: Date.now, index: true },
    txRef: String,
    transactionReference: String,
    notes: String,
  },
  { timestamps: true }
);

PaymentSchema.index({ orderId: 1, status: 1 });
PaymentSchema.index({ clientId: 1, date: -1 });

export const Payment = models.Payment || mongoose.model("Payment", PaymentSchema);
