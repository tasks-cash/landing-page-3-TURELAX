/** Marketing page configs — SANA Digital */

import { stats } from "./company";
import { enterprisePages } from "./enterprise-pages";

export type { MarketingSection, MarketingPageConfig } from "./marketing-page-types";
import type { MarketingPageConfig } from "./marketing-page-types";


function hub(
  slug: string,
  label: string,
  title: string,
  description: string,
  sections: MarketingPageConfig["sections"],
  pageStats?: MarketingPageConfig["stats"]
): MarketingPageConfig {
  return { slug, label, title, description, stats: pageStats, sections };
}

function cardsSection(
  title: string,
  items: { title: string; description: string; bullets?: string[] }[],
  opts?: { label?: string; description?: string; columns?: 2 | 3 | 4 }
) {
  return {
    type: "cards" as const,
    label: opts?.label,
    title,
    description: opts?.description,
    columns: opts?.columns ?? 3,
    items,
  };
}

function proseSection(title: string, paragraphs: string[], opts?: { label?: string; description?: string }) {
  return { type: "prose" as const, label: opts?.label, title, description: opts?.description, paragraphs };
}

function hubSection(title: string, items: { title: string; description: string; href: string }[], opts?: { label?: string; description?: string }) {
  return { type: "hub" as const, label: opts?.label, title, description: opts?.description, items };
}

const pageStats = stats.slice(0, 4).map((s) => ({
  label: s.label,
  value: `${s.value}${s.suffix}`,
  hint: "Studio metrics",
}));

const companyHistoryTimeline = [
  { title: "Studio Founded", subtitle: "2025", description: "SANA Digital established in Athens, Greece.", status: "completed" as const },
  { title: "Core Services Launched", subtitle: "2025", description: "Graphic design, branding, and social media design offerings launched.", status: "completed" as const },
  { title: "Client Portal Launch", subtitle: "2026", description: "Client portal with project tracking and secure file delivery.", status: "completed" as const },
  { title: "Creative Expansion", subtitle: "2026", description: "Packaging, print, and UI/UX design practice expanded.", status: "in-progress" as const },
  { title: "Future Growth", subtitle: "2027+", description: "Workshops, design systems, and a European studio network.", status: "planned" as const },
];

