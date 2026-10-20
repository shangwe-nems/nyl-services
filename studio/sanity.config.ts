import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";
import { structure } from "./structure";

/**
 * The Studio the editors use, hosted by Sanity at
 * `https://nyl-services.sanity.studio`.
 *
 * Only `SANITY_STUDIO_*` variables reach this bundle (Vite inlines them at build
 * time), and both of the ones below are public identifiers: the same pair the
 * site carries in its own `VITE_SANITY_*` variables. No token is read here - an
 * editor signs in, and their session authorises the writes.
 *
 * The site is not built from this bundle: it reads the dataset over the public
 * API. Deploying the Studio changes the editing experience only.
 */
export default defineConfig({
  name: "nyl-services",
  title: "NYL SERVICES — Contenu",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "",
  dataset: process.env.SANITY_STUDIO_DATASET ?? "production",
  plugins: [
    structureTool({ structure }),
    // GROQ scratchpad. Worth keeping: it reads with the same published-only
    // perspective the site uses, so it answers "what does a visitor get?".
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
