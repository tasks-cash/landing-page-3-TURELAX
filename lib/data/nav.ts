/**
 * Navigation data — TURELAX.
 *
 * Backward-compatible shape (`navLinks`, `footerLinks`, `siteMapGroups`).
 * The authoritative navigation structure lives in `lib/config/navigation.ts`.
 */

import { footerNav, mainNav } from "@/lib/config/navigation";

export const navLinks = [
  { href: "/", label: "Accueil" },
  ...mainNav.map((link) => ({ href: link.href, label: link.label.fr })),
  { href: "/contact", label: "Contact" },
];

export const footerLinks = {
  catalogue: footerNav.catalog.map((l) => ({ href: l.href, label: l.label.fr })),
  services: footerNav.services.map((l) => ({ href: l.href, label: l.label.fr })),
  company: footerNav.company.map((l) => ({ href: l.href, label: l.label.fr })),
  legal: footerNav.legal.map((l) => ({ href: l.href, label: l.label.fr })),
};

/** Mega-menu style grouped links for site map pages */
export const siteMapGroups = {
  catalogue: [
    { href: "/produits", label: "Tous les produits" },
    { href: "/categories", label: "Catégories" },
    { href: "/collections", label: "Collections" },
    { href: "/recherche", label: "Rechercher" },
    { href: "/favoris", label: "Favoris" },
  ],
  services: [
    { href: "/sur-mesure", label: "Produits sur mesure" },
    { href: "/professionnels", label: "Achat professionnel" },
    { href: "/devis", label: "Demander un devis" },
    { href: "/comment-ca-marche", label: "Comment ça marche" },
  ],
  company: [
    { href: "/a-propos", label: "À propos" },
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "FAQ" },
    { href: "/legal", label: "Centre légal" },
  ],
};