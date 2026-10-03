import type { IconType } from "react-icons";
import { BsInstagram, BsLinkedin, BsTwitter } from "react-icons/bs";
import {
  GiCargoCrane,
  GiCommercialAirplane,
  GiCrossedChains,
  GiHandTruck,
  GiMicroscope,
  GiSpikedFence,
} from "react-icons/gi";
import type { NavTarget } from "../types";

/**
 * Transactional email API base URL. Defaults to the production deployment and
 * can be overridden per environment with VITE_API_URL (see .env.example).
 */
const DEFAULT_API_BASE_URL = "https://email-api-mjum.onrender.com";

export const API_BASE_URL: string =
  import.meta.env.VITE_API_URL ?? DEFAULT_API_BASE_URL;

export const API_ENDPOINTS = {
  contact: `${API_BASE_URL}/email/contact`,
  quote: `${API_BASE_URL}/email/quote`,
} as const;

export interface NavItem {
  label: string;
  target: NavTarget;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Acceuil", target: "home" },
  { label: "Nos services", target: "services" },
  { label: "Nos partenaires", target: "partners" },
  { label: "Notre équipe", target: "team" },
  { label: "Contacts", target: "contacts" },
];

export interface ContactInfo {
  email: string;
  phone: string;
  openingHours: string;
  closedDay: string;
}

export const CONTACT_INFO: ContactInfo = {
  email: "contact@nylservices.com",
  phone: "(+243) 994 653 363",
  openingHours: "Lun - Sam 9.00 - 17.30",
  closedDay: "Dim Fermé",
};

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

/** Canonical order used by the navigation bar. */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Instagram",
    href: "https://instagram.com/nylservices?igshid=NGExMmI2YTkyZg==",
    icon: BsInstagram,
  },
  {
    label: "Twitter",
    href: "https://twitter.com/NylSarl?t=igCK6RC8FrN9ofBJ4dBtSQ&s=08",
    icon: BsTwitter,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/nylservices/",
    icon: BsLinkedin,
  },
];

/** The footer lists social links in reverse order (LinkedIn → Instagram). */
export const FOOTER_SOCIAL_LINKS: SocialLink[] = [...SOCIAL_LINKS].reverse();

export interface ServiceItem {
  icon: IconType;
  title: string;
  description: string;
  bullets: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    icon: GiCrossedChains,
    title: "Supply chain global",
    description: "Une approche de bout-en-bout pour une vision globale.",
    bullets: [
      "Pilotage globale des flux",
      "Gestion centralisée des sous-traitants (Lead Logistics/ Transport Provider)",
      "Démarche d’amélioration continue",
    ],
  },
  {
    icon: GiCommercialAirplane,
    title: "Transport multimodal",
    description: "Une gestion optimisés des flux",
    bullets: [
      "Fret maritime, aérien, ferroviaire, routier",
      "Door-to-Door",
      "Express",
    ],
  },
  {
    icon: GiSpikedFence,
    title: "Douane et conformité reglementaire",
    description: "Un atout pour la fluidité de la chaine logistique",
    bullets: [
      "Opérations douanières",
      "Conseil personnalisé et formation",
      "Sécurité cargo et sûreté",
    ],
  },
  {
    icon: GiCargoCrane,
    title: "Projets industriels",
    description: "Des solutions sur mesure pour des projets d’envergure",
    bullets: [
      "Plans opérationnels et méthodes",
      "Equipements spécialisés/Transports Exceptionnels",
      "Du début à la fin du projet",
    ],
  },
  {
    icon: GiHandTruck,
    title: "Logistique contractuelle",
    description:
      "Une gestion des stocks à haute valeur ajoutée Stockage et services à valeur ajoutée",
    bullets: [
      "Centres d’approvisionnement et de distribution",
      "Distribution locale",
      "Logistique des retours",
    ],
  },
  {
    icon: GiMicroscope,
    title: "Laboratoire Industriel",
    description:
      "Des mesures et des analyses de conformité sur la qualité avec des solutions rapides et adaptées.",
    bullets: [
      "Conception, Fabrication et réparation des machines sur mesures",
      "Entretien et Maintenance industriel",
      "Formation et renforcement des capacités",
    ],
  },
];

export interface ValueItem {
  image: string;
  title: string;
  description: string;
}

export const VALUES: ValueItem[] = [
  {
    image: "./supplychain.png",
    title: "Supply chain global",
    description: "Une approche de bout-en-bout pour une vision globale",
  },
  {
    image: "./warehouse.jpg",
    title: "Logistique contractuelle",
    description: "Une gestion des stocks à haute valeur ajoutée",
  },
  {
    image: "./industrial.jpg",
    title: "Projets industriels",
    description: "Des solutions sur mesure pour des projets d’envergure",
  },
];

export const PARTNERS: string[] = [
  "partner1.JPEG",
  "partner1.JPG",
  "partner1.PNG",
  "partner2.JPG",
  "partner7.JPG",
  "partner3.JPG",
  "partner4.JPG",
  "partner5.JPG",
  "partner6.JPG",
  "partner2.PNG",
];

export interface Testimonial {
  image: string;
  name: string;
  role: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    image: "/test1.jpg",
    name: "Prof Ir Bienvenue",
    role: "PICAGL Projet",
    quote:
      "Nous avons reçu des machines de transformation agricole de bonne qualité et dans un délai réduit grâce à NYL SERVICES",
  },
  {
    image: "/test2.jpg",
    name: "Michael Mulumba",
    role: "Fonds Social",
    quote:
      "Nos équipements médicaux nous sont bien parvenus et ont été bien installés. Merci NYL SERVICES.",
  },
  {
    image: "/test3.jpg",
    name: "Olivier RUKENGWA",
    role: "CEO de Oliver Soft",
    quote:
      "Je n’y croyais pas encore jusqu’à ce que je sois servi en fourniture par Nyl services au moment où je le voulais.",
  },
];

export type StatBorder = "right" | "bottom";

export interface Stat {
  value: string;
  label: string;
  borders: StatBorder[];
}

export const STATS: Stat[] = [
  { value: "15", label: "Pays", borders: ["right"] },
  { value: "25", label: "Partenaires", borders: [] },
  { value: "5", label: "Agences", borders: ["right", "bottom"] },
  { value: "100", label: "Professionnels", borders: ["bottom"] },
];

export interface TeamMember {
  image: string;
  name: string;
  role: string;
}

export const TEAM: TeamMember[] = [
  { image: "./team2.jpg", name: "Sarah KUBANGU", role: "CEO & Co-fondateur" },
];
