/** Content for premium public marketing pages — SANA Digital */

import { testimonials, caseStudies } from "./testimonials";
import { faqItems } from "./faq";

export const processSteps = [
  {
    step: 1,
    title: "Discovery",
    description: "We map your brand, audience, goals, and creative ambitions through workshops and research.",
    icon: "Search",
    duration: "Week 1",
  },
  {
    step: 2,
    title: "Strategy",
    description: "Creative direction, moodboards, and a visual strategy documented in a clear design brief.",
    icon: "Map",
    duration: "Week 1–2",
  },
  {
    step: 3,
    title: "Concept",
    description: "First design concepts and visual explorations aligned to the agreed creative direction.",
    icon: "Palette",
    duration: "Week 2–3",
  },
  {
    step: 4,
    title: "Design",
    description: "Full design execution with structured feedback rounds and thoughtful refinements.",
    icon: "PenTool",
    duration: "Week 3–5",
  },
  {
    step: 5,
    title: "Refinement",
    description: "Detail polish, consistency checks, and final approval together with your team.",
    icon: "Sparkles",
    duration: "Week 5–6",
  },
  {
    step: 6,
    title: "Delivery",
    description: "Organized, production-ready files in every format you need — print and digital.",
    icon: "Rocket",
    duration: "Week 6",
  },
  {
    step: 7,
    title: "Support",
    description: "Ongoing creative support, guidance, and design partnership beyond delivery.",
    icon: "Headphones",
    duration: "Ongoing",
  },
];

export const whyUsPillars = [
  {
    title: "Creative Expertise",
    description: "Specialist designers across branding, graphic design, social media, packaging, and UI/UX — crafting original work, not templates.",
    icon: "Award",
  },
  {
    title: "Experience",
    description: "500+ design projects delivered for startups, brands, and organizations worldwide.",
    icon: "Briefcase",
  },
  {
    title: "Originality",
    description: "Every project starts from scratch — distinctive design that is unmistakably yours.",
    icon: "Sparkles",
  },
  {
    title: "Communication",
    description: "Direct access to your designer, transparent updates, and a clear feedback process.",
    icon: "MessageSquare",
  },
  {
    title: "Transparency",
    description: "Clear pricing, milestone-based billing, and real-time project tracking through your client portal.",
    icon: "Eye",
  },
  {
    title: "Support",
    description: "Reliable post-delivery support and a creative partnership mindset that extends far beyond the final file.",
    icon: "LifeBuoy",
  },
];

export const teamDepartments = [
  {
    id: "leadership",
    label: "Leadership",
    description: "Creative vision, strategy, and client partnership at the studio level.",
    members: [
      { name: "Sana Imtiaz", role: "Founder & Creative Director", avatar: "SI", bio: "Leads creative direction and client partnerships at SANA Digital." },
    ],
  },
  {
    id: "designers",
    label: "Designers",
    description: "Graphic, brand, and product designers crafting premium visual work.",
    members: [
      { name: "[PLACEHOLDER] Team Member", role: "Senior Graphic Designer", avatar: "TD", bio: "[PLACEHOLDER] Bio — replace with real team member details." },
      { name: "[PLACEHOLDER] Team Member", role: "Brand Designer", avatar: "BD", bio: "[PLACEHOLDER] Bio — replace with real team member details." },
      { name: "[PLACEHOLDER] Team Member", role: "UI/UX Designer", avatar: "UX", bio: "[PLACEHOLDER] Bio — replace with real team member details." },
    ],
  },
  {
    id: "creative",
    label: "Creative Specialists",
    description: "Illustration, motion, and print specialists who bring ideas to life.",
    members: [
      { name: "[PLACEHOLDER] Team Member", role: "Illustrator", avatar: "IL", bio: "[PLACEHOLDER] Bio — replace with real team member details." },
      { name: "[PLACEHOLDER] Team Member", role: "Motion Designer", avatar: "MD", bio: "[PLACEHOLDER] Bio — replace with real team member details." },
    ],
  },
];

