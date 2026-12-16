import type { Figure } from "../types";

/**
 * Company identity, contact details and the figures shown in counters.
 * An « À COMPLÉTER » marker (in square brackets) marks a fact the company still has to supply; every
 * marker is listed in CONTENU-A-COMPLETER.md.
 */

export const COMPANY = {
  name: "NYL SERVICES",
  legalName: "NYL SERVICES SARL",
  signature: "L’Excellence au quotidien",
  tagline: "Innover. Connecter. Bâtir.",
  description:
    "NYL SERVICES accompagne industriels, miniers, institutions et collectivités en République démocratique du Congo sur trois métiers : génie industriel, supply chain & logistique, BTP & aménagement des routes.",
  profile: [
    "NYL SERVICES est une entreprise multisectorielle congolaise qui accompagne les industries et les institutions dans leur croissance et leur modernisation.",
    "Grâce à une expertise technique pointue et une approche transversale, nous concevons des solutions sur mesure qui optimisent la production, fluidifient les flux logistiques et bâtissent les infrastructures de demain.",
  ],
  oneStop:
    "Choisir NYL SERVICES, c’est bénéficier d’un interlocuteur unique, capable de fabriquer votre outil de production, d’orchestrer la logistique de vos marchandises et d’aménager les voies de transport qui desservent votre activité.",
  /** Company brochure hosted on Google Drive (existing link from the current site). */
  brochureUrl: "https://drive.google.com/file/d/1caYj3ewufLasgQJ6xdisszWAK-d62LNW/view?usp=sharing",
};

export const LEGAL = {
  rccm: "CD/GOM/RCCM/22-B-01064",
  idNat: "19-H5300-N20388W",
  taxId: "A2218118T",
  /** Publication director: the general manager named in the legal identity. */
  publicationDirector: "Cédric NYEMBWE LUKASU, Directeur Général",
  shareCapital: "[À COMPLÉTER : capital social]",
  host: "[À COMPLÉTER : hébergeur du site (nom, adresse, téléphone)]",
};

export const CONTACT = {
  email: "contact@nylservices.com",
  emails: ["contact@nylservices.com", "nylservice12@gmail.com"],
  phone: "+243 994 340 508",
  phoneHref: "tel:+243994340508",
  phones: [
    { label: "+243 994 340 508", href: "tel:+243994340508" },
    { label: "+243 836 533 544", href: "tel:+243836533544" },
  ],
  /** WhatsApp is assumed on the main line: to confirm, see CONTENU-A-COMPLETER.md. */
  whatsapp: "https://wa.me/243994340508",
  address: {
    street: "728, avenue Tombalbaye, quartier Révolution",
    city: "Commune de la Gombe, Kinshasa",
    country: "République démocratique du Congo",
    landmark: "En face de la DGM, référence : Hôpital Lael Vision",
  },
  /** Approximate position of avenue Tombalbaye, Gombe (for the map link). */
  geo: { lat: -4.3076, lng: 15.3086 },
  hours: [
    { days: "Lundi – samedi", time: "9 h 00 – 17 h 30" },
    { days: "Dimanche", time: "Fermé" },
  ],
  /** Opening hours in schema.org notation, for the JSON-LD. */
  openingHoursSpec: "Mo-Sa 09:00-17:30",
};

export type SocialNetwork = "linkedin" | "facebook" | "instagram" | "tiktok" | "x";

export const SOCIALS: { network: SocialNetwork; label: string; href: string }[] = [
  { network: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/nylservices/" },
  {
    network: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/share/1GhM8fC4V8/",
  },
  { network: "instagram", label: "Instagram", href: "https://www.instagram.com/nylservices/" },
  { network: "x", label: "X", href: "https://x.com/NylSarl" },
  { network: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@nyl.services.sarl" },
];

/**
 * Key figures as shown on the current site. Confirmed by the client for
 * reuse, still listed in CONTENU-A-COMPLETER.md for a final check.
 */
export const KEY_FIGURES: Figure[] = [
  { value: "13", label: "pays couverts" },
  { value: "22", label: "partenaires" },
  { value: "4", label: "agences" },
  { value: "90", label: "professionnels" },
];
