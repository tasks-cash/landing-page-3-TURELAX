import {
  getStoreThemeExternalImages,
  STORE_EXTERNAL_FALLBACK,
} from "./store-category-images";

export const PORTFOLIO_FALLBACK_IMAGE = "/images/portfolio/fallback.jpg";

export const PORTFOLIO_SCREENSHOT_LABELS = [
  { key: "home", label: "Overview" },
  { key: "dashboard", label: "Primary Design" },
  { key: "mobile", label: "Application" },
  { key: "feature", label: "Detail View" },
  { key: "admin", label: "In Context" },
] as const;

export const STORE_FALLBACK_IMAGE = STORE_EXTERNAL_FALLBACK;

export const STORE_SCREENSHOT_LABELS = [
  { key: "screenshot-1", label: "Homepage" },
  { key: "screenshot-2", label: "Features & Services" },
  { key: "screenshot-3", label: "Dashboard / Catalog" },
  { key: "screenshot-4", label: "Mobile View" },
] as const;

/** Category-aware screenshot labels for marketplace detail views */
export const STORE_THEME_SCREENSHOT_LABELS: Record<
  string,
  [string, string, string, string]
> = {
  "real-estate": ["Homepage", "Property Listings", "Property Details", "Contact Page"],
  architecture: ["Homepage", "Project Gallery", "Architecture Details", "Contact Page"],
  interior: ["Homepage", "Portfolio Gallery", "Room Showcase", "Contact Page"],
  construction: ["Homepage", "Projects Portfolio", "Services Page", "Contact Page"],
  travel: ["Homepage", "Rooms & Suites", "Booking Page", "Amenities Gallery"],
  restaurant: ["Homepage", "Menu Page", "Reservation Page", "Contact Page"],
  food: ["Homepage", "Menu & Products", "Order Page", "Delivery Tracking"],
  fashion: ["Homepage", "Product Catalog", "Product Details", "Checkout Page"],
  beauty: ["Homepage", "Product Collection", "Product Details", "Cart & Checkout"],
  jewelry: ["Homepage", "Collection Gallery", "Product Details", "Checkout Page"],
  electronics: ["Homepage", "Product Catalog", "Product Details", "Checkout Page"],
  "car-rental": ["Homepage", "Vehicle Fleet", "Booking Page", "Contact Page"],
  logistics: ["Homepage", "Services & Fleet", "Tracking Dashboard", "Contact Page"],
  medical: ["Homepage", "Services & Departments", "Appointment Booking", "Contact Page"],
  education: ["Homepage", "Course Catalog", "Learning Dashboard", "Student Portal"],
  ai: ["Homepage", "AI Dashboard", "Analytics Panel", "Settings Page"],
  saas: ["Dashboard", "Analytics", "Settings", "Reports"],
  crm: ["Dashboard", "Contacts & Pipeline", "Reports", "Settings"],
  dashboard: ["Overview Dashboard", "Analytics", "Reports", "Settings"],
  enterprise: ["Dashboard", "Operations Hub", "Reports", "Admin Panel"],
  digital: ["Homepage", "Platform Overview", "Feature Dashboard", "Mobile View"],
  "mobile-app": ["Landing Page", "App Features", "Mobile Screens", "Download Page"],
  ecommerce: ["Homepage", "Product Catalog", "Product Page", "Checkout Flow"],
  fitness: ["Homepage", "Programs & Classes", "Membership Plans", "Booking Page"],
  finance: ["Dashboard", "Analytics & Charts", "Portfolio View", "Reports"],
  crypto: ["Dashboard", "Portfolio Tracker", "Market Analytics", "Trade History"],
  marketplace: ["Homepage", "Browse Listings", "Listing Details", "Seller Dashboard"],
  "job-board": ["Homepage", "Job Listings", "Job Details", "Employer Dashboard"],
  event: ["Homepage", "Events Calendar", "Ticket Booking", "Event Details"],
  agency: ["Homepage", "Services & Portfolio", "Case Studies", "Contact Page"],
  business: ["Homepage", "Services Page", "About & Team", "Contact Page"],
  landing: ["Hero Landing Page", "Features Section", "Pricing Page", "Contact CTA"],
  portfolio: ["Homepage", "Project Gallery", "Case Study", "Contact Page"],
  furniture: ["Homepage", "Product Catalog", "Product Details", "Checkout Page"],
};

