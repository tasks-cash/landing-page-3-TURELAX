/**
 * Chat scenario seed — realistic designer ↔ client conversations for the
 * admin Message Center.
 *
 * IMPORTANT: these conversations are prepared as SEPARATE seed data. Nothing
 * is written to the database unless explicitly approved with `--apply`.
 * Inserted rows are tagged with `source: "chat-scenario-seed"` so they can be
 * reviewed and removed again with `--purge`.
 *
 * Clients are ALWAYS real, existing, active users from the Clients section —
 * this script never creates user accounts. The designer identity is taken
 * from Users & Team when available (role "team"), falling back to an admin.
 *
 * Usage:
 *   node scripts/chat-scenarios.mjs                 # dry run (review only)
 *   node scripts/chat-scenarios.mjs --apply         # explicit admin approval
 *   node scripts/chat-scenarios.mjs --purge         # remove seeded data again
 *
 * Optional environment:
 *   MONGODB_URI                 connection string
 *   CHAT_SCENARIO_DESIGNER      email of the designer/team member to use
 *   CHAT_SCENARIO_CLIENTS       comma-separated client emails (scenario order)
 */
import { readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/icard";
const SOURCE_TAG = "chat-scenario-seed";

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const PURGE = args.includes("--purge");

const scenarios = JSON.parse(
  readFileSync(path.join(__dirname, "chat-scenarios.seed.json"), "utf8")
);

function dayTime(base, day, time) {
  const [h, m] = time.split(":").map(Number);
  const d = new Date(base);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + day);
  d.setHours(h, m, 0, 0);
  return d;
}

try {
  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db;
  const users = db.collection("users");
  const conversations = db.collection("conversations");
  const messages = db.collection("messages");

  if (PURGE) {
    const convs = await conversations.find({ source: SOURCE_TAG }).toArray();
    const convIds = convs.map((c) => c.conversationId);
    const delMsgs = await messages.deleteMany({ conversationId: { $in: convIds } });
    const delConvs = await conversations.deleteMany({ source: SOURCE_TAG });
    console.log(`Purged ${delConvs.deletedCount} seeded conversations and ${delMsgs.deletedCount} messages.`);
    await mongoose.disconnect();
    process.exit(0);
  }

  // ---- Designer identity (Users & Team) --------------------------------
  let designer = null;
  const designerEmail = (process.env.CHAT_SCENARIO_DESIGNER || "").toLowerCase().trim();
  if (designerEmail) {
    designer = await users.findOne({ email: designerEmail });
    if (!designer) throw new Error(`Designer ${designerEmail} not found`);
  } else {
    designer = await users.findOne({ role: "team" }) || await users.findOne({ role: "admin" });
  }
  if (!designer) throw new Error("No designer/admin user found in Users");

  // ---- Real active clients (never created here) -------------------------
  const clientEmails = (process.env.CHAT_SCENARIO_CLIENTS || "")
    .split(",")
    .map((s) => s.toLowerCase().trim())
    .filter(Boolean);
  const activeClients = await users
    .find({ role: "client", isActive: { $ne: false } })
    .sort({ createdAt: 1 })
    .toArray();

  if (APPLY && activeClients.length < scenarios.length) {
    throw new Error(
      `Need ${scenarios.length} active clients but found ${activeClients.length}. ` +
        "Seed data is never used as fake clients — create real clients first."
    );
  }

  console.log(`Designer : ${designer.name} (${designer.email})`);
  console.log(`Clients  : ${activeClients.length} active real clients available`);

  let totalMessages = 0;
  let applied = 0;

  for (let i = 0; i < scenarios.length; i++) {
    const scenario = scenarios[i];

    // Bind to a real client: explicit email mapping or automatic order.
    let client = null;
    if (clientEmails[i]) {
      client = activeClients.find((c) => c.email === clientEmails[i]) ||
        (await users.findOne({ email: clientEmails[i] }));
      if (!client || client.role !== "client") {
        console.log(`SKIP ${scenario.key}: client ${clientEmails[i]} not found or not a client`);
        continue;
      }
    } else {
      client = activeClients[i];
    }
    if (!client) {
      console.log(`SKIP ${scenario.key}: not enough real clients`);
      continue;
    }

    // Idempotency: never import the same scenario twice.
    const existing = await conversations.findOne({ scenarioKey: scenario.key, source: SOURCE_TAG });
    if (existing) {
      console.log(`SKIP ${scenario.key}: already seeded (${existing.conversationId})`);
      continue;
    }

    const base = new Date(Date.now() - scenario.startDaysAgo * 24 * 60 * 60 * 1000);
    const conversationId = new mongoose.Types.ObjectId().toString();
    const entries = scenario.messages.map((m) => ({
      at: dayTime(base, m.day, m.time),
      from: m.from,
      text: m.text,
    }));
    entries.sort((a, b) => a.at - b.at);
    totalMessages += entries.length;

    console.log(`--- ${scenario.key} -> ${client.name} <${client.email}> -- "${scenario.title}"`);
    console.log(`    ${entries.length} messages, ${entries[0].at.toISOString()} -> ${entries[entries.length - 1].at.toISOString()}`);
    for (const line of entries.slice(0, 2)) {
      console.log(`    [${line.from === "client" ? client.name : designer.name}] ${line.text.slice(0, 90)}...`);
    }

    if (!APPLY) continue;

    const msgDocs = entries.map((e) => {
      const isClient = e.from === "client";
      return {
        conversationId,
        clientId: new mongoose.Types.ObjectId(client._id),
        from: isClient ? "client" : "team",
        senderRole: isClient ? "customer" : "admin",
        senderId: new mongoose.Types.ObjectId(isClient ? client._id : designer._id),
        actualCreatorId: new mongoose.Types.ObjectId(isClient ? client._id : designer._id),
        isSimulated: false,
        author: isClient ? client.name : designer.name,
        text: e.text,
        displayedAt: e.at,
        read: true,
        attachments: [],
        editHistory: [],
        createdAt: e.at,
        updatedAt: e.at,
        scenarioKey: scenario.key,
        source: SOURCE_TAG,
      };
    });

    await messages.insertMany(msgDocs);
    await conversations.insertOne({
      conversationId,
      clientId: new mongoose.Types.ObjectId(client._id),
      title: scenario.title,
      status: "active",
      createdBy: new mongoose.Types.ObjectId(designer._id),
      createdAt: entries[0].at,
      updatedAt: entries[entries.length - 1].at,
      scenarioKey: scenario.key,
      source: SOURCE_TAG,
    });
    applied++;
    console.log("    seeded");
  }

  console.log(
    `\nDone. Scenarios prepared: ${scenarios.length}, messages: ${totalMessages}.` +
      (APPLY ? ` Applied: ${applied}.` : " Dry run -- re-run with --apply to activate after review.")
  );
  await mongoose.disconnect();
} catch (error) {
  console.error("Seed failed:", error.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
}
  console.log(`Mode     : ${APPLY ? "APPLY (approved by admin)" : "DRY RUN (nothing will be written)"}\n`);