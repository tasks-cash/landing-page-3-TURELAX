export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  authorRole: string;
  date: string;
  category: string;
  readTime: string;
  featured?: boolean;
};

export const blogCategories = [
  "All",
  "Branding",
  "Graphic Design",
  "Social Media",
  "Design Tips",
  "Case Studies",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-brief-a-design-project",
    title: "How to Brief a Design Project for Better Results",
    excerpt: "A practical guide to writing design briefs that get you the creative work you actually want.",
    content: [
      "A clear design brief is the single biggest factor in a successful creative project. It aligns expectations, saves revision rounds, and gives designers the context to do their best work.",
      "Start with your goals: what should this design achieve, who is it for, and where will it be used? Share brand assets, examples of styles you like (and dislike), and any hard constraints such as formats or deadlines.",
      "Avoid prescribing the solution — describe the problem. Great designers will surprise you with approaches you had not considered when the brief leaves room for creativity.",
      "Finally, agree on deliverables, revision rounds, and timelines upfront. A structured brief turns a good idea into a polished, on-brand result.",
    ],
    author: "[Author Name]",
    authorRole: "Creative Director",
    date: "2026-05-28",
    category: "Design Tips",
    readTime: "6 min",
    featured: true,
  },
  {
    slug: "building-a-brand-identity-from-scratch",
    title: "Building a Brand Identity from Scratch: Where to Start",
    excerpt: "The essential elements of a visual identity and the order to tackle them in.",
    content: [
      "A brand identity is more than a logo — it is a complete visual system: logo, typography, color palette, imagery style, and guidelines that keep everything consistent.",
      "Start with strategy: define your audience, personality, and positioning before touching pixels. Then explore logo directions, choose a type system, and build a color palette that works across digital and print.",
      "Document everything in practical brand guidelines. Consistency is what turns a nice logo into a recognizable brand — and guidelines make consistency effortless.",
    ],
    author: "[Author Name]",
    authorRole: "Brand Designer",
    date: "2026-05-15",
    category: "Branding",
    readTime: "5 min",
  },
  {
    slug: "social-media-design-best-practices",
    title: "Social Media Design Best Practices for Growing Brands",
    excerpt: "How to create consistent, scroll-stopping social content that builds recognition.",
    content: [
      "Social feeds move fast — strong design is what makes someone stop scrolling. Consistent templates, a defined visual style, and platform-correct formats are the foundation.",
      "Design for each platform's strengths: bold single-message visuals for Instagram, readable thumbnails for YouTube, and vertical-first storytelling for TikTok and Stories.",
      "Build a reusable template system so publishing stays consistent and fast. Your audience may not notice the system — but they will feel the professionalism.",
    ],
    author: "[Author Name]",
    authorRole: "Social Media Designer",
    date: "2026-05-02",
    category: "Social Media",
    readTime: "8 min",
  },
  {
    slug: "design-systems-scale",
    title: "Building Design Systems That Scale With Your Brand",
    excerpt: "Why design systems matter and how to build one that keeps your brand consistent everywhere.",
    content: [
      "A design system ensures visual consistency, speeds up content production, and reduces design debt. Start with core tokens: colors, typography, spacing, and component primitives.",
      "Use Figma for design and keep a single source of truth for components and usage guidelines. Document when and how each element should be used so your brand stays consistent as it grows.",
    ],
    author: "[Author Name]",
    authorRole: "UI/UX Lead",
    date: "2026-04-20",
    category: "Design Tips",
    readTime: "4 min",
  },
  {
    slug: "preparing-files-for-print",
    title: "Preparing Design Files for Print: A Designer's Checklist",
    excerpt: "Bleeds, color modes, and resolution — how to hand off files your print vendor will love.",
    content: [
      "Print production has its own rules. CMYK color, 300 DPI resolution, correct bleeds, and outlined fonts are the difference between a polished print run and an expensive mistake.",
      "Always request the vendor's specification sheet before finalizing artwork. Export press-ready PDFs with crop marks and bleed, and keep an editable source file archived with the project.",
      "A clean print handoff protects your brand's quality — and your budget.",
    ],
    author: "[Author Name]",
    authorRole: "Print Designer",
    date: "2026-04-08",
    category: "Graphic Design",
    readTime: "7 min",
  },
  {
    slug: "client-portal-benefits",
    title: "Why a Client Portal Improves Project Delivery",
    excerpt: "How transparent project tracking builds trust and reduces communication overhead.",
    content: [
      "A dedicated client portal centralizes project progress, files, invoices, and messages in one secure location. Clients see real-time updates without chasing email threads.",
      "Features like milestone tracking, live preview URLs, and file sharing reduce miscommunication and accelerate approvals. Both agencies and clients benefit from structured visibility.",
    ],
    author: "[Author Name]",
    authorRole: "Client Success Manager",
    date: "2026-03-25",
    category: "Case Studies",
    readTime: "5 min",
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getBlogPost(slug);
  if (!current) return blogPosts.slice(0, limit);
  return blogPosts.filter((p) => p.slug !== slug && p.category === current.category).slice(0, limit);
}
