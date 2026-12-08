/** Demo data for additional client portal pages */

export type CalendarEvent = {
  id: string;
  title: string;
  type: "milestone" | "deadline" | "meeting";
  date: string;
  time?: string;
  project?: string;
  status?: string;
};

export const demoCalendarEvents: CalendarEvent[] = [
  { id: "ev-1", title: "Design Review — Phase 2", type: "milestone", date: "Jun 14, 2026", time: "2:00 PM", project: "Nova Platform", status: "Upcoming" },
  { id: "ev-2", title: "Sprint 4 Deadline", type: "deadline", date: "Jun 18, 2026", project: "E-Commerce Rebuild", status: "On Track" },
  { id: "ev-3", title: "Weekly Sync with Team", type: "meeting", date: "Jun 12, 2026", time: "10:00 AM", project: "Nova Platform" },
  { id: "ev-4", title: "API Integration Milestone", type: "milestone", date: "Jun 22, 2026", project: "SaaS Dashboard", status: "In Progress" },
  { id: "ev-5", title: "Final Delivery Review", type: "deadline", date: "Jul 02, 2026", project: "Mobile App v2", status: "Planned" },
  { id: "ev-6", title: "Strategy Call", type: "meeting", date: "Jun 16, 2026", time: "3:30 PM", project: "AI Automation" },
];

export const knowledgeBaseCategories = [
  {
    id: "getting-started",
    label: "Getting Started",
    articles: [
      { title: "Welcome to Your Client Portal", summary: "Navigate the dashboard, projects, and billing in minutes." },
      { title: "How to Submit a Project Request", summary: "Step-by-step guide to requesting new work." },
      { title: "Understanding Your Timeline", summary: "How milestones, deadlines, and sprints are organized." },
    ],
  },
  {
    id: "projects",
    label: "Projects & Delivery",
    articles: [
      { title: "Tracking Project Progress", summary: "Use the project tracker to monitor status and deliverables." },
      { title: "Uploading Files & Briefs", summary: "Share assets securely through the file vault." },
      { title: "Review & Approval Workflow", summary: "How to review designs and sign off on milestones." },
    ],
  },
  {
    id: "billing",
    label: "Billing & Payments",
    articles: [
      { title: "Reading Your Invoices", summary: "Line items, taxes, and payment due dates explained." },
      { title: "Payment Methods", summary: "Card, bank transfer, Payoneer, and Stripe options." },
      { title: "Contract & Agreement Overview", summary: "Access, download, and understand your contracts." },
    ],
  },
  {
    id: "support",
    label: "Support",
    articles: [
      { title: "Opening a Support Ticket", summary: "Get help from our white-glove support team." },
      { title: "SLA & Response Times", summary: "What to expect based on your support tier." },
      { title: "Escalation Process", summary: "How critical issues are prioritized and resolved." },
    ],
  },
];

export const feedbackCategories = [
  { id: "project", label: "Project Feedback", description: "Rate deliverables and milestone quality." },
  { id: "team", label: "Team Experience", description: "Share feedback on communication and collaboration." },
  { id: "platform", label: "Portal Experience", description: "Help us improve the client dashboard." },
  { id: "general", label: "General Review", description: "Overall partnership and recommendation." },
];

export const meetingSlots = [
  { day: "Monday", slots: ["10:00 AM", "2:00 PM", "4:00 PM"] },
  { day: "Tuesday", slots: ["9:00 AM", "11:00 AM", "3:00 PM"] },
  { day: "Wednesday", slots: ["10:00 AM", "1:00 PM", "4:30 PM"] },
  { day: "Thursday", slots: ["9:30 AM", "2:00 PM"] },
  { day: "Friday", slots: ["10:00 AM", "11:30 AM", "3:00 PM"] },
];

export type ProjectRoadmapPhase = {
  id: string;
  title: string;
  projectName: string;
  quarter: string;
  status: "completed" | "current" | "upcoming";
  description: string;
};

export const demoProjectRoadmap: ProjectRoadmapPhase[] = [
  { id: "rp-1", title: "Discovery & Architecture", projectName: "Nova Platform", quarter: "Q1 2026", status: "completed", description: "Requirements, technical blueprint, and environment setup." },
  { id: "rp-2", title: "Design System & UX", projectName: "Nova Platform", quarter: "Q1 2026", status: "completed", description: "Component library, key flows, and stakeholder sign-off." },
  { id: "rp-3", title: "Core Development", projectName: "Nova Platform", quarter: "Q2 2026", status: "current", description: "Sprint-based feature delivery with weekly demos." },
  { id: "rp-4", title: "QA & Launch", projectName: "Nova Platform", quarter: "Q2 2026", status: "upcoming", description: "Performance testing, security review, and production rollout." },
  { id: "rp-5", title: "MVP Build", projectName: "SaaS Dashboard", quarter: "Q2 2026", status: "current", description: "Admin panel, analytics, and billing integration." },
];

export type ProjectUpdate = {
  id: string;
  projectName: string;
  title: string;
  summary: string;
  author: string;
  date: string;
  type: "milestone" | "delivery" | "note";
};

