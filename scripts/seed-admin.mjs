/**
 * Seed (or update) an admin user.
 *
 * Credentials are taken from environment variables so they never get
 * committed to the repository:
 *
 *   ADMIN_EMAIL=owner@example.com ADMIN_PASSWORD=secret npm run seed:admin
 *
 * Optional: ADMIN_NAME (defaults to "Admin"), MONGODB_URI.
 * If a user with ADMIN_EMAIL already exists, its password is re-hashed
 * and its role is set to "admin"; otherwise the user is created.
 */
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/icard";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const ADMIN_NAME = process.env.ADMIN_NAME || "Admin";

if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error("Usage: ADMIN_EMAIL=<email> ADMIN_PASSWORD=<password> npm run seed:admin");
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
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);

try {
  await mongoose.connect(MONGODB_URI);

  const email = ADMIN_EMAIL.toLowerCase().trim();
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);

  const existing = await User.findOne({ email });

  if (existing) {
    existing.password = passwordHash;
    existing.role = "admin";
    existing.isActive = true;
    await existing.save();
    console.log(`Updated existing user "${email}" -> role: admin, password reset.`);
  } else {
    await User.create({
      email,
      password: passwordHash,
      name: ADMIN_NAME,
      role: "admin",
      isActive: true,
    });
    console.log(`Created admin user "${email}".`);
  }
} catch (err) {
  console.error("Seed failed:", err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
