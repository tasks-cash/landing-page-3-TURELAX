export type FAQItem = { question: string; answer: string };
export type FAQCategory = { id: string; label: string; items: FAQItem[] };

export const faqCategories: FAQCategory[] = [
  {
    id: "general",
    label: "General Questions",
    items: [
      {
        question: "What is SANA Digital?",
        answer: "SANA Digital is a creative design studio based in Athens, Greece, specializing in graphic design, brand identity, social media design, marketing visuals, packaging, print, and UI/UX design for brands worldwide.",
      },
      {
        question: "Where is SANA Digital located?",
        answer: "Our studio is located at Orfeos 90, 11855 Athens, Greece. We work with clients locally and internationally.",
      },
      {
        question: "What services does SANA Digital offer?",
        answer: "We offer graphic design, brand identity design, social media design, marketing & advertising design, packaging & print design, creative design, and UI/UX design. See our Services page for the full overview.",
      },
      {
        question: "Who will I work with?",
        answer: "You work directly with Sana Imtiaz, founder and creative director of SANA Digital, supported by our creative team as your project requires.",
      },
      {
        question: "Do you work with clients outside Greece?",
        answer: "Yes. We work with clients across Europe and worldwide. Communication is handled smoothly over email, video calls, and our client portal.",
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    items: [
      {
        question: "What design services do you provide?",
        answer: "Graphic design, brand identity and logo design, social media design, marketing and advertising design, packaging and print design, creative design (illustration, photo editing, presentations, infographics), and UI/UX design.",
      },
      {
        question: "Do you offer logo design as a standalone service?",
        answer: "Yes. Logo design can be ordered standalone or as part of a complete brand identity package with guidelines, typography, and color systems.",
      },
      {
        question: "Do you design for print as well as digital?",
        answer: "Absolutely. We deliver print-ready CMYK files with correct bleeds and specs, plus web-optimized exports for every digital channel.",
      },
      {
        question: "Do you provide UI/UX design only, without development?",
        answer: "Yes. UI/UX design is one of our core services — website and app interfaces, wireframes, interactive prototypes, and Figma design systems. We design; we do not offer programming services.",
      },
    ],
  },
  {
    id: "design-process",
    label: "Design Process",
    items: [
      {
        question: "How does your design process work?",
        answer: "Every project follows five clear stages: Discovery, Concept, Design, Review, and Delivery. You are involved and informed at every step.",
      },
      {
        question: "How many revision rounds are included?",
        answer: "Every package includes structured revision rounds — typically two to three depending on the package — so the final result matches your vision.",
      },
      {
        question: "How long does a design project take?",
        answer: "Most projects are delivered within one to six weeks depending on scope. Brand identity projects typically take three to six weeks; social media and graphic design pieces are often delivered within days.",
      },
      {
        question: "What do you need from me to start?",
        answer: "Your goals, any existing brand assets, content for the design, and examples of styles you like. We guide you through the rest in discovery.",
      },
    ],
  },
  {
    id: "pricing",
    label: "Pricing",
    items: [
      {
        question: "How much do design services cost?",
        answer: "Every project is scoped individually. Our packages start from €290 for single pieces and €1,290 for complete brand identity work. Request a quote for a precise proposal.",
      },
      {
        question: "Can I request a custom quote?",
        answer: "Yes. Use our Request Quote form or email sana.imtiaz.2006@gmail.com. We respond within 24 business hours with a tailored estimate.",
      },
      {
        question: "Do you offer ongoing design support?",
        answer: "Yes. Monthly design retainers are available for brands that need continuous social media, marketing, and campaign design.",
      },
    ],
  },
  {
    id: "payments",
    label: "Payments",
    items: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept bank transfer, Payoneer Payment Request, Stripe card payment, and other methods agreed before project start.",
      },
      {
        question: "Do you require upfront payment?",
        answer: "Most projects begin with a deposit after quote approval. Remaining payments are tied to milestones defined in your invoice.",
      },
      {
        question: "Do you provide invoices?",
        answer: "Yes. Every payment milestone includes a professional invoice accessible in your client dashboard and sent to your registered email.",
      },
      {
        question: "Can I pay in milestones?",
        answer: "Yes. Milestone billing is standard — deposit, progress payments at defined deliverables, and final payment upon completion.",
      },
    ],
  },
  {
    id: "client-dashboard",
    label: "Client Dashboard",
    items: [
      {
        question: "Do I get access to a client portal?",
        answer: "Yes. Your client dashboard gives you real-time visibility into project progress, files, invoices, messages, and support requests.",
      },
      {
        question: "Where do I find my delivered files?",
        answer: "All final deliverables are uploaded to your client dashboard, organized and ready to download in every agreed format.",
      },
      {
        question: "How do I track my project's progress?",
        answer: "Milestones, timelines, and status updates are visible in your dashboard at every stage of the design process.",
      },
    ],
  },
  {
    id: "support",
    label: "Support",
    items: [
      {
        question: "How can I contact SANA Digital?",
        answer: "Email sana.imtiaz.2006@gmail.com or sana.imtiaz-support@miraaj.tech, call +30 694 539 7988, or use the contact form on our website. We respond within 24 hours.",
      },
      {
        question: "What are your business hours?",
        answer: "Monday to Friday, 9:00 AM – 6:00 PM Eastern European Time (EET).",
      },
      {
        question: "Do you provide post-delivery support?",
        answer: "Yes. Every package includes a design support period after delivery. Extended support plans are available for all tiers.",
      },
    ],
  },
  {
    id: "legal-business",
    label: "Legal & Business",
    items: [
      {
        question: "Who owns the final designs?",
        answer: "You receive full usage rights to the final delivered designs. Working files and source assets are delivered as agreed in your project scope.",
      },
      {
        question: "Where can I find your terms and policies?",
        answer: "Our Privacy Policy, Terms of Service, Cookie Policy, and Refund Policy are linked in the footer of every page and in our Legal Center.",
      },
      {
        question: "How do you handle my brand assets and data?",
        answer: "All brand assets and project files are handled confidentially and stored securely. See our Privacy Policy for full details.",
      },
    ],
  },
];

/** Flat list of all FAQ items across categories */
export const faqItems: FAQItem[] = faqCategories.flatMap((c) => c.items);