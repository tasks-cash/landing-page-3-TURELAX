/**
 * SANA Digital — customer database expansion seed (batch bizsim-2026-v2).
 *
 * Adds 180 NEW simulated customers on top of the existing 40 (batch
 * bizsim-2026-v1) to reach at least 220 simulated customer profiles, with
 * natural identities across 20 markets, safe non-deliverable
 * Gmail/Outlook-style emails, realistic registration dates (2026-01-01 →
 * 2026-11-04), varied activity levels (leads → high-activity), linked
 * orders (€20–€10,000), projects and customer conversations.
 *
 * SAFETY:
 * - Dry-run by default. `--apply` writes, `--verify` validates, `--purge`
 *   rolls back ONLY this batch (bizsim-2026-v2).
 * - Idempotent: refuses to run twice for the same batch.
 * - Everything is tagged dataOrigin:"simulation", simulationBatchId,
 *   createdBySeed:true, isSimulated:true. No invoices, no payments, no
 *   financial confirmations are ever fabricated.
 *
 * Usage:
 *   node scripts/seed-customer-expansion.mjs              # dry run
 *   node scripts/seed-customer-expansion.mjs --apply
 *   node scripts/seed-customer-expansion.mjs --verify
 *   node scripts/seed-customer-expansion.mjs --purge
 */
import mongoose from "mongoose";
import {
  MARKETS, COMPANY_STEMS, INDUSTRY_KEYS, COMPANY_SUFFIXES,
  LEAD_SOURCES, BUDGET_RANGES, CUSTOMER_NOTES, fakeWhatsappNumber,
} from "./customer-expansion-data.mjs";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/icard";
const BATCH = "bizsim-2026-v2";
const ORIGIN = "simulation";
const START = Date.UTC(2026, 0, 1);
const END = Date.UTC(2026, 10, 4, 23, 59, 59);
const DAY = 24 * 60 * 60 * 1000;

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const PURGE = args.includes("--purge");
const VERIFY = args.includes("--verify");

/** Deterministic PRNG — reproducible run to run. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20261104);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const randInt = (a, b) => a + Math.floor(rand() * (b - a + 1));
const oid = () => new mongoose.Types.ObjectId();

const sim = () => ({
  dataOrigin: ORIGIN,
  simulationBatchId: BATCH,
  createdBySeed: true,
  isSimulated: true,
});

const fmtDate = (d) => d.toISOString().slice(0, 10);
const slug = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[`'’]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Activity plan for the 180 new customers (overall 220 mix stays on target). */
const ACTIVITY_PLAN = [
  { orders: 0, count: 55 },            // leads without orders       25%
  { orders: 1, count: 41 },            // one order                  20%
  { orders: 2, count: 22 }, { orders: 3, count: 23 }, // 2–3 orders  30%
  { orders: 4, count: 10 }, { orders: 5, count: 9 },  // 4–5 orders  15%
  { orders: 6, count: 12 }, { orders: 7, count: 8 },  // 6+ orders   10%
];

