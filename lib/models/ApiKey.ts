import mongoose, { Schema, models } from "mongoose";
import crypto from "crypto";

const ApiKeySchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true },
    keyPrefix: { type: String, required: true },
    keyHash: { type: String, required: true },
    lastUsedAt: Date,
    expiresAt: Date,
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export function generateApiKey(): { raw: string; prefix: string; hash: string } {
  const raw = `sana_${crypto.randomBytes(24).toString("hex")}`;
  const prefix = raw.slice(0, 12);
  const hash = crypto.createHash("sha256").update(raw).digest("hex");
  return { raw, prefix, hash };
}

export const ApiKey = models.ApiKey || mongoose.model("ApiKey", ApiKeySchema);
