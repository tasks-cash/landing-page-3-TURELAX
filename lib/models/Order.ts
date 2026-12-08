import mongoose, { Schema, models } from "mongoose";
import { simFieldsWithFlag } from "./sim-fields";

const MilestoneSchema = new Schema(
  {
    title: { type: String, required: true },
    date: String,
    status: { type: String, enum: ["done", "current", "upcoming"], default: "upcoming" },
    description: String,
  },
  { _id: true }
);

const OrderSchema = new Schema(
  {
    orderNumber: { type: String, index: true, unique: true, sparse: true },
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: "Project" },
    /** Primary invoice linked to this order (see Invoice.orderId). */
    invoiceId: { type: Schema.Types.ObjectId, ref: "Invoice" },
    title: { type: String, default: "" },
    service: { type: String, required: true },
    description: { type: String, default: "" },
    pkg: { type: String, default: "Standard" },
    amount: { type: Number, default: 0 },
    currency: { type: String, default: "USD" },
    priority: {
      type: String,
      enum: ["low", "normal", "high", "urgent"],
      default: "normal",
    },
    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "in_progress",
        "review",
        "revision_requested",
        "delivered",
        "completed",
        "cancelled",
      ],
      default: "pending",
    },
    paymentStatus: {
      type: String,
      enum: ["paid", "partial", "unpaid", "refunded"],
      default: "unpaid",
    },
    deliveryStatus: {
      type: String,
      enum: ["delivered", "in_progress", "not_started"],
      default: "not_started",
    },
    /**
     * Business order creation timestamp — chosen manually by the admin
     * (date + time). Fully editable after creation. Deliberately separate
     * from the schema `createdAt` audit timestamp, which must never be
     * overwritten by edits.
     */
    orderDate: { type: Date, default: Date.now, index: true },
    /** Business delivery deadline (date + time). Fully editable. */
    dueDate: { type: Date, index: true },
    /** Actual delivery timestamp, set when the order is delivered. */
    deliveredAt: { type: Date },
    customerNotes: { type: String, default: "" },
    requirements: [String],
    adminNotes: String,
    timeline: [MilestoneSchema],
    files: [String],
    ...simFieldsWithFlag,
  },
  { timestamps: true }
);

OrderSchema.index({ status: 1, dueDate: 1 });
OrderSchema.index({ clientId: 1, createdAt: -1 });

export const Order = models.Order || mongoose.model("Order", OrderSchema);
