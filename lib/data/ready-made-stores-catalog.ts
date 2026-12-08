import {
  getReadyMadeStoreImages,
  getStoreCategoryTheme,
  getStoreScreenshotLabels,
  seedInt,
  STORE_FALLBACK_IMAGE,
} from "./project-images";

export { STORE_FALLBACK_IMAGE };

export const STORE_CATEGORIES = [
  "Luxury Real Estate Websites",
  "Property Management Systems",
  "Villa & Architecture Websites",
  "Interior Design Websites",
  "Construction Companies",
  "Hotels & Resorts",
  "Restaurants & Cafes",
  "Fashion Stores",
  "Beauty & Cosmetics Stores",
  "Perfume Stores",
  "Jewelry Stores",
  "Electronics Stores",
  "Car Dealership Websites",
  "Car Rental Systems",
  "Logistics Companies",
  "Medical Clinics",
  "Dental Clinics",
  "Hospitals",
  "Pharmacy Stores",
  "Education Platforms",
  "Online Courses",
  "Schools",
  "Universities",
  "AI SaaS Platforms",
  "CRM Systems",
  "ERP Systems",
  "HR Systems",
  "Accounting Systems",
  "POS Systems",
  "Gym Websites",
  "Fitness Apps",
  "Sports Clubs",
  "Travel Agencies",
  "Booking Systems",
  "Event Management Platforms",
  "Freelancer Platforms",
  "Job Boards",
  "Crypto Dashboards",
  "Investment Platforms",
  "News Websites",
  "Blogs",
  "Corporate Websites",
  "Law Firm Websites",
  "Insurance Websites",
  "Consulting Firms",
  "Marketing Agencies",
  "Software Companies",
  "Mobile App Landing Pages",
  "Startup Websites",
  "Food Delivery Platforms",
  "SaaS Landing Pages",
] as const;

export type StoreCategory = (typeof STORE_CATEGORIES)[number];
export type StoreStatus = "available" | "coming_soon";

export const STORE_INDUSTRIES = [
  "Real Estate & Property",
  "Hospitality & Travel",
  "Retail & E-Commerce",
  "Food & Beverage",
  "Healthcare & Wellness",
  "Education & Learning",
  "Technology & SaaS",
  "Finance & Insurance",
  "Automotive & Transport",
  "Fitness & Sports",
  "Professional Services",
  "Media & Publishing",
  "Events & Entertainment",
  "Marketplace & Platforms",
] as const;

export type StoreIndustry = (typeof STORE_INDUSTRIES)[number];

