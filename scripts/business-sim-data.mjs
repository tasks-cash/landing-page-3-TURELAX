/**
 * Business simulation data — fictional identities, markets, industries and a
 * service catalog for the SANA Digital business activity seed.
 *
 * All identities are FICTIONAL. Emails use reserved example domains
 * (RFC 2606) and no real personal data is used anywhere.
 */

export const FIRST_NAMES = [
  "Amelie", "Lucas", "Sofia", "Matteo", "Charlotte", "Felix", "Isabella", "Oliver",
  "Marie", "Henrik", "Elena", "Thomas", "Camille", "Stefan", "Nadia", "Julian",
  "Freya", "Marco", "Ines", "Daniel", "Clara", "Antoine", "Lea", "Sebastian",
  "Anastasia", "Nicolas", "Marta", "Victor", "Emma", "Rafael", "Louise", "Adrian",
  "Katarina", "Milan", "Sophie", "Gabriel", "Nora", "Elias", "Chiara", "Mathias",
];

export const LAST_NAMES = [
  "Laurent", "Moreau", "Schneider", "Ricci", "Van Dijk", "Petrova", "O'Connor", "Bennett",
  "Dubois", "Lindqvist", "Papadaki", "Wagner", "Fontaine", "Bauer", "Haddad", "Keller",
  "Nyberg", "Conti", "Ferreira", "Hoffmann", "Mercier", "Lefevre", "Willems", "Brandt",
  "Kostova", "Marchetti", "Navarro", "Kowalski", "Andersen", "Almeida", "Girard", "Weber",
  "Novak", "De Luca", "Bakker", "Martinelli", "Sorensen", "Vasquez", "Takahashi", "Reeves",
];

/** Fictional markets: country → cities. */
export const COUNTRIES = {
  France: ["Paris", "Lyon", "Bordeaux"],
  Germany: ["Berlin", "Munich", "Hamburg"],
  Belgium: ["Brussels", "Antwerp"],
  Netherlands: ["Amsterdam", "Rotterdam"],
  Spain: ["Barcelona", "Madrid", "Valencia"],
  Italy: ["Milan", "Rome", "Florence"],
  Portugal: ["Lisbon", "Porto"],
  Greece: ["Athens", "Thessaloniki"],
  Austria: ["Vienna", "Salzburg"],
  Switzerland: ["Zurich", "Geneva"],
  Ireland: ["Dublin", "Cork"],
  "United Kingdom": ["London", "Manchester", "Edinburgh"],
  Canada: ["Toronto", "Vancouver", "Montreal"],
  "United States": ["New York", "Austin", "San Diego"],
  Australia: ["Sydney", "Melbourne"],
  Sweden: ["Stockholm", "Gothenburg"],
  Poland: ["Warsaw", "Krakow"],
  Denmark: ["Copenhagen", "Aarhus"],
};

/** Industry → fictional company name stems + email-safe slug. */
export const INDUSTRIES = {
  Fashion: ["Atelier", "Mode House", "Thread & Co", "Studio Couture"],
  Beauty: ["Beauty Lab", "Glow Studio", "Belle Cosmetics", "Radiance Co"],
  Cosmetics: ["Skin Rituals", "Velvet Beauty", "Pure Glow Labs", "Lumiere Skincare"],
  Restaurants: ["Kitchen & Table", "Bistro Group", "Culinary House", "Taste Collective"],
  "E-commerce": ["Shop Direct", "Cartly", "Market Lane", "Storefront Labs"],
  Technology: ["Techworks", "Cloudline", "Datacraft", "Nexbyte"],
  "Real Estate": ["Estate Partners", "Urban Nest Realty", "Living Spaces Group", "KeyStone Properties"],
  Education: ["Learnwise", "Bright Academy", "EduPath", "Knowledge Hub"],
  Fitness: ["FitCore", "Peak Movement", "Iron & Flow", "Active Life Studio"],
  Healthcare: ["Carepoint Clinic", "Medvista", "Wellness Group", "HealthBridge"],
  Tourism: ["Voyage Collective", "Wanderlux Travel", "Coastline Tours", "Journey House"],
  Retail: ["Retail Row", "Corner & Main", "Urban Goods", "Market Street Co"],
  SaaS: ["Flowstack", "Metricly", "Cloudsuite", "Opslane"],
  Entertainment: ["Stage & Screen", "Media Pulse", "Soundframe", "Visionary Studios"],
  "Luxury Products": ["Maison Luxe", "Prestige Goods", "Aurum Collection", "Elite Maison"],
};

