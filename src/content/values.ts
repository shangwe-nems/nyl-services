import type { IconType } from "react-icons";
import { BsAward, BsGlobe2, BsLightbulb, BsShieldCheck } from "react-icons/bs";

/**
 * The four fundamental values that guide every NYL SERVICES project. These are
 * principles rather than offers, which is why they are icon-led: the three
 * offers already have their own section in `expertises.ts`.
 */
export interface ValueItem {
  icon: IconType;
  title: string;
  description: string;
}

/** Heading above the four principles, kept next to the copy it introduces. */
export const VALUES_HEADING = "Les valeurs qui guident nos projets";

export const VALUES: ValueItem[] = [
  {
    icon: BsShieldCheck,
    title: "Sécurité & Protection",
    description:
      "Notre priorité absolue. Qu’il s’agisse de la maintenance d’une machine industrielle, de la gestion d’un entrepôt ou d’un chantier routier, nous appliquons les normes de sécurité les plus strictes pour protéger nos équipes, vos collaborateurs et le public.",
  },
  {
    icon: BsLightbulb,
    title: "Innovation & Agilité",
    description:
      "Nous concevons le génie industriel et la supply chain de demain. À travers une veille technologique constante, nous adaptons nos méthodes et créons des solutions sur mesure pour anticiper les mutations de vos marchés.",
  },
  {
    icon: BsAward,
    title: "Rigueur & Excellence",
    description:
      "Le respect des délais, la maîtrise des coûts et la conformité aux standards internationaux sont au cœur de notre engagement opérationnel. Nous visons l’excellence dans chaque soudure, chaque flux logistique et chaque kilomètre de route tracé.",
  },
  {
    icon: BsGlobe2,
    title: "Durabilité & Impact Local",
    description:
      "Nous construisons pour l’avenir. Nos projets de BTP et d’optimisation industrielle intègrent une gestion responsable des ressources et participent activement au désenclavement et au développement économique des territoires.",
  },
];
