/**
 * Client references shown in the "Réalisations" section.
 *
 * ---------------------------------------------------------------------------
 * SAMPLE DATA - every entry below is a placeholder written to give the grid its
 * final shape, its final categories and its final photograph sizes. None of it
 * is a confirmed NYL SERVICES reference yet: replace the copy and drop the real
 * photograph at the same `image` path (`public/projects/project-N.jpg`) before
 * the section goes live, and nothing else has to change.
 * ---------------------------------------------------------------------------
 */

/** A headline number on a featured card, e.g. "12 machines installées". */
export interface ProjectFigure {
  value: string;
  label: string;
}

/**
 * The three pillar names. Kept in sync by construction rather than by hand:
 * `PROJECT_CATEGORIES` below is derived from the projects, so this union is the
 * only place the wording is written down. It mirrors the `title` fields of
 * `content/expertises.ts`.
 */
export type ProjectCategory =
  | "Génie industriel"
  | "Supply chain"
  | "Aménagement des routes (BTP)";

export interface Project {
  /** Stable React key. */
  slug: string;
  title: string;
  category: ProjectCategory;
  /** Sector label - no invented company name is published. */
  client: string;
  location: string;
  year: string;
  /** Root-absolute: served from `public/`, so it survives any route depth. */
  image: string;
  summary: string;
  /** Optional headline numbers, rendered on the featured cards only. */
  figures?: ProjectFigure[];
  /** Renders the card in the wide "à la une" pair above the grid. */
  featured?: boolean;
}

/**
 * Ordered flagship-first, so `PROJECT_CATEGORIES` lists the filters in the same
 * order as the pillars and as the hero carousel.
 */
export const PROJECTS: Project[] = [
  {
    slug: "ligne-transformation-agroalimentaire",
    title: "Ligne de transformation agroalimentaire clé en main",
    category: "Génie industriel",
    client: "Secteur agroalimentaire",
    location: "Kinshasa",
    year: "2024",
    image: "/projects/project-1.jpg",
    summary:
      "Conception, fabrication et installation d’une ligne complète de transformation, de la réception de la matière première au conditionnement.",
    figures: [
      { value: "12", label: "machines installées" },
      { value: "9", label: "mois de déploiement" },
    ],
    featured: true,
  },
  {
    slug: "plateforme-logistique-kinshasa",
    title: "Plateforme logistique multimodale",
    category: "Supply chain",
    client: "Opérateur logistique",
    location: "Kinshasa",
    year: "2023",
    image: "/projects/project-2.jpg",
    summary:
      "Pilotage global des flux, gestion des sous-traitants et mise en place d’un centre de distribution pour desservir l’ensemble du Grand Kinshasa.",
    figures: [
      { value: "18 000", label: "m² opérés" },
      { value: "24/7", label: "exploitation" },
    ],
    featured: true,
  },
  {
    slug: "rehabilitation-axe-routier",
    title: "Réhabilitation d’un axe routier provincial",
    category: "Aménagement des routes (BTP)",
    client: "Travaux publics",
    location: "Kongo-Central",
    year: "2023",
    image: "/projects/project-3.jpg",
    summary:
      "Terrassement, asphaltage et assainissement d’un tronçon structurant pour le désenclavement des bassins de production.",
  },
  {
    slug: "atelier-maintenance-industrielle",
    title: "Atelier de maintenance industrielle",
    category: "Génie industriel",
    client: "Industrie manufacturière",
    location: "Lubumbashi",
    year: "2022",
    image: "/projects/project-4.jpg",
    summary:
      "Programme de maintenance préventive, curative et prédictive pour hisser la disponibilité de l’outil de production au-delà des standards du site.",
  },
  {
    slug: "chaine-du-froid-pharmaceutique",
    title: "Chaîne du froid pour la distribution pharmaceutique",
    category: "Supply chain",
    client: "Santé & distribution",
    location: "Matadi",
    year: "2024",
    image: "/projects/project-5.jpg",
    summary:
      "Schéma logistique sous température dirigée, du dédouanement à la livraison du dernier kilomètre, avec traçabilité de bout en bout.",
  },
  {
    slug: "voirie-urbaine-assainissement",
    title: "Voirie urbaine et réseau d’assainissement",
    category: "Aménagement des routes (BTP)",
    client: "Collectivité locale",
    location: "Kinshasa",
    year: "2022",
    image: "/projects/project-6.jpg",
    summary:
      "Pavage, bordures et ouvrages de gestion des eaux pluviales sur un quartier densément circulé, chantier conduit sans couper l’accès riverain.",
  },
  {
    slug: "presse-hydraulique-sur-mesure",
    title: "Presse hydraulique sur mesure",
    category: "Génie industriel",
    client: "Secteur métallurgique",
    location: "Kikwit",
    year: "2023",
    image: "/projects/project-7.jpg",
    summary:
      "Modélisation et fabrication d’un équipement conçu pour un cahier des charges que l’offre standard ne couvrait pas, puis formation des opérateurs.",
  },
  {
    slug: "hub-consolidation-portuaire",
    title: "Hub de consolidation et dédouanement",
    category: "Supply chain",
    client: "Commerce international",
    location: "Kasumbalesa",
    year: "2021",
    image: "/projects/project-8.jpg",
    summary:
      "Mise en place d’un point de consolidation aérien et maritime avec accompagnement douanier et conformité réglementaire des cargaisons.",
  },
];

/**
 * The filter chips, in display order. Derived from the ordered list above, so a
 * category can never drift out of sync with the projects that use it.
 */
export const PROJECT_CATEGORIES: ProjectCategory[] = [
  ...new Set(PROJECTS.map((project) => project.category)),
];