const CATEGORY_INDUSTRY: Record<StoreCategory, StoreIndustry> = {
  "Luxury Real Estate Websites": "Real Estate & Property",
  "Property Management Systems": "Real Estate & Property",
  "Villa & Architecture Websites": "Real Estate & Property",
  "Interior Design Websites": "Real Estate & Property",
  "Construction Companies": "Real Estate & Property",
  "Hotels & Resorts": "Hospitality & Travel",
  "Restaurants & Cafes": "Food & Beverage",
  "Food Delivery Platforms": "Food & Beverage",
  "Fashion Stores": "Retail & E-Commerce",
  "Beauty & Cosmetics Stores": "Retail & E-Commerce",
  "Perfume Stores": "Retail & E-Commerce",
  "Jewelry Stores": "Retail & E-Commerce",
  "Electronics Stores": "Retail & E-Commerce",
  "Car Dealership Websites": "Automotive & Transport",
  "Car Rental Systems": "Automotive & Transport",
  "Logistics Companies": "Automotive & Transport",
  "Medical Clinics": "Healthcare & Wellness",
  "Dental Clinics": "Healthcare & Wellness",
  Hospitals: "Healthcare & Wellness",
  "Pharmacy Stores": "Healthcare & Wellness",
  "Education Platforms": "Education & Learning",
  "Online Courses": "Education & Learning",
  Schools: "Education & Learning",
  Universities: "Education & Learning",
  "AI SaaS Platforms": "Technology & SaaS",
  "CRM Systems": "Technology & SaaS",
  "ERP Systems": "Technology & SaaS",
  "HR Systems": "Technology & SaaS",
  "Accounting Systems": "Finance & Insurance",
  "POS Systems": "Retail & E-Commerce",
  "Gym Websites": "Fitness & Sports",
  "Fitness Apps": "Fitness & Sports",
  "Sports Clubs": "Fitness & Sports",
  "Travel Agencies": "Hospitality & Travel",
  "Booking Systems": "Hospitality & Travel",
  "Event Management Platforms": "Events & Entertainment",
  "Freelancer Platforms": "Marketplace & Platforms",
  "Job Boards": "Marketplace & Platforms",
  "Crypto Dashboards": "Finance & Insurance",
  "Investment Platforms": "Finance & Insurance",
  "News Websites": "Media & Publishing",
  Blogs: "Media & Publishing",
  "Corporate Websites": "Professional Services",
  "Law Firm Websites": "Professional Services",
  "Insurance Websites": "Finance & Insurance",
  "Consulting Firms": "Professional Services",
  "Marketing Agencies": "Professional Services",
  "Software Companies": "Technology & SaaS",
  "Mobile App Landing Pages": "Technology & SaaS",
  "SaaS Landing Pages": "Technology & SaaS",
  "Startup Websites": "Technology & SaaS",
};

export type ReadyMadeStoreRecord = {
  title: string;
  slug: string;
  category: StoreCategory;
  industry: string;
  description: string;
  longDescription: string;
  image: string;
  screenshots: string[];
  features: string[];
  includedPages: string[];
  technologies: string[];
  deliveryTime: string;
  customizationOptions: string[];
  status: StoreStatus;
  price: number;
  priceLabel: string;
  featured: boolean;
  sortOrder: number;
};

export const CATALOG_TARGET_SIZE = 2000;

