/**
 * Contact Inbox simulation seed — 100 fictional contact submissions
 * (Jan 1 – Nov 4, 2026) for internal demonstration and testing.
 *
 * SAFETY:
 * - Default is --dry-run (writes nothing). `--apply` writes, `--verify`
 *   validates existing batch data, `--purge` removes ONLY this batch.
 * - Batch id: contact-sim-2026-v1. Idempotent (refuses double apply).
 * - Never touches existing production contacts.
 * - No external communication records are fabricated — "replied" contacts
 *   carry no fake email delivery, only a status flag.
 *
 * Usage: node scripts/seed-contact-inbox.mjs [--dry-run | --apply | --verify | --purge]
 */
import mongoose from "mongoose";
import {
  NAMES, COUNTRIES, COMPANIES, SERVICES, SOURCES, SUBJECT_ANGLES,
  TEMPLATES, SERVICE_LABELS,
} from "./contact-inbox-data.mjs";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/icard";
const BATCH = "contact-sim-2026-v1";
const ORIGIN = "simulation";
const START = Date.UTC(2026, 0, 1);
const END = Date.UTC(2026, 10, 4, 23, 59, 59);

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const VERIFY = args.includes("--verify");
const PURGE = args.includes("--purge");
const UPGRADE = args.includes("--upgrade");
const DRY = args.includes("--dry-run") || (!APPLY && !VERIFY && !PURGE && !UPGRADE);

/**
 * Reserved fictional numbers (NANP 555-01XX — never routable to real people).
 * All simulated WhatsApp numbers use this range so external messaging can
 * never accidentally reach a real person.
 */
const FICTIONAL_WA_BASE = "+1555555"; // +1 555 555 01XX
const fictionalWhatsApp = (idx) => `${FICTIONAL_WA_BASE}${String(100 + idx).padStart(4, "0")}`;

const CHANNEL_PLAN = [["email", 35], ["whatsapp", 30], ["telegram", 15], ["instagram", 10], ["google-meet", 10]];

