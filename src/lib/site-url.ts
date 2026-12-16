/** Public origin used for canonical URLs, Open Graph and the sitemap. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://nylservices.com").replace(
  /\/$/,
  "",
);

export const absolute = (path: string) => `${SITE_URL}${path === "/" ? "/" : path}`;
