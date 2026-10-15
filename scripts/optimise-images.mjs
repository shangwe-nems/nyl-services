#!/usr/bin/env node
/**
 * Image optimiser for the photographs served out of `public/`.
 *
 * The site ships raw camera output otherwise: a 6720x3360 master behind a band
 * that is never drawn wider than the viewport. This walks a table of the images
 * the pages actually request, resizes each to the widest it is ever drawn at
 * (the CSS box x2, so nothing looks soft on a retina screen), re-encodes it and
 * writes it back under the same path - so no markup and no stylesheet has to
 * change, and the aspect ratio is preserved, which keeps every `object-fit`
 * crop exactly where it was.
 *
 * Two rules make it safe to run again, which is what makes it useful when new
 * photographs arrive:
 *   - the untouched original is copied into the archive before anything is
 *     overwritten, and an archived original is never overwritten in turn;
 *   - a file that is already no wider than its target and would not shrink by
 *     at least SAVING_THRESHOLD is left alone, so a second run cannot degrade
 *     an image that has already been optimised.
 *
 * Usage:
 *   node scripts/optimise-images.mjs                  # optimise in place
 *   node scripts/optimise-images.mjs --dry-run        # report, change nothing
 *   node scripts/optimise-images.mjs --archive=DIR    # archive somewhere else
 *
 * The archive defaults to a sibling of the repository, so the masters stay on
 * disk without ever being deployed.
 */
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  renameSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const archiveArg = args.find((arg) => arg.startsWith("--archive="));
const ARCHIVE = resolve(
  ROOT,
  archiveArg ? archiveArg.slice("--archive=".length) : "../nyl-image-originals"
);

/** A re-encode has to save at least this much to be worth a generation loss. */
const SAVING_THRESHOLD = 0.2;

/** Photographs sit under scrims and crops; logos are thin strokes on white. */
const PHOTO = 78;
const LOGO = 85;

/**
 * The images the site requests, and the widest each is ever drawn at. Widths
 * come from the stylesheet: a full-bleed hero is the viewport, the project
 * media box is a card, a testimony portrait is 56px, a partner logo 180x92.
 */
const IMAGES = [
  // Hero carousel: one full-bleed photograph per pillar, all three eager.
  { file: "public/welding5.jpg", width: 1600, quality: PHOTO },
  { file: "public/img6.jpg", width: 1600, quality: PHOTO },
  { file: "public/road.jpg", width: 1600, quality: PHOTO },

  // Full-bleed bands and plates behind a gradient scrim.
  { file: "public/welding4.jpg", width: 1600, quality: PHOTO },
  { file: "public/warehouse.jpg", width: 1200, quality: PHOTO },

  // Project cards: the featured pair is drawn two-up on desktop and every card
  // goes full width on a phone, which at 3x is where the 1200 comes from.
  { file: "public/projects/project-1.jpg", width: 1200, quality: PHOTO },
  { file: "public/projects/project-2.jpg", width: 1200, quality: PHOTO },
  { file: "public/projects/project-3.jpg", width: 1200, quality: PHOTO },
  { file: "public/projects/project-4.jpg", width: 1200, quality: PHOTO },
  { file: "public/projects/project-5.jpg", width: 1200, quality: PHOTO },
  { file: "public/projects/project-6.jpg", width: 1200, quality: PHOTO },
  { file: "public/projects/project-7.jpg", width: 1200, quality: PHOTO },
  { file: "public/projects/project-8.jpg", width: 1200, quality: PHOTO },

  // The about pair: a 520x480 box and its 320x320 offset frame.
  { file: "public/photo2.jpg", width: 1200, quality: PHOTO },
  { file: "public/bg4.jpg", width: 700, quality: PHOTO },

  // Team portraits, drawn in a 320px column. Both masters are already smaller
  // than the box a 3x phone draws, so this is a re-encode rather than a resize
  // and `withoutEnlargement` keeps it that way.
  { file: "public/team2.jpg", width: 700, quality: PHOTO },
  { file: "public/boss.jpg", width: 700, quality: PHOTO },

  // Testimony portraits: 56x56 boxes.
  { file: "public/test1.jpg", width: 200, quality: PHOTO },
  { file: "public/test2.jpg", width: 200, quality: PHOTO },
  { file: "public/test3.jpg", width: 200, quality: PHOTO },

  // Partner logos: a 180x92 cell, so the wide wordmarks need 540 at 3x.
  { file: "public/partner1.JPEG", width: 600, quality: LOGO },
  { file: "public/partner1.JPG", width: 600, quality: LOGO },
  { file: "public/partner1.PNG", width: 600, quality: LOGO },
  { file: "public/partner2.JPG", width: 600, quality: LOGO },
  { file: "public/partner2.PNG", width: 600, quality: LOGO },
  { file: "public/partner3.JPG", width: 600, quality: LOGO },
  { file: "public/partner4.JPG", width: 600, quality: LOGO },
  { file: "public/partner5.JPG", width: 600, quality: LOGO },
  { file: "public/partner6.JPG", width: 600, quality: LOGO },
  { file: "public/partner7.JPG", width: 600, quality: LOGO },

  // The two wordmarks and the favicon: PNG, because they carry transparency.
  { file: "public/logo1.png", width: 480, quality: LOGO },
  { file: "public/logo2.png", width: 480, quality: LOGO },
  { file: "public/logo-icon.png", width: 192, quality: LOGO },
];

