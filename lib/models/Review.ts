import mongoose, { Schema, models } from "mongoose";

const ReviewSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: "Project" },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: String,
    comment: { type: String, required: true },
    status: { type: String, enum: ["pending", "published", "hidden"], default: "pending" },
  },
  { timestamps: true }
);

export const Review = models.Review || mongoose.model("Review", ReviewSchema);
