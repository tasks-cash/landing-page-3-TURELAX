// Static demo data for the Client & Admin dashboard frontends.
// FRONTEND ONLY — no backend, no API, no database.

/* ------------------------------- Types ------------------------------- */

export type ProjectStatus = "Planning" | "Design" | "Development" | "Review" | "Delivered";
export type OrderStatus = "Pending" | "In Progress" | "Completed" | "Cancelled";
export type InvoiceStatus = "Paid" | "Pending" | "Overdue" | "Draft" | "Unpaid" | "Cancelled";
export type PaymentStatus = "Completed" | "Pending" | "Failed";
export type TicketPriority = "Low" | "Medium" | "High" | "Urgent";
export type TicketStatus = "Open" | "In Progress" | "Resolved" | "Closed";

export type DemoClient = {
  id: string;
  name: string;
  initials: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  projectsCount: number;
  totalSpent: number;
  status: "Active" | "Pending" | "Suspended";
  joined: string;
  notes: string;
};

export type DemoTask = { id: string; label: string; done: boolean };

export type DemoMilestone = {
  title: string;
  date: string;
  status: "done" | "current" | "upcoming";
  description?: string;
};

export type DemoProject = {
  id: string;
  name: string;
  clientId: string;
  client: string;
  status: ProjectStatus;
  progress: number;
  deadline: string;
  startDate: string;
  description: string;
  budget: number;
  team: string[];
  livePreviewUrl: string;
  tasks: DemoTask[];
  milestones: DemoMilestone[];
  notes: string;
  internalNotes: string;
  nextMilestone: string;
};

export type DemoOrder = {
  id: string;
  clientId: string;
  client: string;
  service: string;
  pkg: string;
  date: string;
  amount: number;
  status: OrderStatus;
  paymentStatus: "Paid" | "Partial" | "Unpaid";
  deliveryStatus: "Delivered" | "In Progress" | "Not Started";
  requirements: string[];
  adminNotes: string;
  timeline: DemoMilestone[];
  files: string[];
};

export type DemoInvoice = {
  id: string;
  clientId: string;
  client: string;
  service: string;
  date: string;
  dueDate: string;
  amount: number;
  status: InvoiceStatus;
  items: { description: string; qty: number; price: number }[];
};

export type DemoPayment = {
  id: string;
  clientId: string;
  client: string;
  method: string;
  amount: number;
  status: PaymentStatus;
  date: string;
  txRef: string;
  invoiceId: string;
};

export type DemoTicket = {
  id: string;
  clientId: string;
  client: string;
  subject: string;
  priority: TicketPriority;
  status: TicketStatus;
  lastUpdate: string;
  created: string;
  assignee: string;
  preview: string;
};

export type DemoMessage = {
  id: string;
  from: "me" | "them";
  author: string;
  text: string;
  time: string;
};

export type DemoConversation = {
  id: string;
  name: string;
  role: string;
  initials: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  messages: DemoMessage[];
};

export type DemoFile = {
  id: string;
  name: string;
  type: "pdf" | "image" | "zip" | "doc" | "video" | "figma" | "code";
  size: string;
  project: string;
  uploadedBy: string;
  date: string;
  category: "Project Files" | "Uploaded Files" | "Shared Files";
};

export type DemoNotification = {
  id: string;
  type: "project" | "invoice" | "message" | "support";
  title: string;
  description: string;
  time: string;
  read: boolean;
};

export type DemoTeamMember = {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: string;
  status: "Active" | "Invited" | "Suspended";
  permissions: string[];
  lastActive: string;
};

export type DemoService = {
  id: string;
  title: string;
  category: string;
  startingPrice: number;
  deliveryTime: string;
  status: "Published" | "Draft";
  description: string;
  features: string[];
  ordersCount: number;
};

export type DemoPortfolioItem = {
  id: string;
  title: string;
  category: string;
  featured: boolean;
  status: "Published" | "Draft";
  tech: string[];
  result: string;
};

export type DemoBlogPost = {
  id: string;
  title: string;
  slug: string;
  category: string;
  status: "Published" | "Draft" | "Scheduled";
  date: string;
  author: string;
  views: number;
};

export type DemoActivity = {
  id: string;
  actor: string;
  action: string;
  target: string;
  time: string;
};

/* ------------------------------ Clients ------------------------------ */

