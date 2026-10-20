#!/usr/bin/env node
/**
 * Seed the dataset from the content that ships in the bundle.
 *
 * `src/content/projects.ts` and `src/content/catalogue.ts` are, by design, both
 * the site's fallback and the source of truth for the first import. This script
 * reads them, uploads the photographs they name, and writes one document per
 * record - so the Studio starts as an editable copy of the page, not as an empty
 * shell, and the site's fallback can never describe a different site.
 *
 * Safe to re-run: every document has a deterministic `_id` (`project-<slug>`,
 * `catalogue-<slug>`) and is written with `createOrReplace`, and every
 * photograph is uploaded at most once per run even when three plates share it.
 * Re-running after an edit overwrites that edit - the script is a seeding tool,
 * not a synchroniser.
 *
 * The `_id` must not contain a dot: the dataset's public read ACL is
 * `_id in path("*")`, so a dotted id (which GROQ reads as a path with two
 * segments) is invisible to anonymous visitors - the site would show nothing
 * while the Studio showed everything. Verified against this project: two
 * identical test documents, only the dotless one was readable without a token.
 *
 * Usage:
 *   yarn import --dry-run     # print the plan, upload nothing, write nothing
 *   yarn import               # upload the photographs and write the documents
 *
 * Requires `SANITY_STUDIO_PROJECT_ID` and, for a real run, `SANITY_WRITE_TOKEN`
 * (an Editor or Administrator token). Both are read from `studio/.env`.
 */
import { createReadStream, existsSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@sanity/client";
import { CATALOGUE } from "../../src/content/catalogue.ts";
import { PROJECTS } from "../../src/content/projects.ts";
import { PROJECT_CATEGORIES } from "../schemaTypes/categories.ts";

const STUDIO_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const REPO_ROOT = resolve(STUDIO_DIR, "..");
const PUBLIC_DIR = join(REPO_ROOT, "public");

const dryRun = process.argv.includes("--dry-run");

const projectId = process.env.SANITY_STUDIO_PROJECT_ID?.trim() ?? "";
const dataset = process.env.SANITY_STUDIO_DATASET?.trim() || "production";
const token = process.env.SANITY_WRITE_TOKEN?.trim() ?? "";

if (projectId === "") {
  console.error(
    "\nSANITY_STUDIO_PROJECT_ID is not set. Copy studio/.env.example to " +
      "studio/.env and fill in the project id.\n"
  );
  process.exit(1);
}

if (!dryRun && token === "") {
  console.error(
    "\nSANITY_WRITE_TOKEN is not set. Create an Editor token at " +
      "https://www.sanity.io/manage, add it to studio/.env, and run again.\n"
  );
  process.exit(1);
}

const client = dryRun
  ? null
  : createClient({
      projectId,
      dataset,
      apiVersion: "2026-03-01",
      token,
      // Writes must go to the primary, never to a CDN node.
      useCdn: false,
    });

/** Public path -> asset id. One upload per file, however many plates use it. */
const assetIds = new Map();

/**
 * Upload one photograph from `public/` and return its asset id.
 *
 * A dry run still resolves the file and its size, so a missing photograph is
 * reported before anything is written; it just does not upload.
 */
async function uploadPhotograph(publicPath) {
  if (assetIds.has(publicPath)) {
    return assetIds.get(publicPath);
  }

  const absolute = join(PUBLIC_DIR, publicPath.replace(/^\//, ""));

  if (!existsSync(absolute)) {
    throw new Error(
      `missing photograph: ${relative(REPO_ROOT, absolute)} (referenced as ${publicPath})`
    );
  }

  const assetId = dryRun
    ? `image-dry-run-${basename(absolute)}`
    : (
        await client.assets.upload("image", createReadStream(absolute), {
          filename: basename(absolute),
        })
      )._id;

  assetIds.set(publicPath, assetId);

  return assetId;
}

/** The image object the schemas expect, pointing at an already uploaded asset. */
const imageValue = (assetId) => ({
  _type: "image",
  asset: { _type: "reference", _ref: assetId },
});

/**
 * The site types every project against the three pillars; a fourth name here
 * would arrive on the page as an untyped category, so the seeding refuses it.
 */
function assertKnownCategory(project) {
  if (!PROJECT_CATEGORIES.includes(project.category)) {
    throw new Error(
      `« ${project.category} » (${project.slug}) is not one of the three ` +
        `pillars in studio/schemaTypes/categories.ts`
    );
  }
}

/** `10, 20, 30…` - the gaps are what let an editor intercalate a record. */
const orderOf = (index) => (index + 1) * 10;

function projectDocument(project, index, assetId) {
  return {
    _id: `project-${project.slug}`,
    _type: "project",
    title: project.title,
    slug: { _type: "slug", current: project.slug },
    category: project.category,
    client: project.client,
    location: project.location,
    year: project.year,
    summary: project.summary,
    image: imageValue(assetId),
    ...(project.figures === undefined
      ? {}
      : {
          figures: project.figures.map((figure, position) => ({
            _key: `figure-${position}`,
            _type: "figure",
            value: figure.value,
            label: figure.label,
          })),
        }),
    featured: project.featured === true,
    order: orderOf(index),
  };
}

/**
 * Array items need a `_key` that is stable for the life of the document, so the
 * key is positional: the same photograph keeps the same key on a re-run, which
 * is what lets the Studio match it instead of replacing the whole array.
 */
async function catalogueDocument(product, index) {
  const images = [];

  for (const [position, image] of product.images.entries()) {
    const assetId = await uploadPhotograph(image.src);

    images.push({
      _key: `image-${position}`,
      _type: "image",
      asset: { _type: "reference", _ref: assetId },
      alt: image.alt,
    });
  }

  return {
    _id: `catalogue-${product.slug}`,
    _type: "catalogueProduct",
    name: product.name,
    slug: { _type: "slug", current: product.slug },
    family: product.family,
    description: product.description,
    images,
    specs: product.specs.map((spec, position) => ({
      _key: `spec-${position}`,
      _type: "spec",
      label: spec.label,
      value: spec.value,
    })),
    order: orderOf(index),
  };
}

const documents = [];

for (const [index, project] of PROJECTS.entries()) {
  assertKnownCategory(project);
  documents.push(projectDocument(project, index, await uploadPhotograph(project.image)));
}

for (const [index, product] of CATALOGUE.entries()) {
  documents.push(await catalogueDocument(product, index));
}

const products = documents.filter((document) => document._type === "catalogueProduct");

console.log(
  dryRun
    ? "\nDRY RUN - nothing is uploaded, nothing is written."
    : `\nWriting to ${projectId}/${dataset}.`
);
console.log(
  `  ${documents.length - products.length} réalisations, ${products.length} produits, ` +
    `${assetIds.size} photographies distinctes\n`
);

for (const document of documents) {
  console.log(`  ${document._id.padEnd(56)}${String(document.order).padStart(4)}`);
}

if (dryRun) {
  console.log("\nRun `yarn import` without --dry-run to write these documents.\n");
  process.exit(0);
}

for (const document of documents) {
  await client.createOrReplace(document);
}

const counts = await client.fetch(`{
  "projects": count(*[_type == "project"]),
  "catalogue": count(*[_type == "catalogueProduct"]),
  "assets": count(*[_type == "sanity.imageAsset"])
}`);

console.log(
  `\nDone. The dataset now holds ${counts.projects} réalisations, ` +
    `${counts.catalogue} produits and ${counts.assets} images.`
);
console.log(
  "Publish a change in the Studio and the site picks it up within a minute.\n"
);
