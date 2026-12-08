/**
 * TURELAX — 20 catalog product entries (illustrative catalogue concepts).
 *
 * Consumed by `scripts/seed-catalog-products.mjs`, which persists them into the
 * dedicated `turelax` database only (never `icard`), using the same idempotent
 * upsert-by-slug mechanism as `scripts/seed-turelax-catalog.mjs`.
 *
 * Rules honoured here:
 * - Quote-based pricing only (`pricingMode: "quote"`, `price: null`) — the site
 *   displays "Prix sur devis" / "Price on request".
 * - No fabricated prices, inventory, suppliers, certifications or delivery
 *   guarantees. Dimensions are indicative and customizable.
 * - `isDemo: true` marks every entry as an illustrative concept, clearly
 *   labelled, never presented as confirmed manufactured inventory.
 * - Images reuse only existing authorized assets from /public/images/turelax.
 */

const IMG = "/images/turelax";

const lt = (fr, en) => ({ fr, en });

const attr = (key, frLabel, enLabel, frValue, enValue) => ({
  key,
  label: lt(frLabel, enLabel),
  value: lt(frValue, enValue),
});

/** Global concept disclaimer appended to every product's design notes. */
export const CONCEPT_NOTE = lt(
  "Concept catalogue illustratif : visuels de démonstration et spécifications indicatives, disponibilité commerciale à confirmer auprès de TURELAX.",
  "Illustrative catalogue concept: demonstration visuals and indicative specifications, commercial availability to be confirmed with TURELAX."
);

