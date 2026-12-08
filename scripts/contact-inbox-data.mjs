/**
 * Contact inbox simulation data — fictional identities, markets, services
 * and multilingual inquiry templates.
 *
 * All identities are FICTIONAL. Emails use reserved example domains
 * (RFC 2606). No real personal data is used anywhere.
 */

/** First/last name pools per language region. */
export const NAMES = {
  en: {
    first: ["Oliver", "Amelia", "Jack", "Grace", "Ethan", "Chloe", "Liam", "Sophie", "Noah", "Ruby", "Oscar", "Ivy", "Harry", "Poppy", "Leo"],
    last: ["Bennett", "Carter", "Mitchell", "Turner", "Walker", "Hughes", "Foster", "Palmer", "Brooks", "Hayes", "Fletcher", "Lawson", "Grant", "Wells", "Dawson"],
  },
  fr: {
    first: ["Antoine", "Camille", "Julien", "Manon", "Rémi", "Céline", "Nicolas", "Élodie", "Bastien", "Aurélie"],
    last: ["Moreau", "Lefevre", "Girard", "Roux", "Fontaine", "Chevalier", "Perrot", "Marchand", "Delaunay", "Renard"],
  },
  de: {
    first: ["Jonas", "Lena", "Felix", "Marie", "Lukas", "Anna", "Tobias", "Julia", "Fabian", "Katharina"],
    last: ["Schneider", "Bauer", "Wagner", "Koch", "Richter", "Klein", "Wolf", "Schroder", "Neumann", "Zimmermann"],
  },
  es: {
    first: ["Alejandro", "Lucía", "Javier", "Marta", "Diego", "Carmen"],
    last: ["García", "Rodríguez", "López", "Martínez", "Sánchez", "Torres"],
  },
  el: {
    first: ["Nikos", "Eleni", "Yannis", "Sofia"],
    last: ["Papadopoulos", "Georgiou", "Nikolaou", "Vasileiou"],
  },
  pt: {
    first: ["Tiago", "Beatriz"],
    last: ["Ferreira", "Almeida"],
  },
};

/** Language → plausible fictional markets. */
export const COUNTRIES = {
  en: ["United Kingdom", "Ireland", "United States", "Canada", "Australia", "Netherlands"],
  fr: ["France", "Belgium", "Switzerland"],
  de: ["Germany", "Austria", "Switzerland"],
  es: ["Spain", "Mexico"],
  el: ["Greece"],
  pt: ["Portugal"],
};

export const COMPANIES = [
  "Northgate Studio", "Bright Lane Interiors", "Velvet & Oak", "Harborview Realty", "Lumen Labs",
  "Cedar & Salt Kitchen", "Peakline Fitness", "Willow Health Clinic", "Maple Route Travel", "Ironwood Tools",
  "Bluewater Cosmetics", "Silver Birch Skincare", "Cornerstone Academy", "Flux Metrics", "Nimbus SaaS",
  "Golden Hour Events", "Urban Harvest Market", "Saffron Table", "Drift Apparel", "Cloudcrest Software",
  "Marble & Mint Spa", "Rooftop Coffee Co", "Clearview Optics", "Seabreeze Villas", "Nova Pet Care",
  "Copper Kettle Bakery", "Fern & Fig Boutique", "Solaris Energy Group", "Little Sprouts Daycare", "Granite Peak Realty",
  "Echo Music Studio", "Wildflower Weddings", "Precision Auto Care", "Bloom & Glow Salon", "Terra Stone Tiles",
  "Junction Coworking", "Alpine Ski Lodge", "Fresh Press Juicery", "Orchard Lane Farms", "Pixel Forge Games",
  "Riverside Dental", "Casa Verde Homes", "Lighthouse Books", "Sunset Yoga Collective", "Cobalt Tech Support",
  "Honeycomb Preschool", "Sage Financial Advisory", "Amber Route Logistics", "Pearl & Pine Jewelry", "Zen Garden Spa",
];

