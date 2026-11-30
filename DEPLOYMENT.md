# Deployment and CMS operations

How the site is published, and how the Sanity CMS behind its two editable
sections is set up and kept running. `README.md` is the summary; this file is the
runbook.

---

## 0. What is deployed where

Three things, two deploys:

| Piece | What it is | Where it runs | Deployed with |
| --- | --- | --- | --- |
| **Site** | static `dist/` from `yarn build` | Vercel, or any Apache host | `yarn build` + upload / git push |
| **Studio** | the editing UI in `studio/` | Sanity's Studio hosting, <https://nyl-services.sanity.studio> | `yarn deploy` from `studio/` |
| **Content Lake** | dataset `production` of project `ppd4tliq` | Sanity's servers, no deploy | documents are written from the Studio |

Two connections, in opposite directions, and they never cross:

- **Build time** - the site bakes `VITE_SANITY_PROJECT_ID` into the bundle. That
  id and the dataset name are the *only* wiring between the two halves.
- **Run time** - a visitor's browser asks the Content Lake's CDN for the
  published `project` and `catalogueProduct` documents and replaces what shipped
  in `src/content/`. No server of ours is involved, and no token is sent.

Consequences worth remembering before debugging anything:

- Deploying the **Studio** changes the editing experience only. The site is
  untouched.
- Deploying the **site** is the only way to change which dataset it reads (env
  vars are inlined at build time), but *not* needed when an editor publishes
  copy.
- If the dataset cannot be read, the page still renders the bundled copy in
  `src/content/`. That fallback is a feature, and it is also why a
  misconfiguration looks like "the CMS is being ignored" rather than an error.

## 1. Prerequisites

- **Node 22.12 or newer.** `@sanity/client` v8 declares `engines.node >= 22.12`;
  the Studio's own `sanity@6` package needs the same. Node 24 is what this
  repository is developed on.
- **Yarn 4.17.1**, activated through Corepack. `packageManager` in both
  `package.json` files pins it:

  ```bash
  corepack enable
  corepack prepare yarn@4.17.1 --activate
  node -v   # v22.12 or newer
  yarn -v   # 4.17.1
  ```

  Yarn 1 cannot read these lockfiles; if `yarn -v` says `1.x`, Corepack is not
  active.
- A **Sanity account** with access to project `ppd4tliq`
  (<https://www.sanity.io/manage>) - needed to run the Studio, seed content or
  deploy it. Not needed to build or deploy the site.
- A **host**: a Vercel account, or FTP/SSH access to the Apache host, for the
  site.

## 2. Deploying the site

### 2.1 Build

```bash
yarn install        # frozen lockfile is fine on CI
yarn lint           # eslint, zero warnings tolerated
yarn build          # tsc, then vite build -> dist/
```

`dist/` is the whole artefact: `index.html`, the content-hashed JS and CSS
bundles, and the photographs, logos and static files copied from `public/`
(including `.htaccess`). Nothing else is uploaded.

Two things must never become part of the build:

- `yarn images:prune` - it deletes photographs from `public/`, which is the very
  copy the site falls back to. It is a deliberate, local, one-off command.
- `studio/` - it is a separate package with its own lockfile and its own deploy.
  Vercel's root directory therefore stays at the repository root.

Check the build before shipping it:

```bash
yarn preview                         # http://localhost:4173
grep -l 'ppd4tliq' dist/assets/*.js  # prints the bundle holding the project id
```

The second command prints a filename when the project id really is in the
bundle; no output means the variable was empty at build time and the page will
serve the bundled content. Substitute your own id if it is not `ppd4tliq`.

### 2.2 Environment variables (build time only)

Every `VITE_*` value is **inlined into the bundle** - it is public, readable in
DevTools, and changing one means a new deployment, never a restart. Never put a
secret behind a `VITE_` prefix.

| Variable | Required | Default | Effect |
| --- | --- | --- | --- |
| `VITE_SANITY_PROJECT_ID` | for the CMS | empty | empty = render `src/content/` and never call Sanity |
| `VITE_SANITY_DATASET` | no | `production` | dataset to read |
| `VITE_SANITY_API_VERSION` | no | `2026-03-01` | pinned Content Lake API version |
| `VITE_SITE_URL` | no | `https://nylservices.com` | origin used in canonical/SEO tags |
| `VITE_API_URL` | no | the production email API | base URL of the contact/quote API |

`.env.example` at the repository root is the template:

```bash
cp .env.example .env    # .env is gitignored
```

Locally you can leave `VITE_SANITY_PROJECT_ID` empty and the site renders the
bundled copy - useful when working on layout. To see the CMS locally, set it to
`ppd4tliq` and add `http://localhost:5173` to the project's CORS origins
(section 3.3).

### 2.3 Vercel

1. **Add the repository** (*Add New → Project*), root directory **the repository
   root** (not `studio/`), framework preset **Vite**.
2. `vercel.json` already pins the rest, so no dashboard override is needed:
   - `buildCommand: yarn build`, `outputDirectory: dist`;
   - every path rewritten to `/index.html`, because the router owns the URLs
     (this is what `public/.htaccess` does for Apache);
   - `Cache-Control: public, max-age=31536000, immutable` on `/assets/*`, whose
     names are content-hashed, so a new build never serves a stale file.
3. **Node version**: set the project's Node.js version to **22.x** (Settings →
   General). 22.12 is the floor; a lower major fails at install time because of
   `@sanity/client`'s engine constraint.