export const demoClients: DemoClient[] = [
  { id: "cl-001", name: "Sarah Mitchell", initials: "SM", email: "sarah@novabrands.com", phone: "+1 415 555 0132", company: "Nova Brands", country: "United States", projectsCount: 3, totalSpent: 24800, status: "Active", joined: "Jan 12, 2025", notes: "Prefers weekly progress calls. Key decision maker for all Nova Brands digital projects." },
  { id: "cl-002", name: "Omar Khalid", initials: "OK", email: "omar@gulfretail.ae", phone: "+971 50 555 8821", company: "Gulf Retail Group", country: "United Arab Emirates", projectsCount: 2, totalSpent: 18350, status: "Active", joined: "Feb 03, 2025", notes: "Expanding to 3 new markets in Q3. Interested in a mobile app follow-up project." },
  { id: "cl-003", name: "Elena Petrova", initials: "EP", email: "elena@finlytics.io", phone: "+44 20 7946 0915", company: "Finlytics", country: "United Kingdom", projectsCount: 4, totalSpent: 41200, status: "Active", joined: "Nov 22, 2024", notes: "Enterprise client. Requires SOC 2 compliant handling of all deliverables." },
  { id: "cl-004", name: "James Okafor", initials: "JO", email: "james@medcarehub.com", phone: "+234 80 5550 4471", company: "MedCare Hub", country: "Nigeria", projectsCount: 1, totalSpent: 7600, status: "Active", joined: "Mar 18, 2025", notes: "Healthcare platform MVP. HIPAA-style privacy requirements requested." },
  { id: "cl-005", name: "Mia Tanaka", initials: "MT", email: "mia@kyotostudio.jp", phone: "+81 75 555 0182", company: "Kyoto Studio", country: "Japan", projectsCount: 2, totalSpent: 15900, status: "Pending", joined: "Apr 02, 2025", notes: "Awaiting signed agreement for the second phase of the e-commerce build." },
  { id: "cl-006", name: "Lucas Meyer", initials: "LM", email: "lucas@alpinetech.de", phone: "+49 30 5550 7733", company: "Alpine Tech", country: "Germany", projectsCount: 1, totalSpent: 5200, status: "Active", joined: "Apr 21, 2025", notes: "Referred by Finlytics. Strong candidate for retainer agreement." },
  { id: "cl-007", name: "Aisha Rahman", initials: "AR", email: "aisha@dhakafoods.com", phone: "+880 17 5550 9914", company: "Dhaka Foods", country: "Bangladesh", projectsCount: 1, totalSpent: 3400, status: "Suspended", joined: "Dec 08, 2024", notes: "Account paused at client request until next fiscal year." },
  { id: "cl-008", name: "Diego Fernandez", initials: "DF", email: "diego@andeslogistics.cl", phone: "+56 9 5550 2268", company: "Andes Logistics", country: "Chile", projectsCount: 2, totalSpent: 12750, status: "Active", joined: "Feb 27, 2025", notes: "Fleet tracking dashboard live. Phase 2 scoping in progress." },
];

/* ------------------------------ Projects ----------------------------- */

