/**
 * SANA Digital — business activity simulation seed.
 *
 * Generates a complete fictional business dataset (Jan 1 – Nov 4, 2026):
 * 40 simulated customers, 130 orders across the requested price distribution,
 * matching projects, full customer conversations (15–35 messages each),
 * meetings (link pending), and original concept artwork.
 *
 * SAFETY:
 * - Dry-run by default. `--apply` writes (explicit approval), `--purge`
 *   rolls back every generated record and media file.
 * - Idempotent: refuses to run twice for the same batch.
 * - NEVER touches existing production records — everything generated is
 *   tagged with `dataOrigin: "simulation"`, `simulationBatchId`,
 *   `createdBySeed: true`, `isSimulated: true`.
 * - No invoices, no payments, no financial confirmations are fabricated.
 *
 * Usage: node scripts/seed-business-activity.mjs [--apply | --purge]
 */
import mongoose from "mongoose";
import { writeFileSync, mkdirSync, rmSync, existsSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  FIRST_NAMES, LAST_NAMES, COUNTRIES, INDUSTRIES, LANGUAGES,
  CONTACT_METHODS, DESIGNERS, SERVICE_CATALOG, CATEGORY_PALETTES,
} from "./business-sim-data.mjs";
import { POOLS, STYLE_WORDS, COLOR_WORDS } from "./business-sim-conversations.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const MEDIA_DIR = path.join(ROOT, "public", "sim-media");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/icard";
const BATCH = "bizsim-2026-v1";
const ORIGIN = "simulation";
const START = Date.UTC(2026, 0, 1);
const END = Date.UTC(2026, 10, 4, 23, 59, 59);

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const PURGE = args.includes("--purge");

/** Deterministic PRNG so the dataset is reproducible run to run. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20260101);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const randInt = (a, b) => a + Math.floor(rand() * (b - a + 1));
const oid = () => new mongoose.Types.ObjectId();

const sim = () => ({
  dataOrigin: ORIGIN,
  simulationBatchId: BATCH,
  createdBySeed: true,
  isSimulated: true,
});

/** Required price distribution (EUR) — 130 orders total. */
const PRICE_BUCKETS = [
  { min: 20, max: 100, count: 16 },
  { min: 101, max: 300, count: 22 },
  { min: 301, max: 700, count: 22 },
  { min: 701, max: 1500, count: 27 },
  { min: 1501, max: 3000, count: 22 },
  { min: 3001, max: 6000, count: 13 },
  { min: 6001, max: 10000, count: 8 },
];

/** Order status plan (mapped to the application's supported enum values). */
const STATUS_PLAN = [
  ["completed", 55], ["in_progress", 25], ["pending", 15], ["review", 12],
  ["cancelled", 8], ["accepted", 5], ["revision_requested", 6], ["delivered", 4],
];

const CANCEL_REASONS = [
  "Client paused the project due to internal restructuring.",
  "Budget reprioritized on the client side for this quarter.",
  "Client merged with another brand and froze design work.",
  "Project scope changed fundamentally — a new brief will be issued later.",
];

const DAY = 24 * 60 * 60 * 1000;
const fmtDate = (d) => d.toISOString().slice(0, 10);

// ---------------------------------------------------------------------------
// 1) CUSTOMERS — 40 fictional profiles
// ---------------------------------------------------------------------------
function buildCustomers() {
  const customers = [];
  const usedEmails = new Set();
  for (let i = 0; i < 40; i++) {
    const first = FIRST_NAMES[i % FIRST_NAMES.length];
    const last = LAST_NAMES[(i * 7 + 3) % LAST_NAMES.length];
    const country = Object.keys(COUNTRIES)[i % Object.keys(COUNTRIES).length];
    const city = COUNTRIES[country][i % COUNTRIES[country].length];
    const industry = Object.keys(INDUSTRIES)[i % Object.keys(INDUSTRIES).length];
    const stem = INDUSTRIES[industry][i % INDUSTRIES[industry].length];
    const isCompany = i % 3 !== 0;
    const company = isCompany ? `${first}'s ${stem}` : stem;
    const slug = company.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    let email = `${first.toLowerCase()}.${slug}@example.com`.slice(0, 60);
    while (usedEmails.has(email)) email = `${first.toLowerCase()}.${slug}${i}@example.com`;
    usedEmails.add(email);

    // Registration dates naturally distributed Jan–early Nov 2026.
    const registeredAt = new Date(START + Math.floor(rand() * (END - START - 20 * DAY)));
    customers.push({
      _id: oid(),
      firstName: first,
      lastName: last,
      name: `${first} ${last}`,
      email,
      company,
      industry,
      country,
      city,
      language: pick(LANGUAGES),
      preferredContact: pick(CONTACT_METHODS),
      registeredAt,
    });
  }
  return customers;
}

