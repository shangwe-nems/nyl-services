import { useEffect, useState } from "react";

/**
 * Distance below the top of the viewport at which a section starts counting as
 * "the one you are reading". Only a fallback: the `scroll-margin-top` the
 * stylesheet puts on every anchored section is read back at runtime, so an
 * anchor jump always lands on a section the spy then reports as active - at
 * every width, including the collapsed ones where the bar is gone.
 */
export const SCROLL_SPY_OFFSET = 92;

/**
 * Slack on the offset line, so the section an anchor has just landed on always
 * counts as reached: the browser rounds its scroll offset to device pixels, and
 * a line with no slack would leave the entry that was just tapped lit while the
 * section sits a pixel past it. Wide enough to absorb that rounding, narrow
 * enough that the switch stays invisible while scrolling by hand.
 */
const REACHED_TOLERANCE = 4;

/**
 * The index of the section being read, given every section's top edge in
 * viewport coordinates and the offset line.
 *
 * A section counts as reached once its top has crossed the line; among those,
 * the one nearest the line wins - the height of the sections above it therefore
 * never enters the answer. Before any of them is reached - the first screen,
 * where the hero sits above the first anchor - the topmost section stays lit
 * rather than the list falling through to the last one.
 *
 * Pure, and exported so the rule can be exercised without a DOM. `tops` is
 * never empty: the effect returns early when no id matches a section.
 */
export function pickActiveIndex(tops: number[], line: number): number {
  let active = -1;
  let nearest = -Infinity;

  let topmost = 0;
  let highest = Infinity;

  for (let index = 0; index < tops.length; index += 1) {
    const top = tops[index];

    if (top > line + REACHED_TOLERANCE) {
      if (top < highest) {
        highest = top;
        topmost = index;
      }

      continue;
    }

    if (top > nearest) {
      nearest = top;
      active = index;
    }
  }

  return active === -1 ? topmost : active;
}

/**
 * Reports which of the given sections is currently being read.
 *
 * Reads the DOM instead of using `IntersectionObserver`: with a sticky bar and
 * sections of very different heights, "the reached section whose top is closest
 * to the offset line" is both simpler and more predictable than tracking
 * ratios.
 *
 * The comparison is positional, never index-based, so the caller is free to
 * list the ids in any order - only their document order decides. At the bottom
 * of the page every section has been reached, so the same rule lights the last
 * one up instead of needing a special case. Before any of them has been reached
 * - the first screen, where the hero sits above the first anchor - the topmost
 * section stays lit rather than the list falling through to the last.
 *
 * `ids` must be referentially stable (a module-level array); it is the effect's
 * dependency, so a new array on every render would re-subscribe.
 */
export function useScrollSpy(
  ids: string[],
  /** Only used when the sections carry no `scroll-margin-top` to read. */
  fallbackOffset: number = SCROLL_SPY_OFFSET
): string {
  const [activeId, setActiveId] = useState(ids[0] ?? "");

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      return undefined;
    }

    let frame = 0;
    let line = 0;

    /* Reused per frame instead of allocated: `measure` runs on every scroll. */
    const tops: number[] = [];

    // The stylesheet owns the offset, so it is read back rather than duplicated
    // here: `section[id]` resolves to the desktop bar's height plus air, and the
    // collapsed shell lowers it below 1141px. Refreshed on resize, which also
    // covers crossing a breakpoint and rotating the device.
    const readLine = () => {
      const declared = Number.parseFloat(
        getComputedStyle(sections[0]).scrollMarginTop
      );

      line = Number.isFinite(declared) ? declared : fallbackOffset;
    };

    const measure = () => {
      frame = 0;
      tops.length = 0;

      // Viewport coordinates throughout, so the answer cannot drift from the
      // place an anchor jump lands.
      for (const section of sections) {
        tops.push(section.getBoundingClientRect().top);
      }

      setActiveId(sections[pickActiveIndex(tops, line)].id);
    };

    const onScroll = () => {
      if (frame === 0) {
        frame = requestAnimationFrame(measure);
      }
    };

    const onResize = () => {
      readLine();
      onScroll();
    };

    readLine();
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      if (frame !== 0) {
        cancelAnimationFrame(frame);
      }
    };
  }, [ids, fallbackOffset]);

  return activeId;
}
