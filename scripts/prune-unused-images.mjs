#!/usr/bin/env node
/**
 * Retire the images in `public/` that nothing in the repository references.
 *
 * Vite copies `public/` verbatim into the build, so a photograph that no longer
 * appears in any markup, stylesheet or content file is still deployed: it costs
 * deploy size (and every clone) without ever being fetched. This sweeps for
 * those files and archives them instead of deleting them - the masters stay on
 * disk, out of the repository, exactly as the optimiser's originals do.
 *
 * Safety, in order of importance:
 *   - a file is only a candidate when its own name appears nowhere in any text
 *     file in the repository. The name is matched on its own, not as a path, so
 *     an over-eager reference anywhere keeps the file;
 *   - the archive copy is written and size-checked before anything is removed,
 *     so an interrupted run cannot lose a file;
 *   - an archived copy is never overwritten, and a re-run finds nothing left to
 *     do, which is what makes this safe to run after every content change.
 *
 * Usage:
 *   node scripts/prune-unused-images.mjs                # archive + remove
 *   node scripts/prune-unused-images.mjs --dry-run      # report, change nothing
 *   node scripts/prune-unused-images.mjs --archive=DIR  # archive somewhere else
 *
 * The archive defaults to a sibling of the repository (`../nyl-image-originals`,
 * the directory the optimiser uses), so nothing here is ever deployed.
 */
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
} from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const archiveArg = args.find((arg) => arg.startsWith("--archive="));
const ARCHIVE = resolve(
  ROOT,
  archiveArg ? archiveArg.slice("--archive=".length) : "../nyl-image-originals"
);

/** Never scanned, never swept: build output, dependencies and the archive. */
const SKIP_DIRS = new Set(["node_modules", "dist", ".git", ".yarn"]);
const TEXT_FILE = /\.(?:tsx?|jsx?|mjs|cjs|scss|sass|css|html|json|xml|txt|md)$/i;
const IMAGE_FILE = /\.(?:jpe?g|png|svg|webp|avif|gif)$/i;

const kb = (bytes) => `${Math.round(bytes / 1024)} kB`;

/** Every text file in the repository, as one lower-cased haystack of names. */
function repositoryText(dir = ROOT) {
  let text = "";

  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const abs = join(dir, entry.name);

    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) text += repositoryText(abs);
    } else if (TEXT_FILE.test(entry.name)) {
      text += readFileSync(abs, "utf8");
    }
  }

  return text.toLowerCase();
}

/** Every image under `public/`, in a stable order, as repository-relative paths. */
function publicImages(dir = join(ROOT, "public")) {
  const found = [];

  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const abs = join(dir, entry.name);

    if (entry.isDirectory()) found.push(...publicImages(abs));
    else if (IMAGE_FILE.test(entry.name)) found.push(relative(ROOT, abs));
  }

  return found.sort();
}

/** The masters keep their path under the archive's `unused-in-public/` tree. */
function archiveAndRemove(abs) {
  const target = join(
    ARCHIVE,
    "unused-in-public",
    relative(join(ROOT, "public"), abs)
  );
  const size = statSync(abs).size;

  if (existsSync(target)) {
    // Already kept: the copy in `public/` is a duplicate, so it can just go.
    rmSync(abs);
    return "already archived";
  }

  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(abs, target);

  // Only remove once the archived bytes are demonstrably all there.
  if (statSync(target).size !== size) {
    throw new Error(`archive copy of ${relative(ROOT, abs)} is incomplete`);
  }

  rmSync(abs);
  return "archived";
}

/**
 * The sweep: a file is retired only when no text file in the repository names
 * it. Names are matched on their own, never as paths, so any kind of reference
 * - markup, stylesheet, content table, even a script - keeps the file.
 */
const haystack = repositoryText();
const kept = [];
const retired = [];

for (const file of publicImages()) {
  const name = file.split("/").pop().toLowerCase();
  const size = statSync(join(ROOT, file)).size;

  (haystack.includes(name) ? kept : retired).push({ file, size });
}

const megabytes = (rows) =>
  (rows.reduce((total, row) => total + row.size, 0) / 1048576).toFixed(2);

console.log(`\nreferenced (kept): ${kept.length}`);
for (const { file, size } of kept) {
  console.log(`  ${file.replace(/^public\//, "").padEnd(30)}${kb(size).padStart(9)}`);
}

console.log(`\nunreferenced (${retired.length}):`);
for (const { file, size } of retired) {
  console.log(`  ${file.replace(/^public\//, "").padEnd(30)}${kb(size).padStart(9)}`);
}

if (!retired.length) {
  console.log("\npublic/ holds nothing unreferenced: no work to do.\n");
  process.exit(0);
}

if (!dryRun) {
  for (const { file } of retired) {
    console.log(`  ${archiveAndRemove(join(ROOT, file))}: ${file}`);
  }
}

console.log(
  `\n${megabytes(retired)} MB of images in public/ that no page requests` +
    (dryRun
      ? "   [dry run: nothing moved]"
      : ` -> archived, and out of the build`)
);
console.log(`archive: ${join(ARCHIVE, "unused-in-public")}\n`);
