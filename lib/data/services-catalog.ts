export type ServiceCatalogItem = {
  id: string;
  name: string;
  category: string;
  description: string;
};

export type ServiceCatalogCategory = {
  id: string;
  label: string;
  items: ServiceCatalogItem[];
};

const graphicDesign: ServiceCatalogItem[] = [
  {
    id: "social-media-graphics",
    name: "Social Media Graphics",
    category: "Graphic Design",
    description: "Engaging post and story graphics tailored to each platform's format and audience.",
  },
  {
    id: "marketing-materials",
    name: "Marketing Materials",
    category: "Graphic Design",
    description: "Brochures, flyers, leaflets, and promotional collateral designed to inform and persuade.",
  },
  {
    id: "advertising-banners",
    name: "Advertising Banners",
    category: "Graphic Design",
    description: "Digital and print banners that command attention and communicate instantly.",
  },
  {
    id: "promotional-posters",
    name: "Promotional Posters",
    category: "Graphic Design",
    description: "Bold poster designs for events, launches, campaigns, and in-store promotion.",
  },
  {
    id: "business-cards",
    name: "Business Cards",
    category: "Graphic Design",
    description: "Memorable card designs with premium print options and production-ready files.",
  },
  {
    id: "digital-advertisements",
    name: "Digital Advertisements",
    category: "Graphic Design",
    description: "Web-optimized ad creatives for social, display, and email campaigns.",
  },
  {
    id: "print-design",
    name: "Print Design",
    category: "Graphic Design",
    description: "Print-ready artwork prepared to professional production standards.",
  },
];

const brandIdentity: ServiceCatalogItem[] = [
  {
    id: "logo-design",
    name: "Logo Design",
    category: "Brand Identity",
    description: "Distinctive, scalable logos with versatile lockups for every application.",
  },
  {
    id: "visual-identities",
    name: "Complete Visual Identities",
    category: "Brand Identity",
    description: "Full identity systems covering every visual touchpoint of your brand.",
  },
  {
    id: "brand-guidelines",
    name: "Brand Guidelines",
    category: "Brand Identity",
    description: "Clear brand documentation that keeps every application consistent.",
  },
  {
    id: "typography-selection",
    name: "Typography Selection",
    category: "Brand Identity",
    description: "Thoughtful typeface pairing and typographic systems with real personality.",
  },
  {
    id: "color-palettes",
    name: "Color Palette Development",
    category: "Brand Identity",
    description: "Strategic color systems that express your brand and work everywhere.",
  },
  {
    id: "corporate-stationery",
    name: "Corporate Stationery",
    category: "Brand Identity",
    description: "Letterheads, envelopes, folders, and office sets aligned to your identity.",
  },
  {
    id: "rebranding",
    name: "Rebranding",
    category: "Brand Identity",
    description: "Brand evolution that honors your story while refreshing your market presence.",
  },
];

const socialMediaDesign: ServiceCatalogItem[] = [
  {
    id: "instagram-posts",
    name: "Instagram Post Design",
    category: "Social Media Design",
    description: "Scroll-stopping post designs crafted for engagement and brand consistency.",
  },
  {
    id: "instagram-stories",
    name: "Instagram Stories",
    category: "Social Media Design",
    description: "Dynamic story designs and templates that keep your audience coming back.",
  },
  {
    id: "facebook-graphics",
    name: "Facebook Graphics",
    category: "Social Media Design",
    description: "Cover images, post graphics, and event visuals for Facebook presence.",
  },
  {
    id: "tiktok-graphics",
    name: "TikTok Promotional Graphics",
    category: "Social Media Design",
    description: "Youthful, trend-aware visuals designed for TikTok campaigns and promotions.",
  },
  {
    id: "youtube-thumbnails",
    name: "YouTube Thumbnails",
    category: "Social Media Design",
    description: "High-impact thumbnails engineered for clicks and channel recognition.",
  },
  {
    id: "social-templates",
    name: "Social Media Templates",
    category: "Social Media Design",
    description: "Reusable, editable template kits that make consistent publishing effortless.",
  },
  {
    id: "campaign-visuals",
    name: "Campaign Visuals",
    category: "Social Media Design",
    description: "Unified campaign asset sets that carry one creative idea across platforms.",
  },
];

const marketingAdvertising: ServiceCatalogItem[] = [
  {
    id: "digital-ad-creatives",
    name: "Digital Advertising Creatives",
    category: "Marketing & Advertising",
    description: "Performance-focused ad creatives designed to capture attention and convert.",
  },
  {
    id: "promotional-campaigns",
    name: "Promotional Campaign Graphics",
    category: "Marketing & Advertising",
    description: "Cohesive campaign systems for product launches, sales, and seasonal promotions.",
  },
  {
    id: "product-advertisements",
    name: "Product Advertisements",
    category: "Marketing & Advertising",
    description: "Product-focused advertising visuals that showcase features and drive desire.",
  },
  {
    id: "event-promotion",
    name: "Event Promotional Materials",
    category: "Marketing & Advertising",
    description: "Complete visual kits for events — invitations, signage, programs, and social assets.",
  },
  {
    id: "marketing-presentations",
    name: "Marketing Presentations",
    category: "Marketing & Advertising",
    description: "Pitch decks and presentation design that make your message impossible to ignore.",
  },
];