export function getStoreScreenshotLabels(theme: string): ReadonlyArray<{ key: string; label: string }> {
  const custom = STORE_THEME_SCREENSHOT_LABELS[theme];
  if (!custom) return STORE_SCREENSHOT_LABELS;
  return custom.map((label, i) => ({
    key: STORE_SCREENSHOT_LABELS[i]?.key ?? `screenshot-${i + 1}`,
    label,
  }));
}

export const STORE_POOL_VARIANTS = 8;

const PORTFOLIO_CATEGORY_MAP: Record<string, string> = {
  "Web Application": "web-app",
  "Mobile App": "mobile-app",
  "AI/ML": "ai-ml",
  "Cloud Infrastructure": "enterprise",
  "Enterprise Software": "enterprise",
  "E-commerce": "ecommerce",
  "Data Analytics": "dashboard",
  Cybersecurity: "enterprise",
  "SaaS Platform": "saas",
  Dashboard: "dashboard",
  Automation: "automation",
};

const STORE_CATEGORY_MAP: Record<string, string> = {
  "Luxury Real Estate Websites": "real-estate",
  "Property Management Systems": "real-estate",
  "Villa & Architecture Websites": "architecture",
  "Interior Design Websites": "interior",
  "Construction Companies": "construction",
  "Hotels & Resorts": "travel",
  "Restaurants & Cafes": "restaurant",
  "Fashion Stores": "fashion",
  "Beauty & Cosmetics Stores": "beauty",
  "Perfume Stores": "beauty",
  "Jewelry Stores": "jewelry",
  "Electronics Stores": "electronics",
  "Car Dealership Websites": "car-rental",
  "Car Rental Systems": "car-rental",
  "Logistics Companies": "logistics",
  "Medical Clinics": "medical",
  "Dental Clinics": "medical",
  Hospitals: "medical",
  "Pharmacy Stores": "medical",
  "Education Platforms": "education",
  "Online Courses": "education",
  Schools: "education",
  Universities: "education",
  "AI SaaS Platforms": "ai",
  "CRM Systems": "crm",
  "ERP Systems": "enterprise",
  "HR Systems": "crm",
  "Accounting Systems": "finance",
  "POS Systems": "ecommerce",
  "Gym Websites": "fitness",
  "Fitness Apps": "fitness",
  "Sports Clubs": "fitness",
  "Travel Agencies": "travel",
  "Booking Systems": "event",
  "Event Management Platforms": "event",
  "Freelancer Platforms": "marketplace",
  "Job Boards": "job-board",
  "Crypto Dashboards": "crypto",
  "Investment Platforms": "finance",
  "News Websites": "landing",
  Blogs: "landing",
  "Corporate Websites": "business",
  "Law Firm Websites": "business",
  "Insurance Websites": "finance",
  "Consulting Firms": "agency",
  "Marketing Agencies": "agency",
  "Software Companies": "saas",
  "Mobile App Landing Pages": "mobile-app",
  "Startup Websites": "landing",
  "Food Delivery Platforms": "restaurant",
  "SaaS Landing Pages": "saas",
};

export function seedInt(text: string): number {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function getPortfolioCategoryTheme(category: string): string {
  return PORTFOLIO_CATEGORY_MAP[category] ?? "web-app";
}

export function getStoreCategoryTheme(category: string): string {
  return STORE_CATEGORY_MAP[category] ?? "business";
}

export function getPortfolioProjectImages(slug: string, category: string) {
  const theme = getPortfolioCategoryTheme(category);
  const base = `/images/portfolio/projects/${slug}`;
  return {
    image: `${base}/cover.jpg`,
    screenshots: PORTFOLIO_SCREENSHOT_LABELS.map((s) => `${base}/${s.key}.jpg`),
    theme,
  };
}

export function getReadyMadeStoreImages(slug: string, category: string) {
  const theme = getStoreCategoryTheme(category);
  const variant = seedInt(slug) % STORE_POOL_VARIANTS;
  const { cover, screenshots } = getStoreThemeExternalImages(theme, slug, variant);
  return {
    image: cover,
    screenshots,
    theme,
  };
}
