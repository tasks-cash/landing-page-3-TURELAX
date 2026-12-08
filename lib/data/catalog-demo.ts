/**
 * TURELAX demonstration catalog — single source for the demo dataset.
 *
 * Used to auto-seed the database on first catalogue request (`lib/catalog/
 * queries.ts`) and as the visual fallback when the database is unavailable.
 *
 * IMPORTANT: every entry here is a clearly identified demonstration concept
 * (`isDemo: true`, SKU `TLX-DEMO-*`). They are non-purchasable, always priced
 * "Prix sur devis", and must never be presented as available inventory or as
 * manufactured products. The owner replaces them with real products over time.
 */

import type {
  CatalogAttribute,
  CatalogCategory,
  CatalogCollection,
  CatalogProduct,
  LocalizedText,
} from "@/lib/catalog/types";

const lt = (fr: string, en: string): LocalizedText => ({ fr, en });

const attr = (key: string, frLabel: string, enLabel: string, frValue: string, enValue: string): CatalogAttribute => ({
  key,
  label: lt(frLabel, enLabel),
  value: lt(frValue, enValue),
});

const IMG = "/images/turelax";

/* ────────────────────────────── Categories ────────────────────────────── */

export const demoCategories: CatalogCategory[] = [
  {
    id: "cat-mobilier",
    slug: "mobilier",
    name: lt("Mobilier", "Furniture"),
    shortDescription: lt(
      "Bureaux, tables, rangements et assises en bois massif.",
      "Desks, tables, storage and seating in solid wood."
    ),
    description: lt(
      "Une sélection de mobilier contemporain pensée pour les espaces de travail, de réception et de vie. Chaque pièce peut être adaptée en dimensions, matières et finitions.",
      "A selection of contemporary furniture for work, reception and living spaces. Every piece can be adapted in dimensions, materials and finishes."
    ),
    coverImage: `${IMG}/p-table-nordique-1.webp`,
    displayOrder: 1,
    visible: true,
    featured: true,
  },
  {
    id: "cat-produits-en-bois",
    slug: "produits-en-bois",
    name: lt("Produits en bois", "Wood Products"),
    shortDescription: lt(
      "Étagères, caisses et objets en bois naturel.",
      "Shelving, crates and objects in natural wood."
    ),
    description: lt(
      "Des produits en bois qui mettent en valeur le grain, les assemblages et les finitions naturelles — pour la maison comme pour les professionnels.",
      "Wood products that celebrate grain, joinery and natural finishes — for homes and professionals alike."
    ),
    coverImage: `${IMG}/p-etagere-minimal-1.webp`,
    displayOrder: 2,
    visible: true,
    featured: true,
  },
  {
    id: "cat-palettes-et-creations",
    slug: "palettes-et-creations",
    name: lt("Palettes et créations", "Pallets and Pallet Creations"),
    shortDescription: lt(
      "Palettes et créations sur palettes, du stockage au mobilier.",
      "Pallets and pallet creations, from storage to furniture."
    ),
    description: lt(
      "Palettes standard et créations personnalisées à partir de palettes : mobilier, rangements, présentations. Une économie circulaire au service du design.",
      "Standard pallets and custom pallet creations: furniture, storage, displays. Circular thinking in service of design."
    ),
    coverImage: `${IMG}/p-lounge-palette-1.webp`,
    displayOrder: 3,
    visible: true,
    featured: true,
  },
  {
    id: "cat-emballages",
    slug: "emballages",
    name: lt("Emballages", "Packaging"),
    shortDescription: lt(
      "Coffrets, caisses et solutions d'emballage sur mesure.",
      "Boxes, crates and bespoke packaging solutions."
    ),
    description: lt(
      "Emballages en bois et carton premium, conçus pour protéger, présenter et valoriser vos produits — avec des possibilités d'impression et de marquage.",
      "Premium wood and cardboard packaging, designed to protect, present and elevate your products — with printing and marking options."
    ),
    coverImage: `${IMG}/p-coffret-luxe-1.webp`,
    displayOrder: 4,
    visible: true,
    featured: false,
  },
  {
    id: "cat-equipements-professionnels",
    slug: "equipements-professionnels",
    name: lt("Équipements professionnels", "Professional Equipment"),
    shortDescription: lt(
      "Comptoirs, présentoirs et équipements pour les professionnels.",
      "Counters, displays and equipment for professionals."
    ),
    description: lt(
      "Des équipements robustes et soignés pour les commerces, les ateliers et les espaces d'accueil — pensés pour un usage professionnel quotidien.",
      "Robust, refined equipment for shops, workshops and reception spaces — designed for everyday professional use."
    ),
    coverImage: `${IMG}/p-display-retail-1.webp`,
    displayOrder: 5,
    visible: true,
    featured: false,
  },
  {
    id: "cat-maison-et-jardin",
    slug: "maison-et-jardin",
    name: lt("Maison et jardin", "Home and Garden"),
    shortDescription: lt(
      "Mobilier et objets pour la maison et les espaces extérieurs.",
      "Furniture and objects for home and outdoor spaces."
    ),
    description: lt(
      "Des pièces chaleureuses et durables pour la maison et le jardin, conçues pour traverser les saisons et les usages.",
      "Warm, durable pieces for home and garden, designed to move through seasons and uses."
    ),
    coverImage: `${IMG}/p-jardin-contemporain-1.webp`,
    displayOrder: 6,
    visible: true,
    featured: false,
  },
];
/* ────────────────────────────── Collections ────────────────────────────── */

