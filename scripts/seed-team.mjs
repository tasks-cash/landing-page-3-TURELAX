/**
 * SANA Digital — team roster seed (batch team-roster-2026-v1).
 *
 * Configures exactly 20 team members including SANA (the primary
 * administrator). If SANA's account already exists it is reused — no
 * duplicate administrators. Remaining members are clearly labelled
 * fictional profiles with non-deliverable emails (…@sana-team.example)
 * and no active credentials.
 *
 * SAFETY: dry-run by default; --apply writes; --verify validates;
 * --purge rolls back only this batch. Idempotent.
 *
 * Usage: node scripts/seed-team.mjs [--apply | --verify | --purge]
 */
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/icard";
const BATCH = "team-roster-2026-v1";

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const PURGE = args.includes("--purge");
const VERIFY = args.includes("--verify");

const sim = () => ({ dataOrigin: "simulation", simulationBatchId: BATCH, createdBySeed: true, isSimulated: true });

/** The 20-member team structure (SANA first). */
const ROSTER = [
  { name: "Sana Imtiaz", position: "Owner / Super Admin", role: "super_admin", department: "Leadership", permissions: ["*"], sana: true },
  { name: "Alex Carter", position: "Operations Manager", role: "operations_manager", department: "Operations", permissions: ["projects:read", "projects:write", "clients:read", "invoices:read", "support:read"] },
  { name: "Nina Volkov", position: "Project Manager", role: "project_manager", department: "Operations", permissions: ["projects:read", "projects:write", "clients:read"] },
  { name: "Daniel Reyes", position: "Senior UI/UX Designer", role: "designer", department: "Design", permissions: ["projects:read"] },
  { name: "Amara Okafor", position: "UI/UX Designer", role: "designer", department: "Design", permissions: ["projects:read"] },
  { name: "Lukas Berger", position: "Graphic Designer", role: "designer", department: "Design", permissions: ["projects:read"] },
  { name: "Sofia Marchetti", position: "Brand Identity Designer", role: "designer", department: "Design", permissions: ["projects:read"] },
  { name: "Elif Demir", position: "Social Media Designer", role: "designer", department: "Design", permissions: ["projects:read"] },
  { name: "Marcus Chen", position: "Motion Graphics Designer", role: "designer", department: "Design", permissions: ["projects:read"] },
  { name: "Priya Sharma", position: "Video Editor", role: "designer", department: "Design", permissions: ["projects:read"] },
  { name: "Jonas Lindqvist", position: "3D Designer", role: "designer", department: "Design", permissions: ["projects:read"] },
  { name: "Ethan Brooks", position: "Frontend Developer", role: "developer", department: "Development", permissions: ["projects:read"] },
  { name: "Maya Patel", position: "Backend Developer", role: "developer", department: "Development", permissions: ["projects:read"] },
  { name: "Lucas Ferreira", position: "Full-Stack Developer", role: "developer", department: "Development", permissions: ["projects:read"] },
  { name: "Hannah Kim", position: "Mobile Developer", role: "developer", department: "Development", permissions: ["projects:read"] },
  { name: "Omar Haddad", position: "QA Engineer", role: "developer", department: "Quality", permissions: ["projects:read"] },
  { name: "Chloe Dubois", position: "Content Creator", role: "designer", department: "Content", permissions: ["projects:read"] },
  { name: "Ryan Murphy", position: "Customer Support Specialist", role: "customer_support", department: "Support", permissions: ["clients:read", "support:read", "messages:read"] },
  { name: "Isabella Rossi", position: "Sales Representative", role: "sales_representative", department: "Sales", permissions: ["clients:read", "projects:read"] },
  { name: "Thomas Weber", position: "Finance Manager", role: "finance_manager", department: "Finance", permissions: ["invoices:read", "payments:read", "view_financial_reports"] },
];

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/^\.|\.$/g, "");
const employeeId = (i) => `SAN-EMP-${String(i + 1).padStart(3, "0")}`;