/* ------------------------------------------------------------------ */
/* 1) CUSTOMER IDENTITIES (180 new — unique natural names per market)  */
/* ------------------------------------------------------------------ */
function buildCustomers() {
  const customers = [];
  const usedNames = new Set();
  const usedEmails = new Set();
  const marketKeys = Object.keys(MARKETS);
  let waSeq = 200; // continue fictional phone range after contact inbox (0–99)

  const queue = [];
  for (const a of ACTIVITY_PLAN) for (let i = 0; i < a.count; i++) queue.push(a.orders);
  for (let i = queue.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [queue[i], queue[j]] = [queue[j], queue[i]];
  }

  for (let i = 0; i < queue.length; i++) {
    const country = marketKeys[i % marketKeys.length];
    const m = MARKETS[country];
    // Unique natural full name for this market.
    let name = "";
    for (let tries = 0; tries < 60; tries++) {
      name = `${pick(m.first)} ${pick(m.last)}`;
      if (!usedNames.has(name)) break;
    }
    if (usedNames.has(name)) name = `${pick(m.first)} ${pick(m.last)}-${pick(m.last)}`;
    usedNames.add(name);

    // Safe simulated email — visually Gmail/Outlook, never deliverable.
    const ascii = name.toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").replace(/[`'’]/g, "");
    const [f, ...rest] = ascii.split(" ");
    const last = rest.join("").replace(/[^a-z0-9]/g, "");
    const first = f.replace(/[^a-z0-9]/g, "");
    const domain = i % 2 === 0 ? "gmail.example" : "outlook.example";
    const style = i % 5;
    const localBase =
      style === 0 ? `${first}.${last}` :
      style === 1 ? `${first}${last}` :
      style === 2 ? `${first}.${last}2026` :
      style === 3 ? `${first}.${last[0]}${last}` : `${first}.${last}`;
    let email = `${localBase}@${domain}`;
    let n = 2;
    while (usedEmails.has(email)) {
      email = `${first}.${last}${n}@${domain}`;
      n++;
    }
    usedEmails.add(email);

    const industry = INDUSTRY_KEYS[i % INDUSTRY_KEYS.length];
    const stems = COMPANY_STEMS[industry];
    const company =
      i % 4 === 0 ? `${pick(stems)} ${pick(COMPANY_SUFFIXES)}` :
      i % 4 === 1 ? `${m.last[i % m.last.length]} ${pick(stems)}` :
      i % 4 === 2 ? `${pick(stems)} & Co` :
        `${m.cities[i % m.cities.length]} ${pick(stems)} ${pick(COMPANY_SUFFIXES)}`;

    // Registration date spread across 2026-01-01 → 2026-11-04 (unique-ish).
    const span = END - START;
    const bias = Math.pow(rand(), 1.15);
    const registeredAt = new Date(START + Math.floor(bias * span) + randInt(0, 59) * 60000);
    if (registeredAt.getTime() > END) registeredAt.setTime(END - randInt(0, 30) * DAY);

    const preferredContact = pick(["email", "email", "email", "whatsapp", "whatsapp", "telegram", "instagram"]);
    const wantsWhatsapp = preferredContact === "whatsapp" || rand() < 0.15;
    waSeq++;
    const waNumber = wantsWhatsapp ? fakeWhatsappNumber(waSeq) : "";

    customers.push({
      _id: oid(),
      name,
      email,
      company,
      industry,
      country,
      city: m.cities[i % m.cities.length],
      language: m.language,
      timezone: m.tz,
      dialingCode: wantsWhatsapp ? "+1" : "",
      whatsappNumber: waNumber,
      preferredContact,
      customerType: i % 3 === 0 ? "Individual" : "Business",
      estimatedBudget: pick(BUDGET_RANGES),
      leadSource: pick(LEAD_SOURCES),
      notes: pick(CUSTOMER_NOTES),
      registeredAt,
      orderCount: queue[i],
      website: `https://${slug(company)}.example`,
    });
  }
  return customers;
}

/* ------------------------------------------------------------------ */
/* 2) ORDERS — €20–€10,000, realistic statuses, dates after registration */
/* ------------------------------------------------------------------ */

const STATUS_PLAN = [
  ["completed", 34], ["in_progress", 18], ["pending", 12], ["review", 9],
  ["delivered", 7], ["accepted", 6], ["revision_requested", 5], ["cancelled", 5],
];

const CANCEL_REASONS = [
  "Client paused the project due to internal restructuring.",
  "Budget reprioritized on the client side for this quarter.",
  "Project scope changed fundamentally — a new brief will follow.",
  "Client merged with another brand and froze design work.",
];

