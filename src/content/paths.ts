/**
 * The detail URLs to prerender, read from the content. Runs in Node at build
 * time (react-router.config.ts), so it touches no image and no browser API.
 */
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { PILLARS } from "./fr/pillars";
import { getProducts, getProjects } from "./repository";

const NEWS_DIR = fileURLToPath(new URL("./news", import.meta.url));

export function newsSlugs(): string[] {
  return readdirSync(NEWS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export async function dynamicPaths(): Promise<string[]> {
  const [projects, products] = await Promise.all([getProjects(), getProducts()]);

  return [
    ...PILLARS.map((pillar) => `/services/${pillar.slug}`),
    ...projects.map((project) => `/realisations/${project.slug}`),
    ...products.map((product) => `/catalogue/${product.slug}`),
    ...newsSlugs().map((slug) => `/actualites/${slug}`),
  ];
}