export const partnerSections = {
  integrations: [
    { name: "Figma", category: "Design & Prototyping" },
    { name: "Adobe Creative Cloud", category: "Graphic Design" },
    { name: "Canva", category: "Design" },
    { name: "Procreate", category: "Illustration" },
    { name: "Framer", category: "Prototyping" },
    { name: "Miro", category: "Collaboration" },
    { name: "Notion", category: "Project Management" },
    { name: "Slack", category: "Communication" },
    { name: "Google Workspace", category: "Productivity" },
    { name: "Dropbox", category: "File Delivery" },
    { name: "WeTransfer", category: "File Delivery" },
    { name: "Moo", category: "Print" },
  ],
  platforms: [
    { name: "Figma", description: "Collaborative interface design, prototyping, and design systems." },
    { name: "Adobe Illustrator", description: "Vector illustration, logos, and print-ready artwork." },
    { name: "Adobe Photoshop", description: "Photo editing, manipulation, and digital compositions." },
    { name: "Adobe InDesign", description: "Editorial layout for catalogs, brochures, and print." },
    { name: "Adobe After Effects", description: "Motion graphics and animated visual content." },
    { name: "Procreate", description: "Hand-crafted digital illustration and lettering." },
  ],
  ecosystem: [
    { name: "Agency Partners", description: "White-label design for marketing and communication agencies." },
    { name: "Brand Consultants", description: "Creative execution partnership for brand strategists." },
    { name: "Print Vendors", description: "Trusted production partners for print-ready delivery." },
    { name: "Referral Network", description: "Commission-based partner referrals." },
  ],
};

export const roadmapItems = [
  {
    status: "completed" as const,
    quarter: "2025",
    title: "Studio Foundation",
    items: ["SANA Digital established in Athens", "Core creative services launched", "Client portal v1 launched"],
  },
  {
    status: "in-progress" as const,
    quarter: "2026",
    title: "Creative Expansion",
    items: ["Expanded packaging & print offerings", "UI/UX design practice", "Design retainer packages"],
  },
  {
    status: "planned" as const,
    quarter: "Late 2026",
    title: "Growth",
    items: ["Design template library", "Self-service project scoping", "Expanded creative team"],
  },
  {
    status: "future" as const,
    quarter: "2027+",
    title: "Future Vision",
    items: ["Creative workshops & masterclasses", "Industry-specific design systems", "European studio network"],
  },
];

export const clientSuccessMetrics = [
  { label: "Design Projects Delivered", value: "500+", hint: "Across every design discipline" },
  { label: "Countries Served", value: "48", hint: "Clients worldwide" },
  { label: "Client Retention", value: "97%", hint: "Year-over-year" },
  { label: "On-Time Delivery", value: "94%", hint: "Milestone adherence" },
];

/** PLACEHOLDER growth stories — replace with verified SANA Digital results. */
export const growthStories = [
  {
    title: "[PLACEHOLDER] Brand Refresh",
    industry: "Retail",
    growth: "[Result — to be confirmed]",
    summary: "Complete rebrand with new identity, packaging, and social media system. Replace with a real SANA Digital story.",
  },
  {
    title: "[PLACEHOLDER] Social Media Growth",
    industry: "Food & Beverage",
    growth: "[Result — to be confirmed]",
    summary: "Consistent social design system and campaign visuals. Replace with a real SANA Digital story.",
  },
  {
    title: "[PLACEHOLDER] Product Launch Design",
    industry: "Technology",
    growth: "[Result — to be confirmed]",
    summary: "Launch campaign, packaging, and marketing materials. Replace with a real SANA Digital story.",
  },
];

