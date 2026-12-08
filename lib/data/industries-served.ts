import {
  Building2,
  HeartPulse,
  GraduationCap,
  Cloud,
  Landmark,
  Truck,
  Hotel,
  Plane,
  HardHat,
  Scale,
  Shield,
  ShoppingBag,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";

export type IndustryServed = {
  name: string;
  slug: string;
  icon: LucideIcon;
  description: string;
  solutions: string[];
  href: string;
};

export const industriesServed: IndustryServed[] = [
  {
    name: "Real Estate",
    slug: "real-estate",
    icon: Building2,
    description: "Property portals, CRM systems, virtual tours, and investor dashboards for modern real estate firms.",
    solutions: ["Listing platforms", "Agent CRM", "Tenant portals", "Investment analytics"],
    href: "/request-quote",
  },
  {
    name: "Healthcare",
    slug: "healthcare",
    icon: HeartPulse,
    description: "HIPAA-aware patient portals, scheduling, telehealth, and clinical workflow automation.",
    solutions: ["Patient portals", "Appointment systems", "EHR integrations", "Telehealth UX"],
    href: "/request-quote",
  },
  {
    name: "Education",
    slug: "education",
    icon: GraduationCap,
    description: "LMS platforms, course marketplaces, student portals, and institutional management systems.",
    solutions: ["Learning platforms", "Course delivery", "Student dashboards", "Admin portals"],
    href: "/request-quote",
  },
  {
    name: "SaaS",
    slug: "saas",
    icon: Cloud,
    description: "Multi-tenant architecture, subscription billing, admin dashboards, and API-first products.",
    solutions: ["MVP to scale", "Billing integration", "Admin panels", "Usage analytics"],
    href: "/services/saas-platforms",
  },
  {
    name: "Finance",
    slug: "finance",
    icon: Landmark,
    description: "Secure fintech apps, reporting dashboards, compliance-ready infrastructure, and payment flows.",
    solutions: ["Fintech platforms", "Reporting dashboards", "KYC workflows", "Payment gateways"],
    href: "/request-quote",
  },
  {
    name: "Logistics",
    slug: "logistics",
    icon: Truck,
    description: "Fleet tracking, warehouse management, route optimization, and supply chain visibility tools.",
    solutions: ["Fleet dashboards", "Tracking systems", "Warehouse ops", "Dispatch automation"],
    href: "/request-quote",
  },
  {
    name: "Hospitality",
    slug: "hospitality",
    icon: Hotel,
    description: "Hotel booking engines, guest experience apps, property management, and loyalty programs.",
    solutions: ["Booking systems", "Guest portals", "PMS integrations", "Loyalty programs"],
    href: "/request-quote",
  },
  {
    name: "Travel",
    slug: "travel",
    icon: Plane,
    description: "Agency platforms, itinerary builders, booking management, and partner distribution systems.",
    solutions: ["Agency platforms", "Itinerary tools", "Partner APIs", "Mobile booking UX"],
    href: "/request-quote",
  },
  {
    name: "Construction",
    slug: "construction",
    icon: HardHat,
    description: "Project management, bid tracking, field reporting, and contractor collaboration portals.",
    solutions: ["Project tracking", "Bid management", "Field apps", "Document control"],
    href: "/request-quote",
  },
  {
    name: "Legal",
    slug: "legal",
    icon: Scale,
    description: "Client intake, case management, document automation, and secure client portals for law firms.",
    solutions: ["Case management", "Client portals", "Document automation", "Billing integration"],
    href: "/request-quote",
  },
  {
    name: "Insurance",
    slug: "insurance",
    icon: Shield,
    description: "Policy administration, claims workflows, agent dashboards, and customer self-service portals.",
    solutions: ["Policy admin", "Claims workflows", "Agent tools", "Customer portals"],
    href: "/request-quote",
  },
  {
    name: "Retail",
    slug: "retail",
    icon: ShoppingBag,
    description: "Omnichannel retail, inventory sync, POS integrations, and customer loyalty experiences.",
    solutions: ["Retail dashboards", "Inventory sync", "POS integration", "Loyalty apps"],
    href: "/request-quote",
  },
  {
    name: "E-commerce",
    slug: "ecommerce",
    icon: ShoppingCart,
    description: "Headless commerce, marketplaces, conversion-optimized storefronts, and fulfillment automation.",
    solutions: ["Online stores", "Marketplaces", "Checkout optimization", "Fulfillment tools"],
    href: "/services/ecommerce-development",
  },
];