export const demoProjects: DemoProject[] = [
  {
    id: "prj-001", name: "Nova Brands E-Commerce Platform", clientId: "cl-001", client: "Sarah Mitchell",
    status: "Development", progress: 68, deadline: "Jul 18, 2026", startDate: "Apr 02, 2026",
    description: "Full-scale headless e-commerce platform with custom storefront, inventory sync, and multi-currency checkout.",
    budget: 12400, team: ["Alex Carter", "Nina Volkov", "Tom Reed"],
    livePreviewUrl: "https://preview.sana.miraaj.tech/nova-brands",
    tasks: [
      { id: "t1", label: "Design system & component library", done: true },
      { id: "t2", label: "Product catalog & search", done: true },
      { id: "t3", label: "Cart & multi-currency checkout", done: true },
      { id: "t4", label: "Payment gateway integration", done: false },
      { id: "t5", label: "Order management dashboard", done: false },
      { id: "t6", label: "Performance & SEO optimization", done: false },
    ],
    milestones: [
      { title: "Discovery & Planning", date: "Apr 02, 2026", status: "done", description: "Requirements, sitemap and technical architecture approved." },
      { title: "UI/UX Design", date: "Apr 28, 2026", status: "done", description: "Full design system and 42 screens signed off." },
      { title: "Core Development", date: "Jun 20, 2026", status: "current", description: "Storefront, catalog and checkout flows in progress." },
      { title: "QA & Review", date: "Jul 05, 2026", status: "upcoming", description: "Cross-browser testing and client review round." },
      { title: "Launch", date: "Jul 18, 2026", status: "upcoming", description: "Production deployment and handover." },
    ],
    notes: "Please prioritize the mobile checkout experience — 70% of our traffic is mobile.",
    internalNotes: "Stripe account pending client verification. Use test keys until Jul 01.",
    nextMilestone: "Core Development — Jun 20, 2026",
  },
  {
    id: "prj-002", name: "Finlytics Analytics Dashboard", clientId: "cl-003", client: "Elena Petrova",
    status: "Review", progress: 88, deadline: "Jun 24, 2026", startDate: "Mar 10, 2026",
    description: "Real-time financial analytics dashboard with custom reporting, role-based access and export pipelines.",
    budget: 18900, team: ["Alex Carter", "Priya Shah"],
    livePreviewUrl: "https://preview.sana.miraaj.tech/finlytics",
    tasks: [
      { id: "t1", label: "Data visualization components", done: true },
      { id: "t2", label: "Role-based access control UI", done: true },
      { id: "t3", label: "Custom report builder", done: true },
      { id: "t4", label: "PDF / CSV export flows", done: true },
      { id: "t5", label: "Final accessibility audit", done: false },
    ],
    milestones: [
      { title: "Discovery & Planning", date: "Mar 10, 2026", status: "done" },
      { title: "UI/UX Design", date: "Apr 01, 2026", status: "done" },
      { title: "Core Development", date: "May 25, 2026", status: "done" },
      { title: "QA & Review", date: "Jun 15, 2026", status: "current", description: "Client review round 2 in progress." },
      { title: "Launch", date: "Jun 24, 2026", status: "upcoming" },
    ],
    notes: "Board demo scheduled Jun 26 — launch must not slip.",
    internalNotes: "Accessibility audit booked with QA for Jun 12. Minor contrast fixes expected.",
    nextMilestone: "QA & Review — Jun 15, 2026",
  },
  {
    id: "prj-003", name: "MedCare Patient Portal", clientId: "cl-004", client: "James Okafor",
    status: "Design", progress: 34, deadline: "Aug 30, 2026", startDate: "May 12, 2026",
    description: "Secure patient portal MVP with appointment booking, records access and practitioner messaging.",
    budget: 7600, team: ["Nina Volkov", "Tom Reed"],
    livePreviewUrl: "https://preview.sana.miraaj.tech/medcare",
    tasks: [
      { id: "t1", label: "User research & flows", done: true },
      { id: "t2", label: "Wireframes — patient journey", done: true },
      { id: "t3", label: "High-fidelity UI design", done: false },
      { id: "t4", label: "Design system handoff", done: false },
    ],
    milestones: [
      { title: "Discovery & Planning", date: "May 12, 2026", status: "done" },
      { title: "UI/UX Design", date: "Jun 28, 2026", status: "current", description: "High-fidelity screens 40% complete." },
      { title: "Core Development", date: "Aug 05, 2026", status: "upcoming" },
      { title: "QA & Review", date: "Aug 22, 2026", status: "upcoming" },
      { title: "Launch", date: "Aug 30, 2026", status: "upcoming" },
    ],
    notes: "Patient privacy is the top concern — please document all data handling choices.",
    internalNotes: "Client requested an extra review checkpoint after wireframes. Budget unchanged.",
    nextMilestone: "UI/UX Design — Jun 28, 2026",
  },
  {
    id: "prj-004", name: "Gulf Retail Mobile App", clientId: "cl-002", client: "Omar Khalid",
    status: "Planning", progress: 12, deadline: "Oct 15, 2026", startDate: "Jun 01, 2026",
    description: "Cross-platform retail loyalty app with push offers, store locator and in-app rewards wallet.",
    budget: 14200, team: ["Priya Shah", "Tom Reed"],
    livePreviewUrl: "https://preview.sana.miraaj.tech/gulf-retail",
    tasks: [
      { id: "t1", label: "Stakeholder interviews", done: true },
      { id: "t2", label: "Technical architecture document", done: false },
      { id: "t3", label: "Feature prioritization workshop", done: false },
    ],
    milestones: [
      { title: "Discovery & Planning", date: "Jun 25, 2026", status: "current", description: "Architecture and scope definition underway." },
      { title: "UI/UX Design", date: "Jul 30, 2026", status: "upcoming" },
      { title: "Core Development", date: "Sep 20, 2026", status: "upcoming" },
      { title: "QA & Review", date: "Oct 05, 2026", status: "upcoming" },
      { title: "Launch", date: "Oct 15, 2026", status: "upcoming" },
    ],
    notes: "Arabic + English localization is required from day one.",
    internalNotes: "Awaiting final confirmation on Apple Developer account ownership.",
    nextMilestone: "Discovery & Planning — Jun 25, 2026",
  },
  {
    id: "prj-005", name: "Andes Fleet Tracking Dashboard", clientId: "cl-008", client: "Diego Fernandez",
    status: "Delivered", progress: 100, deadline: "May 02, 2026", startDate: "Feb 10, 2026",
    description: "Live fleet tracking dashboard with route playback, geofencing alerts and driver scorecards.",
    budget: 9800, team: ["Alex Carter", "Nina Volkov"],
    livePreviewUrl: "https://preview.sana.miraaj.tech/andes-fleet",
    tasks: [
      { id: "t1", label: "Map & live tracking views", done: true },
      { id: "t2", label: "Geofencing alert center", done: true },
      { id: "t3", label: "Driver scorecards", done: true },
      { id: "t4", label: "Handover & documentation", done: true },
    ],
    milestones: [
      { title: "Discovery & Planning", date: "Feb 10, 2026", status: "done" },
      { title: "UI/UX Design", date: "Mar 05, 2026", status: "done" },
      { title: "Core Development", date: "Apr 18, 2026", status: "done" },
      { title: "QA & Review", date: "Apr 28, 2026", status: "done" },
      { title: "Launch", date: "May 02, 2026", status: "done", description: "Delivered on time. Phase 2 scoping started." },
    ],
    notes: "Fantastic delivery — kicking off Phase 2 scoping with the team.",
    internalNotes: "Phase 2 proposal sent May 20. Follow up mid-June.",
    nextMilestone: "Delivered — Phase 2 in scoping",
  },
  {
    id: "prj-006", name: "Kyoto Studio Brand Site", clientId: "cl-005", client: "Mia Tanaka",
    status: "Development", progress: 54, deadline: "Jul 28, 2026", startDate: "Apr 20, 2026",
    description: "Immersive portfolio site with WebGL galleries, case study CMS and bilingual content.",
    budget: 8700, team: ["Nina Volkov"],
    livePreviewUrl: "https://preview.sana.miraaj.tech/kyoto-studio",
    tasks: [
      { id: "t1", label: "Art direction & moodboards", done: true },
      { id: "t2", label: "WebGL gallery prototype", done: true },
      { id: "t3", label: "CMS schema & case studies", done: false },
      { id: "t4", label: "Japanese localization", done: false },
    ],
    milestones: [
      { title: "Discovery & Planning", date: "Apr 20, 2026", status: "done" },
      { title: "UI/UX Design", date: "May 18, 2026", status: "done" },
      { title: "Core Development", date: "Jul 06, 2026", status: "current" },
      { title: "QA & Review", date: "Jul 20, 2026", status: "upcoming" },
      { title: "Launch", date: "Jul 28, 2026", status: "upcoming" },
    ],
    notes: "The WebGL prototype looks stunning. Keep motion subtle on mobile.",
    internalNotes: "Phase 2 contract unsigned — pause work after current sprint if not received.",
    nextMilestone: "Core Development — Jul 06, 2026",
  },
];

/* ------------------------------- Orders ------------------------------ */

