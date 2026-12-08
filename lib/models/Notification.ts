import mongoose, { Schema, models } from "mongoose";

const NotificationSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: {
      type: String,
      enum: ["project", "invoice", "payment", "message", "support"],
      required: true,
    },
    title: { type: String, required: true },
    description: String,
    read: { type: Boolean, default: false },
    relatedId: String,
  },
  { timestamps: true }
);

export const Notification =
  models.Notification || mongoose.model("Notification", NotificationSchema);
