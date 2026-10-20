/// <reference types="vite/client" />

/**
 * The build-time configuration the app reads.
 *
 * Everything here is public by definition: Vite inlines `import.meta.env` into
 * the client bundle, so no secret may ever be declared with the `VITE_` prefix.
 * Sanity's project id and dataset name are public identifiers, not credentials.
 */
interface ImportMetaEnv {
  /** Public Sanity project id. Empty when the site runs on bundled content. */
  readonly VITE_SANITY_PROJECT_ID?: string;
  /** Dataset to read from. Defaults to `production`. */
  readonly VITE_SANITY_DATASET?: string;
  /** Pinned Content Lake API version, `YYYY-MM-DD`. */
  readonly VITE_SANITY_API_VERSION?: string;
  /** Base URL of the transactional email API. */
  readonly VITE_API_URL?: string;
}
