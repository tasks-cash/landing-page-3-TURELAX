/**
 * TURELAX public editorial content — bilingual long-form copy.
 * Edit here to update the homepage, FAQ, About and How-it-works pages.
 */

import type { LocalizedText } from "@/lib/catalog/types";

const lt = (fr: string, en: string): LocalizedText => ({ fr, en });

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export const faqItems: FaqItem[] = [
  {
    question: lt("Comment fonctionne la demande de devis ?", "How does the quote request work?"),
    answer: lt(
      "Choisissez un produit, indiquez vos besoins (dimensions, matières, quantités) et envoyez votre demande. L'équipe TURELAX étudie votre projet et vous répond par e-mail avec une proposition adaptée.",
      "Choose a product, describe your needs (dimensions, materials, quantities) and send your request. The TURELAX team reviews your project and replies by email with a tailored proposal."
    ),
  },
  {
    question: lt(
      "Les produits sont-ils disponibles à l'achat direct ?",
      "Can products be purchased directly?"
    ),
    answer: lt(
      "Non. TURELAX fonctionne sur devis : chaque produit est personnalisable et produit selon vos spécifications. Aucun achat en ligne direct n'est proposé à ce stade.",
      "No. TURELAX works on quotation: every product is customisable and produced to your specifications. No direct online purchase is offered at this stage."
    ),
  },
  {
    question: lt("Puis-je personnaliser un produit ?", "Can I customise a product?"),
    answer: lt(
      "Oui. Dimensions, essences de bois, finitions, coloris et configurations peuvent être adaptés. Utilisez le formulaire « Sur mesure » ou contactez-nous directement.",
      "Yes. Dimensions, wood species, finishes, colours and configurations can be adapted. Use the Custom form or contact us directly."
    ),
  },
  {
    question: lt("Quels sont les délais de production ?", "What are the production lead times?"),
    answer: lt(
      "Les délais dépendent du produit, des quantités et des spécifications. Chaque devis précise le calendrier de production et de livraison proposé.",
      "Lead times depend on the product, quantities and specifications. Each quotation states the proposed production and delivery schedule."
    ),
  },
  {
    question: lt("Livrez-vous aux professionnels ?", "Do you deliver to professionals?"),
    answer: lt(
      "Oui. TURELAX accompagne les détaillants, menuisiers, embailleurs, distributeurs et acheteurs professionnels avec des devis par quantité et une coordination de production.",
      "Yes. TURELAX supports retailers, woodworkers, packaging businesses, distributors and professional buyers with quantity-based quotations and production coordination."
    ),
  },
  {
    question: lt(
      "Les visuels sont-ils des photographies de produits réels ?",
      "Are the visuals photographs of real products?"
    ),
    answer: lt(
      "Les produits de démonstration sont clairement identifiés comme des concepts : leurs visuels illustrent le design possible et ne représentent pas un stock disponible. Les produits réels ajoutés par TURELAX utiliseront leurs propres photographies.",
      "Demonstration products are clearly identified as concepts: their visuals illustrate possible design and do not represent available stock. Real products added by TURELAX will use their own photography."
    ),
  },
  {
    question: lt("Comment suivre mes demandes ?", "How can I track my requests?"),
    answer: lt(
      "Créez un compte client pour retrouver vos demandes, devis et favoris. Vous recevez également une réponse par e-mail à chaque demande envoyée.",
      "Create a customer account to find your requests, quotations and favorites. You also receive an email reply for every request sent."
    ),
  },
  {
    question: lt("Quels sont les moyens de contact de TURELAX ?", "How can I contact TURELAX?"),
    answer: lt(
      "Par e-mail à support@turelax.online ou par téléphone au +33 7 51 19 28 90. Vous pouvez aussi utiliser le formulaire de contact du site.",
      "By email at support@turelax.online or by phone at +33 7 51 19 28 90. You can also use the contact form on the website."
    ),
  },
];

export const aboutContent = {
  intro: lt(
    "TURELAX est une marque de commerce premium dédiée aux produits design : mobilier, produits en bois, créations sur palettes, emballages et équipements professionnels.",
    "TURELAX is a premium commerce brand dedicated to design products: furniture, wood products, pallet creations, packaging and professional equipment."
  ),
  body: lt(
    "Notre approche est simple : découvrir, personnaliser, demander un devis, confirmer. Chaque produit peut être adapté à vos besoins — dimensions, matières, finitions — et est produit avec des partenaires sélectionnés. TURELAX est une SASU immatriculée au RCS Paris, basée à Paris.",
    "Our approach is simple: explore, customise, request a quote, confirm. Every product can be adapted to your needs — dimensions, materials, finishes — and is produced with selected partners. TURELAX is a SASU registered with the RCS Paris, based in Paris."
  ),
  activities: lt(
    "Import-export de tous produits non réglementés ; achat, vente et négoce de palettes ; location de véhicules d'occasion ; achat et vente de bois et de matériel divers.",
    "Import and export of all non-regulated products; purchase, sale and trading of pallets; rental of used vehicles; purchase and sale of wood and miscellaneous equipment."
  ),
};

export const howItWorksSteps = [
  {
    title: lt("Explorer", "Explore"),
    text: lt(
      "Parcourez les collections et les produits, comparez les matières et les finitions.",
      "Browse collections and products, compare materials and finishes."
    ),
  },
  {
    title: lt("Personnaliser", "Customise"),
    text: lt(
      "Adaptez dimensions, matières, coloris et quantités à votre projet.",
      "Adapt dimensions, materials, colours and quantities to your project."
    ),
  },
  {
    title: lt("Demander un devis", "Request a Quote"),
    text: lt(
      "Envoyez votre demande : l'équipe TURELAX prépare une proposition.",
      "Send your request: the TURELAX team prepares a proposal."
    ),
  },
  {
    title: lt("Confirmer", "Confirm"),
    text: lt(
      "Validez la proposition pour lancer la production et la livraison.",
      "Approve the proposal to start production and delivery."
    ),
  },
];

export const materialHighlights = [
  {
    name: lt("Chêne", "Oak"),
    image: "/images/turelax/mat-oak.webp",
    text: lt("Un bois clair et durable, au grain régulier.", "A light, durable wood with an even grain."),
  },
  {
    name: lt("Noyer", "Walnut"),
    image: "/images/turelax/mat-walnut.webp",
    text: lt("Un bois foncé et chaleureux, très expressif.", "A dark, warm and expressive wood."),
  },
  {
    name: lt("Frêne", "Ash"),
    image: "/images/turelax/mat-ash.webp",
    text: lt("Clair et résistant, idéal pour les lignes fines.", "Light and strong, ideal for slender lines."),
  },
  {
    name: lt("Palettes", "Pallets"),
    image: "/images/turelax/mat-pallet.webp",
    text: lt("La matière circulaire réinventée par le design.", "Circular material reinvented through design."),
  },
];