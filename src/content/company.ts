import type { IconType } from "react-icons";
import { GiCrossedChains, GiGearHammer, GiRoad } from "react-icons/gi";

/** Registered company name, as it appears on the RCCM. */
export const LEGAL_NAME = "NYL SERVICES SARL";

/** Brand mantra. Used as the eyebrow above the three pillars. */
export const BRAND_TAGLINE = "Innover. Connecter. Bâtir.";

/**
 * Company profile, in reading order. Each entry renders as its own paragraph,
 * so the copy stays editable without touching the component.
 */
export const COMPANY_PROFILE: string[] = [
  "NYL SERVICES est un acteur de référence multisectoriel, dédié à l’accompagnement des industries et des institutions dans leur croissance et leur modernisation.",
  "Grâce à une expertise technique pointue et une approche transversale, nous concevons des solutions sur mesure qui optimisent la production, fluidifient les flux logistiques et bâtissent les infrastructures de demain.",
];

export interface SynergyItem {
  icon: IconType;
  /** Short label: the `h4` slot of the icon list is narrow, the detail lives in `SYNERGY_INTRO`. */
  title: string;
}

/**
 * The differentiator: three pillars under one contract. Rendered as the icon
 * list inside the company-profile section.
 */
export const SYNERGY: SynergyItem[] = [
  { icon: GiGearHammer, title: "Fabriquer vos équipements" },
  { icon: GiCrossedChains, title: "Orchestrer votre logistique" },
  { icon: GiRoad, title: "Aménager vos routes" },
];

/** Introduces `SYNERGY` on the About page. */
export const SYNERGY_INTRO =
  "Choisir NYL SERVICES, c’est bénéficier d’un interlocuteur unique, capable de fabriquer votre outil de production, d’orchestrer la logistique de vos marchandises et d’aménager les voies de transport qui desservent votre activité.";

/** Closing call to action reused by the contact section and the about page. */
export const CONTACT_CTA = "Optimisons ensemble l’avenir de votre entreprise.";

/**
 * One-line description of the offer. Shared by the hero and the footer - the
 * same sentence used to be written out twice, once per component.
 */
export const OFFER_SUMMARY =
  "Nous mettons à la disposition de nos clients notre expertise et offrons une gamme complète de services d’expédition et de livraison des matériels et marchandises.";

/** Company brochure, opened from the hero. */
export const BROCHURE_URL =
  "https://drive.google.com/file/d/1caYj3ewufLasgQJ6xdisszWAK-d62LNW/view?usp=sharing";

export interface LegalIdentity {
  rccm: string;
  idNat: string;
  impot: string;
  manager: {
    name: string;
    role: string;
  };
}

/** Registration details, published in the footer and on the contact page. */
export const LEGAL_IDENTITY: LegalIdentity = {
  rccm: "CD/GOM/RCCM/22-B-01064",
  idNat: "19-H5300-N20388W",
  impot: "A2218118T",
  manager: { name: "Cédric NYEMBWE LUKASU", role: "Directeur Général" },
};