/** The 18 service categories from the requirement. */
export const SERVICES = [
  "Logo and brand identity",
  "Social media design",
  "Instagram advertising",
  "Website UI/UX",
  "Website development",
  "E-commerce",
  "Mobile applications",
  "3D product rendering",
  "Packaging design",
  "Photo editing",
  "Video editing",
  "Motion graphics",
  "Business presentations",
  "SaaS dashboards",
  "Landing pages",
  "Restaurant websites",
  "Real estate websites",
  "Educational platforms",
];

/** Contact sources — form origins only (no external channel records). */
export const SOURCES = [
  "website-contact-form",
  "service-inquiry-form",
  "portfolio-inquiry",
  "project-quotation-request",
  "landing-page-contact-form",
];

/** Subject angles — combined with the service for unique subjects. */
export const SUBJECT_ANGLES = [
  "Quotation request", "New project inquiry", "Redesign needs", "Launch support",
  "Ongoing monthly design", "Urgent rebrand", "Partnership idea", "Project scope questions",
  "Design retainer enquiry", "Concept development",
];

/** Inquiry templates per language. Placeholders: {company} {country} {service} {name} {budget} {timeline}. */
export const TEMPLATES = {
  en: {
    greet: ["Hello SANA Digital,", "Hi there,", "Dear SANA Digital team,", "Good morning,"],
    openers: [
      "I'm looking for professional help with {service} for my business, {company}.",
      "We're exploring {service} options and your studio came highly recommended.",
      "I'd like to request a quotation for {service} — we're based in {country} and planning a new push this quarter.",
      "My company {company} needs support with {service}, and I have a few questions before we start.",
      "We're preparing a new campaign and believe {service} would make a real difference for us.",
      "After seeing your portfolio, I think you'd be a great fit for a {service} project we're planning.",
    ],
    contexts: [
      "We're a {country}-based company and we've grown steadily over the past two years.",
      "Our team is small but ambitious, and we're investing more into design this year.",
      "We're rebranding after expanding into new markets, and quality design is a priority.",
      "We've been working with freelancers so far and are now looking for a reliable studio partner.",
    ],
    serviceNotes: {
      "Logo and brand identity": "Could you share how many logo concepts are included and whether brand guidelines are part of the package?",
      "Social media design": "Do you offer monthly social media design packages, and can templates be reused by our marketing team?",
      "Instagram advertising": "What ad formats do you deliver for Instagram campaigns, and do you handle A/B creative variations?",
      "Website UI/UX": "Do you provide wireframes first, and how do you approach usability and conversion in your UI work?",
      "Website development": "Do you also handle the development side, or do you work with an external engineering team?",
      "E-commerce": "What's your experience with product-heavy e-commerce layouts and checkout optimization?",
      "Mobile applications": "Have you designed mobile apps before, and do you deliver developer-ready design systems?",
      "3D product rendering": "What level of realism do you achieve in 3D renders, and do you offer lifestyle scene compositions?",
      "Packaging design": "Do you prepare print-ready packaging files with dielines, and can you mock up shelf presentations?",
      "Photo editing": "What's your typical turnaround for bulk photo editing, and do you offer retouching as well?",
      "Video editing": "What's included in your video editing service — color grading, subtitles, thumbnails?",
      "Motion graphics": "Do you create custom motion graphics from scratch, and what durations do you typically deliver?",
      "Business presentations": "Do you design investor-ready presentation decks with custom iconography and charts?",
      "SaaS dashboards": "How do you approach data-dense dashboard design while keeping the interface clean?",
      "Landing pages": "Do you design landing pages with conversion in mind and provide variants for testing?",
      "Restaurant websites": "Have you designed restaurant websites with menus and online reservation integration?",
      "Real estate websites": "Do you design real estate sites with property listings and advanced filtering?",
      "Educational platforms": "What's your experience with learning platforms and course-structure interfaces?",
    },
    questions: [
      "Could you also share typical pricing for this kind of project?",
      "What does your usual timeline look like for a project of this scope?",
      "How many revision rounds are included in your process?",
      "Is it possible to see a few relevant samples from your portfolio?",
      "How do you usually communicate during a project — email, calls, or a shared workspace?",
    ],
    closers: [
      "Thank you in advance for your time.",
      "Looking forward to hearing from you.",
      "Thanks a lot — happy to provide more details if needed.",
      "Appreciate your help, and I hope we can work together.",
    ],
    complex: {
      background: [
        "A little background: {company} is a growing business based in {country}, and after three strong quarters we're investing seriously in our brand presence.",
      ],
      objectives: [
        "The main objective is to elevate our visual identity so it matches the quality of our products and helps us convert more leads.",
      ],
      preferences: [
        "On style, we prefer clean, modern design with generous whitespace and restrained color — nothing overly loud or trend-dependent.",
      ],
      deliverables: [
        "For deliverables we'd expect source files, exported assets in web and print formats, and a short usage guide.",
      ],
      timeline: [
        "Ideally we'd like the first concepts within {timeline}, with the full delivery ready before the end of the quarter.",
      ],
      budget: [
        "Our working budget is around {budget}, and we're open to adjusting scope to match it.",
      ],
      revisions: [
        "Could you clarify how revisions are handled — how many rounds are included and how additional rounds are billed?",
      ],
      communication: [
        "Finally, which communication channels do you prefer during a project, and how often do you share progress updates?",
      ],
    },
  },
  fr: {
    greet: ["Bonjour SANA Digital,", "Bonjour,", "Madame, Monsieur,", "Bonjour l'équipe,"],
    openers: [
      "Je souhaite obtenir un devis pour {service} pour mon entreprise, {company}.",
      "Nous cherchons un studio fiable pour {service}, et votre travail a retenu notre attention.",
      "Notre société, basée en {country}, prépare un lancement et nous aurions besoin de {service}.",
      "J'aimerais discuter d'un projet de {service} avec votre équipe.",
    ],
    contexts: [
      "Nous sommes une entreprise dynamique et nous souhaitons revoir notre image de marque.",
      "Notre activité se développe rapidement et le design est devenu une priorité.",
    ],
    serviceNotes: [
      "Pouvez-vous préciser le nombre de propositions incluses et les délais habituels ?",
      "Travaillez-vous avec des fichiers sources modifiables et des déclinaisons pour les réseaux sociaux ?",
      "Quel est votre processus de validation et combien de séries de retours sont incluses ?",
    ],
    questions: [
      "Quels sont vos tarifs pour ce type de prestation ?",
      "Quel délai réaliste pourraient-vous proposer ?",
      "Comment se déroulent les échanges pendant le projet ?",
    ],
    closers: ["Merci d'avance pour votre retour.", "Dans l'attente de vous lire, cordialement."],
    complex: {
      background: ["Pour situer le contexte : {company} est une entreprise basée en {country} en pleine croissance."],
      objectives: ["L'objectif est de moderniser notre identité visuelle pour mieux convertir nos prospects."],
      preferences: ["Nous préférons un style épuré et élégant, avec des couleurs sobres et beaucoup d'espace."],
      deliverables: ["Nous attendons les fichiers sources, les exports web/print et un guide d'utilisation."],
      timeline: ["Idéalement, les premières propositions sous {timeline} et la livraison finale avant la fin du trimestre."],
      budget: ["Notre budget est d'environ {budget}, avec une certaine flexibilité sur le périmètre."],
      revisions: ["Comment sont gérés les retours et les séries de révisions supplémentaires ?"],
      communication: ["Enfin, quels canaux de communication privilégiez-vous pendant un projet ?"],
    },
  },
  de: {
    greet: ["Hallo SANA Digital,", "Guten Tag,", "Liebes SANA-Digital-Team,"],
    openers: [
      "Wir suchen Unterstützung bei {service} für unser Unternehmen {company}.",
      "Wir planen ein neues Projekt im Bereich {service} und würden gerne ein Angebot erhalten.",
      "Unser Sitz ist in {country}; wir möchten unser Auftreten mit {service} professionalisieren.",
    ],
    contexts: [
      "Unser Unternehmen wächst stetig, und gutes Design ist uns sehr wichtig.",
      "Wir möchten unser Erscheinungsbild überarbeiten und suchen dafür einen zuverlässigen Partner.",
    ],
    serviceNotes: [
      "Wie viele Konzepte sind im Umfang enthalten, und wie läuft der Freigabeprozess?",
      "Arbeiten Sie mit bearbeitbaren Quelldateien und liefern Sie auch Druckdaten?",
      "Wie viele Korrekturschleifen sind üblicherweise inkludiert?",
    ],
    questions: [
      "Welche Preisrahmen sind für ein solches Projekt realistisch?",
      "Wie lange dauert die Umsetzung in der Regel?",
      "Wie erfolgt die Kommunikation während des Projekts?",
    ],
    closers: ["Vielen Dank im Voraus.", "Ich freue mich auf Ihre Rückmeldung."],
    complex: {
      background: ["Zum Hintergrund: {company} ist ein wachsendes Unternehmen mit Sitz in {country}."],
      objectives: ["Ziel ist eine klare, moderne Markenwirkung, die unsere Qualität widerspiegelt."],
      preferences: ["Wir bevorzugen ein aufgeräumtes, zeitloses Design mit zurückhaltenden Farben."],
      deliverables: ["Geliefert werden sollten Quelldateien, Exporte für Web und Druck sowie ein kurzer Leitfaden."],
      timeline: ["Erste Entwürfe wünschen wir uns innerhalb von {timeline}, die finale Lieferung bis Quartalsende."],
      budget: ["Unser Budget liegt bei etwa {budget}; der Umfang ist dabei verhandelbar."],
      revisions: ["Wie sind Korrekturschleifen geregelt, und wie werden Zusatzrunden abgerechnet?"],
      communication: ["Welche Kommunikationskanäle nutzen Sie während eines Projekts bevorzugt?"],
    },
  },
  es: {
    greet: ["Hola SANA Digital,", "Buenos días,", "Estimado equipo,"],
    openers: [
      "Necesitamos ayuda con {service} para nuestra empresa, {company}.",
      "Somos una empresa de {country} y nos gustaría recibir un presupuesto para {service}.",
      "Estamos preparando un lanzamiento y queremos trabajar con un estudio de calidad en {service}.",
    ],
    contexts: ["Nuestro negocio está creciendo y queremos mejorar nuestra presencia visual."],
    serviceNotes: [
      "¿Cuántas propuestas incluye el servicio y cuántas rondas de correcciones?",
      "¿Entregan archivos editables y versiones para redes sociales?",
    ],
    questions: ["¿Cuál sería el precio aproximado del proyecto?", "¿Qué plazos de entrega manejan habitualmente?"],
    closers: ["Gracias por su tiempo.", "Quedo a la espera de su respuesta."],
    complex: {
      background: ["Contexto: {company} es una empresa con sede en {country} en plena expansión."],
      objectives: ["El objetivo es modernizar la identidad visual y aumentar las conversiones."],
      preferences: ["Preferimos un estilo limpio y elegante, con colores sobrios."],
      deliverables: ["Necesitamos archivos fuente, exportaciones web/imprenta y una guía breve."],
      timeline: ["Las primeras propuestas en {timeline} y la entrega final antes de fin de trimestre."],
      budget: ["Nuestro presupuesto es de unos {budget}, flexible según el alcance."],
      revisions: ["¿Cómo se gestionan las revisiones adicionales?"],
      communication: ["¿Por qué canal prefieren comunicarse durante el proyecto?"],
    },
  },
  el: {
    greet: ["Γεια σας SANA Digital,", "Καλημέρα,"],
    openers: [
      "Χρειαζόμαστε επαγγελματική υποστήριξη στο {service} για την εταιρεία μας, {company}.",
      "Ετοιμάζουμε νέο έργο και θα θέλαμε προσφορά για {service}.",
    ],
    contexts: ["Η επιχείρησή μας στο {country} αναπτύσσεται γρήγορα και θέλουμε να αναβαθμίσουμε την εικόνα μας."],
    serviceNotes: ["Πόσες προτάσεις περιλαμβάνονται και πόσοι γύροι διορθώσεων;"],
    questions: ["Ποιο είναι το κόστος και ο χρόνος παράδοσης;"],
    closers: ["Ευχαριστώ πολύ.", "Αναμένω την απάντησή σας."],
    complex: {
      background: ["Λίγα λόγια για εμάς: η {company} είναι μια αναπτυσσόμενη επιχείρηση με έδρα το {country}."],
      objectives: ["Στόχος μας είναι ένα σύγχρονο, καθαρό brand που εμπνέει εμπιστοσύνη."],
      preferences: ["Προτιμάμε μινιμαλιστικό στυλ με ήρεμα χρώματα."],
      deliverables: ["Χρειαζόμαστε αρχεία πηγής, exports για web και εκτύπωση, και έναν σύντομο οδηγό."],
      timeline: ["Πρώτες προτάσεις εντός {timeline}, τελική παράδοση πριν το τέλος του τριμήνου."],
      budget: ["Ο προϋπολογισμός μας είναι γύρω στα {budget}."],
      revisions: ["Πώς διαχειρίζεστε τις επιπλέον διορθώσεις;"],
      communication: ["Μέσω ποιου καναλιού προτιμάτε την επικοινωνία;"],
    },
  },
  pt: {
    greet: ["Olá SANA Digital,", "Bom dia,"],
    openers: [
      "Precisamos de apoio em {service} para a nossa empresa, {company}.",
      "Gostaríamos de receber um orçamento para {service} — somos de {country}.",
    ],
    contexts: ["A nossa empresa está a crescer e queremos profissionalizar a imagem da marca."],
    serviceNotes: ["Quantas propostas estão incluídas e quantas rondas de revisão?"],
    questions: ["Qual seria o custo estimado e o prazo de entrega?"],
    closers: ["Obrigado desde já.", "Aguardo o vosso contacto."],
    complex: {
      background: ["Contexto: a {company} é uma empresa sediada em {country} em expansão."],
      objectives: ["O objetivo é modernizar a identidade visual e gerar mais conversões."],
      preferences: ["Preferimos um estilo limpo e elegante, com cores sóbrias."],
      deliverables: ["Precisamos de ficheiros fonte, exportações web/impressão e um guia breve."],
      timeline: ["Primeiras propostas em {timeline} e entrega final até ao fim do trimestre."],
      budget: ["O nosso orçamento ronda os {budget}, ajustável ao âmbito."],
      revisions: ["Como são tratadas as revisões adicionais?"],
      communication: ["Por qual canal preferem a comunicação durante o projeto?"],
    },
  },
};