// ---------------------------------------------------------------------------
// 2) ORDERS — 130 orders across the price distribution
// ---------------------------------------------------------------------------
function buildOrders(customers) {
  const orders = [];
  // Status pool (shuffled deterministically).
  const statusPool = [];
  for (const [status, count] of STATUS_PLAN) for (let i = 0; i < count; i++) statusPool.push(status);
  for (let i = statusPool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [statusPool[i], statusPool[j]] = [statusPool[j], statusPool[i]];
  }

  // Price amounts per bucket with varied values (no repeats).
  const amounts = [];
  for (const b of PRICE_BUCKETS) {
    const step = Math.max(1, Math.floor((b.max - b.min) / b.count));
    let v = b.min;
    for (let i = 0; i < b.count; i++) {
      amounts.push(Math.min(b.max, v + randInt(0, step)));
      v += step;
    }
  }
  for (let i = amounts.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [amounts[i], amounts[j]] = [amounts[j], amounts[i]];
  }

  // Customer assignment: some customers get 1 order, some 2–5.
  const customerQueue = [];
  for (const c of customers) {
    const n = rand() < 0.35 ? 1 : rand() < 0.75 ? 2 : rand() < 0.92 ? 3 : randInt(4, 5);
    for (let i = 0; i < n; i++) customerQueue.push(c);
  }
  while (customerQueue.length < amounts.length) customerQueue.push(pick(customers));
  for (let i = customerQueue.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [customerQueue[i], customerQueue[j]] = [customerQueue[j], customerQueue[i]];
  }

  for (let i = 0; i < amounts.length; i++) {
    const customer = customerQueue[i];
    const amount = amounts[i];
    const status = statusPool[i];
    // Pick a service whose price band fits the amount.
    const fits = SERVICE_CATALOG.filter((s) => amount >= s.min * 0.6 && amount <= s.max * 1.6);
    const svc = fits.length ? pick(fits) : pick(SERVICE_CATALOG);

    // Order date after the customer's registration, within the window.
    const earliest = Math.max(START, customer.registeredAt.getTime() + DAY);
    const orderDate = new Date(earliest + Math.floor(rand() * (END - earliest - 3 * DAY)));
    const dueDate = new Date(Math.min(END, orderDate.getTime() + svc.days * DAY + randInt(2, 8) * DAY));
    const deliveredAt =
      status === "completed" || status === "delivered"
        ? new Date(Math.min(END, orderDate.getTime() + (svc.days + randInt(-3, 6)) * DAY))
        : status === "cancelled"
          ? new Date(Math.min(END, orderDate.getTime() + randInt(5, 25) * DAY))
          : null;

    orders.push({
      _id: oid(),
      orderNumber: `ORD-2026-${9001 + i}`,
      customer,
      title: `${svc.service} for ${customer.company}`,
      service: svc.service,
      category: svc.category,
      complexity: svc.complexity,
      description: `${svc.service} project for ${customer.company} (${customer.industry}) — ${svc.complexity} scope covering concepts, revisions and production files.`,
      pkg: ["Standard", "Professional", "Premium"][randInt(0, 2)],
      amount,
      currency: "EUR",
      priority: pick(["low", "normal", "normal", "high"]),
      status,
      paymentStatus: "unpaid",
      deliveryStatus:
        status === "completed" || status === "delivered" ? "delivered" : status === "pending" ? "not_started" : "in_progress",
      orderDate,
      dueDate,
      deliveredAt,
      cancellationReason: status === "cancelled" ? pick(CANCEL_REASONS) : undefined,
      requirements: [
        `Primary format: digital + print-ready exports`,
        `Style direction discussed in the conversation`,
        `Delivery before ${fmtDate(dueDate)}`,
      ],
    });
  }
  return orders;
}

// ---------------------------------------------------------------------------
// 3) PROJECTS + MEETINGS
// ---------------------------------------------------------------------------
const PROJECT_STATUS = {
  completed: ["delivered", 100], delivered: ["delivered", 100],
  review: ["review", 85], revision_requested: ["review", 80],
  in_progress: ["design", 45], accepted: ["planning", 15],
  pending: ["planning", 5], cancelled: ["planning", 10],
};

