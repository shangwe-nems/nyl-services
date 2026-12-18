import type { ComponentType } from "react";
import type { NewsItem } from "~/components/sections/Blocks";
import { photo, type NewsFrontmatter, type PhotoId } from "~/content/types";
import { typoDeep } from "./typo";

type RawFrontmatter = Omit<NewsFrontmatter, "media"> & { photo?: PhotoId; alt?: string };

const frontmatters = import.meta.glob<RawFrontmatter>("../content/news/*.mdx", {
  eager: true,
  import: "frontmatter",
});

const slugOf = (path: string) =>
  path
    .split("/")
    .pop()!
    .replace(/\.mdx$/, "");

/** All articles, newest first. Adding an .mdx file adds an article. */
export const NEWS: NewsItem[] = typoDeep(
  Object.entries(frontmatters)
    .map(([path, fm]) => ({
      slug: slugOf(path),
      title: fm.title,
      date: fm.date,
      category: fm.category,
      summary: fm.summary,
      media: fm.photo ? photo(fm.photo, fm.alt ?? "") : undefined,
    }))
    .sort((a, b) => b.date.localeCompare(a.date)),
);

/** Article bodies, only imported by the article route. */
export function articleBodies() {
  const modules = import.meta.glob<ComponentType>("../content/news/*.mdx", {
    eager: true,
    import: "default",
  });
  return Object.fromEntries(Object.entries(modules).map(([path, body]) => [slugOf(path), body]));
}
