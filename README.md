# NYL SERVICES — site vitrine

The public site: one page, six sections, in French. React 18 + Vite 4 + Sass,
Mantine for the contact form, no server of its own - `yarn build` produces a
static `dist/` that is uploaded as-is (see `public/.htaccess`).

## Commands

```bash
yarn            # install
yarn dev        # http://localhost:5173
yarn lint       # eslint, zero warnings tolerated
yarn build      # typecheck, then build into dist/
yarn preview    # serve dist/ locally
```

## Deployment

The build is static: `yarn build` writes `dist/`, which is uploaded as-is. Two
hosts are supported from that same output. The full runbook - prerequisites,
Vercel and Apache steps, environment variables, CORS, the CMS content model,
seeding, backups and troubleshooting - is [`DEPLOYMENT.md`](DEPLOYMENT.md).

**Vercel** - import the repository, leave the framework preset on *Vite* and the
root directory at the repository root. `vercel.json` pins the rest:

- `buildCommand: yarn build`, `outputDirectory: dist`;
- every path rewritten to `/index.html`, because the router owns the URLs (this
  is what `public/.htaccess` does for Apache, and is inert on Vercel);
- `Cache-Control: immutable` for `/assets/*`, whose names are content-hashed.

`packageManager: yarn@4.17.1` in `package.json` is what makes Vercel run Yarn 4
through Corepack; from the `yarn.lock` alone it would pick Yarn 1, which cannot
read a Berry lockfile.

Every `VITE_*` value is inlined **at build time**, so changing one means a new
deployment, not a restart:

| Variable | Required | Default |
| --- | --- | --- |
| `VITE_SANITY_PROJECT_ID` | for the CMS | empty - the site renders `src/content/` |
| `VITE_SANITY_DATASET` | no | `production` |
| `VITE_SANITY_API_VERSION` | no | `2026-03-01` |
| `VITE_API_URL` | no | the production email API |
| `VITE_SITE_URL` | no | `https://nylservices.com` |

The domain must also be added to the project's CORS origins (sanity.io/manage,
Settings then API settings), with credentials off. Sanity only answers origins it
knows, and a refused origin is silent: the sections fall back to the bundled
copy. Add `https://nyl-services-*.vercel.app` too if preview deployments should
read the CMS.

The Studio is deployed on its own, with `yarn deploy` from `studio/`; it lives at
<https://nyl-services.sanity.studio>. Set the `VITE_SANITY_*` variables for the
Production *and* Preview environments: a preview deployment without them serves
the bundled copy, which looks like the CMS being ignored.

**Apache** - upload `dist/` as before; `public/.htaccess` supplies the same
rewrite.

`yarn images:prune` is a local, one-off command: it removes photographs from
`public/`, the very copy the site falls back to when the CMS cannot be reached,
so it must never run as part of a build.

## Content

`Réalisations` and `Catalogue` are edited in a Sanity Studio. Everything else
(hero, services, testimonials, contact) lives in `src/content/`.

- **Without a Sanity project** the site renders `src/content/projects.ts` and
  `src/content/catalogue.ts` directly. That is the default: leave
  `VITE_SANITY_PROJECT_ID` empty and nothing changes for visitors.
- **With one**, the sections read the published dataset at load time, and fall
  back to those same bundled files if the CDN cannot be reached. A CMS outage
  therefore degrades to the previous copy instead of an empty page.
- The same fallback covers a read that **succeeds but returns nothing**: an empty
  section keeps the bundled records rather than blanking the page. Without it a
  seeding mistake - or documents the public read cannot see - turns a populated
  page into an empty grid with no error anywhere. A section is emptied by a code
  change, never by the dataset being empty; an editor who needs to hide one wants
  an explicit switch in the schema.
- Documents must have an `_id` **without a dot**. The dataset's public read ACL is
  `_id in path("*")` and GROQ reads a dot as a path separator, so `project.x` is
  invisible to visitors while the Studio shows it. UUIDs (anything created in the
  Studio) and the seeding script's `project-<slug>` / `catalogue-<slug>` are fine.

Provisioning the project, seeding it with the current copy, inviting editors and
running backups: [`studio/README.md`](studio/README.md).

## Layout

```
src/
  app/          router and providers
  sections/     one file per band of the page
  content/      copy and the bundled fallback for the CMS sections
  lib/          Sanity client, image URLs, content read
  hooks/        reveal-on-scroll, content
  assets/style/ the design system's tokens and every rule that uses them
scripts/        image optimisation and pruning
studio/         the Sanity Studio (separate package, own lockfile)
public/         photographs, logos, .htaccess
```

## Photographs

`public/` holds the optimised derivatives; the originals live in
`../nyl-image-originals`. `yarn images:optimise` regenerates the derivatives and
`yarn images:prune` archives the ones nothing references any more.
