import mongoose, { Schema, models } from "mongoose";
import { simFieldsWithFlag } from "./sim-fields";

const InvoiceItemSchema = new Schema(
  {
    description: { type: String, required: true },
    qty: { type: Number, default: 1 },
    price: { type: Number, required: true },
  },
  { _id: false }
);

const InvoiceSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    /** Primary order link — one order has at most one primary invoice (unique sparse). */
    orderId: { type: Schema.Types.ObjectId, ref: "Order", unique: true, sparse: true },
    invoiceNumber: { type: String, required: true, unique: true },
    service: String,
    date: { type: Date, default: Date.now },
    dueDate: Date,
    amount: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    status: {
      type: String,
      enum: ["unpaid", "pending", "paid", "overdue", "cancelled"],
      default: "pending",
    },
    items: [InvoiceItemSchema],
    /** Uploaded invoice file (PDF/JPG/PNG), stored via the existing uploads storage. */
    fileId: { type: Schema.Types.ObjectId, ref: "ClientFile" },
    fileName: String,
    fileSize: Number,
    fileMime: String,
    ...simFieldsWithFlag,
  },
  { timestamps: true }
);

export const Invoice = models.Invoice || mongoose.model("Invoice", InvoiceSchema);