/** Deterministic PRNG — the dataset is reproducible run to run. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20260111);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const randInt = (a, b) => a + Math.floor(rand() * (b - a + 1));
const oid = () => new mongoose.Types.ObjectId();

function shuffled(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---- Required distributions -----------------------------------------------
const MONTH_PLAN = [
  [0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 10],
  [6, 11], [7, 12], [8, 11], [9, 12], [10, 4], // Nov 1–4 only
];
const STATUS_PLAN = [["new", 35], ["read", 20], ["replied", 25], ["archived", 20]];
const LANG_PLAN = [["en", 60], ["fr", 20], ["de", 10], ["es", 5], ["el", 3], ["pt", 2]];
const TIER_PLAN = [["short", 20], ["medium", 40], ["detailed", 30], ["complex", 10]];

const TIMELINE_WORDS = {
  en: ["two weeks", "a month", "six weeks", "the next quarter"],
  fr: ["deux semaines", "un mois", "six semaines", "le prochain trimestre"],
  de: ["zwei Wochen", "einen Monat", "sechs Wochen", "das nächste Quartal"],
  es: ["dos semanas", "un mes", "seis semanas", "el próximo trimestre"],
  el: ["δύο εβδομάδες", "έναν μήνα", "έξι εβδομάδες", "το επόμενο τρίμηνο"],
  pt: ["duas semanas", "um mês", "seis semanas", "o próximo trimestre"],
};

const ARCHIVE_NOTES = [
  "Archived — the sender postponed the project to a later quarter.",
  "Archived — budget could not be aligned; sender will return next year.",
  "Archived — duplicate of an earlier conversation with the same company.",
  "Archived — the sender chose another provider for this round.",
];
const REPLIED_NOTES = [
  "Handled by the team — quotation summary discussed (no email delivery record).",
  "Handled by the team — follow-up call scheduled from this inquiry.",
  "Handled by the team — scope clarified and proposal prepared.",
];

function poolPlan(plan) {
  const out = [];
  for (const [value, count] of plan) for (let i = 0; i < count; i++) out.push(value);
  return shuffled(out);
}

const fmtBudget = (lang, v) =>
  lang === "fr" ? `${v.toLocaleString("fr-FR")} €` : `€${v.toLocaleString("en-GB")}`;

const sim = () => ({
  isSimulated: true,
  dataOrigin: ORIGIN,
  simulationBatchId: BATCH,
  createdBySeed: true,
});

// ---------------------------------------------------------------------------
// MESSAGE COMPOSITION — natural, varied, multilingual
// ---------------------------------------------------------------------------
function fill(tpl, ctx) {
  return tpl.replace(/\{(\w+)\}/g, (_, k) => (ctx[k] !== undefined ? String(ctx[k]) : ""));
}

function composeMessage(lang, tier, service, ctx, t) {
  const notePool = Array.isArray(t.serviceNotes) ? t.serviceNotes : [t.serviceNotes[service]];
  const note = fill(pick(notePool.filter(Boolean)), ctx);
  const greet = pick(t.greet);
  // Avoid "{company}" phrasing when the sender has no company.
  const hasCompany = ctx.companyRaw !== "";
  const openerPool = t.openers.filter((o) => hasCompany || !o.includes("{company}"));
  const opener = fill(pick(openerPool.length ? openerPool : t.openers), ctx);
  const closer = pick(t.closers);
  const parts = [];

  if (tier === "short") {
    parts.push(`${greet}\n\n${opener} ${note} ${closer}`);
  } else if (tier === "medium") {
    const q = fill(pick(t.questions), ctx);
    parts.push(`${greet}\n\n${opener} ${fill(pick(t.contexts), ctx)}`);
    parts.push(`${note} ${q} ${closer}`);
  } else if (tier === "detailed") {
    const [q1, q2] = shuffled(t.questions).slice(0, 2).map((x) => fill(x, ctx));
    parts.push(`${greet}\n\n${opener}`);
    parts.push(`${fill(pick(t.contexts), ctx)} ${note}`);
    parts.push(`${q1} ${q2}`);
    parts.push(`${closer}${ctx.companyRaw ? `\n\n${ctx.name}\n${ctx.companyRaw}` : `\n\n${ctx.name}`}`);
  } else {
    const c = t.complex;
    parts.push(`${greet}\n\n${fill(pick(c.background), ctx)}`);
    parts.push(fill(pick(c.objectives), ctx));
    parts.push(`${fill(pick(c.preferences), ctx)} ${note}`);
    parts.push(fill(pick(c.deliverables), ctx));
    parts.push(`${fill(pick(c.timeline), ctx)} ${fill(pick(c.budget), ctx)}`);
    parts.push(fill(pick(c.revisions), ctx));
    parts.push(`${fill(pick(c.communication), ctx)} ${closer}`);
    parts.push(ctx.companyRaw ? `\n${ctx.name}\n${ctx.companyRaw}` : `\n${ctx.name}`);
  }
  return parts.join("\n\n");
}

// ---------------------------------------------------------------------------
// CONTACT BUILDER
// ---------------------------------------------------------------------------
function buildContacts() {
  const months = poolPlan(MONTH_PLAN);
  const statuses = poolPlan(STATUS_PLAN);
  const langs = poolPlan(LANG_PLAN);
  const tiers = poolPlan(TIER_PLAN);
  const channels = poolPlan(CHANNEL_PLAN);
  let waIdx = 0;
  const services = shuffled([
    ...SERVICES, ...SERVICES, ...SERVICES, ...SERVICES, ...SERVICES,
    ...shuffled(SERVICES).slice(0, 10),
  ]).slice(0, 100);

  const usedEmails = new Set();
  const usedSubjects = new Set();
  const contacts = [];

  for (let i = 0; i < 100; i++) {
    const lang = langs[i];
    const tier = tiers[i];
    const service = services[i];
    const status = statuses[i];
    const month = months[i]; // 0..10 (10 = Nov 1–4)

    const namePool = NAMES[lang];
    const first = pick(namePool.first);
    const last = pick(namePool.last);
    const name = `${first} ${last}`;
    const country = pick(COUNTRIES[lang]);
    const hasCompany = rand() < 0.75;
    const company = hasCompany ? pick(COMPANIES) : "";

    let email = `${first}.${last}@example.com`.toLowerCase().replace(/[^a-z0-9.@]/g, "");
    while (usedEmails.has(email)) email = `${first}.${last}${i}@example.com`.toLowerCase().replace(/[^a-z0-9.@]/g, "");
    usedEmails.add(email);

    // Unique subject in the message's language.
    const serviceLabel = SERVICE_LABELS[lang]?.[service] || service;
    const angle = pick(SUBJECT_ANGLES);
    let subject = `${serviceLabel} — ${angle}`;
    if (usedSubjects.has(subject)) subject = `${serviceLabel} — ${angle} (${pick(["2", "II", "follow-up", "part 2"])})`;
    usedSubjects.add(subject);

    // Submission timestamp inside the month (Nov limited to days 1–4).
    const day = month === 10 ? randInt(1, 4) : randInt(1, 28);
    const at = new Date(Date.UTC(2026, month, day, randInt(8, 19), randInt(0, 59)));
    const ctx = {
      name, company: company || "our team", companyRaw: company, country,
      service: serviceLabel,
      budget: fmtBudget(lang, randInt(5, 250) * 100),
      timeline: pick(TIMELINE_WORDS[lang]),
    };

    const message = composeMessage(lang, tier, service, ctx, TEMPLATES[lang]);

    // Handled statuses get a later touch time; no delivery records are faked.
    const touched = status === "new" ? at : new Date(Math.min(END, at.getTime() + randInt(2, 72) * 60 * 60 * 1000));

    // Preferred communication channel + WhatsApp data (reserved fictional numbers).
    const channel = channels[i];
    const waNumber = channel === "whatsapp" ? fictionalWhatsApp(waIdx++) : "";
    const events = [
      { type: "contact_form_submitted", at, by: name, note: "", simulated: true },
    ];
    if (channel === "whatsapp") {
      events.push({
        type: "whatsapp_requested",
        at: new Date(Math.min(END, at.getTime() + randInt(2, 20) * 60 * 60 * 1000)),
        by: name,
        note: "Requested WhatsApp as the preferred channel",
        simulated: true,
      });
      if (waIdx <= 6) {
        events.push({
          type: "admin_opened_whatsapp",
          at: new Date(Math.min(END, at.getTime() + randInt(24, 72) * 60 * 60 * 1000)),
          by: "Administration",
          note: "Opened WhatsApp chat (no message sent)",
          simulated: true,
        });
      }
    }

    contacts.push({
      _id: oid(),
      name,
      email,
      phone: "",
      subject,
      message,
      company,
      projectType: service,
      status,
      country,
      source: pick(SOURCES),
      language: lang,
      budget: ctx.budget,
      preferredContact: channel,
      whatsappNumber: waNumber,
      dialingCode: waNumber ? "+1" : "",
      whatsappAvailable: Boolean(waNumber),
      lastWhatsappInteractionAt: null,
      communicationEvents: events,
      internalNote:
        status === "archived" ? pick(ARCHIVE_NOTES) : status === "replied" ? pick(REPLIED_NOTES) : "",
      createdAt: at,
      updatedAt: touched,
      ...sim(),
    });
  }
  return contacts;
}

// ---------------------------------------------------------------------------
// VALIDATION
// ---------------------------------------------------------------------------
function validateContacts(contacts) {
  const problems = [];
  const ok = (cond, label) => {
    if (cond) console.log(`  [ok] ${label}`);
    else { problems.push(label); console.log(`  [FAIL] ${label}`); }
  };

  ok(contacts.length === 100, `exactly 100 contacts (found ${contacts.length})`);
  ok(
    contacts.every((c) => c.createdAt.getTime() >= START && c.createdAt.getTime() <= END),
    "all submission dates within Jan 1 – Nov 4, 2026"
  );
  const emails = new Set(contacts.map((c) => c.email));
  ok(emails.size === 100, `emails unique (${emails.size}/100)`);
  ok(
    contacts.every((c) => ["new", "read", "replied", "archived"].includes(c.status)),
    "all statuses supported by the system"
  );
  const svc = new Set(contacts.map((c) => c.projectType));
  ok(svc.size >= 15, `service diversity (${svc.size}/18 categories used)`);
  const langs = {};
  for (const c of contacts) langs[c.language] = (langs[c.language] || 0) + 1;
  ok(
    (langs.en || 0) === 60 && (langs.fr || 0) === 20 && (langs.de || 0) === 10 &&
      (langs.es || 0) === 5 && ((langs.el || 0) + (langs.pt || 0)) === 5,
    `language distribution EN=${langs.en} FR=${langs.fr} DE=${langs.de} ES=${langs.es} other=${(langs.el || 0) + (langs.pt || 0)}`
  );
  const uniqueMsgs = new Set(contacts.map((c) => c.message));
  ok(uniqueMsgs.size === 100, `messages unique (${uniqueMsgs.size}/100)`);
  ok(contacts.every((c) => c.name && c.email && c.message && c.subject), "all required fields populated");
  ok(contacts.every((c) => c.isSimulated && c.dataOrigin === "simulation" && c.simulationBatchId === BATCH), "simulation metadata present on every record");

  // WhatsApp / communication-channel checks.
  const chan = {};
  for (const c of contacts) chan[c.preferredContact || "email"] = (chan[c.preferredContact || "email"] || 0) + 1;
  ok(
    (chan.email || 0) === 35 && (chan.whatsapp || 0) === 30 && (chan.telegram || 0) === 15 &&
      (chan.instagram || 0) === 10 && (chan["google-meet"] || 0) === 10,
    `channel distribution email=${chan.email} whatsapp=${chan.whatsapp} telegram=${chan.telegram} instagram=${chan.instagram} meet=${chan["google-meet"]}`
  );
  const waContacts = contacts.filter((c) => c.preferredContact === "whatsapp");
  ok(
    waContacts.length === 30 && waContacts.every((c) => /^\+155555501\d{2}$/.test(c.whatsappNumber)),
    "30 WhatsApp contacts with reserved fictional numbers"
  );
  ok(
    contacts.every((c) => !c.whatsappNumber || /^\+155555501\d{2}$/.test(c.whatsappNumber)),
    "all WhatsApp numbers use the non-routable fictional range (+1 555 555 01XX)"
  );
  ok(
    contacts.every((c) => (c.communicationEvents || []).some((e) => e.type === "contact_form_submitted")),
    "every contact has a contact_form_submitted event"
  );
  ok(
    !contacts.some((c) =>
      (c.communicationEvents || []).some(
        (e) => ["whatsapp_outgoing", "whatsapp_incoming", "customer_replied"].includes(e.type) && e.simulated
      )
    ),
    "no fabricated WhatsApp delivery/reply events on simulated contacts"
  );
  const months = {};
  for (const c of contacts) months[c.createdAt.getUTCMonth() + 1] = (months[c.createdAt.getUTCMonth() + 1] || 0) + 1;
  console.log(`  [info] by month: ${Object.entries(months).map(([m, n]) => `${m}=${n}`).join(" ")}`);
  console.log(`  [info] by status: ${Object.entries(contacts.reduce((a, c) => ((a[c.status] = (a[c.status] || 0) + 1), a), {})).map(([s, n]) => `${s}=${n}`).join(" ")}`);
  console.log(`  [info] by language: ${Object.entries(langs).map(([l, n]) => `${l}=${n}`).join(" ")}`);
  console.log(`\nValidation: ${problems.length === 0 ? "ALL CHECKS PASSED" : `${problems.length} PROBLEM(S)`}`);
  return problems;
}

function printSummary(contacts) {
  const byMonth = {};
  const byStatus = {};
  const byLang = {};
  const byService = {};
  for (const c of contacts) {
    const m = c.createdAt.getUTCMonth() + 1;
    byMonth[m] = (byMonth[m] || 0) + 1;
    byStatus[c.status] = (byStatus[c.status] || 0) + 1;
    byLang[c.language] = (byLang[c.language] || 0) + 1;
    byService[c.projectType] = (byService[c.projectType] || 0) + 1;
  }
  console.log(`Contacts by month   : ${Object.entries(byMonth).map(([m, n]) => `${m}/${n}`).join("  ")}`);
  console.log(`Contacts by status  : ${Object.entries(byStatus).map(([s, n]) => `${s}=${n}`).join(", ")}`);
  console.log(`Contacts by language: ${Object.entries(byLang).map(([l, n]) => `${l}=${n}`).join(", ")}`);
  console.log(`Service categories  : ${Object.keys(byService).length} distinct`);
  console.log("\nSample inquiries:");
  for (const idx of [0, 45, 99]) {
    const c = contacts[idx];
    console.log(`  • [${c.status}] ${c.subject} (${c.language}, ${c.createdAt.toISOString().slice(0, 10)})`);
    console.log(`    ${c.name} <${c.email}> — ${c.message.slice(0, 110).replace(/\n/g, " ")}…`);
  }
}

/**
 * UPGRADE — add WhatsApp/channel data to the existing batch WITHOUT touching
 * dates, messages or any previously generated content.
 */
