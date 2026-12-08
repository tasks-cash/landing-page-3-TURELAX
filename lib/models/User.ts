import mongoose, { Schema, models } from "mongoose";
import { simFieldsWithFlag } from "./sim-fields";

const UserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    role: { type: String, enum: ["client", "admin", "team", "super_admin"], default: "client" },
    company: String,
    avatar: String,
    isActive: { type: Boolean, default: true },
    /**
     * Internal test account (Reg Test User, Chat Test A/B, Inactive Test…).
     * Never deleted — hidden from normal customer lists via a dedicated
     * filter on the admin clients page. Relationships are preserved.
     */
    isTestAccount: { type: Boolean, default: false, index: true },
    /**
     * Set whenever the password is changed. Sessions (JWTs) issued before
     * this instant are revoked — enforced centrally in proxy.ts.
     */
    passwordChangedAt: Date,
    resetPasswordToken: String,
    resetPasswordExpires: Date,
    ...simFieldsWithFlag,
  },
  { timestamps: true }
);

UserSchema.set("toJSON", {
  transform(_doc, ret: Record<string, unknown>) {
    delete ret.password;
    delete ret.resetPasswordToken;
    delete ret.resetPasswordExpires;
    return ret;
  },
});

export const User = models.User || mongoose.model("User", UserSchema);
