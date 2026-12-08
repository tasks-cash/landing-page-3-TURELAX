/**
 * Update the password of the existing Super Admin account.
 *
 * - Updates the EXISTING account only (never creates or touches others).
 * - Uses the project's bcrypt hashing (bcryptjs, 10 rounds — same as
 *   lib/auth/password.ts).
 * - The new password is supplied via the SUPER_ADMIN_PASSWORD environment
 *   variable — never hardcoded, never logged, never stored in plaintext.
 * - Sets `passwordChangedAt`, which revokes every login session issued
 *   before this change (enforced centrally in proxy.ts).
 * - Email, role and permissions are NOT modified.
 *
 * Usage:
 *   SUPER_ADMIN_PASSWORD='<new password>' MONGODB_URI='<uri>' \
 *     node scripts/update-super-admin-password.mjs
 *
 * Optional: SUPER_ADMIN_EMAIL (defaults to superadmin@sana.miraaj.tech).
 */
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/icard";
const SUPER_ADMIN_EMAIL = (process.env.SUPER_ADMIN_EMAIL || "superadmin@sana.miraaj.tech").toLowerCase().trim();
const NEW_PASSWORD = process.env.SUPER_ADMIN_PASSWORD;

if (!NEW_PASSWORD) {
  console.error("Usage: SUPER_ADMIN_PASSWORD='<new password>' node scripts/update-super-admin-password.mjs");
  process.exit(1);
}
if (NEW_PASSWORD.length < 8) {
  console.error("New password must be at least 8 characters.");
  process.exit(1);
}

// Same shape as lib/models/User.ts (kept in sync manually — this script
// runs outside the Next.js/TypeScript build).
const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    role: { type: String, enum: ["client", "admin", "team", "super_admin"], default: "client" },
    company: String,
    avatar: String,
    isActive: { type: Boolean, default: true },
    passwordChangedAt: Date,
    resetPasswordToken: String,
    resetPasswordExpires: Date,
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);

try {
  await mongoose.connect(MONGODB_URI);

  const user = await User.findOne({ email: SUPER_ADMIN_EMAIL });
  if (!user) {
    console.error(`No account found for "${SUPER_ADMIN_EMAIL}". Nothing was changed.`);
    process.exitCode = 1;
  } else if (user.role !== "super_admin") {
    console.error(`Account "${SUPER_ADMIN_EMAIL}" is not a Super Admin (role: ${user.role}). Nothing was changed.`);
    process.exitCode = 1;
  } else {
    const passwordHash = await bcrypt.hash(NEW_PASSWORD, 10);

    // Update ONLY the password + revocation timestamp. Email, role and all
    // other fields remain untouched.
    await User.updateOne(
      { _id: user._id },
      { $set: { password: passwordHash, passwordChangedAt: new Date() } }
    );

    console.log(`Password updated for "${SUPER_ADMIN_EMAIL}".`);
    console.log("All login sessions issued before this change are now revoked.");
    console.log("(The new password was not displayed or stored in plaintext.)");
  }
} catch (err) {
  console.error("Password update failed:", err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}