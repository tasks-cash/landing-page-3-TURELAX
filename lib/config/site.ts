/** Site-wide technical and SEO configuration. */

export const site = {
  /** Canonical production domain (per owner). DNS/deployment out of scope. */
  url: "https://turelax.store",
  name: "TURELAX",
  defaultLocale: "fr" as const,
  locales: ["fr", "en"] as const,
  /** Cookie used to persist the visitor language choice. */
  localeCookie: "turelax_locale",
  seo: {
    defaultTitle: {
      fr: "TURELAX — Du design à la réalité | Mobilier, bois, palettes et sur-mesure",
      en: "TURELAX — From Design to Reality | Furniture, wood, pallets & custom products",
    },
    titleTemplate: {
      fr: "%s | TURELAX",
      en: "%s | TURELAX",
    },
    description: {
      fr: "TURELAX — catalogue premium de mobilier, produits en bois, créations sur palettes, emballages et équipements professionnels. Découvrez, personnalisez, demandez un devis.",
      en: "TURELAX — a premium catalogue of furniture, wood products, pallet creations, packaging and professional equipment. Explore, customise and request a quote.",
    },
  },
} as const;

export const LOCALE_COOKIE = site.localeCookie;

export type Site = typeof site;
export type Locale = (typeof site.locales)[number];
