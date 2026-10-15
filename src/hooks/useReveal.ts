import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

/** Query matching the `prefers-reduced-motion` kill-switch in global.scss. */
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** True when the visitor asked the OS to keep motion to a minimum. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

export interface RevealOptions {
  /** How much of the element must be visible before it reveals. */
  threshold?: number;
}

export interface Reveal<T extends HTMLElement> {
  /** Attach to the element carrying the `reveal` class. */
  ref: RefObject<T>;
  /** Mirrors the `data-revealed` attribute read by the stylesheet. */
  revealed: boolean;
}

/**
 * Reveals a section the first time it scrolls into view.
 *
 * The hook only decides *when* to flip `data-revealed`; every animation, and
 * the accessible fallback, lives in the stylesheet. Two consequences worth
 * knowing:
 *
 * - the state starts at `false` on the server *and* on the client, so a
 *   prerendered page hydrates without a mismatch;
 * - `prefers-reduced-motion` is handled in CSS (`.reveal` renders fully
 *   visible), which also covers visitors whose first render happens before
 *   this effect could run.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(
  options: RevealOptions = {}
): Reveal<T> {
  const { threshold = 0.15 } = options;
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (element === null || revealed) {
      return undefined;
    }

    if (typeof IntersectionObserver === "undefined") {
      setRevealed(true);

      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [revealed, threshold]);

  return { ref, revealed };
}