export const demoCollections: CatalogCollection[] = [
  {
    id: "col-natural-wood",
    slug: "bois-naturel",
    name: lt("Bois naturel", "Natural Wood"),
    intro: lt(
      "La matière avant tout : chêne, noyer, frêne et leurs finitions naturelles.",
      "Material first: oak, walnut, ash and their natural finishes."
    ),
    story: lt(
      "La collection Bois naturel rassemble des pièces qui laissent parler le grain du bois. Les proportions sont simples, les assemblages visibles, les finitions douces — huile naturelle ou vernis mat — pour une présence chaleureuse qui vieillit bien.",
      "The Natural Wood collection gathers pieces that let the grain speak. Proportions are simple, joinery is honest, finishes are soft — natural oil or matte varnish — for a warm presence that ages beautifully."
    ),
    coverImage: `${IMG}/col-natural-wood.webp`,
    gallery: [`${IMG}/mat-oak.webp`, `${IMG}/mat-walnut.webp`],
    featured: true,
    exclusivePreview: false,
    published: true,
    displayOrder: 1,
  },
  {
    id: "col-nordic-living",
    slug: "nordic-living",
    name: lt("Nordic Living", "Nordic Living"),
    intro: lt(
      "Lignes claires, bois blond et intérieurs apaisés.",
      "Clean lines, pale wood and calm interiors."
    ),
    story: lt(
      "Nordic Living emprunte à la tradition scandinave : des formes sobres, des bois clairs et une attention particulière portée à la lumière. Des pièces pensées pour les espaces ouverts, du salon à la salle à manger.",
      "Nordic Living draws on the Scandinavian tradition: sober forms, pale woods and a particular attention to light. Pieces designed for open spaces, from living rooms to dining areas."
    ),
    coverImage: `${IMG}/col-nordic-living.webp`,
    gallery: [`${IMG}/life-living.webp`],
    featured: true,
    exclusivePreview: false,
    published: true,
    displayOrder: 2,
  },
  {
    id: "col-modern-office",
    slug: "bureau-moderne",
    name: lt("Bureau moderne", "Modern Office"),
    intro: lt(
      "Des espaces de travail qui donnent envie de créer.",
      "Workspaces that make you want to create."
    ),
    story: lt(
      "La collection Bureau moderne réunit bureaux, comptoirs et rangements conçus pour les environnements de travail contemporains. Chaque pièce peut être dimensionnée et configurée selon vos besoins professionnels.",
      "The Modern Office collection brings together desks, counters and storage designed for contemporary work environments. Every piece can be sized and configured to your professional needs."
    ),
    coverImage: `${IMG}/col-modern-office.webp`,
    gallery: [`${IMG}/life-office.webp`],
    featured: true,
    exclusivePreview: false,
    published: true,
    displayOrder: 3,
  },
  {
    id: "col-professional-essentials",
    slug: "essentiels-professionnels",
    name: lt("Essentiels professionnels", "Professional Essentials"),
    intro: lt(
      "L'équipement fiable des commerces, ateliers et espaces d'accueil.",
      "Reliable equipment for shops, workshops and reception areas."
    ),
    story: lt(
      "Essentiels professionnels rassemble les produits les plus demandés par les professionnels : présentoirs modulaires, comptoirs, caisses et équipements de manutention. Disponibles en quantité, sur devis.",
      "Professional Essentials gathers the products most requested by professionals: modular displays, counters, crates and handling equipment. Available in quantity, quoted on request."
    ),
    coverImage: `${IMG}/col-professional-essentials.webp`,
    gallery: [`${IMG}/band-professional.webp`],
    featured: false,
    exclusivePreview: false,
    published: true,
    displayOrder: 4,
  },
  {
    id: "col-sustainable-packaging",
    slug: "emballages-durables",
    name: lt("Emballages durables", "Sustainable Packaging Concepts"),
    intro: lt(
      "Des emballages qui protègent les produits et respectent la matière.",
      "Packaging that protects products and respects the material."
    ),
    story: lt(
      "La collection Emballages durables explore le bois et le carton premium comme matériaux d'emballage : coffrets, caisses et calages conçus pour être aussi beaux que robustes, avec des options de marquage et d'impression.",
      "The Sustainable Packaging collection explores wood and premium cardboard as packaging materials: boxes, crates and inserts designed to be as beautiful as they are robust, with marking and printing options."
    ),
    coverImage: `${IMG}/col-sustainable-packaging.webp`,
    gallery: [`${IMG}/mat-cardboard.webp`],
    featured: false,
    exclusivePreview: true,
    published: true,
    displayOrder: 5,
  },
  {
    id: "col-outdoor-living",
    slug: "vie-exterieure",
    name: lt("Vie extérieure", "Outdoor Living"),
    intro: lt(
      "Le bois en plein air : terrasses, jardins et espaces partagés.",
      "Wood outdoors: terraces, gardens and shared spaces."
    ),
    story: lt(
      "Vie extérieure prolonge l'intérieur vers le jardin. Des assises, tables et rangements en bois traités pour l'extérieur, avec des finitions adaptées aux saisons.",
      "Outdoor Living extends the interior towards the garden. Seating, tables and storage in wood treated for outdoors, with finishes suited to the seasons."
    ),
    coverImage: `${IMG}/col-outdoor-living.webp`,
    gallery: [`${IMG}/life-garden.webp`],
    featured: false,
    exclusivePreview: false,
    published: true,
    displayOrder: 6,
  },
  {
    id: "col-pallet-creations",
    slug: "creations-sur-palettes",
    name: lt("Créations sur palettes", "Pallet Creations"),
    intro: lt(
      "La palette réinventée : mobilier, rangements et présentations.",
      "The pallet reinvented: furniture, storage and displays."
    ),
    story: lt(
      "Créations sur palettes transforme un objet utilitaire en pièce de design. Lounges, étagères, présentoirs : chaque création est produite sur mesure à partir de palettes sélectionnées.",
      "Pallet Creations turns a utilitarian object into a design piece. Lounges, shelving, displays: every creation is produced to order from selected pallets."
    ),
    coverImage: `${IMG}/col-pallet-creations.webp`,
    gallery: [`${IMG}/mat-pallet.webp`],
    featured: true,
    exclusivePreview: false,
    published: true,
    displayOrder: 7,
  },
  {
    id: "col-signature-materials",
    slug: "matieres-signature",
    name: lt("Matières signature", "Signature Materials"),
    intro: lt(
      "Une bibliothèque de matières pour inspirer vos projets.",
      "A material library to inspire your projects."
    ),
    story: lt(
      "Matières signature est notre bibliothèque de matières et de finitions. Elle alimente toutes les collections TURELAX et sert de point de départ à chaque projet sur mesure : essences de bois, traitements, teintes et textures.",
      "Signature Materials is our library of materials and finishes. It feeds every TURELAX collection and is the starting point of every custom project: wood species, treatments, tints and textures."
    ),
    coverImage: `${IMG}/col-signature-materials.webp`,
    gallery: [`${IMG}/band-materials.webp`],
    featured: false,
    exclusivePreview: true,
    published: true,
    displayOrder: 8,
  },
];

/* ─────────────────────────────── Products ─────────────────────────────── */

export const demoProducts: CatalogProduct[] = [
  {
    id: "prod-bureau-chene",
    slug: "bureau-executif-chene",
    sku: "TLX-DEMO-01",
    name: lt("Bureau exécutif en chêne", "Modern Oak Executive Desk"),
    shortDescription: lt(
      "Un bureau en chêne massif aux lignes nettes, pensé pour les espaces de travail exigeants.",
      "A solid oak desk with clean lines, designed for demanding workspaces."
    ),
    description: lt(
      "Le bureau exécutif en chêne associe un plateau généreux à une structure épurée. Les tiroirs coulissent en silence, les chants révèlent le grain du bois massif. Chaque exemplaire est produit sur commande et peut être dimensionné pour votre espace.",
      "The oak executive desk pairs a generous top with a refined structure. Drawers glide silently, edges reveal the solid wood grain. Each piece is made to order and can be sized for your space."
    ),
    designNotes: lt(
      "Proportions basses et ligne continue : le bureau s'intègre naturellement dans les intérieurs contemporains comme dans les bureaux privés.",
      "Low proportions and a continuous line: the desk fits naturally into contemporary interiors as well as private offices."
    ),
    customizationNotes: lt(
      "Dimensions, essence de bois, finition et configuration de rangement adaptables sur demande.",
      "Dimensions, wood species, finish and storage configuration adaptable on request."
    ),
    categoryId: "cat-mobilier",
    categorySlug: "mobilier",
    collectionIds: ["col-modern-office", "col-natural-wood"],
    collectionSlugs: ["bureau-moderne", "bois-naturel"],
    coverImage: `${IMG}/p-bureau-chene-1.webp`,
    hoverImage: `${IMG}/p-bureau-chene-2.webp`,
    gallery: [`${IMG}/p-bureau-chene-1.webp`, `${IMG}/p-bureau-chene-2.webp`, `${IMG}/life-office.webp`, `${IMG}/mat-oak.webp`],
    videoUrl: "",
    materials: ["Chêne massif"],
    finishes: ["Huile naturelle", "Vernis mat"],
    colors: ["Chêne naturel", "Chêne fumé"],
    dimensions: "180 × 80 × 75 cm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Chêne massif", "Solid oak"),
      attr("finish", "Finition", "Finish", "Huile naturelle ou vernis mat", "Natural oil or matte varnish"),
      attr("storage", "Rangement", "Storage", "Deux tiroirs coulissants", "Two sliding drawers"),
    ],
    price: null,
    currency: "EUR",
    pricingMode: "quote",
    customizable: true,
    wholesaleAvailable: true,
    minimumQuantity: 1,
    featured: true,
    exclusivePreview: false,
    displayOrder: 1,
    publicationStatus: "published",
    isDemo: true,
  },
  {
    id: "prod-table-nordique",
    slug: "table-a-manger-nordique",
    sku: "TLX-DEMO-02",
    name: lt("Table à manger nordique", "Nordic Wooden Dining Table"),
    shortDescription: lt(
      "Une table de salle à manger en bois clair, généreuse et lumineuse.",
      "A light wood dining table, generous and bright."
    ),
    description: lt(
      "Inspirée des intérieurs scandinaves, cette table à manger célèbre la simplicité : un plateau en frêne, des pieds affinés, une finition douce au toucher. Elle accueille six à huit convives et se personnalise en longueur.",
      "Inspired by Scandinavian interiors, this dining table celebrates simplicity: an ash top, refined legs, a soft-touch finish. It seats six to eight and can be customised in length."
    ),
    designNotes: lt(
      "L'assemblage plateau / pieds est volontairement visible : une signature de fabrication, pas un ornement.",
      "The top-to-leg join is deliberately visible: a making signature, not an ornament."
    ),
    customizationNotes: lt(
      "Longueurs de 160 à 260 cm, essences de bois alternatives et finitions sur mesure.",
      "Lengths from 160 to 260 cm, alternative wood species and bespoke finishes."
    ),
    categoryId: "cat-mobilier",
    categorySlug: "mobilier",
    collectionIds: ["col-nordic-living", "col-natural-wood"],
    collectionSlugs: ["nordic-living", "bois-naturel"],
    coverImage: `${IMG}/p-table-nordique-1.webp`,
    hoverImage: `${IMG}/p-table-nordique-2.webp`,
    gallery: [`${IMG}/p-table-nordique-1.webp`, `${IMG}/p-table-nordique-2.webp`, `${IMG}/life-living.webp`, `${IMG}/mat-ash.webp`],
    videoUrl: "",
    materials: ["Frêne massif"],
    finishes: ["Huile naturelle", "Savon blanc"],
    colors: ["Frêne naturel", "Blanc cassé"],
    dimensions: "200 × 95 × 75 cm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Frêne massif", "Solid ash"),
      attr("seats", "Convives", "Seats", "6 à 8 personnes", "6 to 8 people"),
      attr("finish", "Finition", "Finish", "Huile naturelle ou savon blanc", "Natural oil or white soap"),
    ],
    price: null,
    currency: "EUR",
    pricingMode: "quote",
    customizable: true,
    wholesaleAvailable: true,
    minimumQuantity: 1,
    featured: true,
    exclusivePreview: false,
    displayOrder: 2,
    publicationStatus: "published",
    isDemo: true,
  },
  {
    id: "prod-etagere-minimal",
    slug: "etagere-minimaliste",
    sku: "TLX-DEMO-03",
    name: lt("Étagère minimaliste", "Minimalist Wooden Shelf"),
    shortDescription: lt(
      "Une étagère murale en bois qui laisse respirer les objets du quotidien.",
      "A wooden wall shelf that lets everyday objects breathe."
    ),
    description: lt(
      "L'étagère minimaliste se pose ou se fixe au mur. Sa ligne fine et ses proportions légères mettent en valeur livres, céramiques et plantes, sans jamais surcharger l'espace. Disponible en plusieurs longueurs.",
      "The minimalist shelf can stand or be wall-mounted. Its thin line and light proportions showcase books, ceramics and plants without cluttering the space. Available in several lengths."
    ),
    designNotes: lt(
      "Un rayon unique, une fixation invisible : l'objet disparaît pour laisser place à ce qu'il porte.",
      "A single shelf, invisible fixings: the object disappears to give way to what it holds."
    ),
    customizationNotes: lt(
      "Longueurs, épaisseurs, essence et teintes personnalisables ; compositions multi-modules possibles.",
      "Custom lengths, thicknesses, species and tints; multi-module compositions possible."
    ),
    categoryId: "cat-produits-en-bois",
    categorySlug: "produits-en-bois",
    collectionIds: ["col-nordic-living", "col-signature-materials"],
    collectionSlugs: ["nordic-living", "matieres-signature"],
    coverImage: `${IMG}/p-etagere-minimal-1.webp`,
    hoverImage: `${IMG}/p-etagere-minimal-2.webp`,
    gallery: [`${IMG}/p-etagere-minimal-1.webp`, `${IMG}/p-etagere-minimal-2.webp`, `${IMG}/life-living.webp`, `${IMG}/mat-ash.webp`],
    videoUrl: "",
    materials: ["Frêne massif"],
    finishes: ["Huile naturelle", "Teinte claire"],
    colors: ["Frêne naturel", "Blanc"],
    dimensions: "120 × 25 × 4 cm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Frêne massif", "Solid ash"),
      attr("mounting", "Pose", "Mounting", "Murale ou posable", "Wall-mounted or freestanding"),
      attr("modules", "Modules", "Modules", "Simple ou composition", "Single or composition"),
    ],
    price: null,
    currency: "EUR",
    pricingMode: "quote",
    customizable: true,
    wholesaleAvailable: true,
    minimumQuantity: 1,
    featured: false,
    exclusivePreview: false,
    displayOrder: 3,
    publicationStatus: "published",
    isDemo: true,
  },
  {
    id: "prod-buffet-noyer",
    slug: "buffet-en-noyer",
    sku: "TLX-DEMO-04",
    name: lt("Buffet en noyer", "Walnut Storage Cabinet"),
    shortDescription: lt(
      "Un rangement en noyer massif, chaleureux et graphique.",
      "A solid walnut storage piece, warm and graphic."
    ),
    description: lt(
      "Le buffet en noyer joue des contrastes : façades pleines, chants arrondis, poignées en retrait. Un meuble de rangement qui traverse les pièces — salon, entrée, bureau — avec la même élégance.",
      "The walnut cabinet plays with contrast: full faces, rounded edges, recessed handles. A storage piece that moves through rooms — living room, hallway, office — with equal elegance."
    ),
    designNotes: lt("Le veinage du noyer est sélectionné façade par façade pour une continuité visuelle.", "Walnut grain is selected face by face for visual continuity."),
    customizationNotes: lt("Largeur, hauteur, compartimentage et essences alternatives sur demande.", "Width, height, internal layout and alternative species on request."),
    categoryId: "cat-mobilier",
    categorySlug: "mobilier",
    collectionIds: ["col-natural-wood", "col-signature-materials"],
    collectionSlugs: ["bois-naturel", "matieres-signature"],
    coverImage: `${IMG}/p-buffet-noyer-1.webp`,
    hoverImage: `${IMG}/p-buffet-noyer-2.webp`,
    gallery: [`${IMG}/p-buffet-noyer-1.webp`, `${IMG}/p-buffet-noyer-2.webp`, `${IMG}/life-living.webp`, `${IMG}/mat-walnut.webp`],
    videoUrl: "",
    materials: ["Noyer massif"],
    finishes: ["Huile naturelle", "Vernis mat"],
    colors: ["Noyer naturel"],
    dimensions: "160 × 45 × 80 cm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Noyer massif", "Solid walnut"),
      attr("storage", "Rangement", "Storage", "Deux portes, deux tiroirs", "Two doors, two drawers"),
      attr("finish", "Finition", "Finish", "Huile naturelle", "Natural oil"),
    ],
    price: null,
    currency: "EUR",
    pricingMode: "quote",
    customizable: true,
    wholesaleAvailable: true,
    minimumQuantity: 1,
    featured: false,
    exclusivePreview: false,
    displayOrder: 4,
    publicationStatus: "published",
    isDemo: true,
  },
  {
    id: "prod-banc-contemporain",
    slug: "banc-contemporain",
    sku: "TLX-DEMO-05",
    name: lt("Banc contemporain", "Contemporary Wooden Bench"),
    shortDescription: lt(
      "Un banc en bois massif, sobre et polyvalent.",
      "A solid wood bench, sober and versatile."
    ),
    description: lt(
      "Le banc contemporain trouve sa place à l'entrée, autour d'une table ou dans un espace d'accueil. Assise pleine, structure légère : une pièce simple, faite pour durer et se transmettre.",
      "The contemporary bench finds its place in an entryway, around a table or in a reception area. Solid seat, light structure: a simple piece, made to last and be passed on."
    ),
    designNotes: lt("Les pieds sont inclinés à 7° : une tension discrète qui allège visuellement la silhouette.", "The legs are angled at 7°: a discreet tension that visually lightens the silhouette."),
    customizationNotes: lt("Longueurs de 100 à 220 cm, assise plate ou galbée, bois et finitions au choix.", "Lengths from 100 to 220 cm, flat or curved seat, wood and finish options."),
    categoryId: "cat-mobilier",
    categorySlug: "mobilier",
    collectionIds: ["col-natural-wood", "col-outdoor-living"],
    collectionSlugs: ["bois-naturel", "vie-exterieure"],
    coverImage: `${IMG}/p-banc-contemporain-1.webp`,
    hoverImage: `${IMG}/p-banc-contemporain-2.webp`,
    gallery: [`${IMG}/p-banc-contemporain-1.webp`, `${IMG}/p-banc-contemporain-2.webp`, `${IMG}/life-living.webp`, `${IMG}/mat-oak.webp`],
    videoUrl: "",
    materials: ["Chêne massif"],
    finishes: ["Huile naturelle", "Vernis mat"],
    colors: ["Chêne naturel", "Noir teinté"],
    dimensions: "140 × 38 × 45 cm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Chêne massif", "Solid oak"),
      attr("use", "Usage", "Use", "Intérieur / extérieur couvert", "Indoor / covered outdoor"),
      attr("finish", "Finition", "Finish", "Huile naturelle ou vernis mat", "Natural oil or matte varnish"),
    ],
    price: null,
    currency: "EUR",
    pricingMode: "quote",
    customizable: true,
    wholesaleAvailable: true,
    minimumQuantity: 1,
    featured: false,
    exclusivePreview: false,
    displayOrder: 5,
    publicationStatus: "published",
    isDemo: true,
  },
  {
    id: "prod-lounge-palette",
    slug: "lounge-sur-palettes",
    sku: "TLX-DEMO-06",
    name: lt("Lounge sur palettes", "Nordic Pallet Lounge"),
    shortDescription: lt(
      "Un salon modulaire construit à partir de palettes sélectionnées.",
      "A modular lounge built from selected pallets."
    ),
    description: lt(
      "Le lounge sur palettes réinvente un objet utilitaire : palettes sélectionnées, poncées et traitées, coussins en tissu d'extérieur, configuration modulaire. Une pièce conviviale pour les espaces de vie et de réception.",
      "The pallet lounge reinvents a utilitarian object: selected pallets, sanded and treated, outdoor-fabric cushions, modular configuration. A convivial piece for living and reception spaces."
    ),
    designNotes: lt("La palette reste lisible — sa structure devient le dessin du meuble.", "The pallet stays legible — its structure becomes the drawing of the furniture."),
    customizationNotes: lt("Modules d'angle, dimensions, teintes de palette et tissus d'assise au choix.", "Corner modules, dimensions, pallet tints and seat fabrics of your choice."),
    categoryId: "cat-palettes-et-creations",
    categorySlug: "palettes-et-creations",
    collectionIds: ["col-pallet-creations", "col-nordic-living"],
    collectionSlugs: ["creations-sur-palettes", "nordic-living"],
    coverImage: `${IMG}/p-lounge-palette-1.webp`,
    hoverImage: `${IMG}/p-lounge-palette-2.webp`,
    gallery: [`${IMG}/p-lounge-palette-1.webp`, `${IMG}/p-lounge-palette-2.webp`, `${IMG}/life-living.webp`, `${IMG}/mat-pallet.webp`],
    videoUrl: "",
    materials: ["Bois de palette", "Textile d'assise"],
    finishes: ["Poncé huilé", "Teinté"],
    colors: ["Bois naturel", "Gris", "Blanc"],
    dimensions: "220 × 90 × 70 cm (configuration d'angle)",
    attributes: [
      attr("material", "Matière", "Material", "Palettes sélectionnées, poncées", "Selected pallets, sanded"),
      attr("modules", "Modules", "Modules", "Modulaire (angle, méridienne)", "Modular (corner, chaise)"),
      attr("fabric", "Assise", "Seating", "Coussins tissu d'extérieur", "Outdoor fabric cushions"),
    ],
    price: null,
    currency: "EUR",
    pricingMode: "quote",
    customizable: true,
    wholesaleAvailable: true,
    minimumQuantity: 1,
    featured: true,
    exclusivePreview: false,
    displayOrder: 6,
    publicationStatus: "published",
    isDemo: true,
  },
  {
    id: "prod-accueil-premium",
    slug: "comptoir-accueil-premium",
    sku: "TLX-DEMO-07",
    name: lt("Comptoir d'accueil premium", "Premium Wooden Reception Counter"),
    shortDescription: lt(
      "Un comptoir d'accueil en bois qui donne le ton dès l'entrée.",
      "A wooden reception counter that sets the tone from the entrance."
    ),
    description: lt(
      "Conçu pour les halls, boutiques et bureaux, le comptoir d'accueil premium combine un plan de travail généreux, un habillage en bois massif et un passage technique pour les câblages. Il se décline en plusieurs largeurs.",
      "Designed for lobbies, shops and offices, the premium reception counter combines a generous worktop, solid wood cladding and a technical channel for cabling. Available in several widths."
    ),
    designNotes: lt("L'aplomb vertical et le débord du plan créent une présence architecturale immédiate.", "The vertical plane and the worktop overhang create an immediate architectural presence."),
    customizationNotes: lt("Largeur, hauteur, habillage, intégration d'écran et de câblage sur mesure.", "Width, height, cladding, screen and cabling integration made to order."),
    categoryId: "cat-equipements-professionnels",
    categorySlug: "equipements-professionnels",
    collectionIds: ["col-modern-office", "col-professional-essentials"],
    collectionSlugs: ["bureau-moderne", "essentiels-professionnels"],
    coverImage: `${IMG}/p-accueil-premium-1.webp`,
    hoverImage: `${IMG}/p-accueil-premium-2.webp`,
    gallery: [`${IMG}/p-accueil-premium-1.webp`, `${IMG}/p-accueil-premium-2.webp`, `${IMG}/life-office.webp`, `${IMG}/mat-oak.webp`],
    videoUrl: "",
    materials: ["Chêne massif", "Contreplaqué bouleau"],
    finishes: ["Huile naturelle", "Vernis mat"],
    colors: ["Chêne naturel", "Chêne fumé"],
    dimensions: "200 × 70 × 110 cm",
    attributes: [
      attr("wood", "Habillage", "Cladding", "Chêne massif", "Solid oak"),
      attr("cabling", "Câblage", "Cabling", "Passage technique intégré", "Integrated technical channel"),
      attr("use", "Usage", "Use", "Accueil professionnel", "Professional reception"),
    ],
    price: null,
    currency: "EUR",
    pricingMode: "quote",
    customizable: true,
    wholesaleAvailable: true,
    minimumQuantity: 1,
    featured: true,
    exclusivePreview: false,
    displayOrder: 7,
    publicationStatus: "published",
    isDemo: true,
  },
  {
    id: "prod-coffret-luxe",
    slug: "coffret-emballage-luxe",
    sku: "TLX-DEMO-08",
    name: lt("Coffret emballage luxe", "Luxury Packaging Box Concept"),
    shortDescription: lt(
      "Un coffret en bois et carton premium pour présenter vos produits.",
      "A premium wood and cardboard box to present your products."
    ),
    description: lt(
      "Concept de coffret d'emballage haut de gamme : structure bois, calage carton, fermeture aimantée et possibilité de marquage à chaud ou d'impression. Idéal pour les séries limitées, les coffrets cadeaux et les produits d'exception.",
      "A high-end packaging box concept: wood structure, cardboard insert, magnetic closure and options for hot stamping or printing. Ideal for limited series, gift boxes and exceptional products."
    ),
    designNotes: lt("Le coffret est conçu comme un objet à garder : l'emballage prolonge l'expérience du produit.", "The box is designed to be kept: packaging extends the product experience."),
    customizationNotes: lt("Dimensions, essences, calages, marquage et impression personnalisables.", "Custom dimensions, species, inserts, marking and printing."),
    categoryId: "cat-emballages",
    categorySlug: "emballages",
    collectionIds: ["col-sustainable-packaging", "col-signature-materials"],
    collectionSlugs: ["emballages-durables", "matieres-signature"],
    coverImage: `${IMG}/p-coffret-luxe-1.webp`,
    hoverImage: `${IMG}/p-coffret-luxe-2.webp`,
    gallery: [`${IMG}/p-coffret-luxe-1.webp`, `${IMG}/p-coffret-luxe-2.webp`, `${IMG}/mat-cardboard.webp`, `${IMG}/mat-walnut.webp`],
    videoUrl: "",
    materials: ["Bois plaqué", "Carton premium"],
    finishes: ["Huile naturelle", "Marquage à chaud"],
    colors: ["Noyer", "Noir", "Kraft"],
    dimensions: "35 × 25 × 10 cm (sur mesure)",
    attributes: [
      attr("material", "Matière", "Material", "Placage bois + carton", "Wood veneer + cardboard"),
      attr("closure", "Fermeture", "Closure", "Aimantée", "Magnetic"),
      attr("printing", "Marquage", "Marking", "Marquage à chaud, impression", "Hot stamping, printing"),
    ],
    price: null,
    currency: "EUR",
    pricingMode: "quote",
    customizable: true,
    wholesaleAvailable: true,
    minimumQuantity: 25,
    featured: false,
    exclusivePreview: true,
    displayOrder: 8,
    publicationStatus: "published",
    isDemo: true,
  },
  {
    id: "prod-display-retail",
    slug: "presentoir-modulaire",
    sku: "TLX-DEMO-09",
    name: lt("Présentoir modulaire", "Modular Professional Retail Display"),
    shortDescription: lt(
      "Un présentoir de vente modulaire, robuste et facile à reconfigurer.",
      "A modular retail display, robust and easy to reconfigure."
    ),
    description: lt(
      "Le présentoir modulaire s'adapte aux surfaces de vente : modules d'étagères, panneaux latéraux, têtes de gondole et socles. Pensé pour un montage rapide, un transport simple et une longue durée de vie en magasin.",
      "The modular display adapts to retail surfaces: shelf modules, side panels, end caps and bases. Designed for fast assembly, easy transport and a long in-store life."
    ),
    designNotes: lt("Un système de connecteurs visibles et assumés, pour reconfigurer sans outil.", "A system of visible, deliberate connectors, to reconfigure without tools."),
    customizationNotes: lt("Modules, dimensions, finitions, marquage et intégration d'éclairage sur demande.", "Modules, dimensions, finishes, marking and lighting integration on request."),
    categoryId: "cat-equipements-professionnels",
    categorySlug: "equipements-professionnels",
    collectionIds: ["col-professional-essentials"],
    collectionSlugs: ["essentiels-professionnels"],
    coverImage: `${IMG}/p-display-retail-1.webp`,
    hoverImage: `${IMG}/p-display-retail-2.webp`,
    gallery: [`${IMG}/p-display-retail-1.webp`, `${IMG}/p-display-retail-2.webp`, `${IMG}/life-workshop.webp`, `${IMG}/mat-pine.webp`],
    videoUrl: "",
    materials: ["Pin massif", "Contreplaqué"],
    finishes: ["Vernis mat", "Teinté"],
    colors: ["Pin naturel", "Blanc", "Noir"],
    dimensions: "90 × 40 × 180 cm (module de base)",
    attributes: [
      attr("material", "Matière", "Material", "Pin massif et contreplaqué", "Solid pine and plywood"),
      attr("assembly", "Montage", "Assembly", "Sans outil, modulaire", "Tool-free, modular"),
      attr("use", "Usage", "Use", "Présentation commerciale", "Retail display"),
    ],
    price: null,
    currency: "EUR",
    pricingMode: "quote",
    customizable: true,
    wholesaleAvailable: true,
    minimumQuantity: 5,
    featured: false,
    exclusivePreview: false,
    displayOrder: 9,
    publicationStatus: "published",
    isDemo: true,
  },
  {
    id: "prod-jardin-contemporain",
    slug: "mobilier-jardin-contemporain",
    sku: "TLX-DEMO-10",
    name: lt("Mobilier de jardin contemporain", "Contemporary Garden Furniture Concept"),
    shortDescription: lt(
      "Un ensemble de jardin en bois traité, dessiné pour les terrasses contemporaines.",
      "A treated-wood garden set, drawn for contemporary terraces."
    ),
    description: lt(
      "Concept d'ensemble de jardin : table basse, assises et rangement en bois traité pour l'extérieur. Des lignes nettes, des finitions résistantes aux intempéries et des proportions pensées pour les espaces extérieurs contemporains.",
      "A garden set concept: low table, seating and storage in wood treated for outdoors. Clean lines, weather-resistant finishes and proportions designed for contemporary outdoor spaces."
    ),
    designNotes: lt("Les surfaces planes laissent l'eau s'écouler : la fonction guide le dessin.", "Flat surfaces let water drain: function guides the drawing."),
    customizationNotes: lt("Configurations d'ensemble, dimensions, bois et finitions extérieures sur demande.", "Set configurations, dimensions, wood and outdoor finishes on request."),
    categoryId: "cat-maison-et-jardin",
    categorySlug: "maison-et-jardin",
    collectionIds: ["col-outdoor-living"],
    collectionSlugs: ["vie-exterieure"],
    coverImage: `${IMG}/p-jardin-contemporain-1.webp`,
    hoverImage: `${IMG}/p-jardin-contemporain-2.webp`,
    gallery: [`${IMG}/p-jardin-contemporain-1.webp`, `${IMG}/p-jardin-contemporain-2.webp`, `${IMG}/life-garden.webp`, `${IMG}/mat-pine.webp`],
    videoUrl: "",
    materials: ["Pin massif traité"],
    finishes: ["Lasure", "Huile extérieure"],
    colors: ["Bois naturel", "Gris"],
    dimensions: "Table 120 × 70 × 35 cm",
    attributes: [
      attr("material", "Matière", "Material", "Pin massif traité classe 4", "Treated solid pine, class 4"),
      attr("weather", "Résistance", "Weather", "Extérieur, résistant aux intempéries", "Outdoor, weather-resistant"),
      attr("set", "Ensemble", "Set", "Table, assises, rangement", "Table, seating, storage"),
    ],
    price: null,
    currency: "EUR",
    pricingMode: "quote",
    customizable: true,
    wholesaleAvailable: true,
    minimumQuantity: 1,
    featured: false,
    exclusivePreview: true,
    displayOrder: 10,
    publicationStatus: "published",
    isDemo: true,
  },
  {
    id: "prod-caisse-palette",
    slug: "caisse-rangement-palette",
    sku: "TLX-DEMO-11",
    name: lt("Caisse de rangement sur palette", "Pallet Storage Crate"),
    shortDescription: lt(
      "Une caisse de rangement robuste inspirée de la palette industrielle.",
      "A robust storage crate inspired by the industrial pallet."
    ),
    description: lt(
      "La caisse de rangement reprend les codes de la palette : montants bruts, lames espacées, assemblages vissés. Parfaite pour les ateliers, les commerces et les rangements ouverts à la maison.",
      "The storage crate borrows the codes of the pallet: raw uprights, spaced slats, screwed assemblies. Perfect for workshops, shops and open storage at home."
    ),
    designNotes: lt("Un objet utilitaire assumé, dont la beauté vient de la construction.", "A deliberate utilitarian object whose beauty comes from its construction."),
    customizationNotes: lt("Dimensions, empilabilité, roulettes, teintes et marquage sur demande.", "Dimensions, stackability, casters, tints and marking on request."),
    categoryId: "cat-palettes-et-creations",
    categorySlug: "palettes-et-creations",
    collectionIds: ["col-pallet-creations", "col-professional-essentials"],
    collectionSlugs: ["creations-sur-palettes", "essentiels-professionnels"],
    coverImage: `${IMG}/p-caisse-palette-1.webp`,
    hoverImage: `${IMG}/p-caisse-palette-2.webp`,
    gallery: [`${IMG}/p-caisse-palette-1.webp`, `${IMG}/p-caisse-palette-2.webp`, `${IMG}/life-workshop.webp`, `${IMG}/mat-pallet.webp`],
    videoUrl: "",
    materials: ["Bois de palette"],
    finishes: ["Brut poncé", "Teinté"],
    colors: ["Bois naturel", "Gris"],
    dimensions: "80 × 60 × 45 cm",
    attributes: [
      attr("material", "Matière", "Material", "Bois de palette sélectionné", "Selected pallet wood"),
      attr("stacking", "Empilage", "Stacking", "Empilable", "Stackable"),
      attr("use", "Usage", "Use", "Rangement professionnel et domestique", "Professional and home storage"),
    ],
    price: null,
    currency: "EUR",
    pricingMode: "quote",
    customizable: true,
    wholesaleAvailable: true,
    minimumQuantity: 10,
    featured: false,
    exclusivePreview: false,
    displayOrder: 11,
    publicationStatus: "published",
    isDemo: true,
  },
  {
    id: "prod-bureau-laiton",
    slug: "bureau-bois-laiton",
    sku: "TLX-DEMO-12",
    name: lt("Bureau bois et laiton", "Contemporary Wood & Brass Desk"),
    shortDescription: lt(
      "Un bureau signature mêlant bois massif et détails en laiton.",
      "A signature desk mixing solid wood and brass details."
    ),
    description: lt(
      "Le bureau bois et laiton est une pièce signature : plateau en chêne, piétement fin et ferrures en laiton brossé. Un meuble de travail qui tient autant du bureau que de la pièce de collection.",
      "The wood and brass desk is a signature piece: oak top, slender frame and brushed brass hardware. A work piece that is as much a collector's item as a desk."
    ),
    designNotes: lt("Le laiton apporte une pointe de lumière qui souligne les lignes du bois.", "Brass adds a touch of light that underlines the lines of the wood."),
    customizationNotes: lt("Dimensions, essences, finition du laiton et options de rangement sur demande.", "Dimensions, species, brass finish and storage options on request."),
    categoryId: "cat-mobilier",
    categorySlug: "mobilier",
    collectionIds: ["col-modern-office", "col-signature-materials"],
    collectionSlugs: ["bureau-moderne", "matieres-signature"],
    coverImage: `${IMG}/p-bureau-laiton-1.webp`,
    hoverImage: `${IMG}/p-bureau-laiton-2.webp`,
    gallery: [`${IMG}/p-bureau-laiton-1.webp`, `${IMG}/p-bureau-laiton-2.webp`, `${IMG}/life-office.webp`, `${IMG}/mat-oak.webp`],
    videoUrl: "",
    materials: ["Chêne massif", "Laiton brossé"],
    finishes: ["Huile naturelle", "Vernis mat"],
    colors: ["Chêne naturel", "Laiton"],
    dimensions: "160 × 75 × 74 cm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Chêne massif", "Solid oak"),
      attr("metal", "Métal", "Metal", "Laiton brossé", "Brushed brass"),
      attr("finish", "Finition", "Finish", "Huile naturelle", "Natural oil"),
    ],
    price: null,
    currency: "EUR",
    pricingMode: "quote",
    customizable: true,
    wholesaleAvailable: true,
    minimumQuantity: 1,
    featured: true,
    exclusivePreview: false,
    displayOrder: 12,
    publicationStatus: "published",
    isDemo: true,
  },
];

export const demoCatalog = {
  categories: demoCategories,
  collections: demoCollections,
  products: demoProducts,
};