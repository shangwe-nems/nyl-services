import type { IconType } from "react-icons";
import {
  GiBackwardTime,
  GiCargoCrane,
  GiGearHammer,
  GiHandTruck,
  GiMicroscope,
} from "react-icons/gi";
import { EXPERTISES } from "./expertises";

/** One step of the delivery path, from the brief to the running machine. */
export interface ProcessStep {
  icon: IconType;
  title: string;
  description: string;
}

/**
 * Titles are deliberately absent here: they are read from the flagship pillar's
 * `approach` list in `content/expertises.ts`, which is the single source of
 * truth for the path "de l'idée à l'exploitation". Only the icon and the
 * one-line detail are added, position by position.
 *
 * Generated copy: the five details below expand the source `approach` lines.
 */
const STEP_DETAILS: Omit<ProcessStep, "title">[] = [
  {
    icon: GiMicroscope,
    description:
      "Nous partons de votre cahier des charges et de votre process réel, observés sur site.",
  },
  {
    icon: GiGearHammer,
    description:
      "Modélisation de l’équipement et validation technique avant le premier usinage.",
  },
  {
    icon: GiCargoCrane,
    description:
      "Fabrication et montage en atelier, tenus par un contrôle qualité à chaque étape.",
  },
  {
    icon: GiHandTruck,
    description:
      "Installation, raccordement et mise en service chez vous, sans arrêt de production.",
  },
  {
    icon: GiBackwardTime,
    description:
      "Maintenance préventive, curative et prédictive pour pérenniser l’outil de production.",
  },
];

/** The flagship pillar carries the full delivery path. */
const FLAGSHIP =
  EXPERTISES.find((expertise) => expertise.featured === true) ?? EXPERTISES[0];

/**
 * The timeline. Steps without a matching detail are dropped rather than
 * rendered half-empty, so the two lists may diverge without breaking the page.
 */
export const PROCESS_STEPS: ProcessStep[] = (
  FLAGSHIP.approach ?? []
).flatMap<ProcessStep>((title, index) => {
  const detail = STEP_DETAILS[index];

  return detail === undefined ? [] : [{ ...detail, title }];
});