import type { IconType } from "react-icons";
import { GiCrossedChains, GiGearHammer, GiRoad } from "react-icons/gi";

/** One deliverable inside a pillar, e.g. "Conception & Fabrication". */
export interface ExpertiseService {
  title: string;
  description: string;
}

export interface Expertise {
  /** Stable key: previously the `/expertises/:slug` URL segment. */
  slug: string;
  icon: IconType;
  /**
   * Background photograph of the pillar's slide in the hero carousel, served
   * from `public/`. Root-absolute for the same reason as the team portraits: a
   * bare path would resolve against the document URL.
   */
  image: string;
  /** Pillar name, e.g. "Génie industriel". */
  title: string;
  /** The clause that follows the pillar name in the source copy. */
  eyebrow: string;
  /** Opening paragraph stating the pillar's promise. */
  description: string;
  /** The three deliverables. */
  services: ExpertiseService[];
  /**
   * Marks the flagship pillar. Drives the full-width card treatment and the
   * use of `approach`, so "Génie industriel is the main service" stays a single
   * piece of data instead of being hard-coded in several components.
   */
  featured?: boolean;
  /** Flagship-only: the delivery path, from idea to operation. */
  approach?: string[];
}

/**
 * The three pillars, in display order. Génie industriel is first everywhere it
 * is listed - hero carousel, mantra band, navigation and projects filter -
 * because it is the flagship expertise.
 */
export const EXPERTISES: Expertise[] = [
  {
    slug: "genie-industriel",
    icon: GiGearHammer,
    image: "/welding5.jpg",
    title: "Génie industriel",
    eyebrow: "L’innovation mécanique et technologique",
    description:
      "Nous accompagnons la transformation et la modernisation de l’appareil productif de nos clients. De l’idée à l’exploitation, nous concevons et pérennisons les équipements de transformation industrielle.",
    services: [
      {
        title: "Conception & Fabrication",
        description:
          "Modélisation et réalisation de machines industrielles adaptées à vos cahiers des charges spécifiques.",
      },
      {
        title: "Optimisation de la Production",
        description:
          "Déploiement de lignes de production automatisées et performantes.",
      },
      {
        title: "Maintenance & Réparation",
        description:
          "Programmes de maintenance (préventive, curative, prédictive) pour garantir un taux de disponibilité maximal de vos équipements et minimiser les arrêts techniques.",
      },
    ],
    featured: true,
    approach: [
      "Étude de vos cahiers des charges et de votre process",
      "Conception et modélisation des équipements",
      "Fabrication et montage en atelier",
      "Installation et mise en service sur site",
      "Maintenance et pérennisation de l’outil de production",
    ],
  },
  {
    slug: "supply-chain",
    icon: GiCrossedChains,
    image: "/img6.jpg",
    title: "Supply chain",
    eyebrow: "L’optimisation des flux et de la logistique",
    description:
      "Parce que la réactivité est la clé de la compétitivité, nous orchestrons votre chaîne logistique globale pour la rendre plus agile, transparente et rentable.",
    services: [
      {
        title: "Gestion des flux",
        description:
          "Rationalisation de l’approvisionnement, du stockage et de la distribution.",
      },
      {
        title: "Pilotage stratégique",
        description:
          "Conception de schémas logistiques intégrés pour réduire les coûts opérationnels et les délais de livraison.",
      },
      {
        title: "Performance",
        description:
          "Alignement des opérations logistiques avec les exigences de productivité industrielle.",
      },
    ],
  },
  {
    slug: "amenagement-des-routes",
    icon: GiRoad,
    image: "/road.jpg",
    title: "Aménagement des routes (BTP)",
    eyebrow: "Connecter les territoires",
    description:
      "Nous mettons notre savoir-faire en travaux publics au service du désenclavement et de la durabilité des infrastructures routières, un maillon essentiel au développement économique.",
    services: [
      {
        title: "Construction & Réhabilitation",
        description:
          "Travaux de terrassement, d’asphaltage, de pavage et d’aménagement de voiries urbaines ou de pistes rurales.",
      },
      {
        title: "Ouvrages d’art & Assainissement",
        description:
          "Conception de systèmes de gestion des eaux et de structures de protection pour garantir la longévité des réseaux routiers.",
      },
      {
        title: "Gestion de chantiers",
        description:
          "Maîtrise d’œuvre rigoureuse respectant les normes environnementales et de sécurité les plus strictes.",
      },
    ],
  },
];

