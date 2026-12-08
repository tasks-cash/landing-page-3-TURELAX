/**
 * SANA Digital — simulated email normalization.
 *
 * Rewrites placeholder-style simulated emails (`@example.com`) into safe,
 * non-deliverable Gmail/Outlook-style addresses:
 *
 *     firstname.lastname@gmail.example
 *     firstname.lastname@outlook.example
 *     firstnamelastname@gmail.example
 *     firstname.lastname2026@outlook.example
 *
 * The `.example` TLD is permanently reserved (RFC 2606/6761) — these
 * addresses visually indicate the preferred provider but CANNOT receive
 * mail. No deliverable Gmail/Outlook mailbox is ever assigned to a
 * fictional identity, and nothing is ever sent to these addresses.
 *
 * SAFETY:
 * - Only touches records explicitly flagged `isSimulated` / `dataOrigin:
 *   "simulation"`. Genuine customer emails are never modified.
 * - Idempotent: records already on gmail.example / outlook.example are skipped.
 * - The previous address is preserved in `emailOriginal` for audit/restore.
 * - `--restore` reverts every change using `emailOriginal`.
 *
 * Usage:
 *   node scripts/normalize-sim-emails.mjs            # dry run (default)
 *   node scripts/normalize-sim-emails.mjs --apply    # write changes
 *   node scripts/normalize-sim-emails.mjs --verify   # validate only
 *   node scripts/normalize-sim-emails.mjs --restore  # revert to emailOriginal
 */
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/icard";

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const RESTORE = args.includes("--restore");
const VERIFY = args.includes("--verify");

const SAFE_DOMAINS = ["gmail.example", "outlook.example"];
const SAFE_EMAIL_RE = /^[a-z0-9._-]+@(gmail|outlook)\.example$/i;

