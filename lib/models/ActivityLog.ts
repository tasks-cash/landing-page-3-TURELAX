import mongoose, { Schema, models } from "mongoose";

const ActivityLogSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", index: true },
    actorName: { type: String, default: "" },
    type: { type: String, required: true },
    action: { type: String, required: true },
    description: String,
    entityType: { type: String, default: "" },
    entityId: { type: String, default: "" },
    metadata: Schema.Types.Mixed,
    ipAddress: String,
    userAgent: String,
  },
  { timestamps: true }
);

ActivityLogSchema.index({ createdAt: -1 });
ActivityLogSchema.index({ entityType: 1, entityId: 1 });

export const ActivityLog = models.ActivityLog || mongoose.model("ActivityLog", ActivityLogSchema);
