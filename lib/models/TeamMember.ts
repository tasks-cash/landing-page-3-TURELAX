import mongoose, { Schema, models } from "mongoose";

const TeamMemberSchema = new Schema(
  {
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    name: String,
    role: {
      type: String,
      enum: ["viewer", "manager", "billing", "technical"],
      default: "viewer",
    },
    status: {
      type: String,
      enum: ["pending", "active", "revoked"],
      default: "pending",
    },
    invitedAt: { type: Date, default: Date.now },
    acceptedAt: Date,
  },
  { timestamps: true }
);

TeamMemberSchema.index({ ownerId: 1, email: 1 }, { unique: true });

export const TeamMember = models.TeamMember || mongoose.model("TeamMember", TeamMemberSchema);
