import {
  PORTFOLIO_FALLBACK_IMAGE,
  PORTFOLIO_SCREENSHOT_LABELS,
} from "./project-images";
import { PORTFOLIO_IMAGES, CASE_STUDY_IMAGES } from "./portfolio-images";

export { PORTFOLIO_FALLBACK_IMAGE, CASE_STUDY_IMAGES };

export type ProjectStat = {
  label: string;
  value: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  industry: string;
  description: string;
  technologies: string[];
  results: string;
  year: number;
  featured: boolean;
  image: string;
  screenshots: string[];
  isDemo: boolean;
  challenge?: string;
  solution?: string;
  timeline?: string;
  features?: string[];
  stats?: ProjectStat[];
  isFlagship?: boolean;
  liveUrl?: string;
  status?: string;
};

const industries = [
  "Food & Beverage", "Fashion & Beauty", "Technology", "Hospitality",
  "Real Estate", "Health & Wellness", "Education", "Retail",
];

const tools = [
  ["Adobe Illustrator", "Adobe Photoshop"],
  ["Figma", "Adobe Illustrator", "Adobe InDesign"],
  ["Adobe Photoshop", "Procreate", "Adobe Illustrator"],
  ["Figma", "Framer", "Miro"],
];

type ProjectSpec = { title: string; category: string; blurb: string };

/**
 * PLACEHOLDER portfolio structure — all entries below are clearly marked
 * placeholders. Replace with real SANA Digital design work before publishing.
 */
const projectSpecs: ProjectSpec[] = [
  { title: "Minimal Monoline Logo Concept", category: "Logo Design", blurb: "Refined monoline logo exploration with versatile lockups." },
  { title: "Emblematic Brand Mark Concept", category: "Logo Design", blurb: "Classic emblem logo crafted for timeless brand recognition." },
  { title: "Modern Wordmark Concept", category: "Logo Design", blurb: "Custom lettering and wordmark with a contemporary feel." },
  { title: "Complete Visual Identity System", category: "Brand Identity", blurb: "Full identity — logo, color, type, and brand guidelines." },
  { title: "Rebranding Direction Study", category: "Brand Identity", blurb: "Brand evolution study balancing heritage and modernity." },
  { title: "Corporate Stationery Suite", category: "Brand Identity", blurb: "Letterheads, cards, and envelopes in a cohesive system." },
  { title: "Instagram Content System", category: "Social Media Design", blurb: "Post and story templates designed for consistent publishing." },
  { title: "Multi-Platform Campaign Kit", category: "Social Media Design", blurb: "Campaign visuals adapted across every social touchpoint." },
  { title: "YouTube Channel Visual Identity", category: "Social Media Design", blurb: "Thumbnails, banners, and overlays with a bold style." },
  { title: "Digital Ad Creative Set", category: "Advertising Design", blurb: "Performance-focused display and social advertising creatives." },
  { title: "Launch Campaign Graphics", category: "Advertising Design", blurb: "Product launch visuals built around one strong idea." },
  { title: "Event Promotion Materials", category: "Advertising Design", blurb: "Complete promotional kit for a flagship brand event." },
  { title: "Artisan Product Packaging", category: "Packaging Design", blurb: "Premium packaging concept with tactile print finishes." },
  { title: "Label & Seal Design Study", category: "Packaging Design", blurb: "Label system with die-cut seals for a product family." },
  { title: "Editorial Catalog Layout", category: "Print Design", blurb: "Editorial catalog with refined typography and rhythm." },
  { title: "Poster Series Concept", category: "Print Design", blurb: "Limited poster series exploring color and composition." },
  { title: "Menu Design Collection", category: "Print Design", blurb: "Elegant menu system for hospitality brands." },
  { title: "E-Commerce Interface Design", category: "UI/UX Design", blurb: "Conversion-focused store interface designed in Figma." },
  { title: "Mobile App UI Concept", category: "UI/UX Design", blurb: "Clean mobile interface with intuitive navigation flows." },
  { title: "SaaS Dashboard UI Concept", category: "UI/UX Design", blurb: "Data-rich dashboard interface with a clear visual hierarchy." },
  { title: "Interactive Prototype Study", category: "UI/UX Design", blurb: "Clickable prototype showcasing end-to-end user flows." },
  { title: "Digital Illustration Series", category: "Creative Artwork", blurb: "Custom illustration set with a distinctive signature style." },
  { title: "Photo Manipulation Composition", category: "Creative Artwork", blurb: "Surreal composition blending photography and digital art." },
  { title: "Infographic Design System", category: "Creative Artwork", blurb: "Modular infographic system for complex storytelling." },
];

function slugify(title: string, index: number): string {
  return `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}-${index}`;
}

function generateProjects(): Project[] {
  return projectSpecs.map((spec, i) => {
    const slug = slugify(spec.title, i + 1);
    // Unique licensed interface imagery per project (zero repeats site-wide).
    // Source + license: public/images/portfolio/interfaces/ATTRIBUTION.json
    const assigned = PORTFOLIO_IMAGES[spec.title];
    const image = assigned?.cover ?? PORTFOLIO_FALLBACK_IMAGE;
    const screenshots = assigned?.gallery ?? [];
    return {
      id: `design-project-${i + 1}`,
      slug,
      title: spec.title,
      category: spec.category,
      industry: industries[i % industries.length],
      description: `[PLACEHOLDER] ${spec.blurb} Replace with a real SANA Digital design project.`,
      technologies: tools[i % tools.length],
      results: "[PLACEHOLDER RESULT — to be confirmed]",
      year: 2025 + (i % 2),
      featured: i < 12,
      image,
      screenshots,
      isDemo: true,
      status: "Sample",
      challenge: "[PLACEHOLDER] Project challenge — replace with the real brief of a SANA Digital design project.",
      solution: "[PLACEHOLDER] Creative solution — replace with the real approach and outcome.",
      timeline: "1–4 weeks",
    };
  });
}

export function getProjectScreenshotItems(project: Project) {
  return PORTFOLIO_SCREENSHOT_LABELS.map((item, i) => ({
    src: project.screenshots[i] ?? project.image,
    label: item.label,
  }));
}

export const portfolioFilters = [
  "All",
  "Logo Design",
  "Brand Identity",
  "Social Media",
  "Advertising",
  "Packaging",
  "Print",
  "UI/UX",
] as const;

export type PortfolioFilter = (typeof portfolioFilters)[number];

const categoryToFilter: Record<string, PortfolioFilter> = {
  "Logo Design": "Logo Design",
  "Brand Identity": "Brand Identity",
  "Social Media Design": "Social Media",
  "Advertising Design": "Advertising",
  "Packaging Design": "Packaging",
  "Print Design": "Print",
  "UI/UX Design": "UI/UX",
  "Creative Artwork": "Print",
};

export function getProjectFilterGroup(category: string): PortfolioFilter {
  return categoryToFilter[category] ?? "Print";
}

export const projects = generateProjects();

export function getFlagshipProject(): Project {
  return projects[0];
}

export const portfolioCategories = [...new Set(projects.map((p) => p.category))];
export const portfolioIndustries = [...new Set(projects.map((p) => p.industry))];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug || p.id === slug);
}

export function getProjectById(id: string): Project | undefined {
  return getProjectBySlug(id);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getSecondaryFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured && !p.isFlagship).slice(0, 2);
}