export const demoOrders: DemoOrder[] = [
  {
    id: "ord-1041", clientId: "cl-001", client: "Sarah Mitchell", service: "E-Commerce Development", pkg: "Enterprise",
    date: "Mar 28, 2026", amount: 12400, status: "In Progress", paymentStatus: "Partial", deliveryStatus: "In Progress",
    requirements: ["Headless storefront with custom design", "Multi-currency checkout (USD, EUR, GBP)", "Inventory sync with existing ERP", "Mobile-first responsive experience", "Launch before end of July 2026"],
    adminNotes: "50% deposit received. Balance due at launch milestone.",
    timeline: [
      { title: "Order placed", date: "Mar 28, 2026", status: "done" },
      { title: "Requirements confirmed", date: "Mar 31, 2026", status: "done" },
      { title: "Deposit paid", date: "Apr 01, 2026", status: "done" },
      { title: "Converted to project", date: "Apr 02, 2026", status: "done" },
      { title: "Final delivery", date: "Jul 18, 2026", status: "upcoming" },
    ],
    files: ["brand-guidelines.pdf", "product-catalog.xlsx"],
  },
  {
    id: "ord-1042", clientId: "cl-003", client: "Elena Petrova", service: "SaaS Dashboard Development", pkg: "Enterprise",
    date: "Mar 05, 2026", amount: 18900, status: "In Progress", paymentStatus: "Partial", deliveryStatus: "In Progress",
    requirements: ["Real-time data visualization", "Role-based access (4 roles)", "Custom report builder", "SOC 2 compliant delivery process"],
    adminNotes: "Enterprise SLA applies. Weekly status reports every Friday.",
    timeline: [
      { title: "Order placed", date: "Mar 05, 2026", status: "done" },
      { title: "Scope workshop", date: "Mar 08, 2026", status: "done" },
      { title: "Converted to project", date: "Mar 10, 2026", status: "done" },
      { title: "Final delivery", date: "Jun 24, 2026", status: "current" },
    ],
    files: ["data-dictionary.pdf", "security-requirements.docx"],
  },
  {
    id: "ord-1043", clientId: "cl-004", client: "James Okafor", service: "UI/UX Design", pkg: "Professional",
    date: "May 08, 2026", amount: 7600, status: "In Progress", paymentStatus: "Paid", deliveryStatus: "In Progress",
    requirements: ["Patient portal MVP design", "Appointment booking flows", "Accessible, WCAG AA compliant UI", "Design system handoff in Figma"],
    adminNotes: "Paid in full upfront. Extra review checkpoint added after wireframes.",
    timeline: [
      { title: "Order placed", date: "May 08, 2026", status: "done" },
      { title: "Payment received", date: "May 09, 2026", status: "done" },
      { title: "Converted to project", date: "May 12, 2026", status: "done" },
      { title: "Design delivery", date: "Jun 28, 2026", status: "current" },
    ],
    files: ["clinic-workflows.pdf"],
  },
  {
    id: "ord-1044", clientId: "cl-002", client: "Omar Khalid", service: "Mobile App Development", pkg: "Enterprise",
    date: "May 26, 2026", amount: 14200, status: "Pending", paymentStatus: "Unpaid", deliveryStatus: "Not Started",
    requirements: ["iOS + Android (cross-platform)", "Loyalty wallet & push offers", "Arabic + English localization", "Store locator with maps"],
    adminNotes: "Deposit invoice INV-2031 sent. Project kickoff after payment clears.",
    timeline: [
      { title: "Order placed", date: "May 26, 2026", status: "done" },
      { title: "Deposit invoice sent", date: "May 27, 2026", status: "done" },
      { title: "Payment pending", date: "—", status: "current" },
      { title: "Project kickoff", date: "TBD", status: "upcoming" },
    ],
    files: [],
  },
  {
    id: "ord-1045", clientId: "cl-008", client: "Diego Fernandez", service: "Web Application", pkg: "Professional",
    date: "Feb 06, 2026", amount: 9800, status: "Completed", paymentStatus: "Paid", deliveryStatus: "Delivered",
    requirements: ["Live fleet map with 500+ vehicles", "Geofencing alerts", "Driver scorecards", "CSV exports"],
    adminNotes: "Delivered May 02. Client extremely satisfied — Phase 2 proposal sent.",
    timeline: [
      { title: "Order placed", date: "Feb 06, 2026", status: "done" },
      { title: "Converted to project", date: "Feb 10, 2026", status: "done" },
      { title: "Delivered", date: "May 02, 2026", status: "done" },
    ],
    files: ["fleet-api-spec.pdf", "final-handover.zip"],
  },
  {
    id: "ord-1046", clientId: "cl-005", client: "Mia Tanaka", service: "Brand Website", pkg: "Professional",
    date: "Apr 15, 2026", amount: 8700, status: "In Progress", paymentStatus: "Partial", deliveryStatus: "In Progress",
    requirements: ["WebGL portfolio galleries", "Bilingual content (EN/JP)", "Case study CMS", "Sub-2s load on 4G"],
    adminNotes: "Phase 2 agreement still unsigned — flag before next sprint.",
    timeline: [
      { title: "Order placed", date: "Apr 15, 2026", status: "done" },
      { title: "Converted to project", date: "Apr 20, 2026", status: "done" },
      { title: "Final delivery", date: "Jul 28, 2026", status: "current" },
    ],
    files: ["artwork-archive.zip"],
  },
  {
    id: "ord-1047", clientId: "cl-006", client: "Lucas Meyer", service: "SEO & Performance Audit", pkg: "Starter",
    date: "Jun 02, 2026", amount: 1800, status: "Pending", paymentStatus: "Unpaid", deliveryStatus: "Not Started",
    requirements: ["Full technical SEO audit", "Core Web Vitals report", "Prioritized fix roadmap"],
    adminNotes: "Quick-turnaround audit. Schedule for week of Jun 16.",
    timeline: [
      { title: "Order placed", date: "Jun 02, 2026", status: "done" },
      { title: "Awaiting payment", date: "—", status: "current" },
      { title: "Audit delivery", date: "TBD", status: "upcoming" },
    ],
    files: [],
  },
  {
    id: "ord-1048", clientId: "cl-007", client: "Aisha Rahman", service: "Landing Page Design", pkg: "Starter",
    date: "Jan 14, 2026", amount: 1200, status: "Cancelled", paymentStatus: "Unpaid", deliveryStatus: "Not Started",
    requirements: ["Single product landing page", "Lead capture form"],
    adminNotes: "Cancelled at client request — account paused until next fiscal year.",
    timeline: [
      { title: "Order placed", date: "Jan 14, 2026", status: "done" },
      { title: "Cancelled by client", date: "Jan 20, 2026", status: "done" },
    ],
    files: [],
  },
];

