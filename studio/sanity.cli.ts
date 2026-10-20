import { defineCliConfig } from "sanity/cli";

/**
 * CLI configuration: what `sanity deploy` and every `sanity dataset` command
 * point at.
 *
 * `studioHost` is the subdomain under `sanity.studio`. It is unique across all
 * Sanity projects; if `nyl-services` is taken, `sanity deploy` says so - change
 * it here, and nowhere else in the repository, because nothing in the site
 * references the Studio's URL.
 */
export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "",
    dataset: process.env.SANITY_STUDIO_DATASET ?? "production",
  },
  studioHost: "nyl-services",
  deployment: {
    appId: 'kx5n4ajatbs81kxjtky79mpo',
  },
});