export const marketingPages: Record<string, MarketingPageConfig> = {
  "company-overview": hub(
    "company-overview",
    "Company",
    "Company Overview",
    "SANA Digital is a creative design studio based in Athens, Greece, helping brands stand out through distinctive visual design.",
    [
      proseSection("Company Overview", [
        "SANA Digital is a creative design studio based in Athens, Greece, helping brands stand out through distinctive visual design.",
        "We combine graphic design, branding, and creative strategy into one focused studio that puts craft first.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Excellence", description: "Premium-quality design crafted with care, originality, and attention to every detail." },
        { title: "Client Partnership", description: "A collaborative relationship built on clear communication and shared creative goals." },
        { title: "Transparent Process", description: "Clear milestones, structured feedback rounds, and no surprises along the way." },
        { title: "Long-Term Value", description: "Design work and brand systems built to grow with your brand for years to come." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
    pageStats,
  ),
  "company-history": hub(
    "company-history",
    "Company",
    "Our History",
    "From a small Athens studio to a trusted creative partner for brands across the world.",
    [
      proseSection("Our Journey", [
        "SANA Digital was founded on a simple belief: every brand deserves design that feels unmistakably its own.",
        "What began as a personal creative practice has grown into a studio serving brands across industries and borders.",
        "Every milestone below reflects the same commitment to craft, clarity, and creative partnership.",
      ], { label: "History" }),
      {
        type: "timeline",
        label: "Milestones",
        title: "Key Milestones",
        items: [
        { title: "Studio Founded", subtitle: "2025", description: "SANA Digital established in Athens, Greece.", status: "completed" },
        { title: "Core Services Launched", subtitle: "2025", description: "Graphic design, branding, and social media design offerings launched.", status: "completed" },
        { title: "Client Portal Launch", subtitle: "2026", description: "Client portal with project tracking and secure file delivery.", status: "completed" },
        { title: "Creative Expansion", subtitle: "2026", description: "Packaging, print, and UI/UX design practice expanded.", status: "in-progress" },
        { title: "Future Growth", subtitle: "2027+", description: "Workshops, design systems, and a European studio network.", status: "planned" },
        ],
      },
      hubSection("Explore SANA Digital", [
          { title: "Our Story", description: "The full story behind the studio.", href: "/our-story" },
          { title: "Our Services", description: "Design services for every brand need.", href: "/services" },
          { title: "Get in Touch", description: "Start a conversation about your project.", href: "/contact" },
        ]),
    ],
  ),
  "company-timeline": hub(
    "company-timeline",
    "Company",
    "Company Timeline",
    "The key milestones that shaped SANA Digital into the creative studio it is today.",
    [
      proseSection("Company Timeline", [
        "The key milestones that shaped SANA Digital into the creative studio it is today.",
        "Every step of our journey has been driven by craft, curiosity, and a commitment to our clients.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Excellence", description: "Premium-quality design crafted with care, originality, and attention to every detail." },
        { title: "Client Partnership", description: "A collaborative relationship built on clear communication and shared creative goals." },
        { title: "Transparent Process", description: "Clear milestones, structured feedback rounds, and no surprises along the way." },
        { title: "Long-Term Value", description: "Design work and brand systems built to grow with your brand for years to come." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "company-values": hub(
    "company-values",
    "Company",
    "Our Values",
    "Creativity, integrity, excellence, and partnership guide everything we design.",
    [
      proseSection("Our Values", [
        "Creativity, integrity, excellence, and partnership guide everything we design.",
        "Our values are not words on a wall — they shape how we communicate, decide, and create every day.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Excellence", description: "Premium-quality design crafted with care, originality, and attention to every detail." },
        { title: "Client Partnership", description: "A collaborative relationship built on clear communication and shared creative goals." },
        { title: "Transparent Process", description: "Clear milestones, structured feedback rounds, and no surprises along the way." },
        { title: "Long-Term Value", description: "Design work and brand systems built to grow with your brand for years to come." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "company-culture": hub(
    "company-culture",
    "Company",
    "Our Culture",
    "A creative, collaborative, and curious studio culture that puts craft and people first.",
    [
      proseSection("Our Culture", [
        "A creative, collaborative, and curious studio culture that puts craft and people first.",
        "We believe the best design comes from a healthy, inspired, and open creative environment.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Excellence", description: "Premium-quality design crafted with care, originality, and attention to every detail." },
        { title: "Client Partnership", description: "A collaborative relationship built on clear communication and shared creative goals." },
        { title: "Transparent Process", description: "Clear milestones, structured feedback rounds, and no surprises along the way." },
        { title: "Long-Term Value", description: "Design work and brand systems built to grow with your brand for years to come." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "company-vision": hub(
    "company-vision",
    "Company",
    "Our Vision",
    "To be a trusted creative partner known for originality, premium quality, and design that makes a difference.",
    [
      proseSection("Our Vision", [
        "To be a trusted creative partner known for originality, premium quality, and design that makes a difference.",
        "We aim to help brands everywhere communicate with clarity, personality, and confidence.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Excellence", description: "Premium-quality design crafted with care, originality, and attention to every detail." },
        { title: "Client Partnership", description: "A collaborative relationship built on clear communication and shared creative goals." },
        { title: "Transparent Process", description: "Clear milestones, structured feedback rounds, and no surprises along the way." },
        { title: "Long-Term Value", description: "Design work and brand systems built to grow with your brand for years to come." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "company-mission": hub(
    "company-mission",
    "Company",
    "Our Mission",
    "To transform ideas into distinctive visual experiences that help brands stand out and grow.",
    [
      proseSection("Our Mission", [
        "To transform ideas into distinctive visual experiences that help brands stand out and grow.",
        "Every project is an opportunity to turn a brand's story into something people can see and feel.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Excellence", description: "Premium-quality design crafted with care, originality, and attention to every detail." },
        { title: "Client Partnership", description: "A collaborative relationship built on clear communication and shared creative goals." },
        { title: "Transparent Process", description: "Clear milestones, structured feedback rounds, and no surprises along the way." },
        { title: "Long-Term Value", description: "Design work and brand systems built to grow with your brand for years to come." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "our-story": hub(
    "our-story",
    "Company",
    "Our Story",
    "The story of SANA Digital — a design studio built on passion, craft, and creative partnership.",
    [
      proseSection("Our Story", [
        "The story of SANA Digital — a design studio built on passion, craft, and creative partnership.",
        "What began as a personal creative practice has grown into a studio serving brands across industries and borders.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Excellence", description: "Premium-quality design crafted with care, originality, and attention to every detail." },
        { title: "Client Partnership", description: "A collaborative relationship built on clear communication and shared creative goals." },
        { title: "Transparent Process", description: "Clear milestones, structured feedback rounds, and no surprises along the way." },
        { title: "Long-Term Value", description: "Design work and brand systems built to grow with your brand for years to come." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "leadership": hub(
    "leadership",
    "Company",
    "Leadership",
    "The creative leadership guiding SANA Digital's vision, quality, and client partnerships.",
    [
      proseSection("Leadership", [
        "The creative leadership guiding SANA Digital's vision, quality, and client partnerships.",
        "Our leadership stays close to the work — because great design is personal.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Excellence", description: "Premium-quality design crafted with care, originality, and attention to every detail." },
        { title: "Client Partnership", description: "A collaborative relationship built on clear communication and shared creative goals." },
        { title: "Transparent Process", description: "Clear milestones, structured feedback rounds, and no surprises along the way." },
        { title: "Long-Term Value", description: "Design work and brand systems built to grow with your brand for years to come." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "project-lifecycle": hub(
    "project-lifecycle",
    "Process",
    "Project Lifecycle",
    "How a design project moves from first conversation to final delivery at SANA Digital.",
    [
      proseSection("Project Lifecycle", [
        "How a design project moves from first conversation to final delivery at SANA Digital.",
        "A clear, predictable lifecycle means you always know what happens next.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Discovery First", description: "Every project starts by understanding your brand, audience, and ambitions." },
        { title: "Collaborative Design", description: "You are involved at every stage with clear presentations and feedback rounds." },
        { title: "Structured Revisions", description: "Defined revision rounds ensure the final result matches your vision." },
        { title: "Production-Ready Delivery", description: "Organized, print-ready and digital files delivered in every format you need." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "delivery-process": hub(
    "delivery-process",
    "Process",
    "Delivery Process",
    "Organized, production-ready delivery in every format your brand needs.",
    [
      proseSection("Delivery Process", [
        "Organized, production-ready delivery in every format your brand needs.",
        "From print-ready files to digital exports and source assets — delivery is clean and complete.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Discovery First", description: "Every project starts by understanding your brand, audience, and ambitions." },
        { title: "Collaborative Design", description: "You are involved at every stage with clear presentations and feedback rounds." },
        { title: "Structured Revisions", description: "Defined revision rounds ensure the final result matches your vision." },
        { title: "Production-Ready Delivery", description: "Organized, print-ready and digital files delivered in every format you need." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "client-onboarding": hub(
    "client-onboarding",
    "Process",
    "Client Onboarding",
    "A smooth, welcoming start for every new SANA Digital partnership.",
    [
      proseSection("Client Onboarding", [
        "A smooth, welcoming start for every new SANA Digital partnership.",
        "We handle the logistics so you can focus on the exciting part — the creative work.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Discovery First", description: "Every project starts by understanding your brand, audience, and ambitions." },
        { title: "Collaborative Design", description: "You are involved at every stage with clear presentations and feedback rounds." },
        { title: "Structured Revisions", description: "Defined revision rounds ensure the final result matches your vision." },
        { title: "Production-Ready Delivery", description: "Organized, print-ready and digital files delivered in every format you need." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "industries-served": hub(
    "industries-served",
    "Services",
    "Industries We Design For",
    "Design expertise for food and beverage, fashion, technology, hospitality, real estate, and beyond.",
    [
      proseSection("Industries We Design For", [
        "Design expertise for food and beverage, fashion, technology, hospitality, real estate, and beyond.",
        "Whatever your industry, we take the time to understand your audience and speak their visual language.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Tailored Design", description: "Every deliverable is custom-crafted for your brand — never generic templates." },
        { title: "Brand Consistency", description: "Cohesive visual communication across every channel and touchpoint." },
        { title: "Multi-Channel Expertise", description: "Print, social, packaging, and digital design from a single creative partner." },
        { title: "Measurable Impact", description: "Design created to capture attention, build trust, and drive action." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "technology-stack": hub(
    "technology-stack",
    "Tools",
    "Design Tools & Software",
    "The professional creative software behind every SANA Digital deliverable.",
    [
      proseSection("Design Tools & Software", [
        "The professional creative software behind every SANA Digital deliverable.",
        "From Figma to the Adobe Creative Suite, we use industry-standard tools to deliver premium quality.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Industry-Standard Tools", description: "We work with the world's leading design software and platforms." },
        { title: "Efficient Workflows", description: "Streamlined creative processes that respect your time." },
        { title: "Design Systems", description: "Reusable component libraries and guidelines for scalable brands." },
        { title: "Collaboration", description: "Modern tools that make working together effortless." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "technology-partners": hub(
    "technology-partners",
    "Tools",
    "Creative Tools & Partners",
    "The platforms, tools, and partners that power our creative workflow.",
    [
      proseSection("Creative Tools & Partners", [
        "The platforms, tools, and partners that power our creative workflow.",
        "Strong creative partnerships help us deliver better work, faster.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Industry-Standard Tools", description: "We work with the world's leading design software and platforms." },
        { title: "Efficient Workflows", description: "Streamlined creative processes that respect your time." },
        { title: "Design Systems", description: "Reusable component libraries and guidelines for scalable brands." },
        { title: "Collaboration", description: "Modern tools that make working together effortless." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "help-center": hub(
    "help-center",
    "Support",
    "Help Center",
    "Answers, guidance, and support for every question about working with SANA Digital.",
    [
      proseSection("Help Center", [
        "Answers, guidance, and support for every question about working with SANA Digital.",
        "Find quick answers or reach our team directly — we are here to help.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Fast Response", description: "We respond to every inquiry within 24 business hours." },
        { title: "Dedicated Support", description: "Direct access to the creative team handling your project." },
        { title: "Client Portal", description: "Track progress, access files, and manage invoices in one place." },
        { title: "Clear Communication", description: "Transparent updates at every step of the design process." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "trust-center": hub(
    "trust-center",
    "Legal & Trust",
    "Trust Center",
    "How SANA Digital protects your brand assets, files, and personal information.",
    [
      proseSection("Trust Center", [
        "How SANA Digital protects your brand assets, files, and personal information.",
        "Trust is the foundation of every creative partnership.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Confidentiality", description: "Your brand assets and project details are always handled in strict confidence." },
        { title: "Secure Handling", description: "Files and data are stored and transferred securely." },
        { title: "Clear Agreements", description: "Straightforward terms that protect both sides of the partnership." },
        { title: "GDPR Alignment", description: "Data handling practices aligned with GDPR requirements." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "payment-security": hub(
    "payment-security",
    "Legal & Trust",
    "Secure Payments",
    "Safe, transparent payment processes for every SANA Digital project.",
    [
      proseSection("Secure Payments", [
        "Safe, transparent payment processes for every SANA Digital project.",
        "Your payments and billing information are handled with care and clarity.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Confidentiality", description: "Your brand assets and project details are always handled in strict confidence." },
        { title: "Secure Handling", description: "Files and data are stored and transferred securely." },
        { title: "Clear Agreements", description: "Straightforward terms that protect both sides of the partnership." },
        { title: "GDPR Alignment", description: "Data handling practices aligned with GDPR requirements." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "compliance": hub(
    "compliance",
    "Legal & Trust",
    "Compliance & Accessibility",
    "Our commitment to legal compliance, accessibility, and responsible design practices.",
    [
      proseSection("Compliance & Accessibility", [
        "Our commitment to legal compliance, accessibility, and responsible design practices.",
        "We design with everyone in mind and operate with integrity.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Confidentiality", description: "Your brand assets and project details are always handled in strict confidence." },
        { title: "Secure Handling", description: "Files and data are stored and transferred securely." },
        { title: "Clear Agreements", description: "Straightforward terms that protect both sides of the partnership." },
        { title: "GDPR Alignment", description: "Data handling practices aligned with GDPR requirements." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "vendor-information": hub(
    "vendor-information",
    "Legal & Trust",
    "Vendor Information",
    "Business and vendor information for organizations working with SANA Digital.",
    [
      proseSection("Vendor Information", [
        "Business and vendor information for organizations working with SANA Digital.",
        "Everything procurement and vendor teams need to work with us smoothly.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Confidentiality", description: "Your brand assets and project details are always handled in strict confidence." },
        { title: "Secure Handling", description: "Files and data are stored and transferred securely." },
        { title: "Clear Agreements", description: "Straightforward terms that protect both sides of the partnership." },
        { title: "GDPR Alignment", description: "Data handling practices aligned with GDPR requirements." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "legal-center": hub(
    "legal-center",
    "Legal & Trust",
    "Legal Center",
    "All legal documents and policies for SANA Digital in one clear place.",
    [
      proseSection("Legal Center", [
        "All legal documents and policies for SANA Digital in one clear place.",
        "Straightforward terms and policies that make working together simple.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Confidentiality", description: "Your brand assets and project details are always handled in strict confidence." },
        { title: "Secure Handling", description: "Files and data are stored and transferred securely." },
        { title: "Clear Agreements", description: "Straightforward terms that protect both sides of the partnership." },
        { title: "GDPR Alignment", description: "Data handling practices aligned with GDPR requirements." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "system-status": hub(
    "system-status",
    "Support",
    "System Status",
    "Live availability of the SANA Digital client portal and online services.",
    [
      proseSection("System Status", [
        "Live availability of the SANA Digital client portal and online services.",
        "Transparency about the tools you rely on to collaborate with us.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Fast Response", description: "We respond to every inquiry within 24 business hours." },
        { title: "Dedicated Support", description: "Direct access to the creative team handling your project." },
        { title: "Client Portal", description: "Track progress, access files, and manage invoices in one place." },
        { title: "Clear Communication", description: "Transparent updates at every step of the design process." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "release-notes": hub(
    "release-notes",
    "Updates",
    "Release Notes",
    "The latest improvements to our services, portal, and client experience.",
    [
      proseSection("Release Notes", [
        "The latest improvements to our services, portal, and client experience.",
        "We continuously refine how we work and how we support our clients.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "What's New", description: "The latest improvements to our services and client experience." },
        { title: "Improvements", description: "Ongoing refinements to make working with us even smoother." },
        { title: "Fixes", description: "Continuous maintenance of our portal and communication channels." },
        { title: "Roadmap", description: "A look at what is coming next from SANA Digital." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "changelog": hub(
    "changelog",
    "Updates",
    "Changelog",
    "A running record of updates and improvements at SANA Digital.",
    [
      proseSection("Changelog", [
        "A running record of updates and improvements at SANA Digital.",
        "Small, constant improvements add up to a better experience for every client.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "What's New", description: "The latest improvements to our services and client experience." },
        { title: "Improvements", description: "Ongoing refinements to make working with us even smoother." },
        { title: "Fixes", description: "Continuous maintenance of our portal and communication channels." },
        { title: "Roadmap", description: "A look at what is coming next from SANA Digital." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "partnerships": hub(
    "partnerships",
    "Company",
    "Partnerships",
    "Creative partnerships with agencies, consultants, printers, and brands.",
    [
      proseSection("Partnerships", [
        "Creative partnerships with agencies, consultants, printers, and brands.",
        "We grow through collaboration — and we love meeting partners who share our standards.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Excellence", description: "Premium-quality design crafted with care, originality, and attention to every detail." },
        { title: "Client Partnership", description: "A collaborative relationship built on clear communication and shared creative goals." },
        { title: "Transparent Process", description: "Clear milestones, structured feedback rounds, and no surprises along the way." },
        { title: "Long-Term Value", description: "Design work and brand systems built to grow with your brand for years to come." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "open-positions": hub(
    "open-positions",
    "Careers",
    "Open Positions",
    "[PLACEHOLDER] Current openings at SANA Digital — replace with real positions when hiring.",
    [
      proseSection("Open Positions", [
        "[PLACEHOLDER] Current openings at SANA Digital — replace with real positions when hiring.",
        "We are always interested in meeting talented designers who care about craft.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Creative Culture", description: "A studio environment that values originality, craft, and collaboration." },
        { title: "Flexible Work", description: "Remote-friendly opportunities with a focus on great outcomes." },
        { title: "Growth Opportunities", description: "Space to develop your craft and grow with the studio." },
        { title: "Design Community", description: "Work alongside passionate designers across many disciplines." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "investors": hub(
    "investors",
    "Company",
    "Business Information",
    "Business information about SANA Digital for partners and stakeholders.",
    [
      proseSection("Business Information", [
        "Business information about SANA Digital for partners and stakeholders.",
        "A focused, independent creative studio with sustainable growth at its core.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Excellence", description: "Premium-quality design crafted with care, originality, and attention to every detail." },
        { title: "Client Partnership", description: "A collaborative relationship built on clear communication and shared creative goals." },
        { title: "Transparent Process", description: "Clear milestones, structured feedback rounds, and no surprises along the way." },
        { title: "Long-Term Value", description: "Design work and brand systems built to grow with your brand for years to come." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "press": hub(
    "press",
    "Press",
    "Press & Media",
    "News, coverage, and media resources about SANA Digital.",
    [
      proseSection("Press & Media", [
        "News, coverage, and media resources about SANA Digital.",
        "For interviews, comments, and editorial requests, our team is happy to help.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Press Inquiries", description: "Journalists and editors are welcome to contact us for comments and interviews." },
        { title: "Brand Assets", description: "Official logos and brand resources available for editorial use." },
        { title: "Studio Story", description: "Learn about SANA Digital's mission, work, and creative philosophy." },
        { title: "Contact PR", description: "Reach our team at sana.imtiaz.2006@gmail.com for media requests." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "media-kit": hub(
    "media-kit",
    "Press",
    "Media Kit",
    "Official logos, brand resources, and studio information for editorial use.",
    [
      proseSection("Media Kit", [
        "Official logos, brand resources, and studio information for editorial use.",
        "Everything media professionals need to represent SANA Digital accurately.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Press Inquiries", description: "Journalists and editors are welcome to contact us for comments and interviews." },
        { title: "Brand Assets", description: "Official logos and brand resources available for editorial use." },
        { title: "Studio Story", description: "Learn about SANA Digital's mission, work, and creative philosophy." },
        { title: "Contact PR", description: "Reach our team at sana.imtiaz.2006@gmail.com for media requests." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "awards": hub(
    "awards",
    "Company",
    "Awards & Recognition",
    "[PLACEHOLDER] Awards and recognitions — replace with verified SANA Digital awards before publishing.",
    [
      proseSection("Awards & Recognition", [
        "[PLACEHOLDER] Awards and recognitions — replace with verified SANA Digital awards before publishing.",
        "We let our work speak first — recognition is the reward, not the goal.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Excellence", description: "Premium-quality design crafted with care, originality, and attention to every detail." },
        { title: "Client Partnership", description: "A collaborative relationship built on clear communication and shared creative goals." },
        { title: "Transparent Process", description: "Clear milestones, structured feedback rounds, and no surprises along the way." },
        { title: "Long-Term Value", description: "Design work and brand systems built to grow with your brand for years to come." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  ...enterprisePages,
};

export function getMarketingPage(slug: string): MarketingPageConfig | undefined {
  return marketingPages[slug];
}
