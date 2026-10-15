import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { prefersReducedMotion } from "./useReveal";

/** Count-up length in ms, aligned with `--duration-slower` in global.scss. */
export const COUNT_UP_DURATION = 1200;

/** Fast start, gentle landing. */
function easeOutCubic(progress: number): number {
  return 1 - (1 - progress) ** 3;
}

/**
 * Counts an integer up to its final value once `run` turns true.
 *
 * The value is written straight to the DOM node instead of going through
 * `useState`, so the markup always renders the real figure: a prerendered page,
 * or one whose JavaScript never runs, shows "15" rather than "0". The animation
 * starts on the frame after the parent section is revealed, at which point the
 * section is still transparent - so the reset to 0 is never visible.
 */
export function useCountUp(
  target: number,
  run: boolean,
  duration: number = COUNT_UP_DURATION
): RefObject<HTMLSpanElement> {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;

    if (node === null || !run) {
      return undefined;
    }

    if (prefersReducedMotion() || typeof requestAnimationFrame === "undefined") {
      node.textContent = String(target);

      return undefined;
    }

    let frame = 0;
    const started = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - started) / duration, 1);

      node.textContent = String(Math.round(easeOutCubic(progress) * target));

      if (progress < 1) {
        frame = requestAnimationFrame(step);
      } else {
        node.textContent = String(target);
      }
    };

    frame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frame);
  }, [duration, run, target]);

  return ref;
}