/* ------------------------------ Invoices ----------------------------- */

export const demoInvoices: DemoInvoice[] = [
  { id: "INV-2028", clientId: "cl-001", client: "Sarah Mitchell", service: "E-Commerce Development — Deposit", date: "Mar 30, 2026", dueDate: "Apr 06, 2026", amount: 6200, status: "Paid", items: [{ description: "E-Commerce Development (50% deposit)", qty: 1, price: 6200 }] },
  { id: "INV-2029", clientId: "cl-003", client: "Elena Petrova", service: "SaaS Dashboard — Milestone 1", date: "Apr 02, 2026", dueDate: "Apr 16, 2026", amount: 9450, status: "Paid", items: [{ description: "Dashboard development — milestone 1", qty: 1, price: 9450 }] },
  { id: "INV-2030", clientId: "cl-004", client: "James Okafor", service: "UI/UX Design — Full Payment", date: "May 08, 2026", dueDate: "May 15, 2026", amount: 7600, status: "Paid", items: [{ description: "Patient portal UI/UX design", qty: 1, price: 7600 }] },
  { id: "INV-2031", clientId: "cl-002", client: "Omar Khalid", service: "Mobile App — Deposit", date: "May 27, 2026", dueDate: "Jun 10, 2026", amount: 7100, status: "Pending", items: [{ description: "Mobile app development (50% deposit)", qty: 1, price: 7100 }] },
  { id: "INV-2032", clientId: "cl-005", client: "Mia Tanaka", service: "Brand Website — Milestone 2", date: "May 30, 2026", dueDate: "Jun 06, 2026", amount: 2900, status: "Overdue", items: [{ description: "Brand site — milestone 2", qty: 1, price: 2900 }] },
  { id: "INV-2033", clientId: "cl-006", client: "Lucas Meyer", service: "SEO & Performance Audit", date: "Jun 03, 2026", dueDate: "Jun 17, 2026", amount: 1800, status: "Pending", items: [{ description: "Technical SEO & performance audit", qty: 1, price: 1800 }] },
  { id: "INV-2034", clientId: "cl-008", client: "Diego Fernandez", service: "Fleet Dashboard — Final", date: "Apr 30, 2026", dueDate: "May 07, 2026", amount: 4900, status: "Paid", items: [{ description: "Fleet dashboard — final milestone", qty: 1, price: 4900 }] },
  { id: "INV-2035", clientId: "cl-003", client: "Elena Petrova", service: "SaaS Dashboard — Milestone 2", date: "Jun 05, 2026", dueDate: "Jun 19, 2026", amount: 9450, status: "Draft", items: [{ description: "Dashboard development — milestone 2", qty: 1, price: 9450 }] },
];

/* ------------------------------ Payments ----------------------------- */

export const demoPayments: DemoPayment[] = [
  { id: "pay-501", clientId: "cl-001", client: "Sarah Mitchell", method: "Bank Transfer", amount: 6200, status: "Completed", date: "Apr 01, 2026", txRef: "TXN-88412-NB", invoiceId: "INV-2028" },
  { id: "pay-502", clientId: "cl-003", client: "Elena Petrova", method: "Stripe Card Payment", amount: 9450, status: "Completed", date: "Apr 10, 2026", txRef: "TXN-88573-FL", invoiceId: "INV-2029" },
  { id: "pay-503", clientId: "cl-004", client: "James Okafor", method: "Payoneer Payment Request", amount: 7600, status: "Completed", date: "May 09, 2026", txRef: "TXN-89102-MC", invoiceId: "INV-2030" },
  { id: "pay-504", clientId: "cl-008", client: "Diego Fernandez", method: "Bank Transfer", amount: 4900, status: "Completed", date: "May 05, 2026", txRef: "TXN-89240-AL", invoiceId: "INV-2034" },
  { id: "pay-505", clientId: "cl-002", client: "Omar Khalid", method: "Bank Transfer", amount: 7100, status: "Pending", date: "Jun 08, 2026", txRef: "TXN-90011-GR", invoiceId: "INV-2031" },
  { id: "pay-506", clientId: "cl-005", client: "Mia Tanaka", method: "Stripe Card Payment", amount: 2900, status: "Failed", date: "Jun 06, 2026", txRef: "TXN-89981-KS", invoiceId: "INV-2032" },
];

/* ------------------------------ Tickets ------------------------------ */

