import { data, useMatches } from "react-router";

/**
 * Detail routes (/realisations/:slug…) only exist for prerendered slugs. A URL
 * outside that list is served 404.html by the host; on the client the router
 * then fetches data that does not exist. This turns that failure into a real
 * 404 so the not-found page shows instead of a generic error.
 */
export async function serverDataOr404<T>(serverLoader: () => Promise<T>): Promise<T> {
  try {
    return await serverLoader();
  } catch {
    throw data(null, { status: 404 });
  }
}

/** Marks a route that only renders with its loader data (detail pages). */
export const NEEDS_DATA = { needsData: true } as const;

/**
 * True while the not-found page is showing: the `*` route, or a detail route
 * reached with an unknown slug (no data). The layout uses it to keep its
 * markup identical to 404.html, e.g. no navigation item marked current.
 */
export function useIsNotFound() {
  const leaf = useMatches().at(-1);
  if (!leaf) return false;
  const handle = leaf.handle as { needsData?: boolean } | undefined;
  return leaf.id === "routes/not-found" || (handle?.needsData === true && leaf.data == null);
}