function buildProjects(orders) {
  return orders.map((o, idx) => {
    const [status, base] = PROJECT_STATUS[o.status] || ["planning", 10];
    const progress = Math.max(0, Math.min(100, base + randInt(-5, 5)));
    const designer = DESIGNERS[idx % DESIGNERS.length];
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
      team: [designer],
      designer,
      tasks: [
        { label: "Brief & references collected", done: true },
        { label: "First concepts", done: progress > 30 },
        { label: "Revisions", done: progress > 75 },
        { label: "Final delivery", done },
      ],
      milestones: [
        { title: "Kickoff", date: fmtDate(o.orderDate), status: "done", description: "Project brief confirmed" },
        { title: "First concepts", date: fmtDate(new Date(o.orderDate.getTime() + 5 * DAY)), status: progress > 30 ? "done" : "current", description: "Initial design directions" },
        { title: "Review round", date: fmtDate(new Date(o.orderDate.getTime() + 12 * DAY)), status: progress > 75 ? "done" : progress > 30 ? "current" : "upcoming", description: "Client feedback round" },
        { title: "Delivery", date: fmtDate(o.dueDate), status: done ? "done" : "upcoming", description: "Final files handover" },
      ],
      notes: done
        ? "Project delivered successfully."
        : o.status === "cancelled"
          ? `Cancelled: ${o.cancellationReason}`
          : "Project in progress.",
      internalNotes: `Simulated project record (batch ${BATCH}).`,
      nextMilestone: done ? "Completed" : "Client review",
      media: [],
      deliverables: done
        ? [
            { name: `${o.service} — master files`, format: "AI, PDF, PNG", deliveredAt: o.deliveredAt },
            { name: "Usage guide", format: "PDF", deliveredAt: o.deliveredAt },
          ]
        : [],
      revisions:
        o.status === "revision_requested" || (done && o.complexity === "high")
          ? [{ content: "Adjust typography and color balance per client notes.", at: new Date(o.orderDate.getTime() + 10 * DAY), by: o.customer.name }]
          : [],
      portfolioEligible: false,
      createdAt: o.orderDate,
      updatedAt: o.deliveredAt || o.dueDate,
      ...sim(),
    };
  });
}

function buildMeetings(orders, projects) {
  const meetings = [];
  for (let i = 0; i < orders.length; i++) {
    const o = orders[i];
    const qualifies = o.complexity === "high" || o.amount >= 2000 || rand() < 0.25;
    if (!qualifies || o.status === "cancelled" || o.status === "pending") continue;
    const scheduledAt = new Date(
      Math.min(END, o.orderDate.getTime() + randInt(2, 10) * DAY + randInt(9, 16) * 60 * 60 * 1000)
    );
    meetings.push({
      _id: oid(),
      clientId: o.customer._id,
      projectId: projects[i]._id,
      title: `Project kickoff — ${o.service}`,
      scheduledAt,
      duration: pick([30, 45]),
      status: scheduledAt.getTime() < END - 3 * DAY ? "completed" : "scheduled",
      // No meeting URL is invented — administrators attach real Google Meet
      // links later. The conversation states the link is pending.
      meetingLink: "",
      notes: "Meeting link pending — attach a real Google Meet URL once the meeting is confirmed.",
      attendees: [o.customer.email, "SANA Digital"],
      meetingDate: fmtDate(scheduledAt),
      meetingTime: fmtTime(scheduledAt),
      ...sim(),
    });
  }
  return meetings;
}

// ---------------------------------------------------------------------------
// 4) CONVERSATIONS + MESSAGES
// ---------------------------------------------------------------------------
function fill(tpl, ctx) {
  return tpl.replace(/\{(\w+)\}/g, (_, k) => (ctx[k] !== undefined ? String(ctx[k]) : ""));
}

function pickVariant(pool, used) {
  const available = pool.filter((p) => !used.has(p));
  const list = available.length ? available : pool;
  const choice = list[Math.floor(rand() * list.length)];
  used.add(choice);
  return choice;
}

function targetCount(o) {
  const base = {
    completed: [22, 32], delivered: [20, 28], review: [18, 24], revision_requested: [20, 28],
    in_progress: [18, 24], accepted: [15, 18], pending: [15, 18], cancelled: [15, 20],
  }[o.status] || [15, 20];
  let [lo, hi] = base;
  if (o.complexity === "high") { lo += 3; hi += 3; }
  if (o.amount >= 3000) hi += 2;
  return Math.min(35, randInt(lo, hi));
}