export const demoTickets: DemoTicket[] = [
  { id: "tkt-301", clientId: "cl-001", client: "Sarah Mitchell", subject: "Staging site checkout error on Safari", priority: "High", status: "In Progress", lastUpdate: "2 hours ago", created: "Jun 08, 2026", assignee: "Tom Reed", preview: "When testing the staging checkout on Safari 17, the payment step shows a blank screen after entering card details..." },
  { id: "tkt-302", clientId: "cl-003", client: "Elena Petrova", subject: "Add two more analyst seats to dashboard", priority: "Medium", status: "Open", lastUpdate: "5 hours ago", created: "Jun 09, 2026", assignee: "Unassigned", preview: "We onboarded two new analysts this week and need additional seats with the Analyst role provisioned..." },
  { id: "tkt-303", clientId: "cl-005", client: "Mia Tanaka", subject: "Payment failed for invoice INV-2032", priority: "Urgent", status: "Open", lastUpdate: "1 day ago", created: "Jun 06, 2026", assignee: "Priya Shah", preview: "Our corporate card was declined when paying invoice INV-2032. Could you confirm the bank transfer details..." },
  { id: "tkt-304", clientId: "cl-008", client: "Diego Fernandez", subject: "Request: export geofence alerts to CSV", priority: "Low", status: "Resolved", lastUpdate: "3 days ago", created: "May 28, 2026", assignee: "Alex Carter", preview: "Would it be possible to add a CSV export for the geofence alert history? Our ops team needs it monthly..." },
  { id: "tkt-305", clientId: "cl-004", client: "James Okafor", subject: "Question about data privacy documentation", priority: "Medium", status: "In Progress", lastUpdate: "6 hours ago", created: "Jun 07, 2026", assignee: "Nina Volkov", preview: "Our compliance officer is asking for documentation of how patient data flows through the portal design..." },
  { id: "tkt-306", clientId: "cl-002", client: "Omar Khalid", subject: "Kickoff call scheduling", priority: "Low", status: "Closed", lastUpdate: "1 week ago", created: "May 29, 2026", assignee: "Alex Carter", preview: "Following up on availability for the mobile app kickoff call. We're available any morning GST next week..." },
];

/* --------------------------- Conversations --------------------------- */

export const demoConversations: DemoConversation[] = [
  {
    id: "cnv-01", name: "Alex Carter", role: "Project Manager", initials: "AC", lastMessage: "The checkout fix is deployed to staging — can you re-test on Safari?", time: "10:42 AM", unread: 2, online: true,
    messages: [
      { id: "m1", from: "them", author: "Alex Carter", text: "Morning Sarah! Quick update — payment gateway integration is now 80% complete.", time: "9:14 AM" },
      { id: "m2", from: "me", author: "Sarah Mitchell", text: "Great news! Any update on the Safari checkout issue from ticket tkt-301?", time: "9:31 AM" },
      { id: "m3", from: "them", author: "Alex Carter", text: "Tom traced it to a 3D Secure iframe issue. Fix is in review now.", time: "9:48 AM" },
      { id: "m4", from: "them", author: "Alex Carter", text: "The checkout fix is deployed to staging — can you re-test on Safari?", time: "10:42 AM" },
    ],
  },
  {
    id: "cnv-02", name: "Nina Volkov", role: "Lead Designer", initials: "NV", lastMessage: "Uploaded the revised product page mockups to the Files section.", time: "Yesterday", unread: 0, online: true,
    messages: [
      { id: "m1", from: "them", author: "Nina Volkov", text: "Hi! I've reworked the product detail page based on your feedback.", time: "Yesterday, 3:02 PM" },
      { id: "m2", from: "me", author: "Sarah Mitchell", text: "The new gallery layout looks much cleaner. Approved!", time: "Yesterday, 4:15 PM" },
      { id: "m3", from: "them", author: "Nina Volkov", text: "Uploaded the revised product page mockups to the Files section.", time: "Yesterday, 5:30 PM" },
    ],
  },
  {
    id: "cnv-03", name: "Tom Reed", role: "Senior Developer", initials: "TR", lastMessage: "ERP inventory sync is running smoothly in the test environment.", time: "Tue", unread: 0, online: false,
    messages: [
      { id: "m1", from: "them", author: "Tom Reed", text: "Heads up — starting the ERP inventory sync integration today.", time: "Mon, 11:20 AM" },
      { id: "m2", from: "me", author: "Sarah Mitchell", text: "Perfect. The ERP sandbox credentials are in the shared vault.", time: "Mon, 1:05 PM" },
      { id: "m3", from: "them", author: "Tom Reed", text: "ERP inventory sync is running smoothly in the test environment.", time: "Tue, 4:44 PM" },
    ],
  },
  {
    id: "cnv-04", name: "Priya Shah", role: "Account Manager", initials: "PS", lastMessage: "Your June invoice summary is ready for review.", time: "Mon", unread: 1, online: false,
    messages: [
      { id: "m1", from: "them", author: "Priya Shah", text: "Hi Sarah, your June invoice summary is ready for review.", time: "Mon, 9:00 AM" },
    ],
  },
];

/* -------------------------------- Files ------------------------------ */

export const demoFiles: DemoFile[] = [
  { id: "f-01", name: "homepage-design-v3.fig", type: "figma", size: "24.8 MB", project: "Nova Brands E-Commerce", uploadedBy: "Nina Volkov", date: "Jun 08, 2026", category: "Project Files" },
  { id: "f-02", name: "product-page-mockups.png", type: "image", size: "8.2 MB", project: "Nova Brands E-Commerce", uploadedBy: "Nina Volkov", date: "Jun 09, 2026", category: "Project Files" },
  { id: "f-03", name: "technical-architecture.pdf", type: "pdf", size: "1.4 MB", project: "Nova Brands E-Commerce", uploadedBy: "Alex Carter", date: "Apr 05, 2026", category: "Project Files" },
  { id: "f-04", name: "checkout-flow-demo.mp4", type: "video", size: "64.1 MB", project: "Nova Brands E-Commerce", uploadedBy: "Tom Reed", date: "Jun 02, 2026", category: "Project Files" },
  { id: "f-05", name: "brand-guidelines.pdf", type: "pdf", size: "12.6 MB", project: "Nova Brands E-Commerce", uploadedBy: "Sarah Mitchell", date: "Mar 29, 2026", category: "Uploaded Files" },
  { id: "f-06", name: "product-catalog.xlsx", type: "doc", size: "3.1 MB", project: "Nova Brands E-Commerce", uploadedBy: "Sarah Mitchell", date: "Mar 30, 2026", category: "Uploaded Files" },
  { id: "f-07", name: "logo-assets.zip", type: "zip", size: "45.7 MB", project: "Nova Brands E-Commerce", uploadedBy: "Sarah Mitchell", date: "Apr 01, 2026", category: "Uploaded Files" },
  { id: "f-08", name: "sprint-12-report.pdf", type: "pdf", size: "890 KB", project: "Nova Brands E-Commerce", uploadedBy: "Alex Carter", date: "Jun 06, 2026", category: "Shared Files" },
  { id: "f-09", name: "contract-signed.pdf", type: "pdf", size: "2.2 MB", project: "Nova Brands E-Commerce", uploadedBy: "Priya Shah", date: "Mar 28, 2026", category: "Shared Files" },
  { id: "f-10", name: "api-integration-guide.md", type: "code", size: "156 KB", project: "Nova Brands E-Commerce", uploadedBy: "Tom Reed", date: "May 22, 2026", category: "Shared Files" },
];

