/**
 * Photograph registry. Every JPEG in src/assets/photos and src/assets/people
 * is turned by vite-imagetools into AVIF + WebP + JPEG at several widths, and
 * looked up here by its file name (the `PhotoId` used in the content).
 */
import type { PhotoId } from "~/content/types";

export interface Picture {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
}

const photos = import.meta.glob<Picture>("../assets/photos/*.jpg", {
  eager: true,
  import: "default",
  query: { w: "480;800;1200;1800", format: "avif;webp;jpg", as: "picture" },
});

const people = import.meta.glob<Picture>("../assets/people/*.jpg", {
  eager: true,
  import: "default",
  query: { w: "160;320;640", format: "avif;webp;jpg", as: "picture" },
});

const partners = import.meta.glob<string>("../assets/partners/*.{jpg,png}", {
  eager: true,
  import: "default",
  query: { h: "112", format: "webp" },
});

const byName = <T>(modules: Record<string, T>) =>
  Object.fromEntries(
    Object.entries(modules).map(([path, value]) => [
      path
        .split("/")
        .pop()!
        .replace(/\.\w+$/, ""),
      value,
    ]),
  );

const PICTURES: Record<string, Picture> = { ...byName(photos), ...byName(people) };
const LOGOS: Record<string, string> = byName(partners);

export function picture(id: PhotoId): Picture {
  const found = PICTURES[id];
  if (found === undefined) throw new Error(`Unknown photo "${id}"`);
  return found;
}

export function partnerLogo(name: string): string | undefined {
  return LOGOS[name];
}
