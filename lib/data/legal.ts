/**
 * TURELAX legal document drafts — French / English.
 *
 * STATUS: DRAFTS PENDING INDEPENDENT LEGAL REVIEW.
 * Based on current official French legal requirements (LCEN / Code de la
 * consommation / RGPD) with owner-supplied company information only.
 * Do NOT invent hosting details, mediators, VAT status, shipping countries,
 * payment methods or delivery guarantees — placeholders are marked.
 */

import type { LocalizedText } from "@/lib/catalog/types";

const lt = (fr: string, en: string): LocalizedText => ({ fr, en });

export interface LegalDocument {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  updatedAt: string;
  sections: { heading: LocalizedText; paragraphs: LocalizedText[] }[];
}

const EDITOR_NOTE = lt(
  "Brouillon destiné à relecture juridique indépendante. Les éléments non confirmés (hébergeur, médiateur, pays de livraison, moyens de paiement) restent à compléter avant toute mise en ligne commerciale.",
  "Draft for independent legal review. Unconfirmed elements (host, mediator, delivery countries, payment methods) must be completed before any commercial launch."
);

export const legalDocuments: LegalDocument[] = [
  {
    slug: "mentions-legales",
    title: lt("Mentions légales", "Legal notice"),
    summary: lt(
      "Identité de l'éditeur, coordonnées et informations d'immatriculation de TURELAX.",
      "Publisher identity, contact details and registration information for TURELAX."
    ),
    updatedAt: "2026-12-03",
    sections: [
      {
        heading: lt("Éditeur du site", "Website publisher"),
        paragraphs: [
          lt(
            "Le site turelax.store est édité par Turelax, SASU (société par actions simplifiée unipersonnelle) au capital social de 500 EUR, immatriculée au Registre du commerce et des sociétés de Paris sous le numéro SIREN 130823388 — SIRET 13082338800017 — RCS Paris 130 823 388. N° de gestion : 2026B48796. EUID : FR7501.130823388.",
            "The website turelax.store is published by Turelax, a SASU (single-shareholder simplified joint-stock company) with share capital of EUR 500, registered with the Paris Trade and Companies Register under SIREN 130823388 — SIRET 13082338800017 — RCS Paris 130 823 388. Registration no.: 2026B48796. EUID: FR7501.130823388."
          ),
          lt(
            "Adresse du siège social : Bureau 326, 59 rue de Ponthieu, 75008 Paris, France. Adresse électronique : support@turelax.online. Téléphone : +33 7 51 19 28 90. Activité (APE 46.90Z) : commerce de gros (commerce interentreprises) non spécialisé.",
            "Registered office: Bureau 326, 59 rue de Ponthieu, 75008 Paris, France. Email: support@turelax.online. Phone: +33 7 51 19 28 90. Activity (APE 46.90Z): non-specialised wholesale trade (B2B)."
          ),
          lt(
            "Numéro de TVA intracommunautaire fourni par l'exploitant : FR28130823388 — vérification indépendante en cours ; ce numéro n'est pas présenté comme vérifié.",
            "EU VAT number supplied by the operator: FR28130823388 — independent verification pending; this number is not presented as verified."
          ),
        ],
      },
      {
        heading: lt("Directeur de la publication", "Publication director"),
        paragraphs: [
          lt(
            "Le directeur de la publication est le représentant légal de Turelax SASU.",
            "The publication director is the legal representative of Turelax SASU."
          ),
        ],
      },
      {
        heading: lt("Hébergement", "Hosting"),
        paragraphs: [
          lt(
            "[À COMPLÉTER — hébergeur non confirmé à ce stade.] Les informations relatives à l'hébergeur seront ajoutées dès que la solution d'hébergement sera retenue.",
            "[TO BE COMPLETED — host not confirmed at this stage.] Hosting information will be added once the hosting solution is chosen."
          ),
        ],
      },
      {
        heading: lt("Propriété intellectuelle", "Intellectual property"),
        paragraphs: [
          lt(
            "L'ensemble des contenus du site (textes, visuels, charte graphique, structure) est protégé par le droit de la propriété intellectuelle. Toute reproduction, représentation ou exploitation non autorisée est interdite sans accord écrit préalable de Turelax.",
            "All website content (texts, visuals, graphic identity, structure) is protected by intellectual property law. Any unauthorised reproduction, representation or exploitation is prohibited without prior written consent from Turelax."
          ),
        ],
      },
      {
        heading: lt("Contact", "Contact"),
        paragraphs: [
          lt(
            "Pour toute question relative au site ou aux présentes mentions : support@turelax.online ou +33 7 51 19 28 90.",
            "For any question regarding the website or this legal notice: support@turelax.online or +33 7 51 19 28 90."
          ),
          EDITOR_NOTE,
        ],
      },
    ],
  },
  {
    slug: "cgv",
    title: lt("Conditions générales de vente", "General terms and conditions of sale"),
    summary: lt(
      "Cadre applicable aux ventes de produits TURELAX, sur devis et sur commande.",
      "Framework applicable to TURELAX product sales, quoted and made to order."
    ),
    updatedAt: "2026-12-03",
    sections: [
      {
        heading: lt("Objet et champ d'application", "Purpose and scope"),
        paragraphs: [
          lt(
            "Les présentes conditions générales de vente régissent les ventes de produits proposés par Turelax (mobilier, produits en bois, palettes et créations, emballages, équipements professionnels, produits pour la maison et le jardin). Toute commande est précédée d'un devis accepté par le client, qui précise les spécifications, les quantités, les prix et les délais.",
            "These general terms and conditions govern the sale of products offered by Turelax (furniture, wood products, pallets and creations, packaging, professional equipment, home and garden products). Every order follows a quotation accepted by the customer, specifying the specifications, quantities, prices and lead times."
          ),
          lt(
            "L'acceptation d'un devis vaut acceptation des présentes conditions générales de vente.",
            "Accepting a quotation implies acceptance of these general terms and conditions of sale."
          ),
        ],
      },
      {
        heading: lt("Prix et devis", "Prices and quotations"),
        paragraphs: [
          lt(
            "Les prix sont indiqués en euros. Les produits sont proposés sur devis : les prix définitifs figurent sur le devis envoyé au client. Sauf mention contraire, les prix n'incluent pas les frais de livraison, qui sont précisés dans le devis.",
            "Prices are in euros. Products are quoted on request: final prices appear on the quotation sent to the customer. Unless stated otherwise, prices exclude delivery costs, which are specified in the quotation."
          ),
        ],
      },
      {
        heading: lt("Commandes sur mesure", "Custom orders"),
        paragraphs: [
          lt(
            "Les produits personnalisés (dimensions, matières, finitions, marquage) sont fabriqués selon les spécifications validées par le client dans le devis. Les caractéristiques des produits de démonstration présentés sur le site sont fournies à titre indicatif et ne constituent pas un engagement contractuel.",
            "Custom products (dimensions, materials, finishes, marking) are manufactured according to the specifications validated by the customer in the quotation. The characteristics of demonstration products shown on the website are provided for information only and do not constitute a contractual commitment."
          ),
        ],
      },
      {
        heading: lt("Délais et livraison", "Lead times and delivery"),
        paragraphs: [
          lt(
            "Les délais de production et de livraison sont indiqués dans le devis. Turelax s'engage sur les délais convenus dans le devis accepté, sous réserve des cas de force majeure. [Pays de livraison et modalités logistiques à compléter avant mise en ligne.]",
            "Production and delivery lead times are stated in the quotation. Turelax undertakes to meet the deadlines agreed in the accepted quotation, subject to force majeure. [Delivery countries and logistics terms to be completed before launch.]"
          ),
        ],
      },
      {
        heading: lt("Paiement", "Payment"),
        paragraphs: [
          lt(
            "Les modalités de paiement (acompte, solde, échéances) figurent sur le devis et la facture. [Moyens de paiement acceptés à confirmer.] Aucun paiement en ligne n'est proposé sur le site à ce stade.",
            "Payment terms (deposit, balance, instalments) appear on the quotation and the invoice. [Accepted payment methods to be confirmed.] No online payment is offered on the website at this stage."
          ),
        ],
      },
      {
        heading: lt("Droit applicable et litiges", "Governing law and disputes"),
        paragraphs: [
          lt(
            "Les présentes conditions sont soumises au droit français. En cas de litige, une solution amiable sera recherchée avant toute action judiciaire. [Médiateur de la consommation à désigner conformément à l'article L.612-1 du code de la consommation.]",
            "These terms are governed by French law. In the event of a dispute, an amicable solution will be sought before any legal action. [Consumer mediator to be appointed in accordance with Article L.612-1 of the French Consumer Code.]"
          ),
          EDITOR_NOTE,
        ],
      },
    ],
  },
  {
    slug: "cgu",
    title: lt("Conditions générales d'utilisation", "General terms of use"),
    summary: lt("Règles d'utilisation du site turelax.store.", "Rules for using the turelax.store website."),
    updatedAt: "2026-12-03",
    sections: [
      {
        heading: lt("Acceptation", "Acceptance"),
        paragraphs: [
          lt(
            "L'utilisation du site turelax.store implique l'acceptation pleine et entière des présentes conditions générales d'utilisation. Le site est accessible gratuitement à tout utilisateur disposant d'un accès à Internet.",
            "Using the turelax.store website implies full acceptance of these terms of use. The website is freely accessible to any user with an Internet connection."
          ),
        ],
      },
      {
        heading: lt("Services proposés", "Services offered"),
        paragraphs: [
          lt(
            "Le site présente un catalogue de produits, permet d'envoyer des demandes de devis, de personnalisation et de contact, et propose un espace client. Les produits sont disponibles sur devis ; le site ne propose pas d'achat en ligne direct.",
            "The website presents a product catalogue, allows quote, customisation and contact requests, and offers a customer area. Products are available on quotation; the website does not offer direct online purchasing."
          ),
        ],
      },
      {
        heading: lt("Responsabilité", "Liability"),
        paragraphs: [
          lt(
            "Turelax s'efforce d'assurer l'exactitude des informations publiées, sans garantir l'absence d'erreurs ou d'interruptions. Les visuels de démonstration sont des concepts et ne représentent pas un stock disponible.",
            "Turelax endeavours to ensure the accuracy of published information, without guaranteeing the absence of errors or interruptions. Demonstration visuals are concepts and do not represent available stock."
          ),
          EDITOR_NOTE,
        ],
      },
    ],
  },
  {
    slug: "confidentialite",
    title: lt("Politique de confidentialité", "Privacy policy"),
    summary: lt(
      "Données collectées, finalités et droits des personnes (RGPD).",
      "Data collected, purposes and individuals' rights (GDPR)."
    ),
    updatedAt: "2026-12-03",
    sections: [
      {
        heading: lt("Données collectées", "Data collected"),
        paragraphs: [
          lt(
            "Turelax collecte les données transmises volontairement via ses formulaires : nom, adresse électronique, téléphone, entreprise, informations sur les demandes de devis, de personnalisation ou de contact. Les données de compte client sont collectées lors de la création d'un compte.",
            "Turelax collects data voluntarily submitted through its forms: name, email address, phone, company, information about quote, customisation or contact requests. Customer account data is collected when an account is created."
          ),
        ],
      },
      {
        heading: lt("Finalités et base légale", "Purposes and legal basis"),
        paragraphs: [
          lt(
            "Les données sont traitées pour répondre aux demandes, préparer les devis, exécuter les commandes et améliorer le service, sur la base de mesures précontractuelles, de l'exécution du contrat et de l'intérêt légitime de Turelax.",
            "Data is processed to answer requests, prepare quotations, fulfil orders and improve the service, on the basis of pre-contractual measures, contract performance and Turelax's legitimate interest."
          ),
        ],
      },
      {
        heading: lt("Conservation, destinataires et droits", "Retention, recipients and rights"),
        paragraphs: [
          lt(
            "Les données sont conservées pendant la durée nécessaire au traitement des demandes et aux obligations légales. Elles ne sont ni vendues ni louées. Conformément au RGPD, toute personne peut exercer ses droits d'accès, de rectification, d'effacement, d'opposition et de portabilité en écrivant à support@turelax.online. Réclamation possible auprès de la CNIL.",
            "Data is kept for the time needed to process requests and meet legal obligations. It is neither sold nor rented. Under the GDPR, anyone may exercise their rights of access, rectification, erasure, objection and portability by writing to support@turelax.online. Complaints may be filed with the CNIL."
          ),
          EDITOR_NOTE,
        ],
      },
    ],
  },
  {
    slug: "cookies",
    title: lt("Politique de cookies", "Cookie policy"),
    summary: lt("Cookies utilisés sur turelax.store.", "Cookies used on turelax.store."),
    updatedAt: "2026-12-03",
    sections: [
      {
        heading: lt("Cookies utilisés", "Cookies used"),
        paragraphs: [
          lt(
            "Le site utilise des cookies strictement nécessaires à son fonctionnement : mémorisation de la langue choisie, mémorisation locale des favoris et maintien de session pour les espaces authentifiés. Les favoris des visiteurs non connectés sont stockés localement dans le navigateur.",
            "The website uses cookies that are strictly necessary for its operation: remembering the chosen language, local favorites storage and session maintenance for authenticated areas. Anonymous visitor favorites are stored locally in the browser."
          ),
        ],
      },
      {
        heading: lt("Cookies analytiques et tiers", "Analytics and third-party cookies"),
        paragraphs: [
          lt(
            "Aucun cookie publicitaire ou de mesure d'audience tiers n'est activé à ce stade. Si de tels outils sont ajoutés ultérieurement, un mécanisme de consentement préalable sera mis en place.",
            "No advertising or third-party analytics cookies are enabled at this stage. If such tools are added later, a prior consent mechanism will be put in place."
          ),
          EDITOR_NOTE,
        ],
      },
    ],
  },
  {
    slug: "remboursement",
    title: lt("Politique de remboursement", "Refund policy"),
    summary: lt(
      "Remboursements des produits standard et sur mesure.",
      "Refunds for standard and customised products."
    ),
    updatedAt: "2026-12-03",
    sections: [
      {
        heading: lt("Produits standard", "Standard products"),
        paragraphs: [
          lt(
            "Pour les produits non personnalisés, le droit de rétractation s'applique. Les remboursements sont effectués sur le moyen de paiement utilisé lors de la commande, après réception et contrôle du produit retourné.",
            "For non-customised products, the right of withdrawal applies. Refunds are made using the payment method used for the order, after receipt and inspection of the returned product."
          ),
        ],
      },
      {
        heading: lt("Produits personnalisés", "Customised products"),
        paragraphs: [
          lt(
            "Conformément à l'article L221-28 du code de la consommation, le droit de rétractation ne s'applique pas aux biens confectionnés selon les spécifications du consommateur ou nettement personnalisés. Les produits sur mesure validés par devis ne sont donc pas remboursables, sauf défaut de conformité.",
            "Under Article L221-28 of the French Consumer Code, the right of withdrawal does not apply to goods made to the consumer's specifications or clearly personalised. Products customised under an accepted quotation are therefore non-refundable, except in case of lack of conformity."
          ),
          EDITOR_NOTE,
        ],
      },
    ],
  },
  {
    slug: "retour",
    title: lt("Politique de retour", "Return policy"),
    summary: lt("Modalités de retour des produits.", "Product return terms."),
    updatedAt: "2026-12-03",
    sections: [
      {
        heading: lt("Retours de produits standard", "Returns of standard products"),
        paragraphs: [
          lt(
            "Toute demande de retour doit être adressée à support@turelax.online en précisant la référence du devis ou de la commande. Après accord, le produit doit être retourné dans son état d'origine, complet et protégé pour le transport. Les frais de retour sont à la charge du client, sauf défaut de conformité.",
            "Any return request must be sent to support@turelax.online with the quotation or order reference. After approval, the product must be returned in its original condition, complete and protected for transport. Return costs are borne by the customer, except in case of lack of conformity."
          ),
        ],
      },
      {
        heading: lt("Produits sur mesure", "Custom products"),
        paragraphs: [
          lt(
            "Les produits fabriqués selon les spécifications du client ne sont pas repris, sauf défaut ou non-conformité constatés. Dans ce cas, Turelax organise la reprise ou la réparation selon la situation.",
            "Products manufactured to the customer's specifications are not taken back, except for proven defects or non-conformity. In that case, Turelax arranges collection or repair depending on the situation."
          ),
          EDITOR_NOTE,
        ],
      },
    ],
  },
  {
    slug: "livraison",
    title: lt("Politique de livraison", "Delivery policy"),
    summary: lt("Production, expédition et livraison des produits TURELAX.", "Production, shipping and delivery of TURELAX products."),
    updatedAt: "2026-12-03",
    sections: [
      {
        heading: lt("Production et expédition", "Production and shipping"),
        paragraphs: [
          lt(
            "Les produits sont fabriqués ou préparés après acceptation du devis. Les délais de production et d'expédition sont indiqués dans le devis. Les produits peuvent être livrés par transporteur ou selon les modalités convenues avec le client.",
            "Products are manufactured or prepared after acceptance of the quotation. Production and shipping lead times are stated in the quotation. Products may be delivered by carrier or according to the terms agreed with the customer."
          ),
        ],
      },
      {
        heading: lt("Zones de livraison et réception", "Delivery areas and receipt"),
        paragraphs: [
          lt(
            "[Zones de livraison et tarifs de transport à compléter avant mise en ligne commerciale.] À la réception, le client vérifie l'état du colis et signale toute réserve auprès du transporteur et de Turelax dans les meilleurs délais.",
            "[Delivery areas and shipping rates to be completed before commercial launch.] On receipt, the customer checks the condition of the parcel and reports any reservations to the carrier and to Turelax as soon as possible."
          ),
          EDITOR_NOTE,
        ],
      },
    ],
  },
  {
    slug: "annulation",
    title: lt("Politique d'annulation", "Cancellation policy"),
    summary: lt("Annulation de devis, commandes et productions.", "Cancellation of quotations, orders and production."),
    updatedAt: "2026-12-03",
    sections: [
      {
        heading: lt("Avant validation du devis", "Before accepting the quotation"),
        paragraphs: [
          lt(
            "Une demande de devis n'engage à rien et peut être abandonnée à tout moment sans frais.",
            "A quote request is not binding and can be abandoned at any time at no cost."
          ),
        ],
      },
      {
        heading: lt("Après validation du devis", "After accepting the quotation"),
        paragraphs: [
          lt(
            "L'annulation d'une commande validée doit être notifiée par écrit à support@turelax.online. Si la production n'a pas commencé, l'annulation est possible sans frais de production. Une fois la production lancée — en particulier pour les produits personnalisés — des frais correspondant aux travaux réalisés peuvent rester dus.",
            "Cancellation of an accepted order must be notified in writing to support@turelax.online. If production has not started, cancellation is possible without production costs. Once production has begun — especially for custom products — charges corresponding to the work already carried out may remain due."
          ),
          EDITOR_NOTE,
        ],
      },
    ],
  },
  {
    slug: "paiement",
    title: lt("Politique de paiement", "Payment policy"),
    summary: lt("Modalités de paiement des commandes.", "Payment terms for orders."),
    updatedAt: "2026-12-03",
    sections: [
      {
        heading: lt("Modalités", "Terms"),
        paragraphs: [
          lt(
            "Les modalités de paiement (acompte à la commande, solde avant expédition ou à la livraison, éventuelles échéances) sont précisées sur chaque devis et chaque facture. Les factures sont émises en euros par Turelax SASU.",
            "Payment terms (deposit on order, balance before shipping or on delivery, possible instalments) are specified on each quotation and invoice. Invoices are issued in euros by Turelax SASU."
          ),
        ],
      },
      {
        heading: lt("Moyens de paiement", "Payment methods"),
        paragraphs: [
          lt(
            "[Moyens de paiement acceptés à confirmer avant mise en ligne : virement bancaire, et tout autre moyen convenu.] Aucun paiement en ligne ni encaissement automatique n'est proposé sur le site turelax.store à ce stade.",
            "[Accepted payment methods to be confirmed before launch: bank transfer and any other agreed method.] No online payment or automatic charging is offered on turelax.store at this stage."
          ),
          lt(
            "En cas de retard de paiement, des pénalités peuvent s'appliquer conformément aux dispositions légales en vigueur (article L.441-10 du code de commerce).",
            "In the event of late payment, penalties may apply in accordance with the legal provisions in force (Article L.441-10 of the French Commercial Code)."
          ),
          EDITOR_NOTE,
        ],
      },
    ],
  },
  {
    slug: "retractation",
    title: lt("Droit de rétractation", "Right of withdrawal"),
    summary: lt("Droit de rétractation de quatorze jours et exceptions.", "Fourteen-day right of withdrawal and exceptions."),
    updatedAt: "2026-12-03",
    sections: [
      {
        heading: lt("Principe", "Principle"),
        paragraphs: [
          lt(
            "Conformément à l'article L221-18 du code de la consommation, le consommateur dispose d'un délai de quatorze (14) jours à compter de la réception du bien pour exercer son droit de rétractation sans avoir à motiver sa décision. La notification s'effectue par e-mail à support@turelax.online.",
            "Under Article L221-18 of the French Consumer Code, consumers have fourteen (14) days from receipt of the goods to exercise their right of withdrawal without having to give a reason. Notification is made by email to support@turelax.online."
          ),
        ],
      },
      {
        heading: lt("Exceptions", "Exceptions"),
        paragraphs: [
          lt(
            "Conformément à l'article L221-28 du code de la consommation, le droit de rétractation ne s'applique pas aux biens confectionnés selon les spécifications du consommateur ou nettement personnalisés. Les produits TURELAX réalisés sur mesure entrent dans cette exception. Les modalités de remboursement figurent dans la politique de remboursement.",
            "Under Article L221-28 of the French Consumer Code, the right of withdrawal does not apply to goods made to the consumer's specifications or clearly personalised. TURELAX custom products fall under this exception. Refund terms are set out in the refund policy."
          ),
          EDITOR_NOTE,
        ],
      },
    ],
  },
  {
    slug: "garanties",
    title: lt("Garanties", "Warranties"),
    summary: lt("Garanties légales applicables aux produits vendus.", "Legal warranties applicable to products sold."),
    updatedAt: "2026-12-03",
    sections: [
      {
        heading: lt("Garantie de conformité", "Legal guarantee of conformity"),
        paragraphs: [
          lt(
            "Tous les produits vendus par Turelax bénéficient de la garantie légale de conformité (articles L.217-4 et suivants du code de la consommation) et de la garantie des vices cachés (articles 1641 et suivants du code civil). En cas de défaut de conformité, le client peut demander la réparation ou le remplacement du produit, ou, à défaut, la réduction du prix ou la résolution de la vente.",
            "All products sold by Turelax benefit from the legal guarantee of conformity (Articles L.217-4 et seq. of the French Consumer Code) and the warranty against hidden defects (Articles 1641 et seq. of the French Civil Code). In case of lack of conformity, the customer may request repair or replacement of the product, or, failing that, a price reduction or rescission of the sale."
          ),
        ],
      },
      {
        heading: lt("Caractère artisanal des produits", "Craft nature of the products"),
        paragraphs: [
          lt(
            "Les produits en bois sont des matières naturelles : les variations de grain, de teinte et de texture sont inhérentes à la matière et ne constituent pas des défauts. Les produits de démonstration présentés sur le site sont des concepts et ne constituent pas une offre de garantie.",
            "Wood products are natural materials: variations in grain, colour and texture are inherent to the material and are not defects. Demonstration products presented on the website are concepts and do not constitute a warranty offer."
          ),
          EDITOR_NOTE,
        ],
      },
    ],
  },
  {
    slug: "propriete-intellectuelle",
    title: lt("Propriété intellectuelle", "Intellectual property"),
    summary: lt("Protection des contenus et créations TURELAX.", "Protection of TURELAX content and creations."),
    updatedAt: "2026-12-03",
    sections: [
      {
        heading: lt("Contenus du site", "Website content"),
        paragraphs: [
          lt(
            "La structure du site, les textes, les visuels, la charte graphique et les signes distinctifs sont protégés par le droit de la propriété intellectuelle. Toute reproduction totale ou partielle sans autorisation écrite de Turelax est interdite.",
            "The website structure, texts, visuals, graphic identity and distinctive signs are protected by intellectual property law. Any total or partial reproduction without written permission from Turelax is prohibited."
          ),
        ],
      },
      {
        heading: lt("Créations sur mesure", "Custom creations"),
        paragraphs: [
          lt(
            "Les droits sur les créations personnalisées réalisées pour le client sont définis dans le devis. Sauf mention contraire, le client dispose d'un droit d'utilisation des produits livrés, tandis que Turelax conserve ses droits sur ses méthodes, modèles et savoir-faire.",
            "Rights in custom creations produced for the customer are defined in the quotation. Unless stated otherwise, the customer has a right of use of the delivered products, while Turelax retains its rights over its methods, models and know-how."
          ),
          EDITOR_NOTE,
        ],
      },
    ],
  },
  {
    slug: "mediation",
    title: lt("Médiation et règlement des litiges", "Mediation and dispute resolution"),
    summary: lt("Règlement amiable et médiation de la consommation.", "Amicable settlement and consumer mediation."),
    updatedAt: "2026-12-03",
    sections: [
      {
        heading: lt("Règlement amiable", "Amicable settlement"),
        paragraphs: [
          lt(
            "En cas de litige, le client est invité à contacter en priorité Turelax à support@turelax.online afin de rechercher une solution amiable. La langue de traitement des réclamations est le français (traduction possible en anglais).",
            "In the event of a dispute, customers are invited to contact Turelax first at support@turelax.online to seek an amicable solution. The processing language for complaints is French (English translation available)."
          ),
        ],
      },
      {
        heading: lt("Médiation de la consommation", "Consumer mediation"),
        paragraphs: [
          lt(
            "Conformément à l'article L.612-1 du code de la consommation, le consommateur peut recourir gratuitement à un médiateur de la consommation en vue de la résolution amiable d'un litige. [Médiateur de la consommation à désigner par Turelax avant toute mise en ligne commerciale — informations non communiquées à ce stade.]",
            "Under Article L.612-1 of the French Consumer Code, consumers may use a consumer mediator free of charge with a view to resolving a dispute amicably. [Consumer mediator to be appointed by Turelax before any commercial launch — information not available at this stage.]"
          ),
          lt(
            "La plateforme européenne de règlement en ligne des litiges est accessible aux consommateurs de l'Union européenne.",
            "The European Online Dispute Resolution platform is available to consumers in the European Union."
          ),
          EDITOR_NOTE,
        ],
      },
    ],
  },
];

export function getLegalDocument(slug: string): LegalDocument | null {
  return legalDocuments.find((doc) => doc.slug === slug) ?? null;
}