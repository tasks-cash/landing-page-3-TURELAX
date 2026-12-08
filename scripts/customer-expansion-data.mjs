/**
 * Customer expansion datasets — batch bizsim-2026-v2.
 *
 * Natural, culturally appropriate fictional identities across 20 markets.
 * All names are FICTIONAL; emails use reserved `.example` domains only.
 * Pools are combined per country so first/last names always match the
 * customer's market (no "Test User", no numeric suffixes, no repeats).
 */

/** country → { cities, first, last, language, tz, dial } */
export const MARKETS = {
  Germany: {
    cities: ["Berlin", "Munich", "Hamburg", "Cologne", "Frankfurt"],
    first: ["Jonas", "Lena", "Finn", "Marie", "Lukas", "Emilia", "Paul", "Clara", "Felix", "Ida", "Niklas", "Greta"],
    last: ["Schneider", "Weber", "Wagner", "Becker", "Hoffmann", "Koch", "Richter", "Wolf", "Schäfer", "Braun"],
    language: "German", tz: "Europe/Berlin", dial: "+49",
  },
  France: {
    cities: ["Paris", "Lyon", "Marseille", "Bordeaux", "Nantes"],
    first: ["Camille", "Antoine", "Manon", "Julien", "Chloé", "Louis", "Léa", "Hugo", "Inès", "Théo", "Margaux", "Raphaël"],
    last: ["Moreau", "Laurent", "Girard", "Roux", "Fontaine", "Chevalier", "Perrot", "Renard", "Marchand", "Leclerc"],
    language: "French", tz: "Europe/Paris", dial: "+33",
  },
  Netherlands: {
    cities: ["Amsterdam", "Rotterdam", "Utrecht", "Eindhoven"],
    first: ["Daan", "Sanne", "Bram", "Fleur", "Sem", "Tess", "Ruben", "Lotte", "Jesse", "Noor", "Finn", "Eva"],
    last: ["De Jong", "Jansen", "De Vries", "Van den Berg", "Bakker", "Visser", "Meijer", "Mulder", "Bos", "Vos"],
    language: "Dutch", tz: "Europe/Amsterdam", dial: "+31",
  },
  Belgium: {
    cities: ["Brussels", "Antwerp", "Ghent", "Bruges"],
    first: ["Lore", "Arne", "Emma", "Wout", "Nina", "Louis", "Julie", "Seppe", "Ella", "Thomas", "Amber", "Robbe"],
    last: ["Peeters", "Janssens", "Maes", "Willems", "Claes", "Goossens", "Wouters", "De Smet", "Dewitte", "Verhoeven"],
    language: "Dutch", tz: "Europe/Brussels", dial: "+32",
  },
  Spain: {
    cities: ["Madrid", "Barcelona", "Valencia", "Seville", "Bilbao"],
    first: ["Lucía", "Hugo", "Martina", "Pablo", "Sara", "Álvaro", "Carmen", "Adrián", "Elena", "Javier", "Marta", "Iván"],
    last: ["García", "Fernández", "López", "Martínez", "Sánchez", "Torres", "Navarro", "Ramos", "Moreno", "Castro"],
    language: "Spanish", tz: "Europe/Madrid", dial: "+34",
  },
  Italy: {
    cities: ["Milan", "Rome", "Florence", "Turin", "Naples"],
    first: ["Giulia", "Alessandro", "Chiara", "Matteo", "Francesca", "Lorenzo", "Martina", "Davide", "Sofia", "Andrea", "Valentina", "Marco"],
    last: ["Rossi", "Russo", "Ferrari", "Esposito", "Bianchi", "Romano", "Colombo", "Ricci", "Marino", "Greco"],
    language: "Italian", tz: "Europe/Rome", dial: "+39",
  },
  Portugal: {
    cities: ["Lisbon", "Porto", "Braga", "Faro"],
    first: ["Matilde", "João", "Beatriz", "Tiago", "Inês", "Diogo", "Leonor", "Rui", "Carolina", "Miguel", "Ana", "Gonçalo"],
    last: ["Silva", "Santos", "Ferreira", "Pereira", "Oliveira", "Costa", "Rodrigues", "Fernandes", "Sousa", "Lopes"],
    language: "Portuguese", tz: "Europe/Lisbon", dial: "+351",
  },
  "United Kingdom": {
    cities: ["London", "Manchester", "Birmingham", "Edinburgh", "Bristol"],
    first: ["Oliver", "Amelia", "Harry", "Isla", "Jack", "Olivia", "Charlie", "Sophie", "Oscar", "Grace", "Theo", "Emily"],
    last: ["Smith", "Jones", "Williams", "Taylor", "Brown", "Davies", "Wilson", "Evans", "Walker", "Hughes"],
    language: "English", tz: "Europe/London", dial: "+44",
  },
  Ireland: {
    cities: ["Dublin", "Cork", "Galway", "Limerick"],
    first: ["Aoife", "Cian", "Niamh", "Liam", "Saoirse", "Oisin", "Maeve", "Fionn", "Róisín", "Darragh", "Eabha", "Conor"],
    last: ["Murphy", "Kelly", "O'Brien", "Ryan", "Doyle", "Byrne", "Gallagher", "Kennedy", "Lynch", "McCarthy"],
    language: "English", tz: "Europe/Dublin", dial: "+353",
  },
  "United States": {
    cities: ["New York", "Austin", "Chicago", "Seattle", "Denver", "Miami"],
    first: ["Ethan", "Ava", "Mason", "Harper", "Logan", "Mia", "Caleb", "Zoe", "Ryan", "Lily", "Jordan", "Aria"],
    last: ["Johnson", "Miller", "Anderson", "Thompson", "Martinez", "Clark", "Rodriguez", "Lewis", "Walker", "Hall"],
    language: "English", tz: "America/New_York", dial: "+1",
  },
  Canada: {
    cities: ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa"],
    first: ["Liam", "Charlotte", "Noah", "Zoé", "Ethan", "Alice", "Owen", "Florence", "Nathan", "Riley", "Alex", "Maya"],
    last: ["Tremblay", "Campbell", "MacDonald", "Bouchard", "Gagnon", "Fraser", "Roy", "Wilson", "Côté", "Bélanger"],
    language: "English", tz: "America/Toronto", dial: "+1",
  },
  Australia: {
    cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
    first: ["Lachlan", "Mila", "Cooper", "Ivy", "Harrison", "Ruby", "Flynn", "Evie", "Kai", "Matilda", "Jai", "Chloe"],
    last: ["Nguyen", "Thompson", "Walker", "White", "Harris", "Martin", "Robinson", "Young", "King", "Wright"],
    language: "English", tz: "Australia/Sydney", dial: "+61",
  },
  Switzerland: {
    cities: ["Zurich", "Geneva", "Basel", "Bern", "Lausanne"],
    first: ["Lena", "Nino", "Alina", "Luca", "Sarah", "Jan", "Lea", "Tim", "Mia", "Fabio", "Anna", "Robin"],
    last: ["Meier", "Keller", "Frei", "Brunner", "Huber", "Steiner", "Gerber", "Schmid", "Moser", "Bachmann"],
    language: "German", tz: "Europe/Zurich", dial: "+41",
  },
  Austria: {
    cities: ["Vienna", "Salzburg", "Graz", "Innsbruck"],
    first: ["Sophie", "Maximilian", "Anna", "Jakob", "Julia", "David", "Laura", "Felix", "Theresa", "Simon", "Hannah", "Tobias"],
    last: ["Gruber", "Huber", "Bauer", "Wagner", "Berger", "Moser", "Hofer", "Leitner", "Maier", "Fuchs"],
    language: "German", tz: "Europe/Vienna", dial: "+43",
  },
  Sweden: {
    cities: ["Stockholm", "Gothenburg", "Malmö", "Uppsala"],
    first: ["Elsa", "Hugo", "Astrid", "Oscar", "Maja", "Elias", "Ebba", "Axel", "Klara", "Vidar", "Signe", "Arvid"],
    last: ["Andersson", "Johansson", "Karlsson", "Nilsson", "Larsson", "Olsson", "Persson", "Svensson", "Gustafsson", "Lindberg"],
    language: "Swedish", tz: "Europe/Stockholm", dial: "+46",
  },
  Norway: {
    cities: ["Oslo", "Bergen", "Trondheim", "Stavanger"],
    first: ["Ingrid", "Henrik", "Nora", "Magnus", "Sofie", "Emil", "Thea", "Sander", "Mia", "Jonas", "Live", "Oskar"],
    last: ["Hansen", "Johansen", "Olsen", "Larsen", "Andersen", "Pedersen", "Nilsen", "Kristiansen", "Berg", "Dahl"],
    language: "Norwegian", tz: "Europe/Oslo", dial: "+47",
  },
  Denmark: {
    cities: ["Copenhagen", "Aarhus", "Odense", "Aalborg"],
    first: ["Freja", "Mads", "Ida", "Emil", "Clara", "Oscar", "Ella", "William", "Alma", "Noah", "Sofie", "Lucas"],
    last: ["Nielsen", "Kristensen", "Jensen", "Poulsen", "Madsen", "Olsen", "Christiansen", "Thomsen", "Sørensen", "Rasmussen"],
    language: "Danish", tz: "Europe/Copenhagen", dial: "+45",
  },
  Poland: {
    cities: ["Warsaw", "Krakow", "Wroclaw", "Gdansk", "Poznan"],
    first: ["Zofia", "Jakub", "Maja", "Szymon", "Alicja", "Filip", "Oliwia", "Jan", "Natalia", "Kacper", "Julia", "Michał"],
    last: ["Nowak", "Kowalska", "Wiśniewska", "Wójcik", "Kowalczyk", "Kamińska", "Lewandowska", "Zielińska", "Szymańska", "Woźniak"],
    language: "Polish", tz: "Europe/Warsaw", dial: "+48",
  },
  Greece: {
    cities: ["Athens", "Thessaloniki", "Patras", "Heraklion"],
    first: ["Eleni", "Nikos", "Sofia", "Giorgos", "Maria", "Dimitris", "Anna", "Kostas", "Ioanna", "Yannis", "Christina", "Petros"],
    last: ["Papadopoulos", "Vasilakis", "Nikolaidis", "Georgiou", "Papanikolaou", "Karagiannis", "Oikonomou", "Michailidis", "Antoniou", "Dimitriou"],
    language: "Greek", tz: "Europe/Athens", dial: "+30",
  },
};

