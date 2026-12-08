import mongoose, { Schema, models } from "mongoose";

const ReferralSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    referralCode: { type: String, required: true, unique: true },
    referredEmail: String,
    referredName: String,
    status: { type: String, enum: ["pending", "registered", "converted", "rewarded"], default: "pending" },
    rewardAmount: { type: Number, default: 0 },
    convertedAt: Date,
  },
  { timestamps: true }
);

export const Referral = models.Referral || mongoose.model("Referral", ReferralSchema);