4. **Environment variables** (Settings → Environment Variables). Set them for
   **Production *and* Preview**; a preview deployment without
   `VITE_SANITY_PROJECT_ID` silently serves the bundled copy.
5. **Deploy**, then attach the domain (`nylservices.com`, plus `www` if used).
6. After any env change, **redeploy** - the values live inside the old bundle.

Yarn 4 comes from `packageManager: yarn@4.17.1` plus Corepack on Vercel's side;
from `yarn.lock` alone Vercel would pick Yarn 1 and fail on a Berry lockfile.

### 2.4 Apache (cPanel, shared hosting, a VPS)

1. `yarn build` locally (or on CI) and upload the **contents** of `dist/` into
   the document root - not the `dist` folder itself.
2. Make sure **`.htaccess` is uploaded**. FTP clients and file managers hide
   dotfiles by default; without it, deep links and refreshes return 404 because
   there is no `index.html` at that path.
3. The host needs `mod_rewrite` enabled and `AllowOverride All` (or at least
   `FileInfo`) for the rewrite in `public/.htaccess` to apply. The rewrite sends
   anything that is not a real file or directory to `/index.html`.
4. Serve over HTTPS. The Sanity reads, the Google Fonts request and the forms all
   assume TLS; mixed content is blocked by browsers.
5. Keep `/assets/*` cacheable (`mod_expires` / `Cache-Control: immutable`) - the
   filenames are hashed, so long cache lifetimes are safe there.
6. **Subdirectory installs are not supported as-is.** `vite.config.ts` has no
   `base`, so assets resolve from `/`. Serving from `https://example.com/site/`
   requires setting `base: "/site/"` and rebuilding - a code change, not a
   hosting setting.

### 2.5 Verify a deployment

In order, each step isolates one layer:

1. **The bundle is the new one**: `grep -l 'ppd4tliq' dist/assets/*.js` locally,
   and in the deployed site's DevTools → Sources the same id is visible.
2. **The read is allowed**: DevTools → Network, filter `apicdn.sanity.io`. The
   query must be `200` and carry `access-control-allow-origin` for the site's own
   origin. A `403` means CORS (section 3.3), not a broken query.
3. **The content arrived**: the "Réalisations" grid and the "Catalogue" plates
   match what the Studio shows as *published*. Unpublish one document to prove
   the page follows the dataset, then publish it again.
4. **The fallback still works**: block `*.apicdn.sanity.io` in DevTools and
   reload. The page must still render, with the copy from `src/content/`.

## 3. Configuring the Sanity CMS

### 3.1 Create the project and dataset

<https://www.sanity.io/manage> → *Create project* (the Free plan is enough).

