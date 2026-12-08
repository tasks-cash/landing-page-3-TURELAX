/**
 * Company profile — TURELAX official business details.
 *
 * Backward-compatible data module: values are derived from the single source
 * of truth in `lib/config/company.ts`. Update company information THERE.
 * (Kept pages — admin, client, auth — import this module.)
 */

import { company as config } from "@/lib/config/company";

export const company = {
  name: "TURELAX",
  fullName: "Turelax",
  legalName: "Turelax",
  entityType: config.legalForm,
  state: "Paris, France",
  companyNumber: config.registration.siren,
  formationDate: config.registration.registrationDate,
  tagline: config.slogan.fr,
  navTagline: "Catalogue premium",
  description:
    "TURELAX — catalogue premium de mobilier, produits en bois, créations sur palettes, emballages et équipements professionnels. Découvrez, personnalisez, demandez un devis.",
  mission:
    "Accompagner chaque client de la découverte du produit jusqu'à la réalisation : design, personnalisation et achat professionnel.",
  vision:
    "Devenir la référence du commerce premium de produits design : mobilier, bois, palettes, emballages et équipements professionnels.",
  contactName: "TURELAX",
  email: config.email,
  phone: config.phoneDisplay,
  phoneTel: config.phone,
  address: config.address.full,
  businessHours: "",
  founded: 2026,
  employees: "",
  countries: "",
  website: config.website,
  websiteDisplay: config.domain,
  supportEmail: config.supportEmail,
  billingEmail: config.supportEmail,
  securityContact: config.supportEmail,
  /** CONFIGURE: messaging channels — empty until official accounts are confirmed. */
  whatsappUrl: "",
  telegramAdmin: "",
  telegramSupport: "",
  telegramAdminUrl: "",
  telegramSupportUrl: "",
  instagramHandle: "",
  instagramUrl: "",
} as const;

/**
 * Business figures — intentionally empty.
 * TURELAX does not publish invented statistics or achievements.
 */
export const stats: {
  label: string;
  value: number;
  suffix?: string;
  decimals?: number;
}[] = [];

/** Client logos — none published yet (no invented customer references). */
export const clientLogos: string[] = [];

/** Awards — none claimed (no invented recognitions). */
export const awards: { year: string; title: string; org: string }[] = [];

export type TechCategory = {
  name: string;
  items: string[];
};

/** Product material families presented on the public website. */
export const techCategories: TechCategory[] = [
  {
    name: "Bois",
    items: ["Chêne", "Noyer", "Hêtre", "Frêne", "Pin"],
  },
  {
    name: "Finitions",
    items: ["Huile naturelle", "Vernis mat", "Lasuré", "Brut"],
  },
  {
    name: "Palettes",
    items: ["Europe", "CP", "Sur mesure"],
  },
  {
    name: "Emballages",
    items: ["Carton", "Bois", "Contreplaqué"],
  },
];

export const techStack = techCategories.flatMap((cat) =>
  cat.items.map((name) => ({ name, category: cat.name }))
);

export const industries = [
  { name: "Mobilier", icon: "sofa" },
  { name: "Menuiserie", icon: "hammer" },
  { name: "Palettes", icon: "package" },
  { name: "Emballages", icon: "box" },
  { name: "Équipements", icon: "wrench" },
  { name: "Maison & jardin", icon: "tree" },
  { name: "Commerce", icon: "store" },
  { name: "Industrie", icon: "factory" },
  { name: "Hôtellerie", icon: "building" },
];