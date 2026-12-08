export type PageLayout = "immersive" | "balanced" | "prose";

export const headerTitleClass: Record<PageLayout, string> = {
  immersive: "max-w-none",
  balanced: "max-w-4xl",
  prose: "max-w-3xl",
};

export const headerDescriptionClass: Record<PageLayout, string> = {
  immersive: "max-w-4xl",
  balanced: "max-w-2xl",
  prose: "max-w-2xl",
};

const IMMERSIVE_SLUGS = new Set([
  "technologies",
  "developer-center",
  "case-studies",
  "workflow",
  "digital-transformation",
  "business-automation",
  "project-lifecycle",
  "delivery-process",
  "platform",
  "ready-made-apps",
  "ready-made-saas",
  "ready-made-websites",
  "ready-made-ecommerce",
]);

const IMMERSIVE_PREFIXES = ["ai-", "enterprise-solutions", "enterprise-consulting"];

export function resolveMarketingLayout(slug: string): PageLayout {
  if (IMMERSIVE_SLUGS.has(slug) || IMMERSIVE_PREFIXES.some((p) => slug.startsWith(p))) {
    return "immersive";
  }
  return "balanced";
}
