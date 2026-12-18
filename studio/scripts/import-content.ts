/**
 * Seed the dataset from the content bundled with the site
 * (src/content/fr/projects.ts and catalogue.ts), so the Studio starts as an
 * editable copy of the site rather than an empty shell.
 *
 *   yarn import --dry-run   # print the plan, upload and write nothing
 *   yarn import             # upload the photographs, write the documents
 *
 * Runs through `sanity exec --with-user-token`: the signed-in user's token is
 * used, no write token has to be stored. Safe to re-run: ids are deterministic
 * (`project-<slug>`, `catalogue-<slug>`, never with a dot: the public read
 * ACL `_id in path("*")` would hide a dotted id) and documents are written with
 * createOrReplace, which also overwrites edits made in the Studio since.
 */
import { createReadStream, existsSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { getCliClient } from "sanity/cli";
import { PRODUCTS } from "../../src/content/fr/catalogue";
import { PROJECTS } from "../../src/content/fr/projects";
import type { Media } from "../../src/content/types";

const dryRun = process.argv.includes("--dry-run");
const client = getCliClient({ apiVersion: "2026-03-01", useCdn: false });
const ASSETS = resolve(process.cwd(), "../src/assets/photos");

const uploaded = new Map<string, string>();

async function upload(media: Media): Promise<Record<string, unknown> | null> {
  if (media.kind !== "photo") return null;
  const file = join(ASSETS, `${media.id}.jpg`);
  if (!existsSync(file)) throw new Error(`missing photograph ${file}`);
  let assetId = uploaded.get(file);
  if (assetId === undefined) {
    assetId = dryRun
      ? `image-dry-run-${basename(file)}`
      : (await client.assets.upload("image", createReadStream(file), { filename: basename(file) }))._id;
    uploaded.set(file, assetId);
  }
  return { _type: "image", asset: { _type: "reference", _ref: assetId }, alt: media.alt };
}

const keyed = <T extends object>(items: T[], type?: string) =>
  items.map((item, index) => ({ _key: `k${index}`, ...(type ? { _type: type } : {}), ...item }));

const documents: Record<string, unknown>[] = [];

for (const [index, project] of PROJECTS.entries()) {
  const gallery = (await Promise.all(project.gallery.map(upload))).filter((image) => image !== null);
  documents.push({
    _id: `project-${project.slug}`,
    _type: "project",
    title: project.title,
    slug: { _type: "slug", current: project.slug },
    pillar: project.pillar,
    sectors: project.sectors,
    client: project.client,
    location: project.location,
    coordinates: project.coordinates,
    year: project.year,
    duration: project.duration,
    summary: project.summary,
    featured: project.featured === true,
    context: project.context,
    challenge: project.challenge,
    solution: project.solution.join("\n\n"),
    steps: keyed(project.steps, "step"),
    figures: keyed(project.results, "figure"),
    resultsNote: project.resultsNote,
    image: await upload(project.media),
    photoBrief:
      project.media.kind === "placeholder" ? project.media.alt.replace(/^Photo réelle\s*:\s*/, "") : undefined,
    gallery: keyed(gallery),
    order: (index + 1) * 10,
  });
}

for (const [index, product] of PRODUCTS.entries()) {
  const images = (await Promise.all(product.media.map(upload))).filter((image) => image !== null);
  documents.push({
    _id: `catalogue-${product.slug}`,
    _type: "catalogueProduct",
    name: product.name,
    slug: { _type: "slug", current: product.slug },
    family: product.family,
    pillar: product.pillar,
    summary: product.summary,
    description: product.description.join("\n\n"),
    images: keyed(images),
    specs: keyed(product.specs, "spec"),
    options: product.options,
    uses: product.uses,
    sectors: product.sectors,
    order: (index + 1) * 10,
  });
}

if (dryRun) {
  for (const document of documents) console.log(`would write ${String(document._id)}`);
  console.log(`${documents.length} documents, ${uploaded.size} photographs (dry run).`);
} else {
  const transaction = client.transaction();
  for (const document of documents) transaction.createOrReplace(document as { _id: string; _type: string });
  await transaction.commit();
  console.log(`${documents.length} documents written, ${uploaded.size} photographs uploaded.`);
}
