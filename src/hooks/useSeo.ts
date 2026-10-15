import { useMatches } from "react-router";
import type { RouteMeta } from "../types";

function isRouteMeta(value: unknown): value is RouteMeta {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Partial<RouteMeta>;

  return (
    typeof candidate.title === "string" &&
    typeof candidate.description === "string"
  );
}

/**
 * Reads the metadata of the innermost match that declares any - from the route
 * `handle` first, then from loader data, for a route whose title depends on
 * what it loaded.
 */
export function useSeo(): RouteMeta | undefined {
  const matches = useMatches();

  for (let index = matches.length - 1; index >= 0; index -= 1) {
    const { data, handle } = matches[index];
    const fromLoader = (data as { meta?: unknown } | undefined)?.meta;

    if (isRouteMeta(fromLoader)) {
      return fromLoader;
    }

    if (isRouteMeta(handle)) {
      return handle;
    }
  }

  return undefined;
}

/** Exposed for the prerender pass, which cannot use hooks. */
export function readRouteMeta(handle: unknown): RouteMeta | undefined {
  return isRouteMeta(handle) ? handle : undefined;
}
