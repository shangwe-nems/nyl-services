import type { MetaDescriptor } from "react-router";
import ogDefault from "~/assets/photos/atelier-percage-soudure.jpg?w=1200&h=630&fit=cover&format=jpg&quality=80";
import { absolute, SITE_URL } from "./site-url";

export interface SeoInput {
  title: string;
  description: string;
  path: string;
  /** Root-relative or absolute URL of a 1200 × 630 image. */
  image?: string;
  type?: "website" | "article" | "product";
  noindex?: boolean;
  /** schema.org objects, rendered as JSON-LD in the prerendered HTML. */
  jsonLd?: Record<string, unknown>[];
  breadcrumbs?: { name: string; path: string }[];
}

const SITE_NAME = "NYL SERVICES";

/**
 * Everything a page declares in its `meta` export: title, description,
 * canonical, Open Graph, Twitter card and structured data. React Router
 * writes these into the prerendered HTML, so crawlers and link previews read
 * them without running JavaScript.
 */
export function seo(input: SeoInput): MetaDescriptor[] {
  const title = input.path === "/" ? input.title : `${input.title} | ${SITE_NAME}`;
  const url = absolute(input.path);
  const image = (input.image ?? ogDefault).startsWith("http")
    ? (input.image ?? ogDefault)
    : `${SITE_URL}${input.image ?? ogDefault}`;

  const ld = [...(input.jsonLd ?? [])];
  if (input.breadcrumbs !== undefined) {
    ld.push(breadcrumbList([{ name: "Accueil", path: "/" }, ...input.breadcrumbs]));
  }

  return [
    { title },
    { name: "description", content: input.description },
    { tagName: "link", rel: "canonical", href: url },
    { name: "robots", content: input.noindex ? "noindex, follow" : "index, follow" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "fr_FR" },
    { property: "og:type", content: input.type === "article" ? "article" : "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: input.description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: input.description },
    { name: "twitter:image", content: image },
    ...ld.map((item) => ({ "script:ld+json": item })),
  ];
}

export function breadcrumbList(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

/**
 * Head of the not-found page. Shared by the `*` route (prerendered as 404.html)
 * and by detail routes whose slug does not exist: the host serves them that
 * same 404.html, so their head must match it for hydration to line up.
 */
export const notFoundMeta = () =>
  seo({
    title: "Page introuvable",
    description: "La page demandée n’existe pas ou a été déplacée.",
    path: "/404",
    noindex: true,
  });
