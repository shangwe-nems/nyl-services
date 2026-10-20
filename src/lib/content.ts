import type { CatalogueProduct } from "../content/catalogue";
import { CATALOGUE } from "../content/catalogue";
import type { Project, ProjectCategory } from "../content/projects";
import { PROJECT_CATEGORIES, PROJECTS } from "../content/projects";
import { toContentImage } from "./images";
import type { ContentImage, SanityImageField } from "./images";
import { sanityClient } from "./sanity";

/**
 * The two records the sections render, in the shape they render them.
 *
 * They are the bundled types with the photograph replaced by a `ContentImage`:
 * every other field, and every rule about how it is shown, stays exactly where
 * it was. The Studio is a new source, not a new vocabulary.
 */
export interface ContentProject extends Omit<Project, "image"> {
  image: ContentImage;
}

export interface ContentProduct extends Omit<CatalogueProduct, "images"> {
  images: ContentImage[];
}

export interface ContentBundle {
  projects: ContentProject[];
  catalogue: ContentProduct[];
  /** Filter chips, in canonical pillar order. */
  categories: ProjectCategory[];
}

/**
 * The content that ships in the bundle.
 *
 * Three jobs, all of them deliberate: it is the first paint while the CMS read
 * is in flight, the whole page when no Sanity project is configured, and the
 * safety net when the CDN is unreachable. It is also what the seeding script
 * imports, so the two can never describe the site differently.
 */
export const BUNDLED_CONTENT: ContentBundle = {
  projects: PROJECTS.map((project) => ({
    ...project,
    image: { src: project.image, alt: "" },
  })),
  catalogue: CATALOGUE.map((product) => ({
    ...product,
    images: product.images.map((image) => ({ src: image.src, alt: image.alt })),
  })),
  categories: PROJECT_CATEGORIES,
};

/**
 * One round trip for both lists.
 *
 * `order(order asc)` is the Studio's display order; the two filters keep a
 * document with no photograph out of the page rather than rendering an empty
 * frame. Only published documents exist for an anonymous reader, so no
 * perspective clause is needed here.
 */
const CONTENT_QUERY = `{
  "projects": *[_type == "project" && defined(slug.current) && defined(image.asset)]
    | order(order asc) {
      "slug": slug.current,
      title,
      category,
      client,
      location,
      year,
      summary,
      image,
      figures[]{ value, label },
      featured
    },
  "catalogue": *[_type == "catalogueProduct" && defined(slug.current)]
    | order(order asc) {
      "slug": slug.current,
      name,
      family,
      description,
      "images": images[defined(asset)]{ ..., "alt": alt },
      specs[]{ label, value }
    }
}`;

/** Raw shapes returned by `CONTENT_QUERY`, before validation. */
interface ProjectDocument {
  slug: string;
  title: string;
  category: string;
  client: string;
  location: string;
  year: string;
  summary: string;
  image: SanityImageField;
  figures?: { value: string; label: string }[] | null;
  featured?: boolean | null;
}

interface CatalogueDocument {
  slug: string;
  name: string;
  family: string;
  description: string;
  images: (SanityImageField & { alt?: string })[];
  specs?: { label: string; value: string }[] | null;
}

interface ContentResponse {
  projects: ProjectDocument[];
  catalogue: CatalogueDocument[];
}

function toProject(document: ProjectDocument): ContentProject | null {
  const image = toContentImage(document.image);

  if (image === null) {
    return null;
  }

  return {
    slug: document.slug,
    title: document.title,
    // The Studio's radio list is the only place a category can be chosen, so
    // the value is one of the three pillars by construction; the cast records
    // that trust rather than re-deriving it on every read.
    category: document.category as ProjectCategory,
    client: document.client,
    location: document.location,
    year: document.year,
    summary: document.summary,
    image,
    figures: document.figures?.length ? document.figures : undefined,
    featured: document.featured === true,
  };
}

function toProduct(document: CatalogueDocument): ContentProduct | null {
  const images = document.images
    .map((image) => toContentImage(image, image.alt ?? ""))
    .filter((image): image is ContentImage => image !== null);

  if (images.length === 0) {
    return null;
  }

  return {
    slug: document.slug,
    name: document.name,
    family: document.family,
    description: document.description,
    images,
    specs: document.specs ?? [],
  };
}

/**
 * The filter chips: the canonical pillar order, narrowed to the categories the
 * live projects actually use, so a chip can never point at an empty grid.
 *
 * A category the bundled union does not know about is appended rather than
 * dropped - an editor who invents one keeps their project reachable, and the
 * chip is the visible hint that the schema needs the same addition.
 */
export function categoriesOf(projects: ContentProject[]): ProjectCategory[] {
  const present = new Set(projects.map((project) => project.category));
  const known = PROJECT_CATEGORIES.filter((category) => present.has(category));
  const extra = [...present].filter(
    (category) => !PROJECT_CATEGORIES.includes(category)
  );

  return [...known, ...extra];
}

/**
 * Read the published content.
 *
 * Resolves to `null` when no Sanity project is configured, so the caller keeps
 * the bundled content. A failed request is left to reject: `useContent` decides
 * what an outage means, and the answer is "keep showing the page".
 *
 * A *successful* read that comes back empty is treated the same way, per
 * section: an empty list keeps the bundled records instead of replacing them.
 * Without that, a dataset whose documents are missing - not yet seeded, or
 * seeded under ids the public read cannot see - resolves successfully to
 * nothing, and `useContent` faithfully overwrites a populated page with an
 * empty one. A section is only emptied by a code change, never by an accident
 * in the Content Lake; should an editor ever need to empty one on purpose, that
 * wants an explicit switch in the schema, not an empty document list.
 */
export async function fetchContent(): Promise<ContentBundle | null> {
  if (sanityClient === null) {
    return null;
  }

  const response = await sanityClient.fetch<ContentResponse>(CONTENT_QUERY);

  const projects = response.projects
    .map(toProject)
    .filter((project): project is ContentProject => project !== null);

  const catalogue = response.catalogue
    .map(toProduct)
    .filter((product): product is ContentProduct => product !== null);

  // Per section, so a dataset that is empty on one side still shows the other
  // from the CMS. `categories` is derived from whatever `projects` ends up
  // being, so the chips can never point at a grid that is not on screen.
  const resolvedProjects =
    projects.length > 0 ? projects : BUNDLED_CONTENT.projects;
  const resolvedCatalogue =
    catalogue.length > 0 ? catalogue : BUNDLED_CONTENT.catalogue;

  return {
    projects: resolvedProjects,
    catalogue: resolvedCatalogue,
    categories: categoriesOf(resolvedProjects),
  };
}