- Note the **project id** (this one is `ppd4tliq`).
- Create a dataset named **`production`**, **public**.

Public means *anonymous reads*: the site only ever asks for published documents,
so it needs no token at all. Writes always carry a signed-in editor's session (in
the Studio) or the one-off seeding token.

The dataset's read ACL is `_id in path("*")`. That has one sharp edge: GROQ
treats a dot as a path separator, so a document whose `_id` contains a dot is
**invisible to visitors while the Studio still shows it**. Studio-created
documents get dotless UUIDs and the seeding script uses `project-<slug>` /
`catalogue-<slug>`, so this only bites hand-written ids.

### 3.2 Wire the two halves

Two variable files, five values, and exactly one of them connects the site to the
dataset:

```bash
cp studio/.env.example studio/.env   # Studio + seeding (gitignored)
cp .env.example .env                 # site, repository root (gitignored)
```

| File | Variable | Public? | Used by |
| --- | --- | --- | --- |
| `studio/.env` | `SANITY_STUDIO_PROJECT_ID` | yes | `sanity dev`, `sanity deploy`, `yarn import` |
| `studio/.env` | `SANITY_STUDIO_DATASET` | yes | same |
| `studio/.env` | `SANITY_WRITE_TOKEN` | **no** | `yarn import` only |
| `.env` | `VITE_SANITY_PROJECT_ID` | yes | the site build |
| `.env` | `VITE_SANITY_DATASET` | yes | the site build |

`VITE_SANITY_PROJECT_ID` must equal `SANITY_STUDIO_PROJECT_ID`. Keep them in step
by hand - that single id is the whole wiring.

Two rules that are easy to break and expensive to fix:

- **Never prefix the token with `SANITY_STUDIO_`.** Every `SANITY_STUDIO_*`
  variable is inlined into the Studio bundle, which every editor can download.
  The token is read by the seeding script from plain `SANITY_WRITE_TOKEN`.
- **Never prefix a secret with `VITE_`.** Those are inlined into the public
  bundle for every visitor.

### 3.3 CORS origins

Sanity answers only the browser origins the project lists. A refused origin is
*silent*: the request fails, the site keeps the bundled copy, and nothing on the
page looks broken. This is the most common "the CMS is ignored" cause.

<https://www.sanity.io/manage> → project → **Settings → API settings → CORS
origins**.

| Origin | Credentials | Why |
| --- | --- | --- |
| `https://nylservices.com` | off | the production site (**apex, no hyphen**) |
| `https://www.nylservices.com` | off | only if that host is actually served |
| `http://localhost:5173` | off | `yarn dev` |
| `http://localhost:3333` | **on** | `sanity dev` - the Studio signs in from here |
| `https://nyl-services-*.vercel.app` | off | preview deployments, if they should read the CMS |

Rules that decide whether an entry matches:

- Scheme, host and port must match **exactly**. `http://localhost:5173` does not
  cover `http://127.0.0.1:5173`, and `https://nylservices.com` does not cover
  `https://www.nylservices.com`.
- No path, no trailing slash: an origin is `scheme://host[:port]`.
- Credentials stay **off** for the site: it sends no cookies, and turning them on
  forbids the `*` wildcard.
- Wildcards are allowed for subdomains only (`https://*.vercel.app`), never for a
  whole origin in a credentialed setup.

Verify from a terminal - this prints the header the browser needs:

```bash
curl -s -D - -o /dev/null \
  -H 'Origin: https://nylservices.com' \
  'https://ppd4tliq.apicdn.sanity.io/v2026-03-01/data/query/production?query=count(*%5B%5D)' \
  | grep -i 'HTTP/\|access-control-allow-origin'
```

`200` plus `access-control-allow-origin: https://nylservices.com` is a working
setup. `403` with no such header means the origin is missing; add it and retry -
no site redeploy is needed, CORS is checked per request.

> **Use the apex, without a hyphen.** The production site is
> `https://nylservices.com`. `https://nyl-services.com` does not resolve, so
> listing it grants nothing - it reads like coverage while the real origin stays
> refused.

### 3.4 Content model

