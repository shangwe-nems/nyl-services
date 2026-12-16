import { Image as ImageIcon, UserRound } from "lucide-react";
import type { Media as MediaRef } from "~/content/types";
import { picture } from "~/lib/media";

interface MediaProps {
  media: MediaRef;
  /** `sizes` attribute: how wide the image is drawn at each breakpoint. */
  sizes: string;
  className?: string;
  /** Above-the-fold images load eagerly with high priority. */
  priority?: boolean;
  /** Placeholder frames on dark backgrounds. */
  tone?: "light" | "dark";
  /** Small slot (thumbnail): icon and short label only, no description. */
  compact?: boolean;
}

/**
 * One image slot: a responsive <picture> for a photograph, or a labelled
 * blueprint frame when the photograph still has to be supplied. The frame
 * carries the description of the expected picture as its accessible name and
 * as visible text, so nobody mistakes it for a finished visual.
 */
export function Media({
  media,
  sizes,
  className = "",
  priority = false,
  tone = "light",
  compact = false,
}: MediaProps) {
  if (media.kind === "placeholder") {
    // A neutral, decorative frame: visitors never see a "to supply" label.
    // The expected photo is tracked in PHOTOS-A-FOURNIR.md, not on the page.
    const Icon = media.id.startsWith("equipe-") ? UserRound : ImageIcon;
    return (
      <div
        aria-hidden="true"
        data-placeholder={media.id}
        className={`relative flex items-center justify-center overflow-hidden ${
          tone === "dark"
            ? "blueprint bg-navy-800 text-navy-100"
            : "blueprint-light bg-sand text-stone-600"
        } ${className}`}
      >
        <Icon
          className={`${compact ? "size-6" : "size-16"} opacity-35`}
          strokeWidth={compact ? 1.4 : 1}
        />
      </div>
    );
  }

  const loading = priority ? "eager" : "lazy";
  const fetchPriority = priority ? "high" : "auto";

  if (media.kind === "remote") {
    return (
      <img
        src={media.src}
        srcSet={media.srcSet}
        sizes={sizes}
        alt={media.alt}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={`object-cover ${className}`}
      />
    );
  }

  const pic = picture(media.id);
  return (
    <picture className="contents">
      {Object.entries(pic.sources)
        .filter(([format]) => format !== "jpeg" && format !== "jpg")
        .map(([format, srcSet]) => (
          <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
        ))}
      <img
        src={pic.img.src}
        srcSet={pic.sources.jpeg ?? pic.sources.jpg}
        sizes={sizes}
        width={pic.img.w}
        height={pic.img.h}
        alt={media.alt}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        style={media.position ? { objectPosition: media.position } : undefined}
        className={`object-cover ${className}`}
      />
    </picture>
  );
}