export const LANGUAGES = ["English", "French", "German", "Spanish", "Italian", "Dutch", "Portuguese", "Greek"];

export const CONTACT_METHODS = ["email", "whatsapp", "telegram", "instagram"];

export const DESIGNERS = [
  "Sana Imtiaz",
  "Creative Team",
  "Design Studio",
];

/**
 * Service catalog: realistic EUR price bands, typical duration (days) and
 * complexity used to shape project scope and conversation depth.
 */
export const SERVICE_CATALOG = [
  // ---- Graphic Design ----
  { category: "Graphic Design", service: "Logo design", min: 90, max: 750, days: 10, complexity: "medium" },
  { category: "Graphic Design", service: "Brand identity", min: 700, max: 3200, days: 28, complexity: "high" },
  { category: "Graphic Design", service: "Business cards", min: 20, max: 120, days: 4, complexity: "low" },
  { category: "Graphic Design", service: "Flyers", min: 25, max: 180, days: 5, complexity: "low" },
  { category: "Graphic Design", service: "Brochures", min: 90, max: 480, days: 8, complexity: "medium" },
  { category: "Graphic Design", service: "Posters", min: 35, max: 240, days: 5, complexity: "low" },
  { category: "Graphic Design", service: "Advertising banners", min: 25, max: 260, days: 4, complexity: "low" },
  { category: "Graphic Design", service: "Social media graphics", min: 45, max: 420, days: 7, complexity: "low" },
  { category: "Graphic Design", service: "Instagram post design", min: 25, max: 190, days: 4, complexity: "low" },
  { category: "Graphic Design", service: "Instagram story design", min: 20, max: 150, days: 3, complexity: "low" },
  { category: "Graphic Design", service: "YouTube thumbnails", min: 20, max: 130, days: 3, complexity: "low" },
  { category: "Graphic Design", service: "Product packaging", min: 320, max: 1500, days: 20, complexity: "high" },
  { category: "Graphic Design", service: "Restaurant menus", min: 80, max: 420, days: 8, complexity: "medium" },
  { category: "Graphic Design", service: "Presentation design", min: 120, max: 680, days: 8, complexity: "medium" },
  // ---- 3D Design ----
  { category: "3D Design", service: "3D product visualization", min: 240, max: 1200, days: 12, complexity: "medium" },
  { category: "3D Design", service: "3D packaging", min: 380, max: 1600, days: 15, complexity: "high" },
  { category: "3D Design", service: "3D advertising compositions", min: 320, max: 1400, days: 12, complexity: "medium" },
  { category: "3D Design", service: "3D cosmetic product rendering", min: 280, max: 1300, days: 12, complexity: "medium" },
  { category: "3D Design", service: "3D furniture visualization", min: 300, max: 1500, days: 14, complexity: "medium" },
  { category: "3D Design", service: "3D architectural concepts", min: 560, max: 3700, days: 22, complexity: "high" },
  { category: "3D Design", service: "3D promotional images", min: 220, max: 980, days: 10, complexity: "medium" },
  { category: "3D Design", service: "3D logo visualization", min: 120, max: 560, days: 7, complexity: "low" },
  { category: "3D Design", service: "3D e-commerce product scenes", min: 260, max: 1100, days: 11, complexity: "medium" },
  // ---- Website Design ----
  { category: "Website Design", service: "Landing pages", min: 240, max: 1200, days: 12, complexity: "medium" },
  { category: "Website Design", service: "Corporate websites", min: 780, max: 3800, days: 30, complexity: "high" },
  { category: "Website Design", service: "E-commerce websites", min: 1200, max: 6200, days: 38, complexity: "high" },
  { category: "Website Design", service: "SaaS dashboards", min: 1400, max: 7600, days: 42, complexity: "high" },
  { category: "Website Design", service: "Portfolio websites", min: 320, max: 1400, days: 14, complexity: "medium" },
  { category: "Website Design", service: "Booking websites", min: 560, max: 2400, days: 22, complexity: "high" },
  { category: "Website Design", service: "Restaurant websites", min: 380, max: 1600, days: 16, complexity: "medium" },
  { category: "Website Design", service: "Educational websites", min: 420, max: 2200, days: 20, complexity: "high" },
  { category: "Website Design", service: "UI/UX redesigns", min: 480, max: 2400, days: 20, complexity: "high" },
  { category: "Website Design", service: "Figma website prototypes", min: 180, max: 890, days: 10, complexity: "medium" },
  // ---- Mobile Applications ----
  { category: "Mobile Applications", service: "Mobile app UI/UX", min: 780, max: 3700, days: 30, complexity: "high" },
  { category: "Mobile Applications", service: "Android app interfaces", min: 620, max: 2800, days: 26, complexity: "high" },
  { category: "Mobile Applications", service: "iOS app interfaces", min: 620, max: 2800, days: 26, complexity: "high" },
  { category: "Mobile Applications", service: "E-commerce applications", min: 890, max: 4200, days: 34, complexity: "high" },
  { category: "Mobile Applications", service: "Booking applications", min: 720, max: 3200, days: 28, complexity: "high" },
  { category: "Mobile Applications", service: "Delivery applications", min: 820, max: 3800, days: 30, complexity: "high" },
  { category: "Mobile Applications", service: "Finance dashboard interfaces", min: 980, max: 4800, days: 34, complexity: "high" },
  { category: "Mobile Applications", service: "Fitness applications", min: 760, max: 3600, days: 30, complexity: "high" },
  { category: "Mobile Applications", service: "Educational applications", min: 820, max: 3900, days: 32, complexity: "high" },
  // ---- Multimedia ----
  { category: "Multimedia", service: "Photo editing", min: 20, max: 140, days: 3, complexity: "low" },
  { category: "Multimedia", service: "Product retouching", min: 35, max: 240, days: 4, complexity: "low" },
  { category: "Multimedia", service: "Video editing", min: 120, max: 780, days: 10, complexity: "medium" },
  { category: "Multimedia", service: "Short-form promotional videos", min: 180, max: 890, days: 12, complexity: "medium" },
  { category: "Multimedia", service: "Motion graphics", min: 240, max: 1100, days: 14, complexity: "medium" },
  { category: "Multimedia", service: "Animated advertisements", min: 320, max: 1600, days: 16, complexity: "high" },
  { category: "Multimedia", service: "Social media video content", min: 90, max: 520, days: 8, complexity: "low" },
];

/** Palettes used when generating original concept artwork per category. */
export const CATEGORY_PALETTES = {
  "Graphic Design": [["#2E1065", "#7C3AED", "#F5F3FF"], ["#0F172A", "#F59E0B", "#FEF3C7"]],
  "3D Design": [["#0B1120", "#0EA5E9", "#E0F2FE"], ["#2B1D0E", "#D97706", "#FDE68A"]],
  "Website Design": [["#111827", "#2563EB", "#DBEAFE"], ["#1F2937", "#10B981", "#D1FAE5"]],
  "Mobile Applications": [["#1E1B4B", "#6366F1", "#E0E7FF"], ["#082F49", "#06B6D4", "#CFFAFE"]],
  Multimedia: [["#3B0764", "#DB2777", "#FCE7F3"], ["#450A0A", "#F97316", "#FFEDD5"]],
};