/** Company name parts per industry — combined into natural business names. */
export const COMPANY_STEMS = {
  Fashion: ["Atelier", "Mode", "Studio", "Collective", "House"],
  Beauty: ["Beauty", "Glow", "Cosmetics", "Radiance"],
  Cosmetics: ["Skincare", "Labs", "Rituals", "Lumière"],
  Restaurants: ["Kitchen", "Bistro", "Table", "Culinary"],
  "E-commerce": ["Shop", "Market", "Cart", "Storefront"],
  Technology: ["Tech", "Digital", "Cloud", "Data"],
  "Real Estate": ["Estate", "Living", "Properties", "Realty"],
  Education: ["Learning", "Academy", "Path", "Institute"],
  Fitness: ["Fit", "Movement", "Active", "Wellness"],
  Healthcare: ["Care", "Health", "Clinic", "Med"],
  Tourism: ["Travel", "Voyage", "Journeys", "Tours"],
  Retail: ["Goods", "Retail", "Corner", "Market"],
  SaaS: ["Flow", "Metric", "Suite", "Ops"],
  Entertainment: ["Media", "Screen", "Sound", "Vision"],
  "Luxury Products": ["Maison", "Prestige", "Collection", "Privé"],
};

export const INDUSTRY_KEYS = Object.keys(COMPANY_STEMS);