Two documents and two objects, defined in `studio/schemaTypes/`. The constraints
below are not stylistic: each one is the shape the layout was drawn for.

**`project`** - one client reference (a card in "Réalisations"):

| Field | Type | Rule | Why |
| --- | --- | --- | --- |
| `title` | string | required, ≤ 90 | card heading |
| `slug` | slug | required, from `title` | render key, keep stable after launch |
| `category` | string, radio | required, one of the 3 pillars | drives the filter chips |
| `client` | string | required, ≤ 60 | sector, never a client name |
| `location` | string | required, ≤ 60 | card meta |
| `year` | string | required, `^\d{4}$` | badge on the photograph |
| `summary` | text | required, ≤ 320 | card body |
| `image` | image (hotspot) | **required** | frame is 260px high (380px featured) |
| `figures` | array of `figure` | max **2** | two-column strip, `flex: 1` each |
| `featured` | boolean | default `false` | draws the card large, above the filters |
| `order` | number | required, integer ≥ 0, default 100 | `order asc` |

The photograph is rendered with an empty `alt` on purpose: the card's text
already carries the information, and a repeated `alt` would make a screen reader
announce it twice.

**`catalogueProduct`** - one plate in the "Catalogue":

| Field | Type | Rule | Why |
| --- | --- | --- | --- |
| `name` | string | required, ≤ 60 | plate title |
| `slug` | slug | required, from `name` | render key |
| `family` | string | required, ≤ 40 | printed beside the plate number |
| `description` | text | required, ≤ 400 | two or three lines |
| `images` | array of image | **1 to 3**, `alt` **required** (≤ 160) | one = no carousel, 2-3 = carousel |
| `specs` | array of `spec` | **1 to 3** | the grid is drawn for three rows |
| `order` | number | required, integer ≥ 0, default 100 | `order asc`, also the printed plate number |

`alt` is required here, unlike on a project: on the catalogue the photograph is
the product's only description.

**Objects**: `figure` (`value` ≤ 12, `label` ≤ 40) and `spec` (`label` ≤ 30,
`value` ≤ 30). They only exist inside a document, but naming them keeps the
Studio's array buttons labelled ("Ajouter un chiffre clé").

**Ordering**: both types declare an `orderAsc` ordering and the site's query sorts
by it, so the Studio list and the page always agree. Use gaps (`10, 20, 30…`) so a
record can be intercalated later, and keep numbers unique - a tie is resolved
arbitrarily.

**Categories**: `PROJECT_CATEGORIES` lives in `studio/schemaTypes/categories.ts`
and is mirrored in `src/content/projects.ts`. The site is typed against the
mirror and the seeding script refuses a category it does not know. A fourth
pillar is a deliberate change in both files, plus the section's copy if it names
them.

**What the site reads** (`src/lib/content.ts`): published documents only, two
filters that keep a half-finished record off the page
(`defined(slug.current)`, `defined(image.asset)` for projects), `order asc`, and
`images[defined(asset)]` for plates. A plate with no usable photograph, or a
project with no image, is skipped rather than rendered as an empty frame.

### 3.5 Run the Studio locally

```bash
cd studio
yarn install
yarn dev        # http://localhost:3333, sign in with your Sanity account
```

The interface is French and has two lists, **Réalisations** and **Catalogue**
(`studio/structure.ts`), each already sorted the way the page sorts. The GROQ
scratchpad (**Vision**) reads with the same published-only perspective the site
uses, so it answers "what does a visitor get?".

```bash
yarn typecheck  # tsc --noEmit - run before deploying a schema change
```

### 3.6 Deploy the Studio

```bash
cd studio
yarn typecheck
yarn deploy     # publishes to https://nyl-services.sanity.studio
```

- `studioHost: "nyl-services"` in `sanity.cli.ts` is the subdomain under
  `sanity.studio`, unique across all Sanity projects. If it is taken,
  `yarn deploy` says so - change it there and nowhere else, because nothing in
  the site references the Studio's URL.
- `deployment.appId` in the same file makes `yarn deploy` update the existing
  application instead of asking for a hostname every time. Keep it.
