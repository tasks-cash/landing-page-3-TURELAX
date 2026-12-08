/** Enterprise & extended marketing page configs — merged into marketing-pages.ts */

import { techCategories } from "./company";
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

export const enterprisePages: Record<string, MarketingPageConfig> = {
  "company-structure": hub(
    "company-structure",
    "Company",
    "Company Structure",
    "How SANA Digital is organized to deliver premium creative work with care and consistency.",
    [
      proseSection("Company Structure", [
        "How SANA Digital is organized to deliver premium creative work with care and consistency.",
        "A focused studio structure keeps quality high and communication direct.",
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
  "meet-the-team": hub(
    "meet-the-team",
    "Company",
    "Meet the Team",
    "The designers and creative specialists behind SANA Digital's work.",
    [
      proseSection("Meet the Team", [
        "The designers and creative specialists behind SANA Digital's work.",
        "A small, dedicated team means your project always gets senior attention.",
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
  "workflow": hub(
    "workflow",
    "Process",
    "How We Work",
    "The collaborative workflow behind every SANA Digital project.",
    [
      proseSection("How We Work", [
        "The collaborative workflow behind every SANA Digital project.",
        "Clear stages, honest communication, and room for great ideas to emerge.",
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
  "integrations": hub(
    "integrations",
    "Tools",
    "Tools We Work With",
    "The design platforms and creative software we use every day.",
    [
      proseSection("Tools We Work With", [
        "The design platforms and creative software we use every day.",
        "Industry-standard tools, used expertly, for consistently premium results.",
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
  "api": hub(
    "api",
    "Collaboration",
    "Design Handoff & Delivery",
    "Clean, organized design handoff for development teams and internal stakeholders.",
    [
      proseSection("Design Handoff & Delivery", [
        "Clean, organized design handoff for development teams and internal stakeholders.",
        "We deliver structured files, specs, and design systems that make implementation effortless. SANA Digital provides design only — no programming services.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Clean Handoff", description: "Organized, developer-friendly design files with clear documentation." },
        { title: "Organized Files", description: "Layered, named, and structured source files in Figma and Adobe formats." },
        { title: "Design Systems", description: "Reusable components and tokens that keep implementation consistent." },
        { title: "Clear Documentation", description: "Specs, assets, and guidelines that make implementation effortless." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "developer-center": hub(
    "developer-center",
    "Collaboration",
    "Design Handoff Center",
    "Resources for teams implementing SANA Digital designs — specs, assets, and guidelines.",
    [
      proseSection("Design Handoff Center", [
        "Resources for teams implementing SANA Digital designs — specs, assets, and guidelines.",
        "Everything your technical team needs to bring our designs to life accurately.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Clean Handoff", description: "Organized, developer-friendly design files with clear documentation." },
        { title: "Organized Files", description: "Layered, named, and structured source files in Figma and Adobe formats." },
        { title: "Design Systems", description: "Reusable components and tokens that keep implementation consistent." },
        { title: "Clear Documentation", description: "Specs, assets, and guidelines that make implementation effortless." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "webhooks": hub(
    "webhooks",
    "Collaboration",
    "Collaboration & Notifications",
    "Stay in the loop with project updates, notifications, and shared communication channels.",
    [
      proseSection("Collaboration & Notifications", [
        "Stay in the loop with project updates, notifications, and shared communication channels.",
        "We keep communication simple, timely, and transparent throughout every project.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Clean Handoff", description: "Organized, developer-friendly design files with clear documentation." },
        { title: "Organized Files", description: "Layered, named, and structured source files in Figma and Adobe formats." },
        { title: "Design Systems", description: "Reusable components and tokens that keep implementation consistent." },
        { title: "Clear Documentation", description: "Specs, assets, and guidelines that make implementation effortless." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "sdk": hub(
    "sdk",
    "Resources",
    "Design Resources & Downloads",
    "Downloadable design resources, guides, and brand templates from SANA Digital.",
    [
      proseSection("Design Resources & Downloads", [
        "Downloadable design resources, guides, and brand templates from SANA Digital.",
        "Practical creative resources to help your brand look its best.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Practical Guides", description: "Actionable insights for planning and running design projects." },
        { title: "Templates & Tools", description: "Helpful resources to make your brand work easier." },
        { title: "Checklists", description: "Step-by-step lists that keep projects organized and on track." },
        { title: "Inspiration", description: "Trends, ideas, and references to spark your next project." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "success-stories": hub(
    "success-stories",
    "Work",
    "Success Stories",
    "[PLACEHOLDER] Design success stories — replace with verified SANA Digital case studies.",
    [
      proseSection("Success Stories", [
        "[PLACEHOLDER] Design success stories — replace with verified SANA Digital case studies.",
        "Real results tell the story of great design better than any promise.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Portfolio", description: "A curated selection of design work across every discipline." },
        { title: "Case Studies", description: "Detailed stories showing the challenge, approach, and outcome." },
        { title: "Client Feedback", description: "What brands say about working with SANA Digital." },
        { title: "Results", description: "Design that makes a tangible difference for the brands we work with." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "testimonials": hub(
    "testimonials",
    "Work",
    "Testimonials",
    "[PLACEHOLDER] Client testimonials — replace with verified quotes from SANA Digital clients.",
    [
      proseSection("Testimonials", [
        "[PLACEHOLDER] Client testimonials — replace with verified quotes from SANA Digital clients.",
        "Our favorite feedback is the kind that comes back as a long-term partnership.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Portfolio", description: "A curated selection of design work across every discipline." },
        { title: "Case Studies", description: "Detailed stories showing the challenge, approach, and outcome." },
        { title: "Client Feedback", description: "What brands say about working with SANA Digital." },
        { title: "Results", description: "Design that makes a tangible difference for the brands we work with." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "our-clients": hub(
    "our-clients",
    "Work",
    "Our Clients",
    "[PLACEHOLDER] Client showcase — replace with verified SANA Digital client logos and names.",
    [
      proseSection("Our Clients", [
        "[PLACEHOLDER] Client showcase — replace with verified SANA Digital client logos and names.",
        "From startups to established brands, we design for organizations that care about quality.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Portfolio", description: "A curated selection of design work across every discipline." },
        { title: "Case Studies", description: "Detailed stories showing the challenge, approach, and outcome." },
        { title: "Client Feedback", description: "What brands say about working with SANA Digital." },
        { title: "Results", description: "Design that makes a tangible difference for the brands we work with." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "trusted-by": hub(
    "trusted-by",
    "Work",
    "Trusted By",
    "[PLACEHOLDER] Trust showcase — replace with verified client and partner names.",
    [
      proseSection("Trusted By", [
        "[PLACEHOLDER] Trust showcase — replace with verified client and partner names.",
        "Trust is earned one project at a time.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Design Portfolio", description: "A curated selection of design work across every discipline." },
        { title: "Case Studies", description: "Detailed stories showing the challenge, approach, and outcome." },
        { title: "Client Feedback", description: "What brands say about working with SANA Digital." },
        { title: "Results", description: "Design that makes a tangible difference for the brands we work with." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "book-consultation": hub(
    "book-consultation",
    "Sales",
    "Book a Consultation",
    "Schedule a free design consultation to discuss your brand, goals, and project.",
    [
      proseSection("Book a Consultation", [
        "Schedule a free design consultation to discuss your brand, goals, and project.",
        "A relaxed conversation about what great design could do for your brand.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Free Initial Consultation", description: "Tell us about your brand and goals in a relaxed, no-obligation conversation." },
        { title: "Tailored Proposals", description: "Clear, detailed proposals scoped to your exact needs and ambitions." },
        { title: "Clear Pricing", description: "Transparent, milestone-based pricing with no hidden fees." },
        { title: "Fast Turnaround", description: "Responsive communication and reliable delivery timelines." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Request a Quote", description: "Receive a tailored proposal for your design project.", href: "/request-quote" },
          { title: "Book a Consultation", description: "Schedule a free conversation about your brand and goals.", href: "/book-consultation" },
          { title: "View Pricing", description: "Transparent design packages for projects of every size.", href: "/pricing" },
      ]),
    ],
  ),
  "schedule-call": hub(
    "schedule-call",
    "Sales",
    "Schedule a Call",
    "Pick a time to speak directly with the SANA Digital creative team.",
    [
      proseSection("Schedule a Call", [
        "Pick a time to speak directly with the SANA Digital creative team.",
        "Sometimes a five-minute call is all it takes to see the path forward.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Free Initial Consultation", description: "Tell us about your brand and goals in a relaxed, no-obligation conversation." },
        { title: "Tailored Proposals", description: "Clear, detailed proposals scoped to your exact needs and ambitions." },
        { title: "Clear Pricing", description: "Transparent, milestone-based pricing with no hidden fees." },
        { title: "Fast Turnaround", description: "Responsive communication and reliable delivery timelines." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Request a Quote", description: "Receive a tailored proposal for your design project.", href: "/request-quote" },
          { title: "Book a Consultation", description: "Schedule a free conversation about your brand and goals.", href: "/book-consultation" },
          { title: "View Pricing", description: "Transparent design packages for projects of every size.", href: "/pricing" },
      ]),
    ],
  ),
  "free-audit": hub(
    "free-audit",
    "Sales",
    "Free Brand Audit",
    "A complimentary review of your brand's visual presence and design opportunities.",
    [
      proseSection("Free Brand Audit", [
        "A complimentary review of your brand's visual presence and design opportunities.",
        "Honest, actionable feedback on where your brand's design could work harder.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Free Initial Consultation", description: "Tell us about your brand and goals in a relaxed, no-obligation conversation." },
        { title: "Tailored Proposals", description: "Clear, detailed proposals scoped to your exact needs and ambitions." },
        { title: "Clear Pricing", description: "Transparent, milestone-based pricing with no hidden fees." },
        { title: "Fast Turnaround", description: "Responsive communication and reliable delivery timelines." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Request a Quote", description: "Receive a tailored proposal for your design project.", href: "/request-quote" },
          { title: "Book a Consultation", description: "Schedule a free conversation about your brand and goals.", href: "/book-consultation" },
          { title: "View Pricing", description: "Transparent design packages for projects of every size.", href: "/pricing" },
      ]),
    ],
  ),
  "free-strategy-session": hub(
    "free-strategy-session",
    "Sales",
    "Free Design Strategy Session",
    "A complimentary strategy session to shape the creative direction of your project.",
    [
      proseSection("Free Design Strategy Session", [
        "A complimentary strategy session to shape the creative direction of your project.",
        "Walk away with clarity and ideas — no strings attached.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Free Initial Consultation", description: "Tell us about your brand and goals in a relaxed, no-obligation conversation." },
        { title: "Tailored Proposals", description: "Clear, detailed proposals scoped to your exact needs and ambitions." },
        { title: "Clear Pricing", description: "Transparent, milestone-based pricing with no hidden fees." },
        { title: "Fast Turnaround", description: "Responsive communication and reliable delivery timelines." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Request a Quote", description: "Receive a tailored proposal for your design project.", href: "/request-quote" },
          { title: "Book a Consultation", description: "Schedule a free conversation about your brand and goals.", href: "/book-consultation" },
          { title: "View Pricing", description: "Transparent design packages for projects of every size.", href: "/pricing" },
      ]),
    ],
  ),
  "website-review": hub(
    "website-review",
    "Sales",
    "Website Design Review",
    "A professional design review of your website's visual presentation and usability.",
    [
      proseSection("Website Design Review", [
        "A professional design review of your website's visual presentation and usability.",
        "Constructive, specific feedback you can act on immediately.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Free Initial Consultation", description: "Tell us about your brand and goals in a relaxed, no-obligation conversation." },
        { title: "Tailored Proposals", description: "Clear, detailed proposals scoped to your exact needs and ambitions." },
        { title: "Clear Pricing", description: "Transparent, milestone-based pricing with no hidden fees." },
        { title: "Fast Turnaround", description: "Responsive communication and reliable delivery timelines." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Request a Quote", description: "Receive a tailored proposal for your design project.", href: "/request-quote" },
          { title: "Book a Consultation", description: "Schedule a free conversation about your brand and goals.", href: "/book-consultation" },
          { title: "View Pricing", description: "Transparent design packages for projects of every size.", href: "/pricing" },
      ]),
    ],
  ),
  "support-center": hub(
    "support-center",
    "Support",
    "Support Center",
    "Help, guidance, and direct support for every SANA Digital client.",
    [
      proseSection("Support Center", [
        "Help, guidance, and direct support for every SANA Digital client.",
        "Questions answered, issues resolved, and always a human on the other side.",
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
  "billing-center": hub(
    "billing-center",
    "Support",
    "Billing Center",
    "Invoices, payments, and billing information in one clear place.",
    [
      proseSection("Billing Center", [
        "Invoices, payments, and billing information in one clear place.",
        "Transparent billing so the focus stays on the creative work.",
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
  "internships": hub(
    "internships",
    "Careers",
    "Internships",
    "[PLACEHOLDER] Internship opportunities at SANA Digital — replace with real programs.",
    [
      proseSection("Internships", [
        "[PLACEHOLDER] Internship opportunities at SANA Digital — replace with real programs.",
        "We love helping the next generation of designers grow their craft.",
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
  "freelancers": hub(
    "freelancers",
    "Careers",
    "Freelance Collaborations",
    "Join our creative network of freelance designers and specialists.",
    [
      proseSection("Freelance Collaborations", [
        "Join our creative network of freelance designers and specialists.",
        "Great work comes from great collaborators — we are always meeting new talent.",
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
  "join-us": hub(
    "join-us",
    "Careers",
    "Join Us",
    "Build your design career at SANA Digital — Athens-based, remote-friendly.",
    [
      proseSection("Join Us", [
        "Build your design career at SANA Digital — Athens-based, remote-friendly.",
        "If you care deeply about craft, we would love to meet you.",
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
  "press-kit": hub(
    "press-kit",
    "Press",
    "Press Kit",
    "Downloadable press resources and studio information for media professionals.",
    [
      proseSection("Press Kit", [
        "Downloadable press resources and studio information for media professionals.",
        "Accurate, up-to-date resources for representing SANA Digital in the press.",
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
  "newsroom": hub(
    "newsroom",
    "Press",
    "Newsroom",
    "The latest news and announcements from SANA Digital.",
    [
      proseSection("Newsroom", [
        "The latest news and announcements from SANA Digital.",
        "Studio updates, new offerings, and creative milestones.",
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
  "media": hub(
    "media",
    "Press",
    "Media",
    "Media coverage and editorial features about SANA Digital.",
    [
      proseSection("Media", [
        "Media coverage and editorial features about SANA Digital.",
        "We are always happy to share our perspective on design and branding.",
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
  "brand-assets": hub(
    "brand-assets",
    "Press",
    "Brand Assets",
    "Official SANA Digital logos and brand resources for approved use.",
    [
      proseSection("Brand Assets", [
        "Official SANA Digital logos and brand resources for approved use.",
        "Consistent brand representation matters — these assets help get it right.",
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
  "ai-solutions": hub(
    "ai-solutions",
    "Creative Tech",
    "AI-Enhanced Design",
    "How SANA Digital uses modern creative technology to design smarter and faster.",
    [
      proseSection("AI-Enhanced Design", [
        "How SANA Digital uses modern creative technology to design smarter and faster.",
        "Technology supports our craft — creative direction always stays human.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Modern Creative Tools", description: "We use the latest design technology to work faster and smarter." },
        { title: "Human-Led Design", description: "Technology supports our craft — creative direction always stays human." },
        { title: "Efficiency & Craft", description: "Smarter workflows mean more time for the details that matter." },
        { title: "Responsible Use", description: "We use modern tools thoughtfully, protecting your brand's uniqueness." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "ai-agents": hub(
    "ai-agents",
    "Creative Tech",
    "Smart Creative Tools",
    "The intelligent design tools that help our team work more efficiently.",
    [
      proseSection("Smart Creative Tools", [
        "The intelligent design tools that help our team work more efficiently.",
        "We adopt modern tools thoughtfully, always protecting your brand's uniqueness.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Modern Creative Tools", description: "We use the latest design technology to work faster and smarter." },
        { title: "Human-Led Design", description: "Technology supports our craft — creative direction always stays human." },
        { title: "Efficiency & Craft", description: "Smarter workflows mean more time for the details that matter." },
        { title: "Responsible Use", description: "We use modern tools thoughtfully, protecting your brand's uniqueness." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "ai-automation": hub(
    "ai-automation",
    "Creative Tech",
    "Design Workflow Automation",
    "Automation that removes busywork so our designers can focus on craft.",
    [
      proseSection("Design Workflow Automation", [
        "Automation that removes busywork so our designers can focus on craft.",
        "Faster production, more time for the ideas and details that matter.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Modern Creative Tools", description: "We use the latest design technology to work faster and smarter." },
        { title: "Human-Led Design", description: "Technology supports our craft — creative direction always stays human." },
        { title: "Efficiency & Craft", description: "Smarter workflows mean more time for the details that matter." },
        { title: "Responsible Use", description: "We use modern tools thoughtfully, protecting your brand's uniqueness." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "chatbot-solutions": hub(
    "chatbot-solutions",
    "Services",
    "Conversational Interface Design",
    "UI/UX design for chatbots and conversational experiences — design only.",
    [
      proseSection("Conversational Interface Design", [
        "UI/UX design for chatbots and conversational experiences — design only.",
        "We design conversation flows and interfaces that feel helpful and human.",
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
  "machine-learning": hub(
    "machine-learning",
    "Creative Tech",
    "Data-Informed Design",
    "How audience data and insights inform stronger, more effective design decisions.",
    [
      proseSection("Data-Informed Design", [
        "How audience data and insights inform stronger, more effective design decisions.",
        "Great design is creative instinct sharpened by understanding.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Modern Creative Tools", description: "We use the latest design technology to work faster and smarter." },
        { title: "Human-Led Design", description: "Technology supports our craft — creative direction always stays human." },
        { title: "Efficiency & Craft", description: "Smarter workflows mean more time for the details that matter." },
        { title: "Responsible Use", description: "We use modern tools thoughtfully, protecting your brand's uniqueness." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "ai-consulting": hub(
    "ai-consulting",
    "Services",
    "Creative Consulting",
    "Strategic creative guidance for brands planning their visual future.",
    [
      proseSection("Creative Consulting", [
        "Strategic creative guidance for brands planning their visual future.",
        "Sometimes the most valuable deliverable is clarity about what to do next.",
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
  "enterprise": hub(
    "enterprise",
    "Services",
    "SANA Digital for Enterprise",
    "Design partnership for enterprise brands and in-house marketing teams.",
    [
      proseSection("SANA Digital for Enterprise", [
        "Design partnership for enterprise brands and in-house marketing teams.",
        "Enterprise-scale brand consistency with the care of a dedicated studio.",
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
  "enterprise-solutions": hub(
    "enterprise-solutions",
    "Services",
    "Design for Enterprise Brands",
    "Complete design solutions for enterprise marketing and brand teams.",
    [
      proseSection("Design for Enterprise Brands", [
        "Complete design solutions for enterprise marketing and brand teams.",
        "From brand systems to campaign design — a reliable creative extension of your team.",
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
  "enterprise-support": hub(
    "enterprise-support",
    "Services",
    "Enterprise Design Support",
    "Priority creative support and dedicated service for enterprise clients.",
    [
      proseSection("Enterprise Design Support", [
        "Priority creative support and dedicated service for enterprise clients.",
        "When your brand moves fast, your design partner should too.",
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
  "enterprise-consulting": hub(
    "enterprise-consulting",
    "Services",
    "Enterprise Creative Consulting",
    "Creative strategy and consulting for enterprise brand and marketing leaders.",
    [
      proseSection("Enterprise Creative Consulting", [
        "Creative strategy and consulting for enterprise brand and marketing leaders.",
        "Senior creative guidance for complex brand challenges.",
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
  "digital-transformation": hub(
    "digital-transformation",
    "Services",
    "Brand Transformation",
    "Visual transformation for brands evolving, repositioning, or growing.",
    [
      proseSection("Brand Transformation", [
        "Visual transformation for brands evolving, repositioning, or growing.",
        "Change is hard — thoughtful design makes it feel like a fresh start.",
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
  "business-automation": hub(
    "business-automation",
    "Services",
    "Marketing Design at Scale",
    "Design systems and templates that help marketing teams produce faster.",
    [
      proseSection("Marketing Design at Scale", [
        "Design systems and templates that help marketing teams produce faster.",
        "Consistent brand design without bottlenecks — built for busy teams.",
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
  "downloads": hub(
    "downloads",
    "Resources",
    "Downloads",
    "Design resources, guides, and templates available for download.",
    [
      proseSection("Downloads", [
        "Design resources, guides, and templates available for download.",
        "Practical assets to help your brand look consistently excellent.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Practical Guides", description: "Actionable insights for planning and running design projects." },
        { title: "Templates & Tools", description: "Helpful resources to make your brand work easier." },
        { title: "Checklists", description: "Step-by-step lists that keep projects organized and on track." },
        { title: "Inspiration", description: "Trends, ideas, and references to spark your next project." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "templates": hub(
    "templates",
    "Resources",
    "Design Templates",
    "Professionally designed templates for social media, presentations, and print.",
    [
      proseSection("Design Templates", [
        "Professionally designed templates for social media, presentations, and print.",
        "A polished starting point whenever speed matters.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Practical Guides", description: "Actionable insights for planning and running design projects." },
        { title: "Templates & Tools", description: "Helpful resources to make your brand work easier." },
        { title: "Checklists", description: "Step-by-step lists that keep projects organized and on track." },
        { title: "Inspiration", description: "Trends, ideas, and references to spark your next project." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "guides": hub(
    "guides",
    "Resources",
    "Guides",
    "In-depth guides on branding, design process, and visual communication.",
    [
      proseSection("Guides", [
        "In-depth guides on branding, design process, and visual communication.",
        "Written by designers, for anyone who cares about how their brand looks.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Practical Guides", description: "Actionable insights for planning and running design projects." },
        { title: "Templates & Tools", description: "Helpful resources to make your brand work easier." },
        { title: "Checklists", description: "Step-by-step lists that keep projects organized and on track." },
        { title: "Inspiration", description: "Trends, ideas, and references to spark your next project." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "ebooks": hub(
    "ebooks",
    "Resources",
    "Ebooks",
    "Long-form reads on brand building, design strategy, and creative craft.",
    [
      proseSection("Ebooks", [
        "Long-form reads on brand building, design strategy, and creative craft.",
        "Deep dives for ambitious brands and curious marketers.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Practical Guides", description: "Actionable insights for planning and running design projects." },
        { title: "Templates & Tools", description: "Helpful resources to make your brand work easier." },
        { title: "Checklists", description: "Step-by-step lists that keep projects organized and on track." },
        { title: "Inspiration", description: "Trends, ideas, and references to spark your next project." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "checklists": hub(
    "checklists",
    "Resources",
    "Checklists",
    "Actionable checklists to keep your design and branding projects on track.",
    [
      proseSection("Checklists", [
        "Actionable checklists to keep your design and branding projects on track.",
        "Simple tools that make ambitious projects manageable.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Practical Guides", description: "Actionable insights for planning and running design projects." },
        { title: "Templates & Tools", description: "Helpful resources to make your brand work easier." },
        { title: "Checklists", description: "Step-by-step lists that keep projects organized and on track." },
        { title: "Inspiration", description: "Trends, ideas, and references to spark your next project." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
  "whitepapers": hub(
    "whitepapers",
    "Resources",
    "Whitepapers",
    "Research-backed perspectives on branding, design trends, and visual communication.",
    [
      proseSection("Whitepapers", [
        "Research-backed perspectives on branding, design trends, and visual communication.",
        "Data and ideas for brand and marketing decision-makers.",
        "SANA Digital combines creative expertise with a clear, collaborative process. To discuss your project, contact us for a free consultation.",
      ], { label: "Overview" }),
      cardsSection("What Working With Us Looks Like", [
        { title: "Practical Guides", description: "Actionable insights for planning and running design projects." },
        { title: "Templates & Tools", description: "Helpful resources to make your brand work easier." },
        { title: "Checklists", description: "Step-by-step lists that keep projects organized and on track." },
        { title: "Inspiration", description: "Trends, ideas, and references to spark your next project." },
      ], { label: "What to Expect", columns: 2 }),
      hubSection("Explore SANA Digital", [
          { title: "Explore Our Services", description: "Graphic design, branding, social media, packaging, and UI/UX design.", href: "/services" },
          { title: "View Our Work", description: "A curated portfolio of design projects and creative concepts.", href: "/portfolio" },
          { title: "Get in Touch", description: "Tell us about your project and receive a free consultation.", href: "/contact" },
      ]),
    ],
  ),
};

export type ReadyMadeProductType = "apps" | "saas" | "dashboards" | "crm" | "erp";

export const readyMadeProductMeta: Record<
  ReadyMadeProductType,
  { slug: string; title: string; description: string; label: string; categories: string[] }
> = {
  apps: {
    slug: "ready-made-apps",
    label: "UI/UX Design",
    title: "App UI/UX Design Packages",
    description: "Complete interface design packages for mobile and web applications — wireframes, UI, and prototypes.",
    categories: ["Mobile App UI", "Web App UI", "Onboarding Flows", "App Icon & Splash"],
  },
  saas: {
    slug: "ready-made-saas",
    label: "UI/UX Design",
    title: "SaaS UI/UX Design Packages",
    description: "Interface design for SaaS products — dashboards, onboarding, billing flows, and design systems.",
    categories: ["SaaS Dashboard", "Onboarding UX", "Billing & Plans", "Design Systems"],
  },
  dashboards: {
    slug: "ready-made-dashboards",
    label: "UI/UX Design",
    title: "Dashboard UI Design Packages",
    description: "Data-rich dashboard and admin interface design with clear visual hierarchy.",
    categories: ["Analytics UI", "Operations UI", "Finance UI", "Executive UI"],
  },
  crm: {
    slug: "ready-made-crm",
    label: "UI/UX Design",
    title: "CRM UI/UX Design Packages",
    description: "Interface design for CRM products — pipelines, contacts, reports, and automation screens.",
    categories: ["Sales CRM UI", "Real Estate CRM UI", "Agency CRM UI", "Support CRM UI"],
  },
  erp: {
    slug: "ready-made-erp",
    label: "UI/UX Design",
    title: "ERP UI/UX Design Packages",
    description: "Interface design for ERP modules — inventory, HR, finance, and operations screens.",
    categories: ["Inventory UI", "HR & Payroll UI", "Accounting UI", "Operations UI"],
  },
};

export const techStackPageSections = techCategories.map((cat) => ({
  title: cat.name,
  description: `Tools in our ${cat.name.toLowerCase()} collection.`,
  bullets: cat.items,
}));
