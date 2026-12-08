/**
 * Create the Super Administrator account (one-time secure setup).
 *
 * Credentials are NEVER hardcoded or committed. Two supported flows:
 *
 *   1. Explicit credentials via environment variables:
 *        SUPER_ADMIN_EMAIL=owner@example.com SUPER_ADMIN_PASSWORD='...' \
 *          npm run seed:superadmin
 *
 *   2. Secure random setup (default): a strong random password is
 *      generated and printed ONCE on this console only — it is not
 *      stored anywhere else and not written to logs. Change it after
 *      the first login.
 *
 * Optional: SUPER_ADMIN_NAME (defaults to "Super Admin"), MONGODB_URI.
 *
 * Safety: if the account already exists the script exits without
 * modifying it (existing administrators are never touched).
 */
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/icard";
const SUPER_ADMIN_EMAIL = (process.env.SUPER_ADMIN_EMAIL || "superadmin@sana.miraaj.tech").toLowerCase().trim();
const SUPER_ADMIN_PASSWORD = process.env.SUPER_ADMIN_PASSWORD; // optional
const SUPER_ADMIN_NAME = process.env.SUPER_ADMIN_NAME || "Super Admin";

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
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);

try {
  await mongoose.connect(MONGODB_URI);

  const existing = await User.findOne({ email: SUPER_ADMIN_EMAIL });
  if (existing) {
    console.log(`Super Admin "${SUPER_ADMIN_EMAIL}" already exists (role: ${existing.role}). Nothing was changed.`);
    process.exit(0);
  }

  // Password: supplied via env, or generated randomly and shown exactly once.
  const generated = !SUPER_ADMIN_PASSWORD;
  const password = SUPER_ADMIN_PASSWORD || crypto.randomBytes(18).toString("base64url");
  const passwordHash = await bcrypt.hash(password, 10);

  await User.create({
    email: SUPER_ADMIN_EMAIL,
    password: passwordHash,
    name: SUPER_ADMIN_NAME,
    role: "super_admin",
    isActive: true,
  });

  console.log(`Created Super Admin "${SUPER_ADMIN_EMAIL}" (role: super_admin, full access).`);
  if (generated) {
    console.log("");
    console.log(">>> ONE-TIME PASSWORD (shown only here, not stored):");
    console.log(`    ${password}`);
    console.log(">>> Save it now and change it after the first login.");
  } else {
    console.log("Password was provided via SUPER_ADMIN_PASSWORD (not displayed).");
  }
} catch (err) {
  console.error("Super Admin setup failed:", err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}