- **The schema travels with the Studio bundle.** Deploy the Studio after every
  schema change (`schemaTypes/`, `structure.ts`, `sanity.config.ts`). Publishing a
  document never requires a Studio deploy, and a Studio deploy never affects the
  site.
- Editors never need this repository: the URL plus an invitation is enough.

### 3.7 Seed the dataset

`src/content/projects.ts` and `src/content/catalogue.ts` are both the site's
fallback and the source of the first import, so the Studio starts as an editable
copy of the live page rather than an empty shell.

```bash
cd studio
# Editor (or Administrator) token: sanity.io/manage -> project -> API -> Tokens
echo 'SANITY_WRITE_TOKEN="sk..."' >> .env
yarn import --dry-run    # prints the plan; uploads and writes nothing
yarn import              # uploads the photographs, writes the documents
```

- The script is **idempotent**: every document has a deterministic `_id`
  (`project-<slug>`, `catalogue-<slug>`) written with `createOrReplace`, and a
  photograph is uploaded at most once per run even when several plates use it.
- A re-run **overwrites** edits made to those documents. It is a seeding tool,
  not a synchroniser - run it once, then edit in the Studio.
- It **refuses** a project whose `category` is not one of the three pillars, and
  stops with the missing path when a photograph named in `src/content/` is absent
  from `public/`.
- Documents are written as published, so no publish step is needed after the
  first import. After later edits in the Studio, publishing is what makes a change
  live.
- Once the site shows the CMS content, visitors no longer fetch the photographs
  in `public/`. `yarn images:prune` (repository root) archives the unreferenced
  ones - run it only after that live check, never as part of a build.

### 3.8 Editors and roles

<https://www.sanity.io/manage> → project → **Members** → *Invite member*.

The Free plan includes 20 seats and two roles: **Administrator** and **Viewer**.
There is no least-privilege "Editor" role below Growth, so a Free-plan writer is
an Administrator and can invite others and manage tokens. Accept that, or upgrade
when more than one person needs to write.

### 3.9 Backups

Automatic backups are Enterprise-only, so exports are the backup:

```bash
cd studio
mkdir -p exports                                   # gitignored
yarn sanity datasets export production exports/nyl-$(date +%F).tar.gz
```

Restore into a scratch dataset, never over `production` directly:

```bash
yarn sanity datasets import exports/nyl-2026-10-01.tar.gz --dataset production-restore
```

A document export references assets by id, so keep the photographs themselves in
`../nyl-image-originals` (the archive the optimiser and the prune script use) - a
deleted asset cannot be restored from an export.

### 3.10 Day-to-day

| Task | How |
| --- | --- |
| Change copy, photo, order | Studio → edit → **Publish** |
| Take a reference off the page | Unpublish it (keeps the document and its copy) |
| Put it back | Publish again |
| Reorder | Edit **Ordre d'affichage** (10, 20, 30… leave gaps) |
| Add a reference | Create → fill → unique `order` → Publish |
| Add a catalogue plate | Create → 1-3 photos with `alt` → 1-3 specs → unique `order` → Publish |

A published change reaches visitors within about a minute: the site reads through
Sanity's CDN (`useCdn: true`), which is what keeps a static page static. Drafts
are never visible - the client asks for `perspective: "published"` explicitly.
If a change must be immediate, `useCdn: false` in `src/lib/sanity.ts` is the
lever, at the cost of an uncached read per visit.

Because a *successful but empty* read keeps the bundled copy per section, an empty
grid means the query failed (CORS, dataset, project id) - not that the dataset is
empty. A section is emptied by a code change, never by an accident in the
Content Lake.

## 4. Troubleshooting