const packagingPrint: ServiceCatalogItem[] = [
  {
    id: "product-packaging",
    name: "Product Packaging",
    category: "Packaging & Print",
    description: "Packaging design that stands out on the shelf and elevates the unboxing experience.",
  },
  {
    id: "labels",
    name: "Labels",
    category: "Packaging & Print",
    description: "Precise, production-ready label design for products of every shape and size.",
  },
  {
    id: "business-stationery",
    name: "Business Stationery",
    category: "Packaging & Print",
    description: "Professional stationery sets that reinforce your identity in every document.",
  },
  {
    id: "catalogs",
    name: "Catalogs",
    category: "Packaging & Print",
    description: "Editorial catalog layouts that make your range easy and enjoyable to browse.",
  },
  {
    id: "menus",
    name: "Menus",
    category: "Packaging & Print",
    description: "Menu design for restaurants, cafés, and hospitality brands.",
  },
  {
    id: "posters",
    name: "Posters",
    category: "Packaging & Print",
    description: "Large-format poster design prepared for professional print production.",
  },
  {
    id: "print-ready-marketing",
    name: "Print-Ready Marketing Materials",
    category: "Packaging & Print",
    description: "Complete marketing collateral delivered with correct specs for any print vendor.",
  },
];

const creativeDesign: ServiceCatalogItem[] = [
  {
    id: "digital-illustrations",
    name: "Digital Illustrations",
    category: "Creative Design",
    description: "Custom illustration and creative artwork with a distinctive signature style.",
  },
  {
    id: "photo-editing",
    name: "Photo Editing",
    category: "Creative Design",
    description: "Professional retouching, color grading, and image enhancement.",
  },
  {
    id: "photo-manipulation",
    name: "Photo Manipulation",
    category: "Creative Design",
    description: "Creative composites and visual storytelling crafted from real photography.",
  },
  {
    id: "creative-compositions",
    name: "Creative Compositions",
    category: "Creative Design",
    description: "Original visual compositions for campaigns, covers, and key brand moments.",
  },
  {
    id: "custom-visual-assets",
    name: "Custom Visual Assets",
    category: "Creative Design",
    description: "Bespoke icons, patterns, and graphic elements built for your brand.",
  },
  {
    id: "presentation-design",
    name: "Presentation Design",
    category: "Creative Design",
    description: "Polished slide decks for pitches, webinars, and internal communication.",
  },
  {
    id: "infographics",
    name: "Infographics",
    category: "Creative Design",
    description: "Complex information made clear, visual, and genuinely enjoyable.",
  },
];

const uiuxDesign: ServiceCatalogItem[] = [
  {
    id: "website-interface-design",
    name: "Website Interface Design",
    category: "UI/UX Design",
    description: "Beautiful, conversion-focused website interfaces designed in Figma.",
  },
  {
    id: "mobile-interface-design",
    name: "Mobile Application Interface Design",
    category: "UI/UX Design",
    description: "Intuitive mobile app interfaces with clarity, usability, and personality.",
  },
  {
    id: "wireframes",
    name: "Wireframes",
    category: "UI/UX Design",
    description: "Low-fidelity structures that align user experience before pixels are placed.",
  },
  {
    id: "interactive-prototypes",
    name: "Interactive Prototypes",
    category: "UI/UX Design",
    description: "Clickable prototypes that bring flows to life before development begins.",
  },
  {
    id: "figma-design",
    name: "Figma Design",
    category: "UI/UX Design",
    description: "Component libraries, design tokens, and systems built natively in Figma.",
  },
  {
    id: "user-experience-design",
    name: "User Experience Design",
    category: "UI/UX Design",
    description: "Research-informed UX design focused on clarity, usability, and conversion.",
  },
];

export const serviceCatalogCategories: ServiceCatalogCategory[] = [
  { id: "graphic-design", label: "Graphic Design", items: graphicDesign },
  { id: "brand-identity-design", label: "Brand Identity Design", items: brandIdentity },
  { id: "social-media-design", label: "Social Media Design", items: socialMediaDesign },
  { id: "marketing-advertising-design", label: "Marketing & Advertising Design", items: marketingAdvertising },
  { id: "packaging-print-design", label: "Packaging & Print Design", items: packagingPrint },
  { id: "creative-design", label: "Creative Design", items: creativeDesign },
  { id: "ui-ux-design", label: "UI/UX Design", items: uiuxDesign },
];