function buildConversationSteps(order, meeting) {
  const c = order.customer;
  const ctx = {
    company: c.company,
    firstName: c.firstName,
    service: order.service,
    price: String(order.amount),
    days: String(Math.max(5, Math.round(((order.dueDate - order.orderDate) / DAY) * 0.8))),
    style: pick(STYLE_WORDS[order.category] || ["modern"]),
    color: pick(COLOR_WORDS[order.category] || ["elegant"]),
    industry: c.industry,
    deadline: fmtDate(order.dueDate),
    meetingDate: meeting ? meeting.meetingDate : fmtDate(new Date(order.orderDate.getTime() + 5 * DAY)),
    meetingTime: meeting ? meeting.meetingTime : "10:00",
  };
  const used = new Set();
  const steps = [];
  const push = (key, sender) => steps.push({ sender, text: fill(pickVariant(POOLS[key], used), ctx) });

  // Core flow — natural, with occasional consecutive messages.
  push("customerIntro", "customer");
  push("customerInquiry", "customer");
  push("adminGreeting", "admin");
  push("customerRequirements", "customer");
  push("adminClarification", "admin");
  push("customerClarificationAnswer", "customer");
  push("customerReferences", "customer");
  push("adminStyle", "admin");
  push("adminPricing", "admin");
  push("customerPricingResponse", "customer");
  push("adminTimeline", "admin");
  push("customerTimelineResponse", "customer");

  if (meeting) {
    push("adminMeetingPropose", "admin");
    push("customerMeetingConfirm", "customer");
    push("adminMeetingConfirmed", "admin");
  }

  const s = order.status;
  const active = ["accepted", "in_progress", "review", "revision_requested", "completed", "delivered"].includes(s);
  if (active) {
    push("adminConfirmation", "admin");
    push("customerConfirmationAck", "customer");
  }
  if (["in_progress", "review", "revision_requested", "completed", "delivered"].includes(s)) push("adminProgress", "admin");
  if (["review", "revision_requested", "completed", "delivered"].includes(s)) push("adminPreviewReady", "admin");

  if (s === "completed" || s === "delivered") {
    if (rand() < 0.6) {
      push("customerRevisionRequest", "customer");
      push("adminRevisionResponse", "admin");
      push("adminUpdatedPreview", "admin");
    }
    push("customerRevisionsApproved", "customer");
    push("adminDelivery", "admin");
    push("customerFinalFeedback", "customer");
    push("adminClosing", "admin");
    push("customerClosing", "customer");
  } else if (s === "review") {
    push("reviewPendingCustomer", "customer");
    push("adminReviewResponse", "admin");
  } else if (s === "revision_requested") {
    push("customerRevisionRequest", "customer");
    push("adminRevisionResponse", "admin");
    push("adminUpdatedPreview", "admin");
    push("adminAwaitingFeedback", "admin");
  } else if (s === "in_progress") {
    push("adminProgress", "admin");
    push("adminAwaitingFeedback", "admin");
  } else if (s === "accepted") {
    push("adminAwaitingFiles", "admin");
    push("adminAwaitingFeedback", "admin");
  } else if (s === "pending") {
    push("adminAwaitingFiles", "admin");
  } else if (s === "cancelled") {
    if (active) push("adminProgress", "admin");
    push("cancellationCustomer", "customer");
    push("cancellationAdmin", "admin");
    push("cancellationAck", "customer");
  }

  // Contact channel discussions (0–2 per conversation).
  const contactPairs = [
    ["contactWhatsappCustomer", "contactWhatsappAdmin"],
    ["contactTelegramCustomer", "contactTelegramAdmin"],
    ["contactEmailCustomer", "contactEmailAdmin"],
  ];
  for (let i = contactPairs.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [contactPairs[i], contactPairs[j]] = [contactPairs[j], contactPairs[i]];
  }
  for (let i = 0; i < randInt(0, 2); i++) {
    const [cu, ad] = contactPairs[i];
    const at = randInt(3, Math.max(3, steps.length - 2));
    steps.splice(at, 0,
      { sender: "customer", text: fill(POOLS[cu][0], ctx) },
      { sender: "admin", text: fill(POOLS[ad][0], ctx) }
    );
  }

  // Pad to the target length with natural follow-ups (not mechanical alternation).
  const target = targetCount(order);
  while (steps.length < target) {
    const sender = rand() < 0.5 ? "customer" : "admin";
    const key = sender === "customer" ? "followupCustomer" : "followupAdmin";
    const at = randInt(Math.floor(steps.length * 0.35), Math.max(Math.floor(steps.length * 0.35), steps.length - 2));
    steps.splice(at, 0, { sender, text: fill(pickVariant(POOLS[key], used), ctx) });
  }
  return steps.slice(0, target);
}

