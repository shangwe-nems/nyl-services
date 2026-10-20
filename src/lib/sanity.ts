import { createClient } from "@sanity/client";

/**
 * The public half of the Sanity connection.
 *
 * A project id and a dataset name are identifiers, not credentials: they are
 * inlined into the bundle on purpose. What is *not* here is a token - the site
 * only reads published documents, which the Content Lake serves to anonymous
 * callers over CORS. Writes only ever happen from the Studio, with a signed-in
 * editor, or from the one-off seeding script with a token that never leaves the
 * machine that runs it.
 */
const projectId = import.meta.env.VITE_SANITY_PROJECT_ID?.trim() ?? "";
const dataset = import.meta.env.VITE_SANITY_DATASET?.trim() || "production";
const apiVersion =
  import.meta.env.VITE_SANITY_API_VERSION?.trim() || "2026-03-01";

/**
 * Whether a project id was supplied at build time.
 *
 * Without one every read resolves to `null` and the sections render the
 * content bundled in `src/content/` - the same path a failed request takes.
 */
export const isSanityConfigured = projectId.length > 0;

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      // The CDN answers anonymous reads from the edge, which is what keeps a
      // static page static. A published change becomes visible within a minute;
      // `useCdn: false` is the lever if that ever needs to be immediate.
      useCdn: true,
      // The default, spelled out because it is a guarantee, not a detail:
      // drafts and release versions never reach a visitor's browser.
      perspective: "published",
    })
  : null;