/* ---------------------------- Notifications -------------------------- */

export const demoNotifications: DemoNotification[] = [
  { id: "n-01", type: "project", title: "Milestone completed", description: "Cart & multi-currency checkout was marked complete on Nova Brands E-Commerce Platform.", time: "25 minutes ago", read: false },
  { id: "n-02", type: "message", title: "New message from Alex Carter", description: "\u201cThe checkout fix is deployed to staging — can you re-test on Safari?\u201d", time: "2 hours ago", read: false },
  { id: "n-03", type: "invoice", title: "Invoice INV-2031 due soon", description: "Invoice INV-2031 ($7,100.00) is due on Jun 10, 2026.", time: "5 hours ago", read: false },
  { id: "n-04", type: "support", title: "Ticket tkt-301 updated", description: "Tom Reed replied to \u201cStaging site checkout error on Safari\u201d.", time: "8 hours ago", read: true },
  { id: "n-05", type: "project", title: "New file uploaded", description: "Nina Volkov uploaded product-page-mockups.png to Project Files.", time: "Yesterday", read: true },
  { id: "n-06", type: "invoice", title: "Payment received", description: "Your payment of $6,200.00 for INV-2028 was confirmed.", time: "Apr 01, 2026", read: true },
  { id: "n-07", type: "project", title: "Project status changed", description: "Finlytics Analytics Dashboard moved from Development to Review.", time: "Jun 05, 2026", read: true },
  { id: "n-08", type: "support", title: "Ticket resolved", description: "\u201cRequest: export geofence alerts to CSV\u201d was marked as Resolved.", time: "Jun 04, 2026", read: true },
];

/* ------------------------------- Team -------------------------------- */

export const demoTeam: DemoTeamMember[] = [
  { id: "tm-01", name: "Alex Carter", initials: "AC", email: "alex@sana.miraaj.tech", role: "Admin / Project Manager", status: "Active", permissions: ["Full Access", "Billing", "Client Management"], lastActive: "Online now" },
  { id: "tm-02", name: "Nina Volkov", initials: "NV", email: "nina@sana.miraaj.tech", role: "Lead Designer", status: "Active", permissions: ["Projects", "Files", "Messages"], lastActive: "12 minutes ago" },
  { id: "tm-03", name: "Tom Reed", initials: "TR", email: "tom@sana.miraaj.tech", role: "Senior Developer", status: "Active", permissions: ["Projects", "Files", "Support"], lastActive: "1 hour ago" },
  { id: "tm-04", name: "Priya Shah", initials: "PS", email: "priya@sana.miraaj.tech", role: "Account Manager", status: "Active", permissions: ["Clients", "Invoices", "Messages"], lastActive: "3 hours ago" },
  { id: "tm-05", name: "Marco Silva", initials: "MS", email: "marco@sana.miraaj.tech", role: "QA Engineer", status: "Invited", permissions: ["Projects", "Support"], lastActive: "Invitation pending" },
  { id: "tm-06", name: "Lena Hoffman", initials: "LH", email: "lena@sana.miraaj.tech", role: "Content Strategist", status: "Suspended", permissions: ["Blog", "Portfolio"], lastActive: "Mar 14, 2026" },
];

/* ------------------------------ Services ----------------------------- */

export const demoServices: DemoService[] = [
  { id: "svc-01", title: "Custom Web Development", category: "Development", startingPrice: 4800, deliveryTime: "4–8 weeks", status: "Published", description: "Bespoke web applications built with modern frameworks, optimized for performance and scale.", features: ["Next.js / React architecture", "API & third-party integrations", "Performance budget under 2s", "90+ Lighthouse scores"], ordersCount: 34 },
  { id: "svc-02", title: "E-Commerce Solutions", category: "Development", startingPrice: 6500, deliveryTime: "6–10 weeks", status: "Published", description: "Headless storefronts with conversion-optimized checkout and full inventory management.", features: ["Headless storefront", "Multi-currency checkout", "Inventory & ERP sync", "Analytics dashboard"], ordersCount: 21 },
  { id: "svc-03", title: "UI/UX Design", category: "Design", startingPrice: 2900, deliveryTime: "2–4 weeks", status: "Published", description: "Research-driven product design from wireframes to polished, developer-ready design systems.", features: ["User research & flows", "High-fidelity prototypes", "Design system delivery", "WCAG AA accessibility"], ordersCount: 42 },
  { id: "svc-04", title: "Mobile App Development", category: "Development", startingPrice: 8900, deliveryTime: "8–14 weeks", status: "Published", description: "Cross-platform iOS and Android apps with native performance and store deployment.", features: ["iOS + Android from one codebase", "Push notifications", "Offline-first data", "Store submission included"], ordersCount: 17 },
  { id: "svc-05", title: "SEO & Performance Audit", category: "Marketing", startingPrice: 1200, deliveryTime: "1–2 weeks", status: "Published", description: "Deep technical audit with a prioritized roadmap to improve rankings and Core Web Vitals.", features: ["Technical SEO audit", "Core Web Vitals report", "Competitor benchmark", "Prioritized fix roadmap"], ordersCount: 56 },
  { id: "svc-06", title: "Brand Identity Package", category: "Design", startingPrice: 2200, deliveryTime: "2–3 weeks", status: "Draft", description: "Complete brand identity: logo system, typography, color palette and usage guidelines.", features: ["Logo system & variants", "Brand guidelines book", "Social media kit", "Stationery templates"], ordersCount: 0 },
];