export const COMPANY_SUFFIXES = ["Studio", "Group", "Works", "Lab", "Agency", "Partners", "Co", "Designs"];

export const LEAD_SOURCES = [
  "Website inquiry", "Referral", "Instagram", "Google search", "LinkedIn",
  "Trade fair", "Repeat customer", "Partner recommendation", "Portfolio site",
];

export const BUDGET_RANGES = [
  "€500–€1,500", "€1,500–€3,000", "€3,000–€6,000", "€6,000–€10,000",
  "Under €500", "€10,000+",
];

export const CUSTOMER_NOTES = [
  "Prefers concise updates and weekly summaries.",
  "Values fast turnaround on revisions.",
  "Decision maker is the founder — approvals come directly.",
  "Brand guidelines exist; follow the provided style guide.",
  "First project with SANA Digital — potential for recurring work.",
  "Long-term retainer discussions possible after delivery.",
  "Marketing team handles feedback; loop them into reviews.",
  "Prefers async communication; avoid same-day calls.",
  "Seasonal business — deadlines cluster around campaign launches.",
  "Expanding to new markets; localization may be requested.",
];

/** Safe non-routable fictional phone range (+1 555 555 01XX). */
export function fakeWhatsappNumber(seq) {
  return `+155555501${String(seq % 100).padStart(2, "0")}`;
}