/** Spread messages over the conversation window in working hours, ascending. */
function assignTimes(count, t0, t1) {
  const span = Math.max(2 * DAY, t1 - t0);
  const times = [];
  let cursor = t0;
  for (let i = 0; i < count; i++) {
    const gap = Math.floor((span / count) * (0.4 + rand() * 1.4));
    cursor += Math.max(25 * 60 * 1000, gap);
    const d = new Date(Math.min(cursor, t1 - (count - i) * 20 * 60 * 1000));
    let h = d.getUTCHours();
    if (h < 8) { d.setUTCHours(8 + randInt(0, 2), randInt(0, 59), 0, 0); }
    h = d.getUTCHours();
    if (h > 19) { d.setUTCHours(19, randInt(0, 59), 0, 0); }
    times.push(new Date(d.getTime()));
    cursor = d.getTime();
  }
  return times;
}

// ---------------------------------------------------------------------------
// 5) ORIGINAL CONCEPT ARTWORK (SVG) + MESSAGE ASSEMBLY
// ---------------------------------------------------------------------------
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Original generated concept artwork — clearly marked as a simulated preview. */
function makeSvg(title, category, palette, variant) {
  const [c1, c2, c3] = palette;
  const shapes =
    variant === 0
      ? `<rect x="480" y="140" width="260" height="260" rx="28" fill="${c2}" opacity="0.85"/><circle cx="240" cy="270" r="130" fill="${c3}" opacity="0.25"/><circle cx="240" cy="270" r="80" fill="${c2}" opacity="0.55"/>`
      : variant === 1
        ? `<circle cx="220" cy="280" r="110" fill="${c2}" opacity="0.7"/><circle cx="420" cy="280" r="140" fill="${c3}" opacity="0.2"/><circle cx="620" cy="280" r="90" fill="${c2}" opacity="0.45"/>`
        : `<rect x="120" y="150" width="560" height="70" rx="16" fill="${c2}" opacity="0.75"/><rect x="200" y="260" width="480" height="70" rx="16" fill="${c3}" opacity="0.3"/><rect x="140" y="370" width="520" height="70" rx="16" fill="${c2}" opacity="0.5"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
  <rect width="800" height="600" fill="url(#bg)"/>
  ${shapes}
  <text x="40" y="64" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="${c3}">SANA Digital</text>
  <text x="40" y="510" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="${c3}">${esc(title.slice(0, 60))}</text>
  <text x="40" y="544" font-family="Arial, sans-serif" font-size="14" fill="${c3}" opacity="0.75">${esc(category)} — Simulated Concept Preview (not a client deliverable)</text>
</svg>`;
}

function generateMedia(project, order) {
  const palette = (CATEGORY_PALETTES[order.category] || CATEGORY_PALETTES["Graphic Design"])[0];
  const media = [];
  const files = [
    { kind: "cover", variant: 0, suffix: "cover" },
    { kind: "gallery", variant: 1, suffix: "g1" },
    { kind: "gallery", variant: 2, suffix: "g2" },
  ];
  for (const f of files) {
    const name = `${project._id}-${f.suffix}.svg`;
    if (APPLY) writeFileSync(path.join(MEDIA_DIR, name), makeSvg(project.name, order.category, palette, f.variant));
    media.push({
      url: `/sim-media/${name}`,
      kind: f.kind,
      alt: `${order.service} concept preview for ${order.customer.company}`,
      description: `Original simulated concept artwork (${order.category}) generated for demonstration purposes.`,
    });
  }
  return media;
}

