/**
 * The one-page anchor map.
 *
 * The site ships a single route (`/`), so a navigation target is a section id
 * on that page rather than a path. `SECTION` is the single source of truth:
 * the sections render it as their `id`, the bar and the footer build their
 * `href` from it, and the scroll spy watches exactly these ids - a renamed
 * section can therefore never leave a dangling anchor behind.
 */
export const SECTION = {
  accueil: "accueil",
  services: "services",
  realisations: "realisations",
  catalogue: "catalogue",
  about: "a-propos",
  equipe: "equipe",
  contacts: "contacts",
} as const;

/** Every anchor target on the page. */
export type SectionId = (typeof SECTION)[keyof typeof SECTION];

export interface NavItem {
  label: string;
  /** The `id` of the section this entry scrolls to. */
  id: SectionId;
}

/**
 * Primary navigation, in page order. One entry per section so the desktop bar
 * and the mobile drawer follow the same definition, and so the scroll spy and
 * the menu can never disagree about what "the current section" means.
 */
export const NAV_ITEMS: NavItem[] = [
  { label: "Accueil", id: SECTION.accueil },
  { label: "Services", id: SECTION.services },
  { label: "Réalisations", id: SECTION.realisations },
  { label: "Catalogue", id: SECTION.catalogue },
  { label: "À propos", id: SECTION.about },
  { label: "Équipe", id: SECTION.equipe },
  { label: "Contacts", id: SECTION.contacts },
];

/**
 * The ids the scroll spy watches, in page order. Module-level so its identity
 * is stable across renders: `useScrollSpy` depends on the array itself.
 */
export const NAV_IDS: SectionId[] = NAV_ITEMS.map((item) => item.id);

/** The `href` an anchor link needs, e.g. `#services`. */
export function sectionHref(id: SectionId): string {
  return `#${id}`;
}