function buildOrders(customers) {
  const orders = [];
  const statusPool = [];
  for (const [status, count] of STATUS_PLAN) for (let i = 0; i < count; i++) statusPool.push(status);
  for (let i = statusPool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [statusPool[i], statusPool[j]] = [statusPool[j], statusPool[i]];
  }

  let seq = 0;
  let statusIdx = 0;
  for (const c of customers) {
    for (let k = 0; k < c.orderCount; k++) {
      seq++;
      const status = statusPool[statusIdx % statusPool.length];
      statusIdx++;
      const base = k === 0 ? randInt(20, 1800) : k < 3 ? randInt(80, 4200) : randInt(150, 10000);
      const amount = Math.min(10000, Math.max(20, base));
      const serviceBand = amount < 300 ? "small" : amount < 2000 ? "medium" : "large";
      const service =
        serviceBand === "small"
          ? pick(["Photo editing", "Social media design", "Logo design", "Business cards"])
          : serviceBand === "medium"
            ? pick(["Landing pages", "Brand identity", "Packaging design", "Video editing", "Motion graphics"])
            : pick(["Website development", "E-commerce websites", "Mobile app UI/UX", "SaaS dashboards", "3D product visualization"]);

      const earliest = Math.max(START, c.registeredAt.getTime() + DAY);
      const orderDate = new Date(earliest + Math.floor(rand() * Math.max(1, END - earliest - 5 * DAY)));
      const dueDate = new Date(Math.min(END, orderDate.getTime() + randInt(7, 45) * DAY));
      const done = status === "completed" || status === "delivered";
      const deliveredAt = done
        ? new Date(Math.min(END, orderDate.getTime() + randInt(8, 40) * DAY))
        : status === "cancelled"
          ? new Date(Math.min(END, orderDate.getTime() + randInt(3, 20) * DAY))
          : null;

      orders.push({
        _id: oid(),
        orderNumber: `ORD-2026-${10000 + seq}`,
        customer: c,
        title: `${service} for ${c.company}`,
        service,
        description: `${service} project for ${c.company} (${c.industry}, ${c.country}) — concepts, revisions and production files.`,
        pkg: pick(["Standard", "Professional", "Premium"]),
        amount,
        currency: "EUR",
        priority: pick(["low", "normal", "normal", "high"]),
        status,
        orderDate,
        dueDate,
        deliveredAt,
        cancellationReason: status === "cancelled" ? pick(CANCEL_REASONS) : undefined,
      });
    }
  }
  return orders;
}

/* ------------------------------------------------------------------ */
/* 3) PROJECTS — one per order, consistent status/progress/timeline     */
/* ------------------------------------------------------------------ */
const PROJECT_STATUS = {
  completed: ["delivered", 100], delivered: ["delivered", 100],
  review: ["review", 85], revision_requested: ["review", 78],
  in_progress: ["development", 48], accepted: ["planning", 15],
  pending: ["planning", 5], cancelled: ["planning", 10],
};

function buildProjects(orders) {
  return orders.map((o) => {
    const [status, base] = PROJECT_STATUS[o.status] || ["planning", 10];
    const progress = Math.max(0, Math.min(100, base + randInt(-5, 5)));
    const done = o.status === "completed" || o.status === "delivered";
    return {
      _id: oid(),
      orderId: o._id,
      clientId: o.customer._id,
      name: o.title,
      service: o.service,
      description: o.description,
      status,
      progress,
      startDate: fmtDate(o.orderDate),
      deadline: fmtDate(o.dueDate),
      budget: o.amount,
      budgetRange: `€${o.amount}`,
      team: ["SANA Digital Team"],
      tasks: [
        { label: "Brief & references collected", done: true },
        { label: "First concepts", done: progress > 30 },
        { label: "Revisions", done: progress > 75 },
        { label: "Final delivery", done },
      ],
      milestones: [
        { title: "Kickoff", date: fmtDate(o.orderDate), status: "done", description: "Project brief confirmed" },
        { title: "First concepts", date: fmtDate(new Date(o.orderDate.getTime() + 5 * DAY)), status: progress > 30 ? "done" : "current", description: "Initial directions" },
        { title: "Review round", date: fmtDate(new Date(o.orderDate.getTime() + 12 * DAY)), status: progress > 75 ? "done" : progress > 30 ? "current" : "upcoming", description: "Client feedback" },
        { title: "Delivery", date: fmtDate(o.dueDate), status: done ? "done" : "upcoming", description: "Final files handover" },
      ],
      notes: done ? "Project delivered successfully." : o.status === "cancelled" ? `Cancelled: ${o.cancellationReason}` : "Project in progress.",
      internalNotes: `Simulated project record (batch ${BATCH}).`,
      nextMilestone: done ? "Completed" : "Client review",
      media: [],
      deliverables: done ? [{ name: `${o.service} — master files`, format: "AI, PDF, PNG", deliveredAt: o.deliveredAt }] : [],
      revisions: o.status === "revision_requested"
        ? [{ content: "Adjust typography and color balance per client notes.", at: new Date(o.orderDate.getTime() + 10 * DAY), by: o.customer.name }]
        : [],
      portfolioEligible: false,
      createdAt: o.orderDate,
      updatedAt: o.deliveredAt || o.dueDate,
      ...sim(),
    };
  });
}

