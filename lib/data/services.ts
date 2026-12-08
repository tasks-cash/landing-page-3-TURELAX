export type ServiceCategory =
  | "graphic"
  | "brand"
  | "social"
  | "marketing"
  | "packaging"
  | "creative"
  | "uiux";

export type Service = {
  id: string;
  slug: string;
  title: string;
  description: string;
  overview: string;
  features: string[];
  included: string[];
  technologies: string[];
  process: { step: number; title: string; description: string }[];
  timeline: string;
  startingPrice: string;
  faq: { question: string; answer: string }[];
  icon: string;
  category: ServiceCategory;
};

export const serviceCategories = [
  { id: "all", label: "All" },
  { id: "graphic", label: "Graphic Design" },
  { id: "brand", label: "Brand Identity" },
  { id: "social", label: "Social Media" },
  { id: "marketing", label: "Marketing & Ads" },
  { id: "packaging", label: "Packaging & Print" },
  { id: "creative", label: "Creative" },
  { id: "uiux", label: "UI/UX Design" },
] as const;

export const serviceTechnologies = [
  "Figma", "Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign",
  "Adobe After Effects", "Adobe Premiere Pro", "Procreate", "Blender",
  "Canva Pro", "Framer", "Sketch", "Affinity Designer", "Cinema 4D", "Miro",
];

const defaultProcess = [
  { step: 1, title: "Discovery", description: "Understanding your brand, audience, goals, and creative direction." },
  { step: 2, title: "Concept", description: "Moodboards, style exploration, and initial design concepts." },
  { step: 3, title: "Design", description: "Crafting the visual work with feedback rounds and refinements." },
  { step: 4, title: "Review", description: "Presentation, revisions, and final approval with your team." },
  { step: 5, title: "Delivery", description: "Print-ready and digital files, organized and ready to use." },
];

function service(
  slug: string,
  title: string,
  description: string,
  overview: string,
  features: string[],
  included: string[],
  technologies: string[],
  timeline: string,
  startingPrice: string,
  icon: string,
  category: ServiceCategory
): Service {
  return {
    id: slug,
    slug,
    title,
    description,
    overview,
    features,
    included,
    technologies,
    process: defaultProcess,
    timeline,
    startingPrice,
    faq: [
      {
        question: `How long does a typical ${title.toLowerCase()} project take?`,
        answer: `Most ${title.toLowerCase()} projects are delivered within ${timeline}. Larger scopes may include additional phases agreed during discovery.`,
      },
      {
        question: "What do I need to provide to get started?",
        answer: "We need your brand goals, existing brand assets (if any), content requirements, and any references that inspire your preferred direction.",
      },
      {
        question: "How many revision rounds are included?",
        answer: "Every package includes structured revision rounds so the final result matches your vision. Extended revision packages are available.",
      },
    ],
    icon,
    category,
  };
}

