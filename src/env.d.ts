/// <reference types="vite/client" />

/** Single-file imagetools imports (e.g. `photo.jpg?w=1200&format=jpg&quality=80`). */
declare module "*quality=80" {
  const src: string;
  export default src;
}

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_API_URL?: string;
  readonly VITE_SANITY_PROJECT_ID?: string;
  readonly VITE_SANITY_DATASET?: string;
  readonly VITE_SANITY_API_VERSION?: string;
}