async function upgradeExisting(col) {
  const docs = await col.find({ simulationBatchId: BATCH }).sort({ createdAt: 1, _id: 1 }).toArray();
  if (docs.length !== 100) {
    console.error(`Expected 100 batch contacts, found ${docs.length}. Run --apply first.`);
    return false;
  }
  const channels = poolPlan(CHANNEL_PLAN);
  let waIdx = 0;
  for (let i = 0; i < docs.length; i++) {
    const d = docs[i];
    const channel = channels[i];
    const waNumber = channel === "whatsapp" ? fictionalWhatsApp(waIdx++) : "";
    const at = new Date(d.createdAt);
    const events = [
      { type: "contact_form_submitted", at, by: d.name, note: "", simulated: true },
    ];
    if (channel === "whatsapp") {
      events.push({
        type: "whatsapp_requested",
        at: new Date(Math.min(END, at.getTime() + randInt(2, 20) * 60 * 60 * 1000)),
        by: d.name,
        note: "Requested WhatsApp as the preferred channel",
        simulated: true,
      });
      if (waIdx <= 6) {
        events.push({
          type: "admin_opened_whatsapp",
          at: new Date(Math.min(END, at.getTime() + randInt(24, 72) * 60 * 60 * 1000)),
          by: "Administration",
          note: "Opened WhatsApp chat (no message sent)",
          simulated: true,
        });
      }
    }
    await col.updateOne(
      { _id: d._id },
      {
        $set: {
          preferredContact: channel,
          whatsappNumber: waNumber,
          dialingCode: waNumber ? "+1" : "",
          whatsappAvailable: Boolean(waNumber),
          lastWhatsappInteractionAt: null,
          communicationEvents: events,
        },
      }
    );
  }
  console.log(`Upgraded ${docs.length} contacts with channel/WhatsApp data (dates and content preserved).`);
  return true;
}