export function categoryToSlug(category: string): string {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function titleToSlug(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function formatPrice(price: number): string {
  return `$${price.toLocaleString("en-US")}`;
}

const ADJECTIVES = [
  "Apex", "Elite", "Prime", "Nova", "Vertex", "Zenith", "Summit", "Prestige",
  "Grand", "Royal", "Platinum", "Modern", "Smart", "Global", "Digital", "Pro",
  "Ultimate", "Next-Gen", "Swift", "Horizon", "Meridian", "Atlas", "Cipher",
  "Flux", "Orbit", "Sigma", "Titan", "Vortex", "Nexus", "Pulse", "Helix",
  "Catalyst", "Prism", "Echo", "Quantum", "Luxe", "Urban", "Coastal", "Metro",
];

const SUFFIXES = [
  "Platform", "Suite", "Hub", "Portal", "Studio", "Works", "Pro", "System",
  "Cloud", "App", "Site", "Solution", "Network", "Engine", "Labs", "Collective",
  "Group", "Center", "Space", "Base",
];

const CORE_NOUNS: Record<StoreCategory, string[]> = {
  "Luxury Real Estate Websites": ["Estates", "Properties", "Homes", "Residences", "Realty", "Villas", "Mansions", "Living"],
  "Property Management Systems": ["Property Manager", "Rentals", "Tenants", "Leasing", "Portfolio", "Units", "Assets", "Estates"],
  "Villa & Architecture Websites": ["Villa", "Architecture", "Design House", "Blueprint", "Atelier", "Structures", "Facades", "Buildings"],
  "Interior Design Websites": ["Interiors", "Decor", "Spaces", "Rooms", "Home Design", "Styling", "Ambience", "Living"],
  "Construction Companies": ["Build", "Construct", "Contractors", "Builders", "Projects", "Infrastructure", "Developers", "Works"],
  "Hotels & Resorts": ["Hotel", "Resort", "Retreat", "Hospitality", "Suites", "Spa", "Lodge", "Inn"],
  "Restaurants & Cafes": ["Kitchen", "Bistro", "Dining", "Cafe", "Eatery", "Grill", "Table", "Menu"],
  "Fashion Stores": ["Fashion", "Apparel", "Style", "Boutique", "Wear", "Collection", "Threads", "Wardrobe"],
  "Beauty & Cosmetics Stores": ["Beauty", "Cosmetics", "Skincare", "Glow", "Wellness", "Care", "Radiance", "Essence"],
  "Perfume Stores": ["Fragrance", "Scent", "Parfum", "Aroma", "Perfume", "Olfactory", "Notes", "Essence"],
  "Jewelry Stores": ["Jewelry", "Gems", "Diamonds", "Gold", "Bijoux", "Treasures", "Fine Jewelry", "Atelier"],
  "Electronics Stores": ["Tech", "Electronics", "Gadgets", "Devices", "Gear", "Digital", "Smart Tech", "Components"],
  "Car Dealership Websites": ["Motors", "Auto", "Cars", "Vehicles", "Drive", "Showroom", "Garage", "Fleet"],
  "Car Rental Systems": ["Rentals", "Fleet", "Mobility", "Drive", "Cars", "Hire", "Transport", "Auto Rent"],
  "Logistics Companies": ["Logistics", "Freight", "Shipping", "Supply Chain", "Delivery", "Cargo", "Transit", "Dispatch"],
  "Medical Clinics": ["Clinic", "Care", "Health", "Medical", "Practice", "Wellness", "Patients", "Care Center"],
  "Dental Clinics": ["Dental", "Smile", "Dentistry", "Oral Care", "Teeth", "Dental Studio", "Smile Care", "Dental Group"],
  "Hospitals": ["Hospital", "Healthcare", "Medical Center", "Health System", "Care Hospital", "Health Campus", "Med Center", "Care"],
  "Pharmacy Stores": ["Pharmacy", "Rx", "Medicine", "Drugstore", "Apothecary", "Health Store", "Pharma", "Wellness Rx"],
  "Education Platforms": ["Learning", "Academy", "Education", "Courses", "Study", "Knowledge", "Campus", "Scholar"],
  "Online Courses": ["Courses", "Academy", "Learning Hub", "Masterclass", "Training", "Skills", "Lessons", "EdTech"],
  Schools: ["School", "Academy", "Campus", "Learning", "Students", "Education", "Institute", "Prep"],
  Universities: ["University", "Campus", "College", "Higher Ed", "Research", "Faculty", "Alumni", "Scholars"],
  "AI SaaS Platforms": ["AI", "Intelligence", "Automation", "Neural", "Cognitive", "Machine", "GenAI", "Smart AI"],
  "CRM Systems": ["CRM", "Sales", "Clients", "Pipeline", "Leads", "Relations", "Contacts", "Revenue"],
  "ERP Systems": ["ERP", "Enterprise", "Operations", "Resources", "Business Core", "Ops", "Enterprise Hub", "Core"],
  "HR Systems": ["HR", "People", "Talent", "Workforce", "Staff", "Recruit", "Human Capital", "Team"],
  "Accounting Systems": ["Accounting", "Finance", "Ledger", "Books", "Payroll", "Invoicing", "Tax", "Accounts"],
  "POS Systems": ["POS", "Retail", "Checkout", "Point of Sale", "Register", "Store POS", "Sales Terminal", "Commerce"],
  "Gym Websites": ["Gym", "Fitness", "Training", "Strength", "Workout", "Athletic", "Fit Club", "Power"],
  "Fitness Apps": ["Fit", "Workout", "Training", "Fitness", "Health Track", "Active", "Move", "Pulse Fit"],
  "Sports Clubs": ["Sports", "Club", "Athletics", "Team", "League", "Arena", "Athletic Club", "Sport Hub"],
  "Travel Agencies": ["Travel", "Tours", "Journeys", "Vacations", "Trips", "Explore", "Destinations", "Wander"],
  "Booking Systems": ["Booking", "Reservations", "Schedule", "Appointments", "Reserve", "Slots", "Calendar", "Book"],
  "Event Management Platforms": ["Events", "Venues", "Tickets", "Conferences", "Gatherings", "Summit", "Expo", "Shows"],
  "Freelancer Platforms": ["Freelance", "Gigs", "Talent", "Projects", "Contractors", "Work Hub", "Market", "Creators"],
  "Job Boards": ["Jobs", "Careers", "Hiring", "Talent Board", "Recruit", "Opportunities", "Work", "Career Hub"],
  "Crypto Dashboards": ["Crypto", "DeFi", "Blockchain", "Trading", "Wallet", "Token", "Web3", "Chain"],
  "Investment Platforms": ["Invest", "Capital", "Portfolio", "Wealth", "Assets", "Fund", "Markets", "Finance"],
  "News Websites": ["News", "Daily", "Times", "Report", "Chronicle", "Bulletin", "Press", "Herald"],
  Blogs: ["Blog", "Journal", "Stories", "Magazine", "Post", "Writers", "Digest", "Notes"],
  "Corporate Websites": ["Corporate", "Business", "Enterprise", "Company", "Group", "Holdings", "Partners", "Global"],
  "Law Firm Websites": ["Legal", "Law", "Attorneys", "Counsel", "Justice", "Advocates", "Legal Group", "Firm"],
  "Insurance Websites": ["Insurance", "Coverage", "Protect", "Policy", "Assurance", "Shield", "Risk", "Claims"],
  "Consulting Firms": ["Consulting", "Advisory", "Strategy", "Insights", "Consultants", "Advisors", "Partners", "Guidance"],
  "Marketing Agencies": ["Marketing", "Agency", "Brand", "Creative", "Media", "Campaigns", "Growth", "Digital"],
  "Software Companies": ["Software", "Dev", "Tech", "SaaS", "Products", "Code", "Solutions", "Platform"],
  "Mobile App Landing Pages": ["App", "Mobile", "Launch", "Download", "App Store", "Product", "Startup App", "Mobile Pro"],
  "Startup Websites": ["Startup", "Launch", "Venture", "Pitch", "Seed", "Innovation", "Founders", "Scale"],
  "Food Delivery Platforms": ["Delivery", "Food Hub", "Meals", "Order", "Kitchen", "Dispatch", "Eats", "Courier"],
  "SaaS Landing Pages": ["SaaS", "Launch", "Product", "Platform", "Cloud", "Software", "Startup", "Scale"],
};

const TECH_BY_CATEGORY: Partial<Record<StoreCategory, string[]>> = {
  "AI SaaS Platforms": ["Next.js", "TypeScript", "OpenAI API", "PostgreSQL", "Tailwind CSS"],
  "CRM Systems": ["Next.js", "PostgreSQL", "Prisma", "Tailwind CSS", "Auth.js"],
  "ERP Systems": ["React", "Node.js", "PostgreSQL", "Redis", "Docker"],
  "Crypto Dashboards": ["React", "Web3.js", "Node.js", "MongoDB", "Chart.js"],
  "POS Systems": ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS", "PWA"],
  "Fitness Apps": ["React Native", "Expo", "Firebase", "TypeScript", "HealthKit"],
  "Mobile App Landing Pages": ["Next.js", "Framer Motion", "Tailwind CSS", "Vercel", "Analytics"],
};

const DEFAULT_TECH = ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"];

const PAGES_BY_CATEGORY: Partial<Record<StoreCategory, string[]>> = {
  "Luxury Real Estate Websites": ["Home", "Listings", "Property Details", "Virtual Tour", "Agents", "Mortgage", "Contact"],
  "Restaurants & Cafes": ["Home", "Menu", "Reservations", "Gallery", "Reviews", "Order Online", "Contact"],
  "Medical Clinics": ["Home", "Services", "Doctors", "Appointments", "Insurance", "FAQ", "Contact"],
  "AI SaaS Platforms": ["Landing", "Dashboard", "Analytics", "Billing", "API Docs", "Settings", "Team"],
  "Hotels & Resorts": ["Home", "Rooms", "Amenities", "Booking", "Gallery", "Reviews", "Contact"],
  "Fashion Stores": ["Home", "Shop", "Product", "Cart", "Checkout", "Lookbook", "Contact"],
};

const DEFAULT_PAGES = ["Home", "About", "Services", "Gallery", "Contact", "FAQ", "Blog"];

const FEATURES_BY_CATEGORY: Partial<Record<StoreCategory, string[]>> = {
  "Luxury Real Estate Websites": ["Advanced property search", "Map & neighborhood views", "Agent CRM integration", "Mortgage calculator", "Lead capture forms"],
  "Property Management Systems": ["Tenant portal", "Rent collection", "Maintenance tickets", "Lease management", "Owner dashboards"],
  "AI SaaS Platforms": ["AI workflow builder", "Usage analytics", "Team workspaces", "API integrations", "Subscription billing"],
  "CRM Systems": ["Pipeline management", "Email sequences", "Contact scoring", "Reporting dashboards", "Mobile CRM app"],
  "Restaurants & Cafes": ["Online menu", "Table reservations", "Delivery integration", "Review widgets", "Multi-location support"],
  "Crypto Dashboards": ["Portfolio tracking", "Real-time charts", "Wallet connect", "Transaction history", "Price alerts"],
  "POS Systems": ["Inventory sync", "Receipt printing", "Multi-store support", "Staff roles", "Sales analytics"],
  "Hotels & Resorts": ["Room availability", "Booking engine", "Payment gateway", "Guest reviews", "Multi-language"],
  "Fashion Stores": ["Product variants", "Wishlist", "Size guide", "Secure checkout", "Lookbook pages"],
  "Medical Clinics": ["Online appointments", "Doctor profiles", "Patient forms", "Insurance info", "Telehealth ready"],
};

const DEFAULT_FEATURES = [
  "Fully responsive design",
  "SEO optimized structure",
  "Admin dashboard",
  "Contact & inquiry forms",
  "Fast performance & caching",
  "Analytics integration",
];

const EXTRA_FEATURES = [
  "Dark mode support",
  "Multi-language ready",
  "Email notifications",
  "Social media integration",
  "Blog & content CMS",
  "Custom branding",
  "Payment gateway ready",
  "Role-based access",
  "Export & reporting",
  "Third-party API hooks",
];

const CUSTOMIZATION = [
  "Brand colors & logo",
  "Content & copy updates",
  "Additional pages & sections",
  "Payment gateway setup",
  "Domain & hosting assistance",
  "Training & handoff documentation",
];

const DELIVERY = ["2–4 business days", "3–5 business days", "5–7 business days", "7–10 business days"];

const LONG_DESCRIPTION_TEMPLATES = [
  (title: string, category: string, industry: string) =>
    `${title} is a production-ready ${category.toLowerCase()} built for the ${industry.toLowerCase()} sector. Every layout, component, and user flow has been refined for conversion, performance, and brand credibility. You receive the full source package, documentation, and a structured handoff so your team can launch in days—not months.`,
  (title: string, category: string, industry: string) =>
    `Designed for ambitious teams in ${industry.toLowerCase()}, ${title} combines premium visual design with a battle-tested ${category.toLowerCase()} architecture. Includes responsive pages, admin tooling, SEO foundations, analytics hooks, and flexible customization paths for your niche.`,
  (title: string, category: string, industry: string) =>
    `${title} accelerates go-to-market for ${industry.toLowerCase()} businesses. This ${category.toLowerCase()} includes polished UI screens, integrated forms, payment-ready modules, and enterprise-grade code quality—ideal for agencies, founders, and operators who need speed without sacrificing quality.`,
];

const DESCRIPTION_TEMPLATES = [
  (title: string, category: string) =>
    `${title} is a premium ready-made ${category.toLowerCase()} solution — professionally designed, fully responsive, and built for immediate launch. Includes admin panel, modern UX patterns, and scalable architecture.`,
  (title: string, category: string) =>
    `Launch faster with ${title}, a complete ${category.toLowerCase()} package. Pixel-perfect UI, production-ready codebase, and conversion-focused layouts tailored for your niche.`,
  (title: string, category: string) =>
    `${title} delivers enterprise-grade ${category.toLowerCase()} functionality out of the box — optimized for SEO, mobile-first, and ready for customization to match your brand.`,
  (title: string, category: string) =>
    `A turnkey ${category.toLowerCase()} project: ${title}. Built with modern stack, includes all essential pages, integrations, and documentation for a smooth handoff.`,
];

function pickFeatures(category: StoreCategory, seed: number): string[] {
  const base = FEATURES_BY_CATEGORY[category] ?? DEFAULT_FEATURES;
  const extras = EXTRA_FEATURES.filter((_, i) => (seed >> i) % 3 === 0).slice(0, 2);
  return [...new Set([...base.slice(0, 5), ...extras])].slice(0, 6);
}

function generatePrice(seed: number): number {
  const tiers = [
    [299, 799],
    [799, 1499],
    [1499, 2499],
    [2499, 3999],
    [3999, 4999],
  ];
  const tier = tiers[seed % tiers.length];
  const step = 50;
  const range = tier[1] - tier[0];
  return tier[0] + Math.floor((seed % (range / step + 1)) * step);
}

function generateTitle(category: StoreCategory, index: number): string {
  const nouns = CORE_NOUNS[category];
  const seed = seedInt(`${category}:${index}`);
  const adj = ADJECTIVES[(seed + index) % ADJECTIVES.length];
  const noun = nouns[(seed >> 3) % nouns.length];
  const suffix = SUFFIXES[(seed >> 5) % SUFFIXES.length];
  const variants = [
    `${adj} ${noun} ${suffix}`,
    `${adj} ${noun}`,
    `${noun} ${suffix}`,
    `${adj} ${category.split(" ")[0]} ${suffix}`,
  ];
  return variants[seed % variants.length];
}

function ensureUniqueSlug(base: string, used: Set<string>, fallback: string): string {
  if (!used.has(base)) {
    used.add(base);
    return base;
  }
  let n = 2;
  while (used.has(`${base}-${n}`)) n++;
  const slug = `${base}-${n}`;
  used.add(slug);
  return slug;
}

export function generateStoreCatalog(size = CATALOG_TARGET_SIZE): ReadyMadeStoreRecord[] {
  const stores: ReadyMadeStoreRecord[] = [];
  const usedSlugs = new Set<string>();
  const perCategory = Math.floor(size / STORE_CATEGORIES.length);
  const remainder = size % STORE_CATEGORIES.length;
  let sortOrder = 0;

  STORE_CATEGORIES.forEach((category, catIdx) => {
    const count = perCategory + (catIdx < remainder ? 1 : 0);

    for (let i = 0; i < count; i++) {
      const title = generateTitle(category, i + catIdx * 100);
      const baseSlug = titleToSlug(title);
      const slug = ensureUniqueSlug(baseSlug, usedSlugs, `${categoryToSlug(category)}-${i}`);
      const seed = seedInt(slug);
      const images = getReadyMadeStoreImages(slug, category);
      const tech = TECH_BY_CATEGORY[category] ?? DEFAULT_TECH;
      const pages = PAGES_BY_CATEGORY[category] ?? DEFAULT_PAGES;
      const features = pickFeatures(category, seed);
      const price = generatePrice(seed);
      const isComingSoon = seed % 7 === 0;
      const featured = !isComingSoon && seed % 11 === 0;
      const industry = CATEGORY_INDUSTRY[category];
      const descIdx = seed % DESCRIPTION_TEMPLATES.length;
      const shortDesc = DESCRIPTION_TEMPLATES[descIdx](title, category);
      const longDesc = LONG_DESCRIPTION_TEMPLATES[seed % LONG_DESCRIPTION_TEMPLATES.length](title, category, industry);

      stores.push({
        title,
        slug,
        category,
        industry,
        description: shortDesc,
        longDescription: longDesc,
        image: images.image,
        screenshots: images.screenshots,
        features,
        includedPages: [...pages],
        technologies: [...tech],
        deliveryTime: DELIVERY[seed % DELIVERY.length],
        customizationOptions: [...CUSTOMIZATION],
        status: isComingSoon ? "coming_soon" : "available",
        price,
        priceLabel: formatPrice(price),
        featured,
        sortOrder: sortOrder++,
      });
    }
  });

  return stores.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (a.status !== b.status) return a.status === "available" ? -1 : 1;
    return a.sortOrder - b.sortOrder;
  });
}