Start at the top of section 2.5; most failures are one of the rows below.

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Production shows the bundled copy although the Studio has published documents | the site's origin is not in CORS, or is spelled differently | run the `curl` in 3.3; add the **exact** origin |
| Network shows `403` from `apicdn.sanity.io`, no `access-control-allow-origin` | same as above | add the origin; no redeploy needed |
| The project id is absent from the deployed bundle | `VITE_SANITY_PROJECT_ID` unset for that Vercel environment, or set after the last build | set it for Production **and** Preview, then redeploy |
| Studio shows a document, visitors do not | the document is a draft (never published), or its `_id` contains a dot | Publish it; recreate a dotted id with a dotless one |
| A published edit is not visible yet | Sanity's CDN, up to about a minute | wait, hard-reload; confirm in Vision; `useCdn: false` if it must be instant |
| A section is empty on the page | it cannot be, by design - an empty or failed read keeps the bundled copy | look for a code change that removed the records |
| Two plates with the same content | one seeded (`catalogue-…`), one created by hand (UUID), same slug | delete or unpublish one |
| `yarn import` stops: `SANITY_WRITE_TOKEN is not set` | no token in `studio/.env` | create an Editor token and add it |
| `yarn import` stops: `missing photograph` | a file named in `src/content/` is not in `public/` | restore it, or run `yarn images:optimise` |
| `yarn import` stops: “… is not one of the three pillars” | the category is not in `categories.ts` | use an existing pillar, or add it in both lists deliberately |
| `yarn deploy` asks for a hostname each time | `deployment.appId` missing from `sanity.cli.ts` | restore it |
| `yarn deploy` says the host is taken | `studioHost` collides with another project | change `studioHost`, deploy again |
| Studio shows “Configuration error: projectId” | `studio/.env` missing or empty | copy `studio/.env.example`, fill the id |
| Deep links 404 on Apache | `.htaccess` not uploaded, or `mod_rewrite`/`AllowOverride` off | upload the dotfile, enable both |
| Vercel build fails reading `yarn.lock` | Yarn 1 picked up: `packageManager` ignored because the Node version is too old | set Node 22.x, redeploy |

## 5. Security checklist

- **No token in the site.** Writes only happen from the Studio (an editor's
  session) or from the seeding script, whose token stays in `studio/.env`. Before
  shipping, confirm nothing leaked in:
  `grep -rE 'sk[A-Za-z0-9]{40,}' dist/ || echo clean`.
- **`VITE_*` and `SANITY_STUDIO_*` are public.** They are inlined into bundles
  that anyone can download. Secrets belong in plain names read by Node, or in
  Vercel's encrypted environment variables when the build needs them - and the
  site build needs none.
- **`.env` files are gitignored** (`.env`, `.env.*`, with `.env.example`
  exempted). `.env.example` files must contain placeholders only.
- **Rotate any token that has been committed.** Git history keeps it even after
  the file is cleaned, so the reaction to an exposed token is *revoke it in
  sanity.io/manage → API → Tokens*, not "delete the line". The same applies when
  someone with a token leaves.
- **Public dataset read is intentional.** It exposes published marketing copy and
  photographs, nothing else. Do not add private fields to these two document
  types.
- **Studio access is managed by Sanity**, not by the site: no login, no session,
  no API surface is served from `nylservices.com`.

## 6. What needs a redeploy

| Change | Site rebuild? | Studio deploy? |
| --- | --- | --- |
| Copy, photograph, order, publish/unpublish | no | no |
| New document | no | no |
| New field, validation or ordering | only if the site must render it | yes |
| New category (pillar) | yes, the union is typed | yes |
| `VITE_*` value, including the project id | yes | no |
| `studioHost`, Studio plugins, `structure.ts` | no | yes |
| Route table, `index.html`, sitemap | yes | no |

## 7. Where everything lives

```
.env.example              site variables (template)
vercel.json               Vercel build, rewrites, asset caching
public/.htaccess          the same rewrites for Apache
src/lib/sanity.ts         the public client: CDN on, published-only
src/lib/content.ts        the query, the fallback, the shapes
src/content/              bundled copy - the fallback and the seed
studio/README.md          the Studio in its own words
studio/sanity.config.ts   project id, dataset, plugins, schema
studio/sanity.cli.ts      studioHost and appId for `yarn deploy`
studio/structure.ts       the two lists editors see
studio/schemaTypes/       the content model
studio/scripts/           the one-off seeding script
```