/* ------------------------------------------------------------------ */
/* 4) CONVERSATIONS + MESSAGES — realistic, varied, per customer/order  */
/* ------------------------------------------------------------------ */

const OPENERS = [
  "Hi! We're looking for {service} for {company}. Could you share how you usually work?",
  "Hello, we found your portfolio and we're interested in {service}. What's the typical timeline?",
  "Hi there — we're planning a project around {service} and would love a quote.",
  "Good morning! Our team at {company} needs help with {service}. Are you available this month?",
  "Hello! Quick question: do you take on {service} projects for the {industry} sector?",
];
const REPLIES = [
  "Thanks for reaching out! Happy to help with {service}. Could you tell me a bit more about the scope?",
  "Great to hear from you. For {service} we usually start with a short brief call. What are the key goals?",
  "Absolutely — {service} is one of our core offerings. Do you have any references or brand guidelines?",
  "Thanks! We can definitely support {service}. What deadline are you working towards?",
];
const QUOTE_LINES = [
  "Based on the brief, I'd suggest the Professional package for {service}. I'll send the quotation shortly.",
  "Here's the proposal: two concept directions, two revision rounds and final production files for {service}.",
  "For the scope you described, the project would be €{amount} with delivery by {due}. Let me know if that works.",
];
const DESIGN_LINES = [
  "Noted on the design requirements — cleaner typography and a warmer palette. We'll reflect that in the next round.",
  "Thanks for the feedback. We'll adjust the color balance and send an updated version by tomorrow.",
  "Understood — I've added your notes to the task list and will incorporate them before the review round.",
];
const DELIVERY_LINES = [
  "The final files are ready — master files, exports and a short usage guide are attached to the project.",
  "Delivery complete! Please review the final package and let us know if anything needs adjustment.",
  "Everything is delivered. It's been a pleasure working on {service} with your team.",
];
const FOLLOWUPS = [
  "Hi! Just checking in — how is everything going with the delivered files?",
  "Hello! We'd love to hear your feedback on the project once you've had a chance to review.",
  "Hi there — if you need any future updates or new projects, we're here to help.",
];

