/**
 * The content model. Every page renders from these types; components never
 * hold copy of their own. Files under `src/content/fr/` fill them in French; an
 * English site later adds `src/content/en/` with the same shapes.
 *
 * These modules import no image and no component, on purpose: the prerender
 * step (react-router.config.ts) reads them in Node to list the URLs to build.
 */

/** Photographs available in `src/assets/photos` and `src/assets/people`. */
export type PhotoId =
  | "atelier-soudure-assemblage"
  | "atelier-percage-soudure"
  | "chantier-terrassement-route"
  | "entrepot-racks-palettes"
  | "camion-porte-conteneur"
  | "terminal-portuaire-vue-aerienne"
  | "port-portiques-conteneurs"
  | "navire-porte-conteneurs-port"
  | "navire-pont-conteneurs-mer"
  | "navire-conteneurs-proue"
  | "navire-conteneurs-vue-aerienne"
  | "navire-conteneurs-horizon"
  | "aeroport-chargeur-soute"
  | "aeroport-tracteur-piste"
  | "avion-fret-decollage"
  | "site-industriel-structure"
  | "conteneurs-empiles"
  | "piste-boueuse-saison-pluies"
  | "travaux-chaussee-engins"
  | "route-asphaltee-campagne"
  | "atelier-maintenance-machines"
  | "revision-moteur-atelier"
  | "technicien-reglage-machine"
  | "glaciere-vaccins-enregistreurs"
  | "pose-paves-hexagonaux"
  | "chantier-pavage-bordures"
  | "fosse-drainage-ouvrage-beton"
  | "parc-camions-attente"
  | "atelier-conditionnement-alimentaire"
  | "quai-chargement-entrepot"
  | "containers-bureaux-empiles"
  | "container-bureau-interieur"
  | "remorque-plateau"
  | "buses-beton-stock"
  | "pose-buse-metallique"
  | "cedric-nyembwe-lukasu"
  | "sarah-kubangu"
  | "temoin-picagl"
  | "temoin-fonds-social"
  | "temoin-oliversoft";

/**
 * An image slot. `placeholder` marks a photograph that does not exist yet:
 * the page shows a clearly labelled frame, and `alt` describes the picture to
 * shoot. Every placeholder id is listed in PHOTOS-A-FOURNIR.md.
 */
export type Media =
  | { kind: "photo"; id: PhotoId; alt: string; position?: string }
  | { kind: "placeholder"; id: string; alt: string }
  /** A photograph served by the Sanity CDN, already sized. */
  | { kind: "remote"; src: string; srcSet: string; alt: string };

export const photo = (id: PhotoId, alt: string, position?: string): Media => ({
  kind: "photo",
  id,
  alt,
  position,
});

export const placeholder = (id: string, description: string): Media => ({
  kind: "placeholder",
  id,
  alt: `Photo réelle : ${description}`,
});

export type PillarSlug = "genie-industriel" | "supply-chain-logistique" | "btp-routes";

export type SectorSlug =
  | "mines"
  | "industrie-metallurgie"
  | "ong-humanitaire"
  | "institutions-bailleurs"
  | "sante-pharmaceutique"
  | "agro-industrie"
  | "aeroportuaire"
  | "collectivites";

export type IconName =
  | "gear"
  | "flow"
  | "road"
  | "ship"
  | "plane"
  | "truck"
  | "customs"
  | "warehouse"
  | "box"
  | "snow"
  | "return"
  | "training"
  | "drafting"
  | "weld"
  | "wrench"
  | "pulse"
  | "shovel"
  | "layers"
  | "drop"
  | "bridge"
  | "city"
  | "pickaxe"
  | "factory"
  | "hands"
  | "bank"
  | "health"
  | "leaf"
  | "shield"
  | "bulb"
  | "award"
  | "globe"
  | "users"
  | "check"
  | "clock"
  | "pin"
  | "phone"
  | "mail";

export interface Figure {
  value: string;
  label: string;
}

export interface TitledText {
  title: string;
  text: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface PillarService {
  icon: IconName;
  title: string;
  text: string;
  bullets: string[];
}

export interface Pillar {
  slug: PillarSlug;
  number: string;
  name: string;
  /** Short label for chips and filters. */
  short: string;
  icon: IconName;
  tagline: string;
  /** One sentence for cards and the mega menu. */
  summary: string;
  intro: string[];
  media: Media;
  challenges: TitledText[];
  services: PillarService[];
  means: (TitledText & { icon: IconName })[];
  /** How the five-step method applies to this pillar, one line per step. */
  methodNotes: string[];
  faq: Faq[];
  seo: { title: string; description: string };
}

export interface Sector {
  slug: SectorSlug;
  name: string;
  icon: IconName;
  summary: string;
  needs: string[];
  answers: string[];
  pillars: PillarSlug[];
}

export interface Project {
  slug: string;
  title: string;
  pillar: PillarSlug;
  /** Empty when the client's sector is not known. */
  sectors: SectorSlug[];
  /** Sector or anonymised client: names are only published with consent. */
  client: string;
  location: string;
  /** Approximate coordinates of the town, for the blueprint caption. */
  coordinates?: string;
  year: string;
  duration: string;
  summary: string;
  media: Media;
  gallery: Media[];
  context: string;
  challenge: string;
  solution: string[];
  steps: TitledText[];
  results: Figure[];
  resultsNote?: string;
  featured?: boolean;
}

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  family: string;
  pillar: PillarSlug;
  summary: string;
  description: string[];
  media: Media[];
  specs: Spec[];
  options: string[];
  uses: string[];
  sectors: SectorSlug[];
  /** Path or URL of the data sheet; `null` until the PDF exists. */
  datasheet: string | null;
}

export interface MethodStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  deliverables: string[];
  commitments: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  portrait: Media;
}

export interface Partner {
  name: string;
  logo: string;
}

export interface TeamMember {
  name: string;
  role: string;
  group: "direction" | "poles" | "support";
  portrait: Media;
  bio?: string;
}

export interface NewsFrontmatter {
  title: string;
  date: string;
  category: "Chantier" | "Livraison" | "Partenariat" | "Entreprise";
  summary: string;
  media?: Media;
}