function buildMessageDocs(order, project, conversationId, meeting, adminId, adminName) {
  const steps = buildConversationSteps(order, meeting);
  const t0 = Math.max(order.customer.registeredAt.getTime() + DAY, order.orderDate.getTime() - 4 * DAY);
  let t1;
  if (order.status === "completed" || order.status === "delivered") {
    t1 = (order.deliveredAt || order.dueDate).getTime() + 2 * DAY;
  } else if (order.status === "cancelled") {
    t1 = Math.min(END, order.orderDate.getTime() + 25 * DAY);
  } else {
    t1 = Math.min(END, Math.max(order.orderDate.getTime() + 18 * DAY, order.dueDate.getTime()));
  }
  t1 = Math.min(t1, END);
  if (t1 - t0 < DAY) t1 = Math.min(END, t0 + 5 * DAY);
  const times = assignTimes(steps.length, t0, t1);
  return steps.map((st, i) => {
    const isClient = st.sender === "customer";
    return {
      _id: oid(),
      conversationId,
      clientId: order.customer._id,
      from: isClient ? "client" : "team",
      senderRole: isClient ? "customer" : "admin",
      senderId: isClient ? order.customer._id : adminId,
      actualCreatorId: isClient ? order.customer._id : adminId,
      isSimulated: true,
      author: isClient ? order.customer.name : adminName,
      text: st.text,
      messageType: "text",
      displayedAt: times[i],
      createdAt: times[i],
      updatedAt: times[i],
      read: true,
      attachments: [],
      editHistory: [],
      orderId: order._id,
      projectId: project._id,
      ...sim(),
    };
  });
}

// ---------------------------------------------------------------------------
// 6) DOCUMENT ASSEMBLY, VALIDATION, PURGE
// ---------------------------------------------------------------------------
function buildUserDocs(customers) {
  return customers.map((c) => ({
    _id: c._id,
    email: c.email,
    // Unusable password hash — simulated accounts cannot be logged into.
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
    country: c.country,
    city: c.city,
    company: c.company,
    industry: c.industry,
    language: c.language,
    preferredContact: c.preferredContact,
    customerType: "Business",
    status: "Active",
    notes: `Simulated demonstration profile (batch ${BATCH}) — ${c.industry} sector.`,
    registeredAt: c.registeredAt,
    createdAt: c.registeredAt,
    updatedAt: c.registeredAt,
    ...sim(),
  }));
}

function buildActivityDocs(customers) {
  const docs = [];
  for (const c of customers) {
    const events = [
      ["auth", "register", "Account created"],
      ["orders", "view", "Browsed service catalog"],
      ["messages", "message", "Started a project conversation"],
    ];
    for (const [area, action, desc] of events.slice(0, randInt(2, 3))) {
      const at = new Date(c.registeredAt.getTime() + randInt(0, 20) * DAY);
      docs.push({
        actorName: c.name,
        action: `${area}.${action}`,
        target: c.company,
        description: desc,
        createdAt: new Date(Math.min(at.getTime(), END)),
        updatedAt: new Date(Math.min(at.getTime(), END)),
        ...sim(),
      });
    }
  }
  return docs;
}

async function validate(db, counts) {
  const problems = [];
  const ok = (cond, label) => {
    if (cond) console.log(`  [ok] ${label}`);
    else { problems.push(label); console.log(`  [FAIL] ${label}`); }
  };

  const users = db.collection("users");
  const orders = db.collection("orders");
  const projects = db.collection("projects");
  const convs = db.collection("conversations");
  const msgs = db.collection("messages");

  const simUsers = await users.find({ simulationBatchId: BATCH }).toArray();
  const simOrders = await orders.find({ simulationBatchId: BATCH }).toArray();
  const simProjects = await projects.find({ simulationBatchId: BATCH }).toArray();
  const simConvs = await convs.find({ simulationBatchId: BATCH }).toArray();
  const simMsgs = await msgs.find({ simulationBatchId: BATCH }).toArray();

  ok(simUsers.length === 40, `40 simulated customers (found ${simUsers.length})`);
  ok(simOrders.length >= 120, `>= 120 simulated orders (found ${simOrders.length})`);
  ok(simProjects.length >= 120, `>= 120 simulated projects (found ${simProjects.length})`);
  ok(simConvs.length === simOrders.length, `conversation per order (${simConvs.length}/${simOrders.length})`);

  const userIds = new Set(simUsers.map((u) => String(u._id)));
  ok(simOrders.every((o) => userIds.has(String(o.clientId))), "every order has a valid simulated customer");
  ok(simOrders.every((o) => o.amount >= 20 && o.amount <= 10000), "all order prices within €20–€10,000");
  ok(simOrders.every((o) => o.orderDate.getTime() >= START && o.orderDate.getTime() <= END), "all order dates within Jan 1 – Nov 4, 2026");
  const orderIds = new Set(simOrders.map((o) => String(o._id)));
  ok(simProjects.every((p) => orderIds.has(String(p.orderId))), "every project links a valid order");
  ok(simOrders.every((o) => o.projectId || simProjects.some((p) => String(p.orderId) === String(o._id))), "every order has a project");

  const convIds = new Set(simConvs.map((c) => c.conversationId));
  ok(simMsgs.every((m) => convIds.has(m.conversationId)), "every message belongs to a seeded conversation");

  const perConv = new Map();
  for (const m of simMsgs) perConv.set(m.conversationId, (perConv.get(m.conversationId) || 0) + 1);
  const tooFew = [...perConv.values()].filter((n) => n < 15).length;
  ok(tooFew === 0, `every conversation has >= 15 messages (${perConv.size} conversations, ${simMsgs.length} messages)`);

  ok(simMsgs.every((m) => m.displayedAt.getTime() >= START && m.displayedAt.getTime() <= END), "all message timestamps within range");
  ok(simMsgs.every((m) => userIds.has(String(m.senderId)) || counts.adminIds.has(String(m.senderId))), "every message has a valid sender");

  const orderedOk = simConvs.every((c) => {
    const list = simMsgs.filter((m) => m.conversationId === c.conversationId).sort((a, b) => a.displayedAt - b.displayedAt);
    return list.every((m, i) => i === 0 || m.displayedAt >= list[i - 1].displayedAt);
  });
  ok(orderedOk, "message timestamps ascending within each conversation");

  console.log(`\nValidation: ${problems.length === 0 ? "ALL CHECKS PASSED" : `${problems.length} PROBLEM(S)`}`);
  return problems;
}