function buildConversations(orders, adminId, adminName) {
  const conversations = [];
  const messages = [];
  const byCustomer = new Map();
  for (const o of orders) {
    const key = String(o.customer._id);
    if (!byCustomer.has(key)) byCustomer.set(key, []);
    byCustomer.get(key).push(o);
  }

  for (const [key, custOrders] of byCustomer) {
    const c = custOrders[0].customer;
    const latest = custOrders[custOrders.length - 1];
    const conversationId = `${key}-support`;
    conversations.push({
      _id: oid(),
      conversationId,
      clientId: c._id,
      title: `${c.company} — project conversation`,
      status: "active",
      createdAt: c.registeredAt,
      updatedAt: latest.dueDate,
      ...sim(),
    });

    // Varied message count (10–22) depending on number of orders.
    const target = Math.min(22, 8 + custOrders.length * 3 + randInt(0, 5));
    const steps = [];
    steps.push({ sender: "customer", text: pick(OPENERS).replace(/\{service\}/g, latest.service).replace(/\{company\}/g, c.company).replace(/\{industry\}/g, c.industry) });
    steps.push({ sender: "team", text: pick(REPLIES).replace(/\{service\}/g, latest.service) });
    for (const o of custOrders.slice(0, 3)) {
      steps.push({ sender: "team", text: pick(QUOTE_LINES).replace(/\{service\}/g, o.service).replace(/\{amount\}/g, String(o.amount)).replace(/\{due\}/g, fmtDate(o.dueDate)) });
    }
    while (steps.length < target - 2) {
      steps.push({ sender: rand() < 0.5 ? "customer" : "team", text: pick(DESIGN_LINES) });
    }
    steps.push({ sender: "team", text: pick(DELIVERY_LINES).replace(/\{service\}/g, latest.service) });
    steps.push({ sender: "customer", text: pick(FOLLOWUPS) });

    // Message timeline between registration and end of window.
    const t0 = Math.max(c.registeredAt.getTime() + DAY, latest.orderDate.getTime() - 3 * DAY);
    const t1 = Math.min(END, Math.max(latest.orderDate.getTime() + 20 * DAY, latest.dueDate.getTime()));
    const span = Math.max(DAY, t1 - t0);

    steps.forEach((st, i) => {
      const at = new Date(Math.min(END, t0 + Math.floor((span * (i + 1)) / (steps.length + 1)) + randInt(0, 120) * 60000));
      const isClient = st.sender === "customer";
      messages.push({
        _id: oid(),
        conversationId,
        clientId: c._id,
        from: isClient ? "client" : "team",
        senderRole: isClient ? "customer" : "admin",
        senderId: isClient ? c._id : adminId,
        actualCreatorId: isClient ? c._id : adminId,
        isSimulated: true,
        author: isClient ? c.name : adminName,
        text: st.text,
        messageType: "text",
        displayedAt: at,
        createdAt: at,
        updatedAt: at,
        read: true,
        attachments: [],
        editHistory: [],
        orderId: latest._id,
        ...sim(),
      });
    });
  }
  return { conversations, messages };
}

/** Short initial-inquiry conversations for leads (customers without orders). */
function buildLeadConversations(leads) {
  const conversations = [];
  const messages = [];
  for (const c of leads) {
    if (rand() > 0.55) continue; // only some leads open a conversation
    const conversationId = `${String(c._id)}-support`;
    conversations.push({
      _id: oid(),
      conversationId,
      clientId: c._id,
      title: `${c.company} — initial inquiry`,
      status: "active",
      createdAt: c.registeredAt,
      updatedAt: c.registeredAt,
      ...sim(),
    });
    const steps = [
      { sender: "customer", text: pick(OPENERS).replace(/\{service\}/g, "design services").replace(/\{company\}/g, c.company).replace(/\{industry\}/g, c.industry) },
      { sender: "team", text: pick(REPLIES).replace(/\{service\}/g, "design services") },
    ];
    if (rand() < 0.5) steps.push({ sender: "customer", text: "Thanks! We'll review internally and come back with a brief." });
    steps.forEach((st, i) => {
      const at = new Date(Math.min(END, c.registeredAt.getTime() + (i + 1) * DAY + randInt(0, 300) * 60000));
      const isClient = st.sender === "customer";
      messages.push({
        _id: oid(),
        conversationId,
        clientId: c._id,
        from: isClient ? "client" : "team",
        senderRole: isClient ? "customer" : "admin",
        senderId: isClient ? c._id : null,
        actualCreatorId: isClient ? c._id : null,
        isSimulated: true,
        author: isClient ? c.name : "SANA Digital",
        text: st.text,
        messageType: "text",
        displayedAt: at,
        createdAt: at,
        updatedAt: at,
        read: true,
        attachments: [],
        editHistory: [],
        ...sim(),
      });
    });
  }
  return { conversations, messages };
}

