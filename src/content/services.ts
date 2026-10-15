import type { IconType } from "react-icons";
import {
  GiCargoCrane,
  GiCommercialAirplane,
  GiCrossedChains,
  GiHandTruck,
  GiMicroscope,
  GiSpikedFence,
} from "react-icons/gi";

/**
 * The six service lines, as listed under "Ce que nous faisons" on the home
 * page. They answer "what do you do?", where `expertises.ts` answers "which
 * pillars do you work in?" - the two lists are complementary, not duplicates,
 * so they are kept separate.
 */
export interface ServiceItem {
  icon: IconType;
  title: string;
  description: string;
  bullets: string[];
  /**
   * Renders the line as the lead plate of the services sheet: the 2x2,
   * gradient-surfaced plate the other five wrap around. Mirrors `featured` in
   * `expertises.ts` and `projects.ts`, so the headline line stays a piece of
   * data rather than a position hard-coded in the component.
   */
  featured?: boolean;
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
    featured: true,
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
