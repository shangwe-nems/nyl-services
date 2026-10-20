/**
 * The three pillars, in the order the filter chips show them.
 *
 * Mirrored from `PROJECT_CATEGORIES` in `src/content/projects.ts`, which is the
 * union the site is typed against and the list the seeding script checks every
 * project against. Adding a fourth pillar is a three-line change, all of them
 * deliberate: here, in that union, and in the section's copy if it names them.
 */
export const PROJECT_CATEGORIES = [
  "Génie industriel",
  "Supply chain",
  "Aménagement des routes (BTP)",
] as const;
