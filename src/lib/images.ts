import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";
import { sanityClient } from "./sanity";

/**
 * One photograph, ready for an `<img>`.
 *
 * `srcSet` is absent on the photographs that ship in the bundle: they are single
 * files with no derivative pipeline behind them, so the browser is given one
 * candidate. A CMS photograph carries three widths, served from the Sanity CDN
 * as WebP/AVIF for the browsers that accept them.
 */
export interface ContentImage {
  src: string;
  srcSet?: string;
  alt: string;
}

/**
 * The widths a plate is offered at. The card frames are 260-380 px tall and at
 * most 588 px wide, so 1200 px covers the widest frame at 2x and 480 px covers a
 * phone without shipping a desktop-sized file.
 */
const WIDTHS = [480, 768, 1200];

/** Widest candidate, also used as `src` for browsers that ignore `srcset`. */
const WIDEST = WIDTHS[WIDTHS.length - 1];

/**
 * `sizes` for a plate in a grid: one column below the phone breakpoint, two on
 * the tablet, three on the desktop. The `92vw`/`46vw`/`31vw` figures mirror the
 * gaps in `.catalogue-grid` and `.projects-grid`; they only need to be close,
 * since they steer which candidate is chosen rather than the layout itself.
 */
export const PLATE_SIZES =
  "(max-width: 767px) 92vw, (max-width: 1140px) 46vw, 31vw";

/** `sizes` for the two wide "à la une" cards. */
export const WIDE_SIZES = "(max-width: 767px) 92vw, 48vw";

/** The subset of a Sanity image document this module needs. */
export interface SanityImageField {
  _type?: string;
  asset?: { _ref?: string } | null;
  crop?: unknown;
  hotspot?: unknown;
}

/** An image field that actually points at an uploaded asset. */
function isUsable(image: SanityImageField | null | undefined): boolean {
  return image?.asset?._ref !== undefined;
}

/**
 * Turn a Sanity image field into the shape the sections render.
 *
 * `null` means "nothing to show": the field is empty, or the site is running
 * without a Sanity project at all. The crop and the hotspot chosen in the
 * Studio ride along in the URL automatically, so the same source serves every
 * frame without a second set of coordinates.
 */
export function toContentImage(
  image: SanityImageField | null | undefined,
  alt = ""
): ContentImage | null {
  if (sanityClient === null || !isUsable(image)) {
    return null;
  }

  const builder = createImageUrlBuilder(sanityClient)
    .image(image as SanityImageSource)
    // `auto=format` negotiates WebP/AVIF from the same URL; `fit=max` never
    // upscales a photograph smaller than the width requested.
    .auto("format")
    .quality(80)
    .fit("max");

  const src = builder.width(WIDEST).url();

  return {
    src,
    srcSet: WIDTHS.map((width) => `${builder.width(width).url()} ${width}w`).join(
      ", "
    ),
    alt,
  };
}