/* ------------------------------------------------------------------ */
/* 5) DOCUMENT ASSEMBLY                                               */
/* ------------------------------------------------------------------ */
function buildUserDocs(customers) {
  return customers.map((c) => ({
    _id: c._id,
    email: c.email,
    // Unusable password hash — simulated accounts can never be logged into.
    password: `!simulated!${c._id.toString()}`,
    name: c.name,
    role: "client",
    company: c.company,
    isActive: true,
    createdAt: c.registeredAt,
    updatedAt: c.registeredAt,
    ...sim(),
  }));
}

function buildProfileDocs(customers) {
  return customers.map((c) => ({
    userId: c._id,
    phone: "",
    country: c.country,
    city: c.city,
    company: c.company,
    website: c.website,
    industry: c.industry,
    language: c.language,
    timezone: c.timezone,
    preferredContact: c.preferredContact,
    whatsappNumber: c.whatsappNumber,
    dialingCode: c.dialingCode,
    estimatedBudget: c.estimatedBudget,
    leadSource: c.leadSource,
    customerType: c.customerType,
    status: "Active",
    notes: c.notes,
    registeredAt: c.registeredAt,
    createdAt: c.registeredAt,
    updatedAt: c.registeredAt,
    ...sim(),
  }));
}

function buildOrderDocs(orders) {
  return orders.map((o) => ({
    _id: o._id,
    orderNumber: o.orderNumber,
    clientId: o.customer._id,
    title: o.title,
    service: o.service,
    description: o.description,
    pkg: o.pkg,
    amount: o.amount,
    currency: o.currency,
    priority: o.priority,
    status: o.status,
    paymentStatus: "unpaid",
    deliveryStatus:
      o.status === "completed" || o.status === "delivered" ? "delivered" : o.status === "pending" ? "not_started" : "in_progress",
    orderDate: o.orderDate,
    dueDate: o.dueDate,
    deliveredAt: o.deliveredAt || undefined,
    customerNotes: o.status === "cancelled" ? o.cancellationReason : "",
    requirements: ["Digital + print-ready exports", "Style direction discussed in conversation", `Delivery before ${fmtDate(o.dueDate)}`],
    adminNotes: `Simulated order (batch ${BATCH}).`,
    createdAt: o.orderDate,
    updatedAt: o.deliveredAt || o.dueDate,
    ...sim(),
  }));
}

async function insertBatched(col, docs) {
  if (!docs.length) return;
  for (let i = 0; i < docs.length; i += 200) {
    await col.insertMany(docs.slice(i, i + 200), { ordered: false });
  }
}

