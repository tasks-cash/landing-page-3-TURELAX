#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ROOT = path.join(__dirname, "..");
const APP = path.join(ROOT, "app");

const marketingSlugs = [
  "company-structure", "meet-the-team", "workflow", "integrations", "api",
  "developer-center", "webhooks", "sdk", "success-stories", "testimonials",
  "our-clients", "trusted-by", "book-consultation", "schedule-call",
  "free-audit", "free-strategy-session", "website-review", "support-center",
  "billing-center", "internships", "freelancers", "join-us", "press-kit",
  "newsroom", "media", "brand-assets", "ai-solutions", "ai-agents",
  "ai-automation", "chatbot-solutions", "machine-learning", "ai-consulting",
  "enterprise", "enterprise-solutions", "enterprise-support",
  "enterprise-consulting", "digital-transformation", "business-automation",
  "downloads", "templates", "guides", "ebooks", "checklists", "whitepapers",
];

const readyMadePages = [
  { dir: "ready-made-apps", type: "apps" },
  { dir: "ready-made-saas", type: "saas" },
  { dir: "ready-made-dashboards", type: "dashboards" },
  { dir: "ready-made-crm", type: "crm" },
  { dir: "ready-made-erp", type: "erp" },
];

const marketingTemplate = (slug) => `import { createMarketingPage } from "@/lib/marketing/create-marketing-page";

const { metadata, Page } = createMarketingPage("${slug}");

export { metadata };
export default Page;
`;

const readyMadeTemplate = (type) => `import { Metadata } from "next";
import ReadyMadeProductPage from "@/components/marketing/ReadyMadeProductPage";
import { readyMadeProductMeta } from "@/lib/data/enterprise-pages";

const meta = readyMadeProductMeta["${type}"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
};

export default function Page() {
  return <ReadyMadeProductPage productType="${type}" />;
}
`;

let created = 0;
for (const slug of marketingSlugs) {
  const dir = path.join(APP, slug);
  const file = path.join(dir, "page.tsx");
  if (!fs.existsSync(file)) {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(file, marketingTemplate(slug));
    created++;
    console.log("Created:", slug);
  }
}

for (const { dir, type } of readyMadePages) {
  const folder = path.join(APP, dir);
  const file = path.join(folder, "page.tsx");
  if (!fs.existsSync(file)) {
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(file, readyMadeTemplate(type));
    created++;
    console.log("Created:", dir);
  }
}

console.log(`Done. ${created} pages created.`);
