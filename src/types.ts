import type { FormEvent } from "react";

/** The five scroll-anchors exposed by the in-page navigation. */
export type NavTarget = "home" | "services" | "partners" | "team" | "contacts";

/** Scroll handlers, one per navigation target. */
export type NavHandlers = Record<NavTarget, () => void>;

/**
 * Which sections are currently inside the viewport. Drives the "active" state
 * of the navigation links.
 */
export interface VisibleSections {
  home: boolean;
  services: boolean;
  bgImg: boolean;
  abtSingle: boolean;
  stats: boolean;
  partners: boolean;
  team: boolean;
  contacts: boolean;
  footer: boolean;
}

/** Submit handler shared by the contact and quote forms. */
export type FormSubmitHandler = (
  event: FormEvent<HTMLFormElement>
) => Promise<void>;