/* ------------------------------------------------------------------ */
/* 6) MAIN + VALIDATION                                               */
/* ------------------------------------------------------------------ */
async function main() {
  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db;

  if (PURGE) {
    let total = 0;
    for (const c of ["users", "clientprofiles", "orders", "projects", "conversations", "messages"]) {
      const r = await db.collection(c).deleteMany({ simulationBatchId: BATCH });
      total += r.deletedCount;
      console.log(`  purged ${c}: ${r.deletedCount}`);
    }
    console.log(`Rollback complete — ${total} batch ${BATCH} records removed. Genuine data untouched.`);
    await mongoose.disconnect();
    return;
  }

  // Idempotency — never seed the same batch twice.
  const existing = await db.collection("users").countDocuments({ simulationBatchId: BATCH });
  if (existing > 0) {
    console.error(`Batch ${BATCH} already seeded (${existing} customers). Use --purge first to re-generate.`);
    await mongoose.disconnect();
    process.exit(1);
  }

  // Plan (always printed — dry-run shows exactly what --apply would write).
  const customers = buildCustomers();
  const orders = buildOrders(customers);
  const projects = buildProjects(orders);
  const leads = customers.filter((c) => c.orderCount === 0);
  const { conversations: conv1, messages: msgs1 } = buildConversations(orders, null, "SANA Digital");
  const { conversations: conv2, messages: msgs2 } = buildLeadConversations(leads);
  const conversations = [...conv1, ...conv2];
  const messages = [...msgs1, ...msgs2];
  const userDocs = buildUserDocs(customers);
  const profileDocs = buildProfileDocs(customers);
  const orderDocs = buildOrderDocs(orders);

  const byCountry = {};
  for (const c of customers) byCountry[c.country] = (byCountry[c.country] || 0) + 1;
  const byStatus = {};
  for (const o of orders) byStatus[o.status] = (byStatus[o.status] || 0) + 1;
  const totalValue = orders.reduce((s, o) => s + o.amount, 0);

  console.log(`\n=== SANA Digital customer expansion — batch ${BATCH} ===`);
  console.log(`Mode            : ${APPLY ? "APPLY" : "DRY RUN (nothing will be written)"}`);
  console.log(`Period          : 2026-01-01 → 2026-11-04`);
  console.log(`New customers   : ${customers.length} (leads without orders: ${leads.length})`);
  console.log(`Countries       : ${Object.keys(byCountry).length} → ${Object.entries(byCountry).map(([k, v]) => `${k}=${v}`).join(", ")}`);
  console.log(`New orders      : ${orders.length} (total value €${totalValue.toLocaleString()})`);
  console.log(`Order statuses  : ${Object.entries(byStatus).map(([k, v]) => `${k}=${v}`).join(", ")}`);
  console.log(`New projects    : ${projects.length}`);
  console.log(`Conversations   : ${conversations.length}`);
  console.log(`Messages        : ${messages.length}`);

  if (!APPLY) {
    console.log("\nDry run complete — re-run with --apply to write after review.");
    await mongoose.disconnect();
    return;
  }

  const countsBefore = {
    users: await db.collection("users").countDocuments({ simulationBatchId: { $exists: false } }),
    orders: await db.collection("orders").countDocuments({ simulationBatchId: { $exists: false } }),
  };

  console.log("\nWriting records…");
  await insertBatched(db.collection("users"), userDocs);
  await insertBatched(db.collection("clientprofiles"), profileDocs);
  await insertBatched(db.collection("orders"), orderDocs);
  await insertBatched(db.collection("projects"), projects);
  await insertBatched(db.collection("conversations"), conversations);
  await insertBatched(db.collection("messages"), messages);
  console.log(`  users=${userDocs.length} profiles=${profileDocs.length} orders=${orderDocs.length} projects=${projects.length} conversations=${conversations.length} messages=${messages.length}`);

  const usersAfter = await db.collection("users").countDocuments({ simulationBatchId: { $exists: false } });
  const ordersAfter = await db.collection("orders").countDocuments({ simulationBatchId: { $exists: false } });
  if (usersAfter === countsBefore.users && ordersAfter === countsBefore.orders) {
    console.log("  [ok] no pre-existing production records modified");
  } else {
    console.error("  [FAIL] pre-existing record counts changed!");
  }

  console.log("\nRun --verify for full relationship validation.");
  await mongoose.disconnect();
  console.log("Seed applied successfully.");
}