export const resourceCategories = [
  {
    id: "guides",
    label: "Guides",
    description: "Step-by-step playbooks for building brands and planning design projects.",
    articles: [
      { title: "How to Brief a Design Project", readTime: "8 min" },
      { title: "Building a Brand Identity from Scratch", readTime: "12 min" },
      { title: "Social Media Design Best Practices", readTime: "10 min" },
      { title: "Preparing Files for Print", readTime: "6 min" },
    ],
  },
  {
    id: "inspiration",
    label: "Inspiration",
    description: "Creative references, trend reports, and visual ideas.",
    articles: [
      { title: "Color Palette Trends for Modern Brands", readTime: "5 min" },
      { title: "Typography Pairing Guide", readTime: "7 min" },
      { title: "Packaging Design Showcase", readTime: "9 min" },
      { title: "Logo Design Styles Explained", readTime: "6 min" },
    ],
  },
  {
    id: "tutorials",
    label: "Tutorials",
    description: "Hands-on tutorials for common design workflows.",
    articles: [
      { title: "Submitting Your First Project Request", readTime: "4 min" },
      { title: "Reading Your Project Timeline", readTime: "5 min" },
      { title: "Managing Invoices & Payments", readTime: "7 min" },
      { title: "Collaborating with Your Designer", readTime: "6 min" },
    ],
  },
  {
    id: "faqs",
    label: "FAQs",
    description: "Quick answers to the most common questions.",
    articles: faqItems.slice(0, 6).map((f) => ({ title: f.question, readTime: "2 min" })),
  },
];