/** Service labels per language (used in subjects so each inquiry matches its language). */
export const SERVICE_LABELS = {
  en: {},
  fr: {
    "Logo and brand identity": "Logo et identité visuelle",
    "Social media design": "Design pour réseaux sociaux",
    "Instagram advertising": "Publicité Instagram",
    "Website UI/UX": "UI/UX de site web",
    "Website development": "Développement de site web",
    "E-commerce": "E-commerce",
    "Mobile applications": "Applications mobiles",
    "3D product rendering": "Rendu 3D de produits",
    "Packaging design": "Design d'emballage",
    "Photo editing": "Retouche photo",
    "Video editing": "Montage vidéo",
    "Motion graphics": "Motion design",
    "Business presentations": "Présentations d'entreprise",
    "SaaS dashboards": "Tableaux de bord SaaS",
    "Landing pages": "Pages d'atterrissage",
    "Restaurant websites": "Sites web pour restaurants",
    "Real estate websites": "Sites web immobiliers",
    "Educational platforms": "Plateformes éducatives",
  },
  de: {
    "Logo and brand identity": "Logo und Markenidentität",
    "Social media design": "Social-Media-Design",
    "Instagram advertising": "Instagram-Werbung",
    "Website UI/UX": "Website UI/UX",
    "Website development": "Website-Entwicklung",
    "E-commerce": "E-Commerce",
    "Mobile applications": "Mobile Anwendungen",
    "3D product rendering": "3D-Produktdarstellung",
    "Packaging design": "Verpackungsdesign",
    "Photo editing": "Foto-Bearbeitung",
    "Video editing": "Video-Schnitt",
    "Motion graphics": "Motion Graphics",
    "Business presentations": "Business-Präsentationen",
    "SaaS dashboards": "SaaS-Dashboards",
    "Landing pages": "Landingpages",
    "Restaurant websites": "Restaurant-Websites",
    "Real estate websites": "Immobilien-Websites",
    "Educational platforms": "Bildungsplattformen",
  },
  es: {
    "Logo and brand identity": "Logo e identidad de marca",
    "Social media design": "Diseño para redes sociales",
    "Instagram advertising": "Publicidad en Instagram",
    "Website UI/UX": "UI/UX web",
    "Website development": "Desarrollo web",
    "E-commerce": "Comercio electrónico",
    "Mobile applications": "Aplicaciones móviles",
    "3D product rendering": "Renderizado 3D de productos",
    "Packaging design": "Diseño de packaging",
    "Photo editing": "Edición de fotos",
    "Video editing": "Edición de vídeo",
    "Motion graphics": "Motion graphics",
    "Business presentations": "Presentaciones corporativas",
    "SaaS dashboards": "Dashboards SaaS",
    "Landing pages": "Landing pages",
    "Restaurant websites": "Webs para restaurantes",
    "Real estate websites": "Webs inmobiliarias",
    "Educational platforms": "Plataformas educativas",
  },
  el: {
    "Logo and brand identity": "Λογότυπο και ταυτότητα επωνυμίας",
    "Social media design": "Σχεδιασμός κοινωνικών δικτύων",
    "Instagram advertising": "Διαφήμιση Instagram",
    "Website UI/UX": "UI/UX ιστοσελίδας",
    "Website development": "Ανάπτυξη ιστοσελίδας",
    "E-commerce": "Ηλεκτρονικό εμπόριο",
    "Mobile applications": "Εφαρμογές κινητών",
    "3D product rendering": "3D απόδοση προϊόντων",
    "Packaging design": "Σχεδιασμός συσκευασίας",
    "Photo editing": "Επεξεργασία φωτογραφιών",
    "Video editing": "Μοντάζ βίντεο",
    "Motion graphics": "Motion graphics",
    "Business presentations": "Επαγγελματικές παρουσιάσεις",
    "SaaS dashboards": "Πίνακες SaaS",
    "Landing pages": "Σελίδες προσγείωσης",
    "Restaurant websites": "Ιστοσελίδες εστιατορίων",
    "Real estate websites": "Ιστοσελίδες ακινήτων",
    "Educational platforms": "Εκπαιδευτικές πλατφόρμες",
  },
  pt: {
    "Logo and brand identity": "Logo e identidade de marca",
    "Social media design": "Design para redes sociais",
    "Instagram advertising": "Publicidade no Instagram",
    "Website UI/UX": "UI/UX de website",
    "Website development": "Desenvolvimento web",
    "E-commerce": "Comércio eletrónico",
    "Mobile applications": "Aplicações móveis",
    "3D product rendering": "Renderização 3D de produtos",
    "Packaging design": "Design de embalagem",
    "Photo editing": "Edição de fotos",
    "Video editing": "Edição de vídeo",
    "Motion graphics": "Motion graphics",
    "Business presentations": "Apresentações empresariais",
    "SaaS dashboards": "Dashboards SaaS",
    "Landing pages": "Landing pages",
    "Restaurant websites": "Sites de restaurantes",
    "Real estate websites": "Sites imobiliários",
    "Educational platforms": "Plataformas educativas",
  },
};