/* ----------------------------- Portfolio ----------------------------- */

export const demoPortfolio: DemoPortfolioItem[] = [
  { id: "pf-01", title: "Nova Brands Storefront", category: "E-Commerce", featured: true, status: "Published", tech: ["Next.js", "Stripe", "Sanity"], result: "+142% conversion rate" },
  { id: "pf-02", title: "Finlytics Analytics Suite", category: "SaaS", featured: true, status: "Published", tech: ["React", "D3.js", "PostgreSQL"], result: "8,000+ daily active users" },
  { id: "pf-03", title: "Andes Fleet Command", category: "Dashboard", featured: false, status: "Published", tech: ["Next.js", "Mapbox", "WebSockets"], result: "500+ vehicles tracked live" },
  { id: "pf-04", title: "Kyoto Studio Portfolio", category: "Brand Site", featured: true, status: "Published", tech: ["Three.js", "GSAP", "Contentful"], result: "Awwwards Honorable Mention" },
  { id: "pf-05", title: "MedCare Patient Portal", category: "Healthcare", featured: false, status: "Draft", tech: ["Figma", "Design System"], result: "In production" },
  { id: "pf-06", title: "Gulf Retail Loyalty App", category: "Mobile", featured: false, status: "Draft", tech: ["React Native", "Firebase"], result: "Launching Q4 2026" },
];

/* -------------------------------- Blog ------------------------------- */

export const demoBlogPosts: DemoBlogPost[] = [
  { id: "bp-01", title: "Why Headless Commerce Wins in 2026", slug: "headless-commerce-2026", category: "E-Commerce", status: "Published", date: "Jun 04, 2026", author: "Alex Carter", views: 4820 },
  { id: "bp-02", title: "Designing Dashboards People Actually Use", slug: "dashboards-people-use", category: "Design", status: "Published", date: "May 27, 2026", author: "Nina Volkov", views: 3160 },
  { id: "bp-03", title: "Core Web Vitals: The 2026 Playbook", slug: "core-web-vitals-2026", category: "Performance", status: "Published", date: "May 15, 2026", author: "Tom Reed", views: 6940 },
  { id: "bp-04", title: "From Order to Launch: Our Delivery Process", slug: "delivery-process", category: "Agency", status: "Draft", date: "—", author: "Priya Shah", views: 0 },
  { id: "bp-05", title: "Accessible Design Systems at Scale", slug: "accessible-design-systems", category: "Design", status: "Scheduled", date: "Jun 18, 2026", author: "Nina Volkov", views: 0 },
];

/* ------------------------------ Activity ----------------------------- */

export const demoActivity: DemoActivity[] = [
  { id: "a-01", actor: "Tom Reed", action: "deployed a fix to staging for", target: "Nova Brands E-Commerce", time: "25 min ago" },
  { id: "a-02", actor: "Priya Shah", action: "sent invoice", target: "INV-2033 to Lucas Meyer", time: "1 hour ago" },
  { id: "a-03", actor: "Nina Volkov", action: "uploaded 2 files to", target: "Kyoto Studio Brand Site", time: "3 hours ago" },
  { id: "a-04", actor: "Alex Carter", action: "updated status of", target: "Finlytics Dashboard → Review", time: "5 hours ago" },
  { id: "a-05", actor: "Omar Khalid", action: "placed new order", target: "ord-1044 — Mobile App Development", time: "Yesterday" },
  { id: "a-06", actor: "Marco Silva", action: "was invited to the team as", target: "QA Engineer", time: "2 days ago" },
];

/* --------------------------- Revenue (chart) -------------------------- */

export const demoRevenue: { month: string; value: number }[] = [
  { month: "Jul", value: 14200 },
  { month: "Aug", value: 18650 },
  { month: "Sep", value: 16400 },
  { month: "Oct", value: 22800 },
  { month: "Nov", value: 19500 },
  { month: "Dec", value: 26300 },
  { month: "Jan", value: 21700 },
  { month: "Feb", value: 24100 },
  { month: "Mar", value: 31400 },
  { month: "Apr", value: 28900 },
  { month: "May", value: 34600 },
  { month: "Jun", value: 23800 },
];

/* ------------------------------ Helpers ------------------------------ */

export const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const getProject = (id: string) => demoProjects.find((p) => p.id === id) ?? demoProjects[0];
export const getOrder = (id: string) => demoOrders.find((o) => o.id === id) ?? demoOrders[0];
export const getClient = (id: string) => demoClients.find((c) => c.id === id) ?? demoClients[0];

// The "logged in" demo client for the client portal
export const currentClient: DemoClient = {
  id: "cl-demo",
  name: "Lynda Marie Dempsey",
  initials: "LD",
  email: "sana.imtiaz-support@miraaj.tech",
  phone: "+30 694 539 7988",
  company: "Atlas Commerce Ltd",
  country: "United States",
  projectsCount: 3,
  totalSpent: 18500,
  status: "Active",
  joined: "Jan 2026",
  notes: "Primary contact for Atlas Commerce Ltd business projects.",
};