export const documentationSections = [
  {
    title: "Services",
    description: "Overview of our design offerings, packages, and engagement types.",
    links: [
      { label: "Graphic Design", href: "/services/graphic-design" },
      { label: "Brand Identity Design", href: "/services/brand-identity-design" },
      { label: "Social Media Design", href: "/services/social-media-design" },
      { label: "Pricing & Packages", href: "/pricing" },
    ],
  },
  {
    title: "Client Portal",
    description: "Guides for using the client dashboard, project tracking, and collaboration tools.",
    links: [
      { label: "Portal Overview", href: "/documentation#client-portal" },
      { label: "Project Tracking", href: "/project-tracking" },
      { label: "Team Management", href: "/documentation#team" },
      { label: "Login & Registration", href: "/login" },
    ],
  },
  {
    title: "Billing",
    description: "Invoices, payments, contracts, and billing policies.",
    links: [
      { label: "Invoice & Billing Info", href: "/invoices-info" },
      { label: "Payment Methods", href: "/payment-methods" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Service Level Agreement", href: "/service-level-agreement" },
    ],
  },
  {
    title: "Support",
    description: "Getting help, opening tickets, and escalation procedures.",
    links: [
      { label: "Support Center", href: "/support" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
      { label: "Knowledge Base", href: "/knowledge-base" },
    ],
  },
];

export const securitySections = [
  {
    title: "Data Protection",
    items: [
      "Encrypted storage and transfer of all client files and brand assets",
      "GDPR-aligned data handling practices",
      "Data retention policies with client-controlled deletion",
      "Confidential handling of unreleased brand materials",
    ],
  },
  {
    title: "Infrastructure",
    items: [
      "Secure cloud storage with automated backups",
      "Protected file delivery through the client portal",
      "99.9% availability with real-time monitoring",
      "Isolated environments for client project files",
    ],
  },
  {
    title: "Access Control",
    items: [
      "Role-based access control across all systems",
      "Multi-factor authentication for client and admin portals",
      "Principle of least privilege for all team members",
      "Session management with automatic timeout and audit logs",
    ],
  },
  {
    title: "Security Practices",
    items: [
      "Secure handling of client credentials and brand assets",
      "Dependency monitoring and patch management",
      "Incident response plan with on-call rotation",
      "Team security training and confidentiality agreements",
    ],
  },
];

export const slaDetails = {
  responseTimes: [
    { level: "Critical (P1)", response: "15 minutes", resolution: "4 hours", description: "Portal down, data breach, or complete service outage." },
    { level: "High (P2)", response: "1 hour", resolution: "8 hours", description: "Major issue affecting project delivery or access." },
    { level: "Medium (P3)", response: "4 hours", resolution: "24 hours", description: "Non-critical issue or degraded experience." },
    { level: "Low (P4)", response: "8 hours", resolution: "72 hours", description: "Minor issues, questions, or requests." },
  ],
  supportLevels: [
    { name: "Standard", hours: "Business hours (M–F)", channels: "Email, portal tickets", sla: "P3/P4 response" },
    { name: "Professional", hours: "Extended (M–F + Sat AM)", channels: "Email, chat, tickets", sla: "P2–P4 response" },
    { name: "Enterprise", hours: "24/7", channels: "Dedicated manager, phone", sla: "Full P1–P4 SLA" },
  ],
  escalation: [
    { step: 1, title: "Support Contact", description: "Initial triage and resolution for standard issues." },
    { step: 2, title: "Project Lead", description: "Complex project issues escalated within 2 hours." },
    { step: 3, title: "Creative Director", description: "Critical delivery issues with studio leadership visibility." },
    { step: 4, title: "Founder Response", description: "P1 incidents with direct founder communication." },
  ],
};

export const statusServices = [
  { name: "Client Portal", status: "operational" as const, uptime: "99.98%" },
  { name: "Project Tracking", status: "operational" as const, uptime: "99.95%" },
  { name: "Payment Processing", status: "operational" as const, uptime: "99.99%" },
  { name: "File Storage", status: "operational" as const, uptime: "99.97%" },
  { name: "Email Notifications", status: "operational" as const, uptime: "99.96%" },
  { name: "Support Ticketing", status: "operational" as const, uptime: "99.94%" },
];

export const affiliateProgram = {
  commission: { rate: "15%", recurring: "10% for 12 months", payout: "Net-30 via PayPal or bank transfer" },
  benefits: [
    "Dedicated affiliate dashboard with real-time tracking",
    "Co-branded marketing materials and design assets",
    "Priority support for referred clients",
    "Quarterly bonus tiers for top performers",
    "Early access to new design packages",
  ],
  rules: [
    "No spam, misleading claims, or trademark bidding",
    "Referrals must be genuine businesses with valid contact info",
    "Commission paid after client's first invoice is settled",
    "Self-referrals and duplicate accounts are not eligible",
    "SANA Digital reserves the right to modify terms with 30-day notice",
  ],
  faqs: [
    { q: "How do I join?", a: "Apply through our affiliate page. Approval typically within 2 business days." },
    { q: "When do I get paid?", a: "Commissions are paid Net-30 after the referred client's first payment clears." },
    { q: "Is there a minimum payout?", a: "Minimum payout threshold is €100." },
    { q: "Can I refer existing clients?", a: "Referrals must be new clients not already in our CRM." },
  ],
};

export const caseStudyEnhancements = caseStudies.map((study, i) => ({
  ...study,
  before: [
    "[PLACEHOLDER] Inconsistent brand visuals across channels",
    "[PLACEHOLDER] No cohesive social media design system",
    "[PLACEHOLDER] Packaging that failed to stand out",
  ][i] ?? "[PLACEHOLDER] Fragmented and inconsistent brand presentation",
  after: [
    "[PLACEHOLDER] Unified brand identity across every touchpoint",
    "[PLACEHOLDER] Consistent, engaging social media presence",
    "[PLACEHOLDER] Premium shelf-ready packaging design",
  ][i] ?? "[PLACEHOLDER] Cohesive, distinctive brand presentation",
  challenge: "[PLACEHOLDER] Replace with the real challenge of the design project.",
  solution: "[PLACEHOLDER] Replace with the real creative solution.",
  metrics: [
    { label: "Brand Consistency", value: "[—]" },
    { label: "Engagement", value: "[—]" },
    { label: "Reach", value: "[—]" },
  ],
}));

export { testimonials, caseStudies };