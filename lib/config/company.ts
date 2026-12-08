/**
 * TURELAX — central company information (single source of truth).
 *
 * Update contact details, legal identifiers and slogans HERE only.
 * Nothing else in the project should hardcode this information.
 *
 * Official contact configuration (owner-supplied):
 * - Website domain: turelax.store (https://turelax.store)
 * - Public support email: support@turelax.online  (all customer-facing use)
 * - Internal admin email: admin@turelax.online    (internal notifications only —
 *   never displayed publicly and never used to grant administrator privileges)
 * - Telephone: +33751192890 / display +33 7 51 19 28 90
 *
 * Note: the website domain (turelax.store) differs from the email domain
 * (turelax.online) by owner decision — do not "fix" one to match the other.
 *
 * VAT note: the number below was supplied by the owner and is recorded as
 * "pending independent verification" — it must never be presented as verified.
 */

export const company = {
  brand: "TURELAX",
  name: "Turelax",
  legalName: "Turelax",
  legalForm: "SASU — Société par actions simplifiée unipersonnelle",
  shortLegalForm: "SASU",
  slogan: {
    fr: "Du design à la réalité.",
    en: "From Design to Reality.",
  },
  website: "https://turelax.store",
  websiteUrl: "https://turelax.store",
  domain: "turelax.store",
  websiteDomain: "turelax.store",
  /** Public support / customer-facing email (owner-supplied). */
  email: "support@turelax.online",
  supportEmail: "support@turelax.online",
  emailUri: "mailto:support@turelax.online",
  /** Internal administration email — NOT for public display. */
  adminEmail: "admin@turelax.online",
  phone: "+33751192890",
  phoneDisplay: "+33 7 51 19 28 90",
  phoneUri: "tel:+33751192890",
  address: {
    line1: "Bureau 326",
    line2: "59 rue de Ponthieu",
    postalCode: "75008",
    city: "Paris",
    country: "France",
    countryCode: "FR",
    full: "Bureau 326, 59 rue de Ponthieu, 75008 Paris, France",
  },
  registration: {
    siren: "130823388",
    /** Grouped display form (register notation) for public company cards. */
    sirenDisplay: "130 823 388",
    siret: "13082338800017",
    siretDisplay: "130 823 388 00017",
    rcs: "Paris",
    rcsDisplay: "RCS Paris 130 823 388",
    rcsNumberDisplay: "Paris 130 823 388",
    gestion: "2026B48796",
    euid: "FR7501.130823388",
    shareCapital: "500 EUR",
    shareCapitalDisplay: { fr: "Capital social : 500 EUR", en: "Share capital: EUR 500" },
    ape: "46.90Z",
    apeDescription: {
      fr: "Commerce de gros (commerce interentreprises) non spécialisé",
      en: "Non-specialised wholesale trade (B2B)",
    },
    registrationDate: "02 October 2026",
    activityStart: "29 September 2026",
    vatNumber: "FR28130823388",
    /**
     * VAT lifecycle: the number must NOT be displayed publicly until it has
     * been independently verified. Flip to "verified" only after that check.
     */
    vatStatus: "pending-verification" as "pending-verification" | "verified",
    vatDisplay: {
      fr: "TVA : FR28130823388 (vérification indépendante en cours)",
      en: "VAT: FR28130823388 (independent verification pending)",
    },
  },
  /**
   * Company line shown in the footer and legal centre.
   * Share capital is kept in `registration.shareCapital` (+ display strings)
   * and disclosed in the mandatory legal notice (/legal/mentions-legales).
   */
  companyLine: "Turelax SASU — RCS Paris 130 823 388",
  currency: "EUR",
  defaultLocale: "fr" as const,
  secondaryLocale: "en" as const,
  timezone: "Europe/Paris",
  activities: {
    fr: "Import-export de tous produits non réglementés ; achat, vente et négoce de palettes ; location de véhicules d'occasion ; achat et vente de bois et de matériel divers.",
    en: "Import and export of all non-regulated products; purchase, sale and trading of pallets; rental of used vehicles; purchase and sale of wood and miscellaneous equipment.",
  },
} as const;

export type Company = typeof company;
