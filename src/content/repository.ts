/**
 * Projects and catalogue, read from Sanity when a project is configured, from
 * the bundled files otherwise.
 *
 * Runs only at build time: the route loaders and the prerender step call it,
 * and the result is written into the static HTML and its `.data` files. A
 * change published in the Studio therefore needs a rebuild (a deploy hook does
 * it, see DEPLOYMENT.md). A failed or empty read falls back to the bundled
 * copy, so a CMS incident can never blank a page.
 */
import { createClient, type SanityClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import { typoDeep } from "../lib/typo";
import { PRODUCTS } from "./fr/catalogue";
import { PROJECTS } from "./fr/projects";
import {
  photo,
  type Media,
  type PillarSlug,
  type Product,
  type Project,
  type SectorSlug,
} from "./types";

function env(name: string): string {
  const fromVite = (import.meta as { env?: Record<string, string | undefined> }).env?.[name];
  return (fromVite ?? process.env[name] ?? "").trim();
}

let client: SanityClient | null | undefined;

function sanity(): SanityClient | null {
  if (client !== undefined) return client;
  const projectId = env("VITE_SANITY_PROJECT_ID");
  client =
    projectId === ""
      ? null
      : createClient({
          projectId,
          dataset: env("VITE_SANITY_DATASET") || "production",
          apiVersion: env("VITE_SANITY_API_VERSION") || "2026-03-01",
          useCdn: false,
          perspective: "published",
        });
  return client;
}

/* ------------------------------------------------------------------ images */

interface SanityImage {
  asset?: { _ref?: string } | null;
  alt?: string | null;
}

const WIDTHS = [480, 800, 1200, 1800];

function remote(image: SanityImage | null | undefined, alt: string): Media | null {
  const current = sanity();
  if (current === null || image?.asset?._ref === undefined) return null;
  const builder = createImageUrlBuilder(current).image(image).auto("format").quality(78).fit("max");
  return {
    kind: "remote",
    src: builder.width(1200).url(),
    srcSet: WIDTHS.map((width) => `${builder.width(width).url()} ${width}w`).join(", "),
    alt: image.alt ?? alt,
  };
}

/* --------------------------------------------------------------- documents */

const QUERY = `{
  "projects": *[_type == "project" && defined(slug.current)] | order(order asc) {
    "slug": slug.current, title, pillar, sectors, client, location, coordinates, year,
    duration, summary, image, photoBrief, gallery, context, challenge, solution, steps[]{title, text},
    "results": figures[]{value, label}, resultsNote, featured
  },
  "products": *[_type == "catalogueProduct" && defined(slug.current)] | order(order asc) {
    "slug": slug.current, name, family, pillar, summary, description, images, specs[]{label, value},
    options, uses, sectors, "datasheet": datasheet.asset->url
  }
}`;

type ProjectDocument = Omit<Project, "media" | "gallery" | "solution" | "steps" | "results"> & {
  image?: SanityImage;
  photoBrief?: string | null;
  gallery?: SanityImage[] | null;
  solution?: string | null;
  steps?: Project["steps"] | null;
  results?: Project["results"] | null;
};

type ProductDocument = Omit<Product, "media" | "description" | "options" | "uses" | "sectors"> & {
  images?: SanityImage[] | null;
  description?: string | null;
  options?: string[] | null;
  uses?: string[] | null;
  sectors?: SectorSlug[] | null;
};

const paragraphs = (text: string | null | undefined) =>
  (text ?? "")
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);

const PILLAR_PHOTO: Record<PillarSlug, Media> = {
  "genie-industriel": photo(
    "atelier-soudure-assemblage",
    "Soudure et assemblage dans un atelier de fabrication",
  ),
  "supply-chain-logistique": photo("camion-porte-conteneur", "Camion porte-conteneur sur la route"),
  "btp-routes": photo(
    "chantier-terrassement-route",
    "Engins de terrassement sur un chantier routier",
  ),
};

function toProject(doc: ProjectDocument): Project {
  // No photograph yet: the pillar's illustration stands in, so the page never
  // shows an empty slot. The brief stays in the Studio for the real photo.
  const media =
    remote(doc.image, "") ??
    PILLAR_PHOTO[doc.pillar as PillarSlug] ??
    PILLAR_PHOTO["genie-industriel"];
  return {
    ...doc,
    pillar: doc.pillar as PillarSlug,
    sectors: doc.sectors ?? [],
    duration: doc.duration ?? "",
    media,
    gallery: (doc.gallery ?? []).map((image) => remote(image, doc.title)).filter((m) => m !== null),
    context: doc.context ?? "",
    challenge: doc.challenge ?? "",
    solution: paragraphs(doc.solution),
    steps: doc.steps ?? [],
    results: doc.results ?? [],
  };
}

function toProduct(doc: ProductDocument): Product | null {
  const media = (doc.images ?? [])
    .map((image) => remote(image, doc.name))
    .filter((m) => m !== null);
  if (media.length === 0) return null;
  return {
    ...doc,
    pillar: doc.pillar ?? "genie-industriel",
    description: paragraphs(doc.description),
    media,
    specs: doc.specs ?? [],
    options: doc.options ?? [],
    uses: doc.uses ?? [],
    sectors: doc.sectors ?? [],
    datasheet: doc.datasheet ?? null,
  };
}

/* ------------------------------------------------------------------- reads */

let pending: Promise<{ projects: Project[]; products: Product[] }> | undefined;

function load() {
  pending ??= (async () => {
    const bundled = { projects: PROJECTS, products: PRODUCTS };
    const current = sanity();
    if (current === null) return bundled;
    try {
      const response = await current.fetch<{
        projects: ProjectDocument[];
        products: ProductDocument[];
      }>(QUERY);
      const projects = response.projects.map(toProject);
      const products = response.products.map(toProduct).filter((p) => p !== null);
      // Per section: an empty read keeps the bundled records.
      return {
        projects: projects.length > 0 ? projects : bundled.projects,
        products: products.length > 0 ? products : bundled.products,
      };
    } catch (error) {
      console.warn("[content] Sanity read failed, using the bundled copy.", error);
      return bundled;
    }
  })().then(typoDeep);
  return pending;
}

export async function getProjects(): Promise<Project[]> {
  return (await load()).projects;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((project) => project.slug === slug);
}

export async function getProducts(): Promise<Product[]> {
  return (await load()).products;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return (await getProducts()).find((product) => product.slug === slug);
}