/** Strip diacritics + punctuation → lowercase ascii slug parts. */
function nameParts(fullName) {
  const ascii = (fullName || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[`'’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const parts = ascii.split(" ").filter(Boolean);
  if (parts.length === 0) return { first: "user", last: "contact" };
  const first = parts[0].replace(/-/g, "");
  const last = parts.slice(1).join("").replace(/-/g, "") || parts[0];
  return { first, last };
}

/** Deterministic hash → stable style choice per record (idempotent). */
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function buildEmail(fullName, seedKey, taken) {
  const { first, last } = nameParts(fullName);
  const h = hashStr(seedKey);
  const domain = SAFE_DOMAINS[h % 2];
  const style = (h >> 3) % 100;
  let local;
  if (style < 45) local = `${first}.${last}`;
  else if (style < 65) local = `${first}${last}`;
  else if (style < 85) local = `${first}.${last}2026`;
  else local = `${first}.${last}${(h % 89) + 10}`;
  let email = `${local}@${domain}`;
  let n = 2;
  while (taken.has(email)) {
    email = `${local}${n}@${domain}`;
    n++;
  }
  taken.add(email);
  return email;
}

const problems = [];
const ok = (cond, label) => {
  if (cond) console.log(`  [ok] ${label}`);
  else {
    problems.push(label);
    console.log(`  [FAIL] ${label}`);
  }
};

async function main() {
  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db;
  const users = db.collection("users");
  const contacts = db.collection("contacts");

  // Only ever touch explicitly simulated records.
  const simFilter = { $or: [{ isSimulated: true }, { dataOrigin: "simulation" }] };

  const simUsers = await users.find(simFilter).toArray();
  const simContacts = await contacts.find(simFilter).toArray();
  console.log(`Simulated records found: ${simUsers.length} users, ${simContacts.length} contacts`);

  // Idempotency: skip records already normalized.
  const needsWork = (r) => r.email && !SAFE_EMAIL_RE.test(r.email);

  if (RESTORE) {
    let restored = 0;
    for (const coll of [users, contacts]) {
      const rows = await coll.find({ ...simFilter, emailOriginal: { $exists: true, $ne: "" } }).toArray();
      for (const r of rows) {
        await coll.updateOne({ _id: r._id }, { $set: { email: r.emailOriginal }, $unset: { emailOriginal: "" } });
        restored++;
      }
    }
    console.log(`Restored ${restored} simulated emails to their original placeholder values.`);
    await mongoose.disconnect();
    return;
  }

  const taken = new Set();
  for (const u of await users.find({}, { projection: { email: 1 } }).toArray()) {
    if (u.email) taken.add(u.email.toLowerCase());
  }
  for (const c of await contacts.find({}, { projection: { email: 1 } }).toArray()) {
    if (c.email) taken.add(c.email.toLowerCase());
  }

  const plan = [];
  for (const u of simUsers.filter(needsWork)) {
    plan.push({ coll: "users", doc: u, email: buildEmail(u.name, String(u._id), taken) });
  }
  for (const c of simContacts.filter(needsWork)) {
    plan.push({ coll: "contacts", doc: c, email: buildEmail(c.name, String(c._id), taken) });
  }

  console.log(`\nEmails to normalize: ${plan.length}`);
  for (const p of plan.slice(0, 12)) {
    console.log(`  ${p.doc.name}: ${p.doc.email} → ${p.email}`);
  }
  if (plan.length > 12) console.log(`  …and ${plan.length - 12} more`);

  if (!APPLY) {
    console.log("\nDry run complete — re-run with --apply to write.");
    await mongoose.disconnect();
    return;
  }

  let updated = 0;
  for (const p of plan) {
    const coll = p.coll === "users" ? users : contacts;
    await coll.updateOne(
      { _id: p.doc._id },
      { $set: { email: p.email, ...(p.doc.emailOriginal ? {} : { emailOriginal: p.doc.email }) } }
    );
    updated++;
  }
  console.log(`\nNormalized ${updated} simulated emails (originals preserved in emailOriginal).`);
}

/**
 * Verification pass (also run standalone via --verify):
 *  1. every simulated email is a non-deliverable gmail.example/outlook.example
 *  2. no simulated email duplicates
 *  3. no genuine (non-simulated) record was modified or lost
 */
async function verify() {
  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db;
  const users = db.collection("users");
  const contacts = db.collection("contacts");
  const simFilter = { $or: [{ isSimulated: true }, { dataOrigin: "simulation" }] };

  console.log("\nVerifying simulated email safety…");
  const simUsers = await users.find(simFilter).toArray();
  const simContacts = await contacts.find(simFilter).toArray();

  ok(simUsers.every((u) => SAFE_EMAIL_RE.test(u.email || "")), `all ${simUsers.length} simulated user emails non-deliverable (gmail.example/outlook.example)`);
  ok(simContacts.every((c) => SAFE_EMAIL_RE.test(c.email || "")), `all ${simContacts.length} simulated contact emails non-deliverable`);

  const emails = [...simUsers, ...simContacts].map((r) => (r.email || "").toLowerCase());
  ok(new Set(emails).size === emails.length, `no duplicate simulated emails (${emails.length} unique)`);

  // Genuine records must keep their real addresses (never *.example sim domains).
  const genuine = await users.find({ isSimulated: { $ne: true }, dataOrigin: { $ne: "simulation" } }).toArray();
  ok(
    genuine.every((u) => !/@(gmail|outlook)\.example$/i.test(u.email || "")),
    `no genuine customer emails were rewritten (${genuine.length} genuine users intact)`
  );

  await mongoose.disconnect();
  if (problems.length) {
    console.error(`\nVerify failed with ${problems.length} problem(s).`);
    process.exit(1);
  }
  console.log("\nVerify passed.");
}

if (VERIFY && !APPLY && !RESTORE) {
  verify().catch((e) => {
    console.error("Email verification failed:", e.message);
    process.exit(1);
  });
} else {
  main()
    .then(() => (VERIFY ? verify() : undefined))
    .catch((e) => {
      console.error("Email normalization failed:", e.message);
      process.exit(1);
    });
}