export const services: Service[] = [
  service(
    "graphic-design",
    "Graphic Design",
    "Social media graphics, marketing materials, banners, posters, flyers, brochures, and print design.",
    "From advertising banners and promotional posters to flyers, brochures, business cards, and digital advertisements — we create polished, on-brand graphics for every channel, both digital and print.",
    ["Social Media Graphics", "Marketing Materials", "Advertising Banners", "Promotional Posters", "Flyers & Brochures", "Business Cards", "Digital Advertisements", "Print Design"],
    ["Creative concept", "Source files", "Print-ready exports", "Web-optimized exports", "Revision rounds"],
    ["Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "Figma"],
    "1–3 weeks",
    "From €390",
    "palette",
    "graphic"
  ),
  service(
    "brand-identity-design",
    "Brand Identity Design",
    "Logo design, complete visual identities, brand guidelines, typography, and color systems.",
    "A distinctive brand identity is the foundation of everything you communicate. We design logos, complete visual identity systems, brand guidelines, typography selections, color palettes, corporate stationery, and rebranding transformations.",
    ["Logo Design", "Complete Visual Identities", "Brand Guidelines", "Typography Selection", "Color Palette Development", "Brand Assets", "Corporate Stationery", "Rebranding"],
    ["Discovery workshop", "Logo concepts", "Full identity system", "Brand guidelines document", "Master file delivery"],
    ["Adobe Illustrator", "Figma", "Adobe InDesign"],
    "3–6 weeks",
    "From €1,200",
    "sparkles",
    "brand"
  ),
  service(
    "social-media-design",
    "Social Media Design",
    "Instagram, Facebook, TikTok, and YouTube visuals, templates, and campaign graphics.",
    "Consistent, scroll-stopping social content designed for every platform — Instagram posts and stories, Facebook graphics, TikTok promotional visuals, YouTube thumbnails, reusable templates, and full campaign visuals.",
    ["Instagram Post Design", "Instagram Stories", "Facebook Graphics", "TikTok Promotional Graphics", "YouTube Thumbnails", "Social Media Templates", "Campaign Visuals"],
    ["Content style direction", "Editable templates", "Platform-optimized exports", "Campaign asset kits", "Revision rounds"],
    ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Canva Pro"],
    "1–4 weeks",
    "From €290",
    "share-2",
    "social"
  ),
  service(
    "marketing-advertising-design",
    "Marketing & Advertising Design",
    "Digital ad creatives, campaign graphics, product ads, event materials, and marketing presentations.",
    "Design that performs. We create digital advertising creatives, promotional campaign graphics, product advertisements, event promotional materials, and marketing presentations engineered to capture attention and drive action.",
    ["Digital Advertising Creatives", "Promotional Campaign Graphics", "Product Advertisements", "Event Promotional Materials", "Marketing Presentations"],
    ["Campaign concept", "Ad creative sets", "Multi-format exports", "Presentation deck design", "Revision rounds"],
    ["Adobe Illustrator", "Adobe Photoshop", "Figma", "Keynote"],
    "1–4 weeks",
    "From €490",
    "megaphone",
    "marketing"
  ),
  service(
    "packaging-print-design",
    "Packaging & Print Design",
    "Product packaging, labels, stationery, catalogs, menus, posters, and print-ready materials.",
    "Tangible design that feels as good as it looks. We design product packaging, labels, business stationery, catalogs, menus, posters, and complete print-ready marketing materials with production-perfect files.",
    ["Product Packaging", "Labels", "Business Stationery", "Catalogs", "Menus", "Posters", "Print-Ready Marketing Materials"],
    ["Structural concept", "Dielines & artwork", "Print-ready CMYK files", "Vendor-ready exports", "Revision rounds"],
    ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop"],
    "2–5 weeks",
    "From €590",
    "package",
    "packaging"
  ),
  service(
    "creative-design",
    "Creative Design",
    "Digital illustrations, photo editing, manipulation, compositions, and presentation design.",
    "Unconstrained creative work for brands that want something truly original — digital illustrations, photo editing and manipulation, creative compositions, custom visual assets, presentation design, and infographics.",
    ["Digital Illustrations", "Photo Editing", "Photo Manipulation", "Creative Compositions", "Custom Visual Assets", "Presentation Design", "Infographics"],
    ["Creative direction", "Original artwork", "High-resolution masters", "Layered source files", "Revision rounds"],
    ["Adobe Photoshop", "Procreate", "Adobe Illustrator", "Blender"],
    "1–4 weeks",
    "From €450",
    "pen-tool",
    "creative"
  ),
  service(
    "ui-ux-design",
    "UI/UX Design",
    "Website and app interface design, wireframes, prototypes, Figma design, and UX strategy.",
    "Interfaces that people love to use. We design website and mobile application interfaces, wireframes, interactive prototypes, and complete Figma design systems with a focus on clarity, usability, and conversion.",
    ["Website Interface Design", "Mobile Application Interface Design", "Wireframes", "Interactive Prototypes", "Figma Design", "User Experience Design"],
    ["UX research & flows", "Wireframe set", "High-fidelity UI design", "Interactive prototype", "Design system handoff"],
    ["Figma", "Framer", "Miro", "Adobe XD"],
    "3–8 weeks",
    "From €1,500",
    "layout-dashboard",
    "uiux"
  ),
];

export const solutions = {
  enterprise: {
    title: "Brand & Marketing Teams",
    description: "Dedicated design partnership for in-house marketing teams and established brands.",
    features: ["Dedicated Design Team", "Brand System Management", "Priority Turnaround", "Consistent Visual Quality"],
  },
  startup: {
    title: "Startup & New Brand Solutions",
    description: "Complete brand identity and launch visuals for new ventures and growing startups.",
    features: ["Brand Identity in Weeks", "Flexible Packages", "Launch-Ready Assets", "Investor-Ready Decks"],
  },
  agency: {
    title: "Agency Partnerships",
    description: "White-label design and creative partnership for marketing and communication agencies.",
    features: ["White-Label Delivery", "Flexible Capacity", "Specialized Design Expertise", "Seamless Collaboration"],
  },
  government: {
    title: "Organizations & Institutions",
    description: "Clear, accessible, and professional design for institutions and public organizations.",
    features: ["Accessibility Standards", "Structured Documentation", "Consistent Branding", "Dedicated Support"],
  },
};

export const processSteps = [
  { step: 1, title: "Discovery", description: "We dive into your brand, audience, goals, and creative ambitions to define a clear direction." },
  { step: 2, title: "Strategy", description: "We shape a creative strategy with moodboards, references, and a shared visual vision." },
  { step: 3, title: "Design", description: "We craft the work — concepts, iterations, and refinements with transparent feedback loops." },
  { step: 4, title: "Refinement", description: "We polish every detail together until the result feels unmistakably yours." },
  { step: 5, title: "Delivery", description: "You receive organized, production-ready files and ongoing creative support whenever you need it." },
];

export const aiCapabilities = [
  { title: "Brand Identity Systems", description: "Complete visual identities — logos, typography, color systems, and guidelines." },
  { title: "Social Media Visuals", description: "Scroll-stopping content and templates designed for every social platform." },
  { title: "Marketing Campaign Design", description: "Cohesive campaign graphics that carry a single, powerful creative idea." },
  { title: "Packaging & Print", description: "Production-ready packaging, labels, and print materials with premium finish." },
  { title: "UI/UX & Prototyping", description: "Website and app interfaces, wireframes, and interactive Figma prototypes." },
  { title: "Illustration & Creative Art", description: "Custom illustrations, photo manipulation, and original creative compositions." },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug || s.id === slug);
}