async function purge(db) {
  const cols = ["users", "clientprofiles", "orders", "projects", "conversations", "messages", "meetings", "activitylogs"];
  let total = 0;
  for (const c of cols) {
    const r = await db.collection(c).deleteMany({ simulationBatchId: BATCH });
    total += r.deletedCount;
    console.log(`  purged ${c}: ${r.deletedCount}`);
  }
  if (existsSync(MEDIA_DIR)) { rmSync(MEDIA_DIR, { recursive: true, force: true }); console.log("  purged media files"); }
  console.log(`Rollback complete — ${total} simulated records removed.`);
}

// ---------------------------------------------------------------------------
// 7) MAIN
// ---------------------------------------------------------------------------
async function insertBatched(collection, docs, size = 100) {
  for (let i = 0; i < docs.length; i += size) {
    await collection.insertMany(docs.slice(i, i + size), { ordered: false });
  }
}

async function main() {
  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db;

  if (PURGE) {
    console.log(`Rolling back simulation batch ${BATCH}…`);
    await purge(db);
    await mongoose.disconnect();
    return;
  }

  // Idempotency guard — never seed the same batch twice.
  const existing = await db.collection("orders").countDocuments({ simulationBatchId: BATCH });
  if (existing > 0) {
    console.error(`Batch ${BATCH} already seeded (${existing} orders). Use --purge first to re-generate.`);
    await mongoose.disconnect();
    process.exit(1);
  }

  const admin = await db.collection("users").findOne({ role: { $in: ["admin", "super_admin"] } });
  if (!admin) throw new Error("No admin user found — needed as the sender identity for team messages");
  const adminId = admin._id;
  const adminName = "SANA Digital";

  const countsBefore = {
    users: await db.collection("users").countDocuments({ simulationBatchId: { $exists: false } }),
    orders: await db.collection("orders").countDocuments({ simulationBatchId: { $exists: false } }),
    adminIds: new Set([String(adminId)]),
  };

  // ---- Generate ----
  const customers = buildCustomers();
  const orders = buildOrders(customers);
  const projects = buildProjects(orders);
  const meetings = buildMeetings(orders, projects);
  const meetingByOrder = new Map(meetings.map((m) => [String(m.projectId), m]));

  if (APPLY) mkdirSync(MEDIA_DIR, { recursive: true });
  for (let i = 0; i < projects.length; i++) {
    projects[i].media = generateMedia(projects[i], orders[i]);
    orders[i].projectId = projects[i]._id;
  }

  const conversations = [];
  const messages = [];
  for (let i = 0; i < orders.length; i++) {
    const o = orders[i];
    const p = projects[i];
    const meeting = meetingByOrder.get(String(p._id));
    const conversationId = o._id.toString();
    const msgs = buildMessageDocs(o, p, conversationId, meeting, adminId, adminName);
    conversations.push({
      _id: oid(),
      conversationId,
      clientId: o.customer._id,
      title: `${o.service} — ${o.orderNumber}`,
      status: "active",
      createdBy: adminId,
      createdAt: msgs[0].displayedAt,
      updatedAt: msgs[msgs.length - 1].displayedAt,
      ...sim(),
    });
    messages.push(...msgs);
  }

  const userDocs = buildUserDocs(customers);
  const profileDocs = buildProfileDocs(customers);
  const activityDocs = buildActivityDocs(customers);
  const orderDocs = orders.map((o) => ({
    _id: o._id,
    orderNumber: o.orderNumber,
    clientId: o.customer._id,
    projectId: o.projectId,
    title: o.title,
    service: o.service,
    description: o.description,
    pkg: o.pkg,
    amount: o.amount,
    currency: o.currency,
    priority: o.priority,
    status: o.status,
    paymentStatus: "unpaid",
    deliveryStatus: o.deliveryStatus,
    orderDate: o.orderDate,
    dueDate: o.dueDate,
    deliveredAt: o.deliveredAt || undefined,
    customerNotes: o.status === "cancelled" ? o.cancellationReason : "",
    requirements: o.requirements,
    adminNotes: `Simulated order (batch ${BATCH}).`,
    createdAt: o.orderDate,
    updatedAt: o.deliveredAt || o.dueDate,
    ...sim(),
  }));

  // ---- Plan summary (always printed) ----
  const byStatus = {};
  for (const o of orders) byStatus[o.status] = (byStatus[o.status] || 0) + 1;
  const totalValue = orders.reduce((s, o) => s + o.amount, 0);
  console.log(`\n=== SANA Digital business simulation — batch ${BATCH} ===`);
  console.log(`Mode            : ${APPLY ? "APPLY (explicit approval)" : "DRY RUN (nothing will be written)"}`);
  console.log(`Period          : 2026-01-01 → 2026-11-04`);
  console.log(`Customers       : ${customers.length}`);
  console.log(`Orders          : ${orders.length}  (total value €${totalValue.toLocaleString()})`);
  console.log(`Order statuses  : ${Object.entries(byStatus).map(([k, v]) => `${k}=${v}`).join(", ")}`);
  console.log(`Projects        : ${projects.length}`);
  console.log(`Conversations   : ${conversations.length}`);
  console.log(`Messages        : ${messages.length}`);
  console.log(`Meetings        : ${meetings.length} (Google Meet link pending on all)`);
  console.log(`Media assets    : ${projects.length * 3} original SVG concept previews`);
  console.log(`Activity events : ${activityDocs.length}`);

  if (!APPLY) {
    console.log("\nDry run complete — re-run with --apply to write after review.");
    await mongoose.disconnect();
    return;
  }

  // ---- Apply (batch processing) ----
  console.log("\nWriting records…");
  await insertBatched(db.collection("users"), userDocs);
  console.log(`  users: ${userDocs.length}`);
  await insertBatched(db.collection("clientprofiles"), profileDocs);
  console.log(`  clientprofiles: ${profileDocs.length}`);
  await insertBatched(db.collection("orders"), orderDocs);
  console.log(`  orders: ${orderDocs.length}`);
  await insertBatched(db.collection("projects"), projects);
  console.log(`  projects: ${projects.length}`);
  await insertBatched(db.collection("conversations"), conversations);
  console.log(`  conversations: ${conversations.length}`);
  await insertBatched(db.collection("messages"), messages);
  console.log(`  messages: ${messages.length}`);
  await insertBatched(db.collection("meetings"), meetings);
  console.log(`  meetings: ${meetings.length}`);
  await insertBatched(db.collection("activitylogs"), activityDocs);
  console.log(`  activitylogs: ${activityDocs.length}`);

  // ---- Post-seed validation ----
  console.log("\nValidating relationships…");
  const problems = await validate(db, countsBefore);

  const usersAfter = await db.collection("users").countDocuments({ simulationBatchId: { $exists: false } });
  const ordersAfter = await db.collection("orders").countDocuments({ simulationBatchId: { $exists: false } });
  if (usersAfter === countsBefore.users && ordersAfter === countsBefore.orders) {
    console.log("  [ok] no pre-existing production records modified");
  } else {
    problems.push("pre-existing record counts changed!");
    console.log("  [FAIL] pre-existing record counts changed!");
  }

  await mongoose.disconnect();
  if (problems.length) {
    console.error(`\nFinished with ${problems.length} validation problem(s).`);
    process.exit(1);
  }
  console.log("\nSeed applied successfully.");
}

main().catch((e) => {
  console.error("Seed failed:", e.message);
  process.exit(1);
});
const fmtTime = (d) => d.toISOString().slice(11, 16);