const kb = (bytes) => `${Math.round(bytes / 1024)} kB`;

/** The archive keeps the masters; nothing here is ever overwritten. */
function archiveOriginal(abs) {
  const target = join(ARCHIVE, relative(ROOT, abs));
  if (existsSync(target)) return false;

  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(abs, target);
  return true;
}

function encode(abs, width, quality) {
  const pipeline = sharp(abs, { failOn: "error" })
    .rotate() // applies, and then drops, any EXIF orientation
    .resize({ width, withoutEnlargement: true });

  return abs.toLowerCase().endsWith(".png")
    ? pipeline.png({ compressionLevel: 9, effort: 10 }).toBuffer()
    : pipeline.jpeg({ quality, mozjpeg: true, progressive: true }).toBuffer();
}

const rows = [];
let before = 0;
let after = 0;

for (const { file, width, quality } of IMAGES) {
  const abs = join(ROOT, file);

  if (!existsSync(abs)) {
    rows.push(`${file.padEnd(30)}MISSING`);
    continue;
  }

  const beforeBytes = statSync(abs).size;
  const meta = await sharp(abs).metadata();
  const buffer = await encode(abs, width, quality);
  const saved = 1 - buffer.length / beforeBytes;

  // No saving worth a generation loss: leave the file exactly as it is. This is
  // what makes a second run a no-op rather than a slow erosion of quality.
  const worthIt = saved >= SAVING_THRESHOLD;
  const size = worthIt ? buffer.length : beforeBytes;

  before += beforeBytes;
  after += size;

  rows.push(
    `${file.replace(/^public\//, "").padEnd(28)}` +
      `${`${meta.width}x${meta.height}`.padEnd(12)}` +
      `-> ${String(width).padStart(4)}px  ` +
      `${kb(beforeBytes).padStart(8)} -> ${
        worthIt ? kb(buffer.length).padStart(8) : "unchanged"
      }  ${worthIt ? `-${Math.round(saved * 100)}%` : "(no worthwhile saving)"}`
  );

  if (dryRun || !worthIt) continue;

  archiveOriginal(abs);

  // Written beside the original and swapped in, so an interrupted run cannot
  // leave a half-written image in `public/`. The buffer goes out verbatim: the
  // bytes measured above are the bytes that land on disk, which is what makes
  // the reported saving the real one.
  const temp = `${abs}.optimising`;
  writeFileSync(temp, buffer);
  renameSync(temp, abs);
}

console.log(`\n${rows.join("\n")}\n`);
console.log(
  `${(before / 1048576).toFixed(2)} MB -> ${(after / 1048576).toFixed(2)} MB ` +
    `(${Math.round((1 - after / before) * 100)}% lighter)`
);
console.log(
  `archive: ${ARCHIVE}${dryRun ? "   [dry run: nothing written]" : ""}\n`
);
