import { useEffect, useState } from "react";
import { BUNDLED_CONTENT, fetchContent } from "../lib/content";
import type { ContentBundle } from "../lib/content";

/**
 * The one read of the page.
 *
 * Both sections mount together, so the result is cached at module level - and so
 * is the request itself: two mounts in the same commit share one promise rather
 * than firing two. A remount (StrictMode does exactly that in development)
 * reuses what arrived.
 *
 * The first render is always the bundled content, which is why no section can
 * ever be empty: the CMS replaces it when the read succeeds, and a failed read
 * is swallowed on purpose - an unreachable CDN degrades the page to the copy
 * that shipped with it instead of breaking it.
 */
let cache: ContentBundle | null = null;
let inFlight: Promise<ContentBundle | null> | null = null;

function load(): Promise<ContentBundle | null> {
  if (cache !== null) {
    return Promise.resolve(cache);
  }

  inFlight ??= fetchContent()
    .then((bundle) => {
      cache ??= bundle;
      inFlight = null;

      return bundle;
    })
    .catch((error: unknown) => {
      // Cleared so a later mount (a route change, a remount) can try again.
      inFlight = null;

      throw error;
    });

  return inFlight;
}

export function useContent(): ContentBundle {
  const [content, setContent] = useState<ContentBundle>(cache ?? BUNDLED_CONTENT);

  useEffect(() => {
    let cancelled = false;

    load()
      .then((bundle) => {
        if (bundle !== null && !cancelled) {
          setContent(bundle);
        }
      })
      .catch(() => {
        /* Keep what is rendered: see the note above. */
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return content;
}
