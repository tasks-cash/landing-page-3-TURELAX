/**
 * Navigation & footer structure — single source of truth.
 * French is the default label language; English provided for the switcher.
 */

export interface NavLink {
  href: string;
  label: { fr: string; en: string };
  children?: NavLink[];
}

export const mainNav: NavLink[] = [
  {
    href: "/collections",
    label: { fr: "Collections", en: "Collections" },
  },
  {
    href: "/produits",
    label: { fr: "Produits", en: "Products" },
  },
  { href: "/sur-mesure", label: { fr: "Sur mesure", en: "Custom" } },
  { href: "/professionnels", label: { fr: "Professionnels", en: "Professionals" } },
  { href: "/a-propos", label: { fr: "À propos", en: "About" } },
];

export const utilityNav = {
  search: "/recherche",
  favorites: "/favoris",
  account: "/client",
  quote: "/devis",
};

export const footerNav = {
  catalog: [
    { href: "/produits", label: { fr: "Tous les produits", en: "All products" } },
    { href: "/categories", label: { fr: "Catégories", en: "Categories" } },
    { href: "/collections", label: { fr: "Collections", en: "Collections" } },
    { href: "/recherche", label: { fr: "Rechercher", en: "Search" } },
  ],
  services: [
    { href: "/sur-mesure", label: { fr: "Produits sur mesure", en: "Custom products" } },
    { href: "/professionnels", label: { fr: "Achat professionnel", en: "Professional purchasing" } },
    { href: "/comment-ca-marche", label: { fr: "Comment ça marche", en: "How it works" } },
    { href: "/devis", label: { fr: "Demander un devis", en: "Request a quote" } },
  ],
  company: [
    { href: "/a-propos", label: { fr: "À propos", en: "About" } },
    { href: "/contact", label: { fr: "Contact", en: "Contact" } },
    { href: "/faq", label: { fr: "FAQ", en: "FAQ" } },
    { href: "/client", label: { fr: "Mon compte", en: "My account" } },
  ],
  legal: [
    { href: "/legal/mentions-legales", label: { fr: "Mentions légales", en: "Legal notice" } },
    { href: "/legal/cgv", label: { fr: "Conditions générales de vente", en: "Terms of sale" } },
    { href: "/legal/confidentialite", label: { fr: "Confidentialité", en: "Privacy" } },
    { href: "/legal", label: { fr: "Centre légal", en: "Legal centre" } },
  ],
};