export const demoProjectUpdates: ProjectUpdate[] = [
  { id: "pu-1", projectName: "Nova Platform", title: "Sprint 4 demo completed", summary: "Payment gateway integration and cart checkout are now in staging for your review.", author: "Alex Carter", date: "Jun 10, 2026", type: "milestone" },
  { id: "pu-2", projectName: "SaaS Dashboard", title: "Analytics module shipped", summary: "Usage charts, export CSV, and role-based dashboard views are live in preview.", author: "Nina Volkov", date: "Jun 8, 2026", type: "delivery" },
  { id: "pu-3", projectName: "Nova Platform", title: "Design assets uploaded", summary: "Final icon set and marketing landing page mockups added to your file vault.", author: "Elena Vasquez", date: "Jun 5, 2026", type: "note" },
];

export type ClientTask = {
  id: string;
  title: string;
  projectName: string;
  dueDate: string;
  priority: "low" | "medium" | "high";
  status: "todo" | "in_progress" | "done";
};

export const demoClientTasks: ClientTask[] = [
  { id: "t-1", title: "Review Sprint 4 staging build", projectName: "Nova Platform", dueDate: "Jun 12, 2026", priority: "high", status: "todo" },
  { id: "t-2", title: "Approve brand color palette", projectName: "SaaS Dashboard", dueDate: "Jun 14, 2026", priority: "medium", status: "in_progress" },
  { id: "t-3", title: "Upload API credentials", projectName: "Nova Platform", dueDate: "Jun 11, 2026", priority: "high", status: "todo" },
  { id: "t-4", title: "Sign milestone acceptance", projectName: "Mobile App v2", dueDate: "Jun 18, 2026", priority: "medium", status: "done" },
];

export type ClientGoal = {
  id: string;
  title: string;
  target: string;
  progress: number;
  quarter: string;
};

export const demoClientGoals: ClientGoal[] = [
  { id: "g-1", title: "Launch MVP to production", target: "Jul 2026", progress: 72, quarter: "Q2 2026" },
  { id: "g-2", title: "Reduce checkout friction by 25%", target: "Aug 2026", progress: 45, quarter: "Q3 2026" },
  { id: "g-3", title: "Onboard 500 beta users", target: "Sep 2026", progress: 38, quarter: "Q3 2026" },
];

export type ProjectBudget = {
  id: string;
  projectName: string;
  allocated: number;
  spent: number;
  remaining: number;
  status: string;
};

export const demoProjectBudgets: ProjectBudget[] = [
  { id: "pb-1", projectName: "Nova Platform", allocated: 12400, spent: 8420, remaining: 3980, status: "On Track" },
  { id: "pb-2", projectName: "SaaS Dashboard", allocated: 9450, spent: 5200, remaining: 4250, status: "On Track" },
  { id: "pb-3", projectName: "Mobile App v2", allocated: 6800, spent: 6800, remaining: 0, status: "Complete" },
];

export type ProjectReport = {
  id: string;
  projectName: string;
  title: string;
  period: string;
  summary: string;
};

export const demoProjectReports: ProjectReport[] = [
  { id: "pr-1", projectName: "Nova Platform", title: "Sprint 4 Progress Report", period: "Jun 1–10, 2026", summary: "68% complete. Payment integration in staging. On track for July launch." },
  { id: "pr-2", projectName: "SaaS Dashboard", title: "May Delivery Summary", period: "May 2026", summary: "Analytics module delivered. Billing integration starting next sprint." },
];

export type ProjectAnalytics = {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
};

export const demoProjectAnalytics: ProjectAnalytics[] = [
  { label: "Active Projects", value: "3", change: "+1", trend: "up" },
  { label: "Avg. Progress", value: "64%", change: "+8%", trend: "up" },
  { label: "Milestones Hit", value: "12", change: "+3", trend: "up" },
  { label: "Open Tasks", value: "7", change: "-2", trend: "down" },
];

export type ProjectHistoryEntry = {
  id: string;
  projectName: string;
  event: string;
  date: string;
  actor: string;
};

export const demoProjectHistory: ProjectHistoryEntry[] = [
  { id: "ph-1", projectName: "Nova Platform", event: "Sprint 4 demo completed", date: "Jun 10, 2026", actor: "Alex Carter" },
  { id: "ph-2", projectName: "SaaS Dashboard", event: "Milestone 2 approved", date: "Jun 7, 2026", actor: "Sarah Mitchell" },
  { id: "ph-3", projectName: "Mobile App v2", event: "Project marked complete", date: "May 28, 2026", actor: "Tom Reed" },
];

export const demoClientSuccessTips = [
  { title: "Weekly Sync Calls", description: "Clients who join weekly syncs see 40% faster issue resolution." },
  { title: "Early File Uploads", description: "Upload briefs and assets in the first week to avoid timeline delays." },
  { title: "Milestone Reviews", description: "Review staging builds within 48 hours to keep sprints on schedule." },
];

