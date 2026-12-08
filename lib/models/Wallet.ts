import mongoose, { Schema, models } from "mongoose";

const WalletSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    balance: { type: Number, default: 0, min: 0 },
    currency: { type: String, default: "USD" },
  },
  { timestamps: true }
);

export const Wallet = models.Wallet || mongoose.model("Wallet", WalletSchema);

const BalanceTransactionSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: { type: String, enum: ["deposit", "withdrawal", "payment", "refund"], required: true },
    amount: { type: Number, required: true },
    method: {
      type: String,
      enum: ["payoneer", "stripe", "bank_transfer", "custom"],
    },
    status: {
      type: String,
      enum: ["pending", "completed", "failed", "cancelled"],
      default: "pending",
    },
    txRef: String,
    notes: String,
    balanceAfter: Number,
  },
  { timestamps: true }
);

export const BalanceTransaction =
  models.BalanceTransaction || mongoose.model("BalanceTransaction", BalanceTransactionSchema);