async function main() {
  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db;
  const employees = db.collection("employees");
  const users = db.collection("users");

  if (PURGE) {
    const r = await employees.deleteMany({ simulationBatchId: BATCH });
    console.log(`Purged ${r.deletedCount} simulated employee profiles (batch ${BATCH}).`);
    await mongoose.disconnect();
    return;
  }

  const existing = await employees.countDocuments({ simulationBatchId: BATCH });
  if (existing > 0) {
    console.error(`Batch ${BATCH} already seeded (${existing} employees). Use --purge first.`);
    await mongoose.disconnect();
    process.exit(1);
  }

  // Reuse SANA's existing login account when present — never duplicate admins.
  const sanaUser = await users.findOne({
    role: "super_admin",
    isSimulated: { $ne: true },
    dataOrigin: { $ne: "simulation" },
  });

  const now = new Date();
  const docs = ROSTER.map((m, i) => {
    const join = new Date(Date.UTC(2025, (i * 2) % 12, ((i * 7) % 27) + 1));
    return {
      employeeId: employeeId(i),
      userId: m.sana && sanaUser ? sanaUser._id : null,
      name: m.name,
      email: m.sana && sanaUser ? sanaUser.email : `${slug(m.name)}@sana-team.example`,
      role: m.role,
      position: m.position,
      department: m.department,
      status: "active",
      joinDate: m.sana && sanaUser ? (sanaUser.createdAt ?? join) : join,
      permissions: m.permissions,
      notes: m.sana
        ? "Primary administrator — SANA Digital owner."
        : `Fictional team profile (batch ${BATCH}) for development and demonstration. Non-deliverable email — no real employment record.`,
      createdAt: now,
      updatedAt: now,
      ...(m.sana && sanaUser ? { dataOrigin: "production" } : sim()),
    };
  });

  console.log(`\n=== SANA Digital team roster — batch ${BATCH} ===`);
  console.log(`Mode       : ${APPLY ? "APPLY" : "DRY RUN"}`);
  console.log(`Members    : ${docs.length} (SANA ${sanaUser ? "reused from existing account" : "new profile"})`);
  for (const d of docs.slice(0, 5)) console.log(`  ${d.employeeId}  ${d.name} — ${d.position} (${d.email})`);
  console.log(`  …and ${docs.length - 5} more`);

  if (!APPLY) {
    console.log("\nDry run complete — re-run with --apply to write.");
    await mongoose.disconnect();
    return;
  }

  await employees.insertMany(docs);
  console.log(`\nInserted ${docs.length} employee profiles.`);
  await mongoose.disconnect();
  console.log("Team roster applied.");
}

async function verify() {
  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db;
  const employees = db.collection("employees");
  const problems = [];
  const ok = (cond, label) => {
    if (cond) console.log(`  [ok] ${label}`);
    else { problems.push(label); console.log(`  [FAIL] ${label}`); }
  };

  console.log("\n=== Verifying team roster ===");
  const all = await employees.find({}).toArray();
  ok(all.length === 20, `exactly 20 team members (found ${all.length})`);
  ok(all.some((e) => e.role === "super_admin"), "SANA (super_admin) present");
  const ids = all.map((e) => e.employeeId);
  ok(new Set(ids).size === ids.length, "no duplicate employee IDs");
  const emails = all.map((e) => e.email.toLowerCase());
  ok(new Set(emails).size === emails.length, "no duplicate employee emails");
  ok(all.every((e) => e.status === "active"), "all members active");
  ok(all.every((e) => e.name && e.position && e.department), "all required fields populated");
  const fictional = all.filter((e) => e.isSimulated);
  ok(fictional.every((e) => e.email.endsWith("@sana-team.example")), `fictional profiles use non-deliverable emails (${fictional.length})`);

  await mongoose.disconnect();
  if (problems.length) {
    console.error(`\nVerify FAILED with ${problems.length} problem(s).`);
    process.exit(1);
  }
  console.log("\nVerify passed.");
}

if (VERIFY && !APPLY && !PURGE) {
  verify().catch((e) => { console.error("Verify failed:", e.message); process.exit(1); });
} else {
  main().catch((e) => { console.error("Team seed failed:", e.message); process.exit(1); });
}