// ---------------------------------------------------------------------------
// MAIN
// ---------------------------------------------------------------------------
async function main() {
  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db;
  const col = db.collection("contacts");

  if (PURGE) {
    const r = await col.deleteMany({ simulationBatchId: BATCH });
    console.log(`Rollback complete — ${r.deletedCount} simulated contacts removed.`);
    await mongoose.disconnect();
    return;
  }

  const existingBatch = await col.countDocuments({ simulationBatchId: BATCH });
  const existingReal = await col.countDocuments({ simulationBatchId: { $exists: false } });

  if (VERIFY) {
    console.log(`Verifying batch ${BATCH}…`);
    const docs = await col.find({ simulationBatchId: BATCH }).toArray();
    const problems = validateContacts(docs);
    console.log(`Existing production contacts preserved: ${existingReal}`);
    await mongoose.disconnect();
    if (problems.length) process.exit(1);
    return;
  }

  if (UPGRADE) {
    console.log(`Upgrading batch ${BATCH} with WhatsApp / channel data…`);
    const upgraded = await upgradeExisting(col);
    if (!upgraded) {
      await mongoose.disconnect();
      process.exit(1);
    }
    console.log("\nValidating…");
    const docs = await col.find({ simulationBatchId: BATCH }).toArray();
    const problems = validateContacts(docs);
    await mongoose.disconnect();
    if (problems.length) process.exit(1);
    console.log("\nUpgrade completed successfully.");
    return;
  }

  const contacts = buildContacts();

  console.log(`\n=== Contact Inbox simulation — batch ${BATCH} ===`);
  console.log(`Mode: ${DRY ? "DRY RUN (nothing will be written)" : "APPLY (explicit approval)"}`);
  console.log(`Generated: ${contacts.length} contacts`);
  printSummary(contacts);

  if (DRY) {
    console.log("\nDry run complete — no database changes. Use --apply to write after review.");
    await mongoose.disconnect();
    return;
  }

  if (existingBatch > 0) {
    console.error(`Batch ${BATCH} already seeded (${existingBatch} contacts). Use --purge first.`);
    await mongoose.disconnect();
    process.exit(1);
  }

  console.log("\nWriting records…");
  await col.insertMany(contacts, { ordered: false });
  console.log(`  contacts: ${contacts.length}`);

  console.log("\nValidating…");
  const problems = validateContacts(contacts);
  const realAfter = await col.countDocuments({ simulationBatchId: { $exists: false } });
  if (realAfter === existingReal) console.log("  [ok] existing production contacts untouched");
  else { problems.push("production contacts changed"); console.log("  [FAIL] production contacts changed"); }

  await mongoose.disconnect();
  if (problems.length) {
    console.error(`Finished with ${problems.length} problem(s).`);
    process.exit(1);
  }
  console.log("\nSeed applied successfully.");
}

main().catch((e) => {
  console.error("Seed failed:", e.message);
  process.exit(1);
});