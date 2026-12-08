import mongoose, { Schema, models } from "mongoose";

const LoginSessionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    ipAddress: String,
    userAgent: String,
    location: String,
    success: { type: Boolean, default: true },
    loggedInAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const LoginSession = models.LoginSession || mongoose.model("LoginSession", LoginSessionSchema);