export const storeCatalog = generateStoreCatalog();

export function getStoreBySlug(slug: string): ReadyMadeStoreRecord | undefined {
  return storeCatalog.find((s) => s.slug === slug);
}

export function getFeaturedStores(): ReadyMadeStoreRecord[] {
  return storeCatalog.filter((s) => s.featured);
}

export function getStoreScreenshotItems(
  store: { image: string; screenshots?: string[]; gallery?: string[]; category: string }
) {
  const theme = getStoreCategoryTheme(store.category);
  const labels = getStoreScreenshotLabels(theme);
  const shots =
    "screenshots" in store && store.screenshots?.length
      ? store.screenshots
      : ("gallery" in store && store.gallery?.length ? store.gallery : store.screenshots) ?? [];
  return labels.map((item, i) => ({
    src: shots[i] ?? store.image,
    label: item.label,
  }));
}

export type PriceRangeFilter = "all" | "under-999" | "999-1999" | "1999-3499" | "3500-plus";

export function matchesPriceRange(price: number, range: PriceRangeFilter): boolean {
  switch (range) {
    case "under-999":
      return price < 999;
    case "999-1999":
      return price >= 999 && price < 1999;
    case "1999-3499":
      return price >= 1999 && price < 3499;
    case "3500-plus":
      return price >= 3500;
    default:
      return true;
  }
}

export function filterStoreCatalog(options: {
  search?: string;
  category?: string;
  industry?: string;
  technology?: string;
  priceRange?: PriceRangeFilter;
  status?: "all" | StoreStatus;
  featuredOnly?: boolean;
}): ReadyMadeStoreRecord[] {
  const q = options.search?.trim().toLowerCase() ?? "";

  return storeCatalog.filter((s) => {
    if (options.category && options.category !== "All" && s.category !== options.category) return false;
    if (options.industry && options.industry !== "All" && s.industry !== options.industry) return false;
    if (options.technology && options.technology !== "All" && !s.technologies.includes(options.technology)) return false;
    if (options.featuredOnly && !s.featured) return false;
    if (options.status && options.status !== "all" && s.status !== options.status) return false;
    if (options.priceRange && !matchesPriceRange(s.price, options.priceRange)) return false;
    if (q) {
      return (
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.longDescription.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.industry.toLowerCase().includes(q) ||
        s.technologies.some((t) => t.toLowerCase().includes(q)) ||
        s.features.some((f) => f.toLowerCase().includes(q))
      );
    }
    return true;
  });
}

export const STORE_TECHNOLOGIES = [...new Set(storeCatalog.flatMap((s) => s.technologies))].sort();