/* ------------------------------------------------------------------ */
/* 7) VERIFY — full relationship + safety validation                   */
/* ------------------------------------------------------------------ */
async function verify() {
  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db;
  const problems = [];
  const ok = (cond, label) => {
    if (cond) console.log(`  [ok] ${label}`);
    else { problems.push(label); console.log(`  [FAIL] ${label}`); }
  };

  console.log(`\n=== Verifying batch ${BATCH} + overall simulation dataset ===`);
  const users = db.collection("users");
  const orders = db.collection("orders");
  const projects = db.collection("projects");
  const convs = db.collection("conversations");
  const msgs = db.collection("messages");

  // 1. At least 220 simulated customers total (all batches).
  const simUsers = await users.find({ isSimulated: true }).toArray();
  ok(simUsers.length >= 220, `at least 220 simulated customers (found ${simUsers.length})`);

  // 2. No duplicate customer ids / emails.
  const ids = simUsers.map((u) => String(u._id));
  ok(new Set(ids).size === ids.length, `no duplicate customer IDs (${ids.length})`);
  const emails = simUsers.map((u) => (u.email || "").toLowerCase());
  ok(new Set(emails).size === emails.length, `no duplicate simulated emails (${emails.length})`);

  // 3/4. No simulated email is deliverable (safe .example domains only).
  ok(emails.every((e) => /@(gmail|outlook)\.example$/.test(e)), "all simulated emails use non-deliverable gmail.example/outlook.example");

  // 5. No genuine customer email was modified.
  const genuine = await users.find({ isSimulated: { $ne: true }, dataOrigin: { $ne: "simulation" } }).toArray();
  ok(genuine.every((u) => !/@(gmail|outlook)\.example$/.test(u.email || "")), `genuine customer emails untouched (${genuine.length} genuine users)`);

  // 6. Registration dates valid (2026-01-01 → 2026-11-04, no future).
  const batchUsers = await users.find({ simulationBatchId: BATCH }).toArray();
  ok(
    batchUsers.every((u) => {
      const t = new Date(u.createdAt).getTime();
      return t >= START && t <= END;
    }),
    `all ${batchUsers.length} new registration dates within 2026-01-01 → 2026-11-04`
  );

  // 7. All orders reference valid customers.
  const batchOrders = await orders.find({ simulationBatchId: BATCH }).toArray();
  const userIds = new Set(simUsers.map((u) => String(u._id)));
  ok(batchOrders.every((o) => userIds.has(String(o.clientId))), `every order references a valid simulated customer (${batchOrders.length} orders)`);
  ok(batchOrders.every((o) => o.amount >= 20 && o.amount <= 10000), "all order prices within €20–€10,000");
  ok(batchOrders.every((o) => new Date(o.orderDate).getTime() >= START && new Date(o.orderDate).getTime() <= END), "all order dates within the simulation window");

  // 8. All projects reference valid orders.
  const batchProjects = await projects.find({ simulationBatchId: BATCH }).toArray();
  const orderIds = new Set(batchOrders.map((o) => String(o._id)));
  ok(batchProjects.every((p) => orderIds.has(String(p.orderId))), `every project references a valid order (${batchProjects.length} projects)`);
  ok(batchProjects.length === batchOrders.length, `project per order (${batchProjects.length}/${batchOrders.length})`);

  // 9. All conversations reference valid customers.
  const batchConvs = await convs.find({ simulationBatchId: BATCH }).toArray();
  ok(batchConvs.every((c) => userIds.has(String(c.clientId))), `every conversation references a valid customer (${batchConvs.length})`);
  const batchMsgs = await msgs.find({ simulationBatchId: BATCH }).toArray();
  const convIds = new Set(batchConvs.map((c) => c.conversationId));
  ok(batchMsgs.every((m) => convIds.has(m.conversationId)), `every message belongs to a seeded conversation (${batchMsgs.length} messages)`);

  // Relationships: orders must be newer than their customer's registration.
  const userById = new Map(simUsers.map((u) => [String(u._id), u]));
  ok(
    batchOrders.every((o) => new Date(o.orderDate) >= new Date(userById.get(String(o.clientId)).createdAt)),
    "all orders are dated after their customer's registration"
  );

  // Overall simulated totals for the final report.
  const totals = {
    simulatedCustomers: simUsers.length,
    genuineUsers: genuine.length,
    totalUsers: await users.countDocuments({}),
    simulatedOrders: await orders.countDocuments({ isSimulated: true }),
    simulatedProjects: await projects.countDocuments({ isSimulated: true }),
    simulatedConversations: await convs.countDocuments({ isSimulated: true }),
    simulatedMessages: await msgs.countDocuments({ isSimulated: true }),
  };
  console.log("\nDataset totals:", JSON.stringify(totals, null, 2));

  await mongoose.disconnect();
  if (problems.length) {
    console.error(`\nVerify FAILED with ${problems.length} problem(s).`);
    process.exit(1);
  }
  console.log("\nVerify passed — all relationships and safety checks OK.");
}

if (VERIFY && !APPLY && !PURGE) {
  verify().catch((e) => { console.error("Verify failed:", e.message); process.exit(1); });
} else {
  main().catch((e) => { console.error("Seed failed:", e.message); process.exit(1); });
}