export const PRODUCTS = [
  /* ───────────────────────────── Furniture ───────────────────────────── */
  {
    slug: "bureau-executif-en-chene",
    sku: "TLX-CAT-001",
    categorySlug: "mobilier",
    collectionSlugs: ["bureau-moderne", "matieres-signature"],
    name: lt("Bureau exécutif en chêne", "Solid Oak Executive Desk"),
    shortDescription: lt(
      "Bureau exécutif en chêne massif aux lignes nettes, pensé pour les espaces de travail premium.",
      "A solid oak executive desk with clean lines, designed for premium workspaces."
    ),
    description: lt(
      "Le bureau exécutif en chêne associe la présence du bois massif à une écriture contemporaine. Le plateau généreux, les rangements intégrés et la structure épurée en font une pièce de travail aussi fonctionnelle qu'élégante. Dimensions, finitions et agencements se personnalisent selon votre espace.",
      "The solid oak executive desk pairs the presence of solid wood with a contemporary line. Its generous top, integrated storage and refined structure make it as functional as it is elegant. Dimensions, finishes and layout can be tailored to your space."
    ),
    designNotes: lt(
      "Proportions maîtrisées et détails soignés : le bureau s'intègre naturellement dans les bureaux privés comme dans les espaces de direction.",
      "Considered proportions and careful detailing: the desk sits naturally in private offices as well as executive spaces."
    ),
    customizationNotes: lt(
      "Dimensions, essence, finition et configuration de rangement adaptables sur demande.",
      "Dimensions, wood species, finish and storage configuration adaptable on request."
    ),
    coverImage: `${IMG}/p-bureau-chene-1.webp`,
    hoverImage: `${IMG}/p-bureau-chene-2.webp`,
    gallery: [
      `${IMG}/p-bureau-chene-1.webp`,
      `${IMG}/p-bureau-chene-2.webp`,
      `${IMG}/mat-oak.webp`,
      `${IMG}/life-office.webp`,
    ],
    materials: ["Chêne massif"],
    finishes: ["Huile naturelle", "Vernis mat"],
    colors: ["Chêne naturel", "Chêne fumé"],
    dimensions: "Sur mesure — ex. 200 × 90 × 75 cm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Chêne massif", "Solid oak"),
      attr("finish", "Finition", "Finish", "Huile naturelle ou vernis mat", "Natural oil or matte varnish"),
      attr("use", "Usage", "Use", "Bureau et espace de direction", "Desk and executive workspace"),
    ],
    wholesaleAvailable: false,
    featured: true,
    displayOrder: 1,
  },
  {
    slug: "table-a-manger-en-noyer",
    sku: "TLX-CAT-002",
    categorySlug: "mobilier",
    collectionSlugs: ["nordic-living", "matieres-signature"],
    name: lt("Table à manger en noyer", "Walnut Dining Table"),
    shortDescription: lt(
      "Table à manger en noyer massif, au grain chaleureux et aux proportions généreuses.",
      "A solid walnut dining table with a warm grain and generous proportions."
    ),
    description: lt(
      "La table à manger en noyer fait du grain du bois le centre de la composition. Le plateau massif repose sur une structure légère et équilibrée, accueillant aussi bien les repas du quotidien que les grandes tablées. Chaque table est réalisée sur commande, en dimensions et finitions personnalisables.",
      "The walnut dining table puts the wood grain at the centre of the composition. Its solid top rests on a light, balanced structure, suited to everyday meals as well as large gatherings. Each table is made to order, with customizable dimensions and finishes."
    ),
    designNotes: lt(
      "Ligne simple et plateau continu : une pièce durable qui traverse les styles sans les dicter.",
      "A simple line and continuous top: a lasting piece that moves through styles without dictating them."
    ),
    customizationNotes: lt(
      "Longueur, forme des pieds, essence et finition adaptables sur demande.",
      "Length, leg shape, wood species and finish adaptable on request."
    ),
    coverImage: `${IMG}/p-table-nordique-1.webp`,
    hoverImage: `${IMG}/p-table-nordique-2.webp`,
    gallery: [
      `${IMG}/p-table-nordique-1.webp`,
      `${IMG}/p-table-nordique-2.webp`,
      `${IMG}/mat-walnut.webp`,
      `${IMG}/life-living.webp`,
    ],
    materials: ["Noyer massif"],
    finishes: ["Huile naturelle", "Satinée"],
    colors: ["Noyer naturel", "Noyer clair"],
    dimensions: "Sur mesure — ex. 220 × 100 × 75 cm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Noyer massif", "Solid walnut"),
      attr("finish", "Finition", "Finish", "Huile naturelle ou finition satinée", "Natural oil or satin finish"),
      attr("seats", "Accueil", "Seating", "Configurations 6 à 10 personnes", "Configurations for 6 to 10 people"),
    ],
    wholesaleAvailable: false,
    featured: true,
    displayOrder: 2,
  },
  {
    slug: "bibliotheque-en-bois-naturel",
    sku: "TLX-CAT-003",
    categorySlug: "mobilier",
    collectionSlugs: ["bois-naturel"],
    name: lt("Bibliothèque en bois naturel", "Natural Wood Bookcase"),
    shortDescription: lt(
      "Bibliothèque en bois naturel aux lignes ouvertes, pour ranger et mettre en valeur.",
      "A natural wood bookcase with open lines, designed to store and display."
    ),
    description: lt(
      "La bibliothèque en bois naturel structure la pièce sans l'alourdir. Ses étagères ouvertes accueillent livres, objets et collections, tandis que la structure en bois massif révèle un grain vivant. Hauteurs, largeurs et espacements s'adaptent à vos murs et à vos usages.",
      "The natural wood bookcase structures a room without weighing it down. Its open shelves hold books, objects and collections, while the solid wood structure reveals a living grain. Heights, widths and spacing adapt to your walls and your uses."
    ),
    designNotes: lt(
      "Rythme vertical et étagères ouvertes : une présence légère qui cadre les objets du quotidien.",
      "A vertical rhythm and open shelves: a light presence that frames everyday objects."
    ),
    customizationNotes: lt(
      "Dimensions, nombre d'étagères, finition et fixation murale adaptables sur demande.",
      "Dimensions, shelf count, finish and wall fixing adaptable on request."
    ),
    coverImage: `${IMG}/p-etagere-minimal-1.webp`,
    hoverImage: `${IMG}/p-etagere-minimal-2.webp`,
    gallery: [`${IMG}/p-etagere-minimal-1.webp`, `${IMG}/p-etagere-minimal-2.webp`, `${IMG}/mat-ash.webp`],
    materials: ["Frêne massif"],
    finishes: ["Huile naturelle", "Blanchie"],
    colors: ["Naturel", "Blanc cassé"],
    dimensions: "Sur mesure — ex. 120 × 30 × 180 cm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Frêne massif", "Solid ash"),
      attr("finish", "Finition", "Finish", "Huile naturelle ou blanchie", "Natural oil or whitened"),
      attr("mounting", "Pose", "Mounting", "Pose libre ou fixation murale", "Freestanding or wall-mounted"),
    ],
    wholesaleAvailable: false,
    featured: false,
    displayOrder: 3,
  },
  {
    slug: "table-basse-contemporaine",
    sku: "TLX-CAT-004",
    categorySlug: "mobilier",
    collectionSlugs: ["nordic-living"],
    name: lt("Table basse contemporaine", "Contemporary Coffee Table"),
    shortDescription: lt(
      "Table basse contemporaine au dessin épuré, en bois massif aux finitions naturelles.",
      "A contemporary coffee table with a refined design, in solid wood with natural finishes."
    ),
    description: lt(
      "La table basse contemporaine joue la simplicité constructive : plateau massif, angles adoucis, proportions basses. Elle accompagne les salons et les espaces d'attente avec discrétion. Dimensions, épaisseur de plateau et finitions sont personnalisables.",
      "The contemporary coffee table plays on constructive simplicity: a solid top, softened angles and low proportions. It accompanies living and waiting spaces with discretion. Dimensions, top thickness and finishes can be customized."
    ),
    designNotes: lt(
      "Visuel d'illustration : la photographie de cette pièce n'est pas encore disponible — la table est présentée en situation et en texture. Ligne basse et plateau continu pour un usage quotidien.",
      "Illustrative visual: photography for this piece is not yet available — the table is presented in context and in texture. A low line and continuous top for everyday use."
    ),
    customizationNotes: lt(
      "Forme, dimensions, essence et finition adaptables sur demande.",
      "Shape, dimensions, wood species and finish adaptable on request."
    ),
    coverImage: `${IMG}/p-table-nordique-2.webp`,
    hoverImage: `${IMG}/mat-walnut.webp`,
    gallery: [`${IMG}/mat-walnut.webp`, `${IMG}/life-living.webp`],
    materials: ["Noyer massif", "Chêne massif"],
    finishes: ["Huile naturelle", "Satinée"],
    colors: ["Noyer naturel", "Chêne naturel"],
    dimensions: "Sur mesure — ex. 110 × 60 × 38 cm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Noyer ou chêne massif", "Solid walnut or oak"),
      attr("finish", "Finition", "Finish", "Huile naturelle ou finition satinée", "Natural oil or satin finish"),
      attr("use", "Usage", "Use", "Salon, espace d'attente", "Living room, waiting area"),
    ],
    wholesaleAvailable: false,
    featured: false,
    displayOrder: 4,
  },
  {
    slug: "buffet-scandinave",
    sku: "TLX-CAT-005",
    categorySlug: "mobilier",
    collectionSlugs: ["nordic-living"],
    name: lt("Buffet scandinave", "Scandinavian Sideboard"),
    shortDescription: lt(
      "Buffet scandinave en bois, silhouette légère et rangements généreux.",
      "A Scandinavian wooden sideboard with a light silhouette and generous storage."
    ),
    description: lt(
      "Le buffet scandinave marie lignes claires et rangements volumineux. Ses façades soignées et ses pieds effilés allègent la pièce, tandis que l'intérieur modulable accueille vaisselle, linge ou documents. Il se décline en plusieurs largeurs et finitions.",
      "The Scandinavian sideboard combines clean lines with ample storage. Its careful facades and tapered legs lighten the room, while the modular interior houses tableware, linen or documents. It comes in several widths and finishes."
    ),
    designNotes: lt(
      "Façades calmes, pieds effilés et proportions basses : un meuble de rangement qui s'efface derrière son usage.",
      "Calm facades, tapered legs and low proportions: a storage piece that steps back behind its use."
    ),
    customizationNotes: lt(
      "Largeur, agencement intérieur, essence et finition adaptables sur demande.",
      "Width, interior layout, wood species and finish adaptable on request."
    ),
    coverImage: `${IMG}/p-buffet-noyer-1.webp`,
    hoverImage: `${IMG}/p-buffet-noyer-2.webp`,
    gallery: [`${IMG}/p-buffet-noyer-1.webp`, `${IMG}/p-buffet-noyer-2.webp`, `${IMG}/mat-walnut.webp`],
    materials: ["Noyer massif", "Chêne massif"],
    finishes: ["Huile naturelle", "Vernis mat"],
    colors: ["Noyer naturel", "Chêne naturel"],
    dimensions: "Sur mesure — ex. 180 × 45 × 75 cm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Noyer ou chêne massif", "Solid walnut or oak"),
      attr("finish", "Finition", "Finish", "Huile naturelle ou vernis mat", "Natural oil or matte varnish"),
      attr("storage", "Rangement", "Storage", "Étagères et tiroirs modulables", "Modular shelves and drawers"),
    ],
    wholesaleAvailable: false,
    featured: true,
    displayOrder: 5,
  },
  /* ─────────────────────────── Wood Products ─────────────────────────── */
  {
    slug: "panneaux-en-chene-massif",
    sku: "TLX-CAT-006",
    categorySlug: "produits-en-bois",
    collectionSlugs: ["bois-naturel", "matieres-signature"],
    name: lt("Panneaux en chêne massif", "Solid Oak Panels"),
    shortDescription: lt(
      "Panneaux en chêne massif pour agencements, murs et mobilier sur mesure.",
      "Solid oak panels for fittings, walls and bespoke furniture."
    ),
    description: lt(
      "Les panneaux en chêne massif sont pensés pour les agencements exigeants : revêtements muraux, façades de mobilier, cloisons et détails sur mesure. Le chêne est sélectionné pour son grain régulier et sa stabilité. Formats, épaisseurs et finitions se définissent selon le projet.",
      "Solid oak panels are designed for demanding joinery: wall claddings, furniture facades, partitions and bespoke details. Oak is selected for its regular grain and stability. Formats, thicknesses and finishes are defined per project."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie de texture du chêne, la photographie produit n'est pas encore disponible. Grain régulier et tonalités naturelles.",
      "Illustrative visual: oak texture photography, product photography is not yet available. Regular grain and natural tones."
    ),
    customizationNotes: lt(
      "Formats, épaisseurs, classement du bois et finitions adaptables sur demande.",
      "Formats, thicknesses, timber grading and finishes adaptable on request."
    ),
    coverImage: `${IMG}/mat-oak.webp`,
    hoverImage: `${IMG}/col-natural-wood.webp`,
    gallery: [`${IMG}/mat-oak.webp`, `${IMG}/col-natural-wood.webp`, `${IMG}/band-materials.webp`],
    materials: ["Chêne massif"],
    finishes: ["Brut", "Huile naturelle", "Vernis mat"],
    colors: ["Chêne naturel", "Chêne fumé"],
    dimensions: "Formats sur mesure — épaisseurs 18 à 40 mm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Chêne massif", "Solid oak"),
      attr("format", "Format", "Format", "Panneaux sur mesure", "Made-to-measure panels"),
      attr("use", "Usage", "Use", "Agencement, mur, mobilier", "Joinery, walls, furniture"),
    ],
    wholesaleAvailable: true,
    featured: true,
    displayOrder: 6,
  },
  {
    slug: "panneaux-muraux-decoratifs",
    sku: "TLX-CAT-007",
    categorySlug: "produits-en-bois",
    collectionSlugs: ["bois-naturel"],
    name: lt("Panneaux muraux décoratifs", "Decorative Wooden Wall Panels"),
    shortDescription: lt(
      "Panneaux muraux décoratifs en bois pour habiller les intérieurs avec caractère.",
      "Decorative wooden wall panels to dress interiors with character."
    ),
    description: lt(
      "Les panneaux muraux décoratifs apportent relief et chaleur aux murs : profils verticaux, lames espacées ou surfaces pleines. Ils s'installent en résidentiel comme en professionnel, sur des surfaces entières ou en composition ciblée. Motifs, essences et finitions sont personnalisables.",
      "Decorative wall panels bring depth and warmth to walls: vertical profiles, spaced slats or full surfaces. They install in residential and professional settings, over full surfaces or as targeted compositions. Patterns, species and finishes can be customized."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie de texture en remplacement de la photographie produit. Le relief des lames crée un jeu d'ombre discret.",
      "Illustrative visual: texture photography standing in for product photography. The relief of the slats creates a subtle play of shadow."
    ),
    customizationNotes: lt(
      "Motif, largeur de lame, essence et finition adaptables sur demande.",
      "Pattern, slat width, wood species and finish adaptable on request."
    ),
    coverImage: `${IMG}/mat-ash.webp`,
    hoverImage: `${IMG}/mat-oak.webp`,
    gallery: [`${IMG}/mat-ash.webp`, `${IMG}/mat-oak.webp`, `${IMG}/band-materials.webp`],
    materials: ["Frêne massif", "Chêne massif"],
    finishes: ["Brut", "Huile naturelle", "Teinté"],
    colors: ["Naturel", "Miel", "Fumé"],
    dimensions: "Formats sur mesure — ex. 120 × 240 cm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Frêne ou chêne massif", "Solid ash or oak"),
      attr("pattern", "Motif", "Pattern", "Lames verticales ou surfaces pleines", "Vertical slats or full surfaces"),
      attr("use", "Usage", "Use", "Revêtement mural décoratif", "Decorative wall covering"),
    ],
    wholesaleAvailable: true,
    featured: false,
    displayOrder: 7,
  },
  {
    slug: "planches-de-bois-naturel",
    sku: "TLX-CAT-008",
    categorySlug: "produits-en-bois",
    collectionSlugs: ["bois-naturel"],
    name: lt("Planches de bois naturel", "Natural Timber Boards"),
    shortDescription: lt(
      "Planches de bois naturel pour ébénisterie, agencement et projets sur mesure.",
      "Natural timber boards for joinery, fittings and bespoke projects."
    ),
    description: lt(
      "Les planches de bois naturel sont fournies brutes ou préparées, selon les besoins de votre projet : étagères, dessus, habillages ou pièces d'ébénisterie. Plusieurs essences et épaisseurs sont disponibles, avec débit et finition sur demande.",
      "Natural timber boards are supplied raw or prepared, according to your project's needs: shelves, tops, claddings or joinery pieces. Several species and thicknesses are available, with cutting and finishing on request."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie de texture du bois. Les planches sont présentées brutes, avant débit et finition.",
      "Illustrative visual: wood texture photography. Boards are shown raw, before cutting and finishing."
    ),
    customizationNotes: lt(
      "Essence, épaisseur, largeur, débit et finition adaptables sur demande.",
      "Species, thickness, width, cutting and finish adaptable on request."
    ),
    coverImage: `${IMG}/mat-pine.webp`,
    hoverImage: `${IMG}/mat-ash.webp`,
    gallery: [`${IMG}/mat-pine.webp`, `${IMG}/mat-ash.webp`, `${IMG}/band-materials.webp`],
    materials: ["Pin massif", "Frêne massif", "Chêne massif"],
    finishes: ["Brut", "Poncé", "Huile naturelle"],
    colors: ["Naturel"],
    dimensions: "Découpe sur mesure — épaisseurs 18 à 60 mm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Pin, frêne ou chêne", "Pine, ash or oak"),
      attr("state", "État", "State", "Brut ou préparé", "Raw or prepared"),
      attr("use", "Usage", "Use", "Ébénisterie et agencement", "Joinery and fittings"),
    ],
    wholesaleAvailable: true,
    featured: false,
    displayOrder: 8,
  },
  {
    slug: "tasseaux-decoratifs-en-bois",
    sku: "TLX-CAT-009",
    categorySlug: "produits-en-bois",
    collectionSlugs: ["bois-naturel"],
    name: lt("Tasseaux décoratifs en bois", "Decorative Wooden Slats"),
    shortDescription: lt(
      "Tasseaux décoratifs en bois pour murs, plafonds et détails d'agencement.",
      "Decorative wooden slats for walls, ceilings and joinery details."
    ),
    description: lt(
      "Les tasseaux décoratifs structurent les surfaces avec rythme et légèreté. Posés en frise, en panneau ou en plafond, ils apportent une présence graphique et chaleureuse. Sections, entraxes, essences et finitions sont adaptés à chaque projet.",
      "Decorative wooden slats structure surfaces with rhythm and lightness. Installed as friezes, panels or ceilings, they bring a warm graphic presence. Sections, spacings, species and finishes are adapted to each project."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie d'atelier et textures en attendant la photographie produit. Le rythme des tasseaux crée un relief continu.",
      "Illustrative visual: workshop photography and textures pending product photography. The rhythm of the slats creates a continuous relief."
    ),
    customizationNotes: lt(
      "Section, entraxe, longueur, essence et finition adaptables sur demande.",
      "Section, spacing, length, species and finish adaptable on request."
    ),
    coverImage: `${IMG}/p-etagere-minimal-2.webp`,
    hoverImage: `${IMG}/mat-pine.webp`,
    gallery: [`${IMG}/mat-pine.webp`, `${IMG}/mat-ash.webp`, `${IMG}/life-workshop.webp`],
    materials: ["Frêne massif", "Pin massif"],
    finishes: ["Brut", "Huile naturelle", "Teinté"],
    colors: ["Naturel", "Miel", "Fumé"],
    dimensions: "Sur mesure — ex. section 20 × 40 mm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Frêne ou pin massif", "Solid ash or pine"),
      attr("pattern", "Pose", "Installation", "Frise, panneau ou plafond", "Frieze, panel or ceiling"),
      attr("use", "Usage", "Use", "Décoration murale et plafond", "Wall and ceiling decoration"),
    ],
    wholesaleAvailable: true,
    featured: false,
    displayOrder: 9,
  },
  {
    slug: "plans-de-travail-en-bois-massif",
    sku: "TLX-CAT-010",
    categorySlug: "produits-en-bois",
    collectionSlugs: ["bois-naturel", "matieres-signature"],
    name: lt("Plans de travail en bois massif", "Solid Wood Worktops"),
    shortDescription: lt(
      "Plans de travail en bois massif pour cuisines, boutiques et agencements.",
      "Solid wood worktops for kitchens, shops and fittings."
    ),
    description: lt(
      "Les plans de travail en bois massif associent résistance et chaleur du bois. Ils s'adaptent aux cuisines, aux comptoirs de boutique et aux agencements professionnels, avec découpes pour éviers et passages techniques préparés sur demande.",
      "Solid wood worktops combine strength with the warmth of wood. They suit kitchens, shop counters and professional fittings, with cut-outs for sinks and technical passages prepared on request."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie de texture du bois en attendant la photographie produit. Surface pleine, chants massifs.",
      "Illustrative visual: wood texture photography pending product photography. Full surface, solid edges."
    ),
    customizationNotes: lt(
      "Longueur, largeur, épaisseur, découpes, essence et finition adaptables sur demande.",
      "Length, width, thickness, cut-outs, species and finish adaptable on request."
    ),
    coverImage: `${IMG}/mat-walnut.webp`,
    hoverImage: `${IMG}/mat-oak.webp`,
    gallery: [`${IMG}/mat-walnut.webp`, `${IMG}/mat-oak.webp`, `${IMG}/band-materials.webp`],
    materials: ["Noyer massif", "Chêne massif"],
    finishes: ["Huile naturelle", "Vernis mat"],
    colors: ["Noyer naturel", "Chêne naturel"],
    dimensions: "Sur mesure — épaisseur 27 à 40 mm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Noyer ou chêne massif", "Solid walnut or oak"),
      attr("thickness", "Épaisseur", "Thickness", "De 27 à 40 mm", "From 27 to 40 mm"),
      attr("use", "Usage", "Use", "Cuisine, comptoir, agencement", "Kitchen, counter, fittings"),
    ],
    wholesaleAvailable: true,
    featured: false,
    displayOrder: 10,
  },
  /* ────────────────────────────── Pallets ────────────────────────────── */
  {
    slug: "palette-industrielle-en-bois",
    sku: "TLX-CAT-011",
    categorySlug: "palettes-et-creations",
    collectionSlugs: ["creations-sur-palettes"],
    name: lt("Palette industrielle en bois", "Industrial Wooden Pallet"),
    shortDescription: lt(
      "Palette industrielle en bois pour la manutention, le stockage et les usages professionnels.",
      "An industrial wooden pallet for handling, storage and professional use."
    ),
    description: lt(
      "La palette industrielle en bois est conçue pour les usages intensifs : manutention, stockage, expédition et aménagement. Sa construction simple et robuste s'adapte aux contraintes logistiques comme aux projets d'agencement réemploi. Formats et essences se définissent selon l'usage.",
      "The industrial wooden pallet is designed for intensive use: handling, storage, shipping and fit-outs. Its simple, robust construction suits logistics constraints as well as reuse fit-out projects. Formats and species are defined per use."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie de texture du bois de palette. Construction traditionnelle, planches espacées.",
      "Illustrative visual: pallet wood texture photography. Traditional construction, spaced boards."
    ),
    customizationNotes: lt(
      "Format, essence, traitement et marquage adaptables sur demande.",
      "Format, species, treatment and marking adaptable on request."
    ),
    coverImage: `${IMG}/mat-pallet.webp`,
    hoverImage: `${IMG}/col-pallet-creations.webp`,
    gallery: [`${IMG}/mat-pallet.webp`, `${IMG}/col-pallet-creations.webp`],
    materials: ["Bois de palette"],
    finishes: ["Brut", "Poncé"],
    colors: ["Bois naturel"],
    dimensions: "Formats courants ou sur mesure",
    attributes: [
      attr("wood", "Matière", "Material", "Bois massif de palette", "Solid pallet wood"),
      attr("use", "Usage", "Use", "Manutention, stockage, agencement", "Handling, storage, fit-outs"),
      attr("construction", "Construction", "Construction", "Planches clouées, structure standard", "Nailed boards, standard structure"),
    ],
    wholesaleAvailable: true,
    featured: true,
    displayOrder: 11,
  },
  {
    slug: "palette-de-transport-renforcee",
    sku: "TLX-CAT-012",
    categorySlug: "palettes-et-creations",
    collectionSlugs: ["creations-sur-palettes"],
    name: lt("Palette de transport renforcée", "Reinforced Transport Pallet"),
    shortDescription: lt(
      "Palette de transport renforcée pour les charges lourdes et les expéditions exigeantes.",
      "A reinforced transport pallet for heavy loads and demanding shipments."
    ),
    description: lt(
      "La palette de transport renforcée est pensée pour les charges lourdes et les transports répétés. Sa structure renforcée et ses points d'appui étudiés améliorent la stabilité lors des manutentions. Dimensions et renforts se configurent selon vos flux logistiques.",
      "The reinforced transport pallet is designed for heavy loads and repeated transport. Its reinforced structure and studied support points improve stability during handling. Dimensions and reinforcements are configured to your logistics flows."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie de palette en situation, la photographie produit dédiée n'est pas encore disponible. Structure renforcée, entraxes serrés.",
      "Illustrative visual: pallet photography in context, dedicated product photography is not yet available. Reinforced structure, tight spacings."
    ),
    customizationNotes: lt(
      "Dimensions, renforts, essence et traitement adaptables sur demande.",
      "Dimensions, reinforcements, species and treatment adaptable on request."
    ),
    coverImage: `${IMG}/p-caisse-palette-2.webp`,
    hoverImage: `${IMG}/mat-pallet.webp`,
    gallery: [`${IMG}/mat-pallet.webp`, `${IMG}/col-pallet-creations.webp`],
    materials: ["Bois de palette"],
    finishes: ["Brut"],
    colors: ["Bois naturel"],
    dimensions: "Formats courants ou sur mesure",
    attributes: [
      attr("wood", "Matière", "Material", "Bois massif renforcé", "Reinforced solid wood"),
      attr("use", "Usage", "Use", "Transport de charges lourdes", "Heavy load transport"),
      attr("construction", "Construction", "Construction", "Structure renforcée", "Reinforced structure"),
    ],
    wholesaleAvailable: true,
    featured: false,
    displayOrder: 12,
  },
  {
    slug: "mobilier-lounge-en-palettes",
    sku: "TLX-CAT-013",
    categorySlug: "palettes-et-creations",
    collectionSlugs: ["creations-sur-palettes"],
    name: lt("Mobilier lounge en palettes", "Pallet Lounge Furniture"),
    shortDescription: lt(
      "Mobilier lounge en palettes : assises et compositions pour espaces détente.",
      "Pallet lounge furniture: seating and compositions for relaxation spaces."
    ),
    description: lt(
      "Le mobilier lounge en palettes transforme un matériau brut en compositions accueillantes : sofas, méridiennes, tables basses et banquettes. Les pièces sont préparées, poncées et finies avec soin, pour un rendu chaleureux en intérieur comme en extérieur abrité.",
      "Pallet lounge furniture turns a raw material into welcoming compositions: sofas, daybeds, low tables and benches. The pieces are prepared, sanded and carefully finished, for a warm result indoors as well as in sheltered outdoor spaces."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie du concept lounge. Volumes bas, empilables et modulables selon l'espace.",
      "Illustrative visual: lounge concept photography. Low volumes, stackable and modular to the space."
    ),
    customizationNotes: lt(
      "Configuration, dimensions, coussins, essence et finition adaptables sur demande.",
      "Configuration, dimensions, cushions, species and finish adaptable on request."
    ),
    coverImage: `${IMG}/p-lounge-palette-1.webp`,
    hoverImage: `${IMG}/p-lounge-palette-2.webp`,
    gallery: [`${IMG}/p-lounge-palette-1.webp`, `${IMG}/p-lounge-palette-2.webp`, `${IMG}/mat-pallet.webp`],
    materials: ["Bois de palette", "Coussin"],
    finishes: ["Poncé", "Huile naturelle", "Teinté"],
    colors: ["Bois naturel", "Gris", "Écru"],
    dimensions: "Configurations sur mesure",
    attributes: [
      attr("wood", "Matière", "Material", "Bois de palette préparé", "Prepared pallet wood"),
      attr("use", "Usage", "Use", "Espace détente, intérieur ou extérieur abrité", "Relaxation space, indoors or sheltered outdoors"),
      attr("modularity", "Modularité", "Modularity", "Compositions modulables", "Modular compositions"),
    ],
    wholesaleAvailable: true,
    featured: false,
    displayOrder: 13,
  },
  /* ───────────────────────────── Packaging ───────────────────────────── */
  {
    slug: "coffret-premium-en-bois",
    sku: "TLX-CAT-014",
    categorySlug: "emballages",
    collectionSlugs: ["emballages-durables"],
    name: lt("Coffret premium en bois", "Premium Wooden Presentation Box"),
    shortDescription: lt(
      "Coffret premium en bois pour présentations, cadeaux d'affaires et éditions limitées.",
      "A premium wooden box for presentations, corporate gifts and limited editions."
    ),
    description: lt(
      "Le coffret premium en bois met en valeur vos produits avec sobriété : bois sélectionné, assemblages précis, intérieur configurable. Il convient aux cadeaux d'affaires, aux éditions limitées et aux présentations haut de gamme, avec personnalisation gravée ou marquée sur demande.",
      "The premium wooden box showcases your products with restraint: selected wood, precise assemblies and a configurable interior. It suits corporate gifts, limited editions and premium presentations, with engraved or marked customization on request."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie du coffret concept. Lignes nettes, fermeture soignée, proportions compactes.",
      "Illustrative visual: concept box photography. Clean lines, careful closure, compact proportions."
    ),
    customizationNotes: lt(
      "Dimensions, compartiments intérieurs, essence, finition et marquage adaptables sur demande.",
      "Dimensions, interior compartments, species, finish and marking adaptable on request."
    ),
    coverImage: `${IMG}/p-coffret-luxe-1.webp`,
    hoverImage: `${IMG}/p-coffret-luxe-2.webp`,
    gallery: [`${IMG}/p-coffret-luxe-1.webp`, `${IMG}/p-coffret-luxe-2.webp`, `${IMG}/mat-cardboard.webp`],
    materials: ["Bois massif"],
    finishes: ["Huile naturelle", "Vernis mat", "Brillant"],
    colors: ["Naturel", "Fumé"],
    dimensions: "Sur mesure — ex. 30 × 20 × 10 cm",
    attributes: [
      attr("wood", "Matière", "Material", "Bois massif sélectionné", "Selected solid wood"),
      attr("use", "Usage", "Use", "Cadeau d'affaires, édition limitée", "Corporate gift, limited edition"),
      attr("custom", "Personnalisation", "Customization", "Gravure ou marquage sur demande", "Engraving or marking on request"),
    ],
    wholesaleAvailable: true,
    featured: true,
    displayOrder: 14,
  },
  {
    slug: "caisse-de-transport-en-bois",
    sku: "TLX-CAT-015",
    categorySlug: "emballages",
    collectionSlugs: ["emballages-durables"],
    name: lt("Caisse de transport en bois", "Wooden Shipping Crate"),
    shortDescription: lt(
      "Caisse de transport en bois pour expéditions robustes et protections sur mesure.",
      "A wooden shipping crate for robust shipments and bespoke protection."
    ),
    description: lt(
      "La caisse de transport en bois protège vos produits lors des expéditions exigeantes. Structure renforcée, assemblages solides et intérieur ajustable selon la charge. Dimensions, épaisseurs et renforts se définissent avec vous, sans garantie de délais annoncée.",
      "The wooden shipping crate protects your products during demanding shipments. Reinforced structure, solid assemblies and an interior adjusted to the load. Dimensions, thicknesses and reinforcements are defined with you, with no delivery guarantee claimed."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie de caisse sur palette. Construction robuste, planches pleines.",
      "Illustrative visual: crate-on-pallet photography. Robust construction, full boards."
    ),
    customizationNotes: lt(
      "Dimensions, renforts, intérieur, marquage et traitement adaptables sur demande.",
      "Dimensions, reinforcements, interior, marking and treatment adaptable on request."
    ),
    coverImage: `${IMG}/p-caisse-palette-1.webp`,
    hoverImage: `${IMG}/mat-pallet.webp`,
    gallery: [`${IMG}/p-caisse-palette-1.webp`, `${IMG}/p-caisse-palette-2.webp`, `${IMG}/mat-cardboard.webp`],
    materials: ["Bois massif"],
    finishes: ["Brut", "Poncé"],
    colors: ["Bois naturel"],
    dimensions: "Sur mesure selon la charge",
    attributes: [
      attr("wood", "Matière", "Material", "Bois massif renforcé", "Reinforced solid wood"),
      attr("use", "Usage", "Use", "Expédition et protection de produits", "Shipping and product protection"),
      attr("custom", "Personnalisation", "Customization", "Dimensions et marquage sur demande", "Dimensions and marking on request"),
    ],
    wholesaleAvailable: true,
    featured: false,
    displayOrder: 15,
  },
  {
    slug: "emballage-professionnel-personnalisable",
    sku: "TLX-CAT-016",
    categorySlug: "emballages",
    collectionSlugs: ["emballages-durables"],
    name: lt("Emballage professionnel personnalisable", "Custom Professional Packaging"),
    shortDescription: lt(
      "Emballage professionnel personnalisable, pensé pour vos produits et votre image.",
      "Custom professional packaging, designed around your products and your brand."
    ),
    description: lt(
      "L'emballage professionnel personnalisable accompagne vos produits avec une identité soignée : bois, inserts et finitions se combinent selon le contenu à protéter. Formats, marquages et agencements intérieurs sont définis projet par projet.",
      "Custom professional packaging accompanies your products with a carefully crafted identity: wood, inserts and finishes combine according to the content to be protected. Formats, markings and interior layouts are defined project by project."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie de texture et de concept d'emballage. La photographie produit dédiée n'est pas encore disponible.",
      "Illustrative visual: texture and packaging concept photography. Dedicated product photography is not yet available."
    ),
    customizationNotes: lt(
      "Format, inserts, matières, finitions et marquage adaptables sur demande.",
      "Format, inserts, materials, finishes and marking adaptable on request."
    ),
    coverImage: `${IMG}/col-sustainable-packaging.webp`,
    hoverImage: `${IMG}/p-coffret-luxe-2.webp`,
    gallery: [`${IMG}/p-coffret-luxe-2.webp`, `${IMG}/mat-cardboard.webp`, `${IMG}/band-custom.webp`],
    materials: ["Bois massif", "Carton"],
    finishes: ["Brut", "Huile naturelle", "Teinté"],
    colors: ["Naturel", "Sur mesure"],
    dimensions: "Sur mesure selon le produit",
    attributes: [
      attr("wood", "Matière", "Material", "Bois et inserts configurables", "Configurable wood and inserts"),
      attr("use", "Usage", "Use", "Présentation et expédition professionnelle", "Professional presentation and shipping"),
      attr("custom", "Personnalisation", "Customization", "Format, marquage et finitions sur demande", "Format, marking and finishes on request"),
    ],
    wholesaleAvailable: true,
    featured: false,
    displayOrder: 16,
  },
  /* ─────────────────── Professional Equipment ─────────────────── */
  {
    slug: "comptoir-d-accueil-en-bois",
    sku: "TLX-CAT-017",
    categorySlug: "equipements-professionnels",
    collectionSlugs: ["essentiels-professionnels"],
    name: lt("Comptoir d'accueil en bois", "Wooden Reception Counter"),
    shortDescription: lt(
      "Comptoir d'accueil en bois pour boutiques, hôtels et espaces professionnels.",
      "A wooden reception counter for shops, hotels and professional spaces."
    ),
    description: lt(
      "Le comptoir d'accueil en bois donne une première impression durable : présence chaleureuse, rangements intégrés et passage technique prévu pour les équipements. Dimensions, finitions et agencements s'adaptent à votre espace et à votre flux d'accueil.",
      "The wooden reception counter makes a lasting first impression: warm presence, integrated storage and technical passage planned for equipment. Dimensions, finishes and layouts adapt to your space and your reception flow."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie du concept de comptoir. Ligne d'accueil continue, façade soignée.",
      "Illustrative visual: counter concept photography. Continuous reception line, careful facade."
    ),
    customizationNotes: lt(
      "Dimensions, rangements, passages techniques, essence et finition adaptables sur demande.",
      "Dimensions, storage, technical passages, species and finish adaptable on request."
    ),
    coverImage: `${IMG}/p-accueil-premium-1.webp`,
    hoverImage: `${IMG}/p-accueil-premium-2.webp`,
    gallery: [`${IMG}/p-accueil-premium-1.webp`, `${IMG}/p-accueil-premium-2.webp`, `${IMG}/band-professional.webp`],
    materials: ["Chêne massif", "Noyer massif"],
    finishes: ["Huile naturelle", "Vernis mat"],
    colors: ["Chêne naturel", "Noyer naturel"],
    dimensions: "Sur mesure — ex. 240 × 70 × 110 cm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Chêne ou noyer massif", "Solid oak or walnut"),
      attr("use", "Usage", "Use", "Accueil, boutique, hôtel", "Reception, shop, hotel"),
      attr("equipment", "Équipements", "Equipment", "Passage technique intégré", "Integrated technical passage"),
    ],
    wholesaleAvailable: false,
    featured: true,
    displayOrder: 17,
  },
  {
    slug: "presentoir-commercial-modulaire",
    sku: "TLX-CAT-018",
    categorySlug: "equipements-professionnels",
    collectionSlugs: ["essentiels-professionnels"],
    name: lt("Présentoir commercial modulaire", "Modular Retail Display"),
    shortDescription: lt(
      "Présentoir commercial modulaire en bois pour boutiques et espaces de vente.",
      "A modular wooden retail display for shops and sales spaces."
    ),
    description: lt(
      "Le présentoir commercial modulaire organise la mise en valeur de vos produits : modules déplaçables, hauteurs variées et finitions coordonnées. Il évolue avec vos collections et vos saisons, en boutique comme en showroom.",
      "The modular retail display organises how your products are presented: movable modules, varied heights and coordinated finishes. It evolves with your collections and seasons, in shop as well as showroom."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie du présentoir concept. Modules articulés, structure légère et stable.",
      "Illustrative visual: display concept photography. Articulated modules, light and stable structure."
    ),
    customizationNotes: lt(
      "Modules, dimensions, finitions et marquage adaptables sur demande.",
      "Modules, dimensions, finishes and marking adaptable on request."
    ),
    coverImage: `${IMG}/p-display-retail-1.webp`,
    hoverImage: `${IMG}/p-display-retail-2.webp`,
    gallery: [`${IMG}/p-display-retail-1.webp`, `${IMG}/p-display-retail-2.webp`, `${IMG}/band-professional.webp`],
    materials: ["Chêne massif", "Frêne massif"],
    finishes: ["Huile naturelle", "Vernis mat"],
    colors: ["Chêne naturel", "Naturel"],
    dimensions: "Modules sur mesure",
    attributes: [
      attr("wood", "Essence", "Wood type", "Chêne ou frêne massif", "Solid oak or ash"),
      attr("use", "Usage", "Use", "Boutique, showroom, espace de vente", "Shop, showroom, sales space"),
      attr("modularity", "Modularité", "Modularity", "Modules déplaçables et évolutifs", "Movable and scalable modules"),
    ],
    wholesaleAvailable: true,
    featured: false,
    displayOrder: 18,
  },
  /* ─────────────────────────── Home and Garden ─────────────────────────── */
  {
    slug: "banc-de-jardin-en-bois",
    sku: "TLX-CAT-019",
    categorySlug: "maison-et-jardin",
    collectionSlugs: ["vie-exterieure"],
    name: lt("Banc de jardin en bois", "Wooden Garden Bench"),
    shortDescription: lt(
      "Banc de jardin en bois, lignes simples et confort durable pour les espaces extérieurs.",
      "A wooden garden bench with simple lines and lasting comfort for outdoor spaces."
    ),
    description: lt(
      "Le banc de jardin en bois accompagne jardins, terrasses et espaces publics avec discrétion. Assise confortable, structure stable et bois choisi pour un usage extérieur soigné. Dimensions et finitions se personnalisent selon le lieu et l'usage.",
      "The wooden garden bench accompanies gardens, terraces and public spaces with discretion. Comfortable seating, stable structure and wood chosen for careful outdoor use. Dimensions and finishes are customized to the place and the use."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie du banc concept. Ligne continue, dossier ajouré, proportions accueillantes.",
      "Illustrative visual: bench concept photography. Continuous line, open backrest, welcoming proportions."
    ),
    customizationNotes: lt(
      "Longueur, dossier, essence, finition et fixation adaptables sur demande.",
      "Length, backrest, species, finish and fixing adaptable on request."
    ),
    coverImage: `${IMG}/p-banc-contemporain-1.webp`,
    hoverImage: `${IMG}/p-banc-contemporain-2.webp`,
    gallery: [`${IMG}/p-banc-contemporain-1.webp`, `${IMG}/p-banc-contemporain-2.webp`, `${IMG}/life-garden.webp`],
    materials: ["Chêne massif", "Pin massif"],
    finishes: ["Huile naturelle", "Teinté extérieur"],
    colors: ["Naturel", "Miel", "Gris"],
    dimensions: "Sur mesure — ex. 160 × 45 × 85 cm",
    attributes: [
      attr("wood", "Essence", "Wood type", "Chêne ou pin massif", "Solid oak or pine"),
      attr("use", "Usage", "Use", "Jardin, terrasse, espace public", "Garden, terrace, public space"),
      attr("comfort", "Confort", "Comfort", "Assise ergonomique, dossier ajouré", "Ergonomic seating, open backrest"),
    ],
    wholesaleAvailable: false,
    featured: false,
    displayOrder: 19,
  },
  {
    slug: "ensemble-de-mobilier-exterieur",
    sku: "TLX-CAT-020",
    categorySlug: "maison-et-jardin",
    collectionSlugs: ["vie-exterieure"],
    name: lt("Ensemble de mobilier extérieur", "Outdoor Furniture Set"),
    shortDescription: lt(
      "Ensemble de mobilier extérieur en bois pour recevoir dehors, avec élégance.",
      "A wooden outdoor furniture set to entertain outside, with elegance."
    ),
    description: lt(
      "L'ensemble de mobilier extérieur réunit table, assises et rangements dans une même écriture. Pensé pour les terrasses, jardins et espaces d'accueil, il se compose et se complète selon vos usages. Chaque élément est réalisé sur commande, en dimensions et finitions personnalisables.",
      "The outdoor furniture set brings table, seating and storage together in one design language. Designed for terraces, gardens and hospitality spaces, it composes and extends according to your uses. Each element is made to order, with customizable dimensions and finishes."
    ),
    designNotes: lt(
      "Visuel d'illustration : photographie de l'ensemble extérieur en situation. Volumes cohérents, finitions coordonnées.",
      "Illustrative visual: outdoor set photography in context. Coherent volumes, coordinated finishes."
    ),
    customizationNotes: lt(
      "Composition, dimensions, éléments, essence et finition adaptables sur demande.",
      "Composition, dimensions, elements, species and finish adaptable on request."
    ),
    coverImage: `${IMG}/p-jardin-contemporain-1.webp`,
    hoverImage: `${IMG}/p-jardin-contemporain-2.webp`,
    gallery: [
      `${IMG}/p-jardin-contemporain-1.webp`,
      `${IMG}/p-jardin-contemporain-2.webp`,
      `${IMG}/life-garden.webp`,
    ],
    materials: ["Chêne massif", "Pin massif"],
    finishes: ["Huile naturelle", "Teinté extérieur"],
    colors: ["Naturel", "Miel", "Gris"],
    dimensions: "Compositions sur mesure",
    attributes: [
      attr("wood", "Essence", "Wood type", "Chêne ou pin massif", "Solid oak or pine"),
      attr("use", "Usage", "Use", "Terrasse, jardin, espace d'accueil", "Terrace, garden, hospitality space"),
      attr("composition", "Composition", "Composition", "Table, assises et rangements", "Table, seating and storage"),
    ],
    wholesaleAvailable: false,
    featured: true,
    displayOrder: 20,
  },
];