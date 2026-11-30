# Studio Sanity — NYL SERVICES

The editing interface for the two content-managed sections of the site
(`Réalisations` and `Catalogue`). It is a package of its own: it has its own
dependencies, its own lockfile and its own deploy, and neither the site's build
nor the Apache host knows it exists.

Hosted at **https://nyl-services.sanity.studio** (Sanity's free Studio hosting,
no server of ours).

The end-to-end runbook, including the site's own deploy and the CORS setup, is
[`../DEPLOYMENT.md`](../DEPLOYMENT.md). This file covers the Studio specifically.

---

## 1. One-time setup

1. Create the project at <https://www.sanity.io/manage> (Free plan is enough).
   Note the **project id** and create a dataset named `production`, **public**.
2. Copy the two environment files and fill in the project id:

   ```bash
   cp studio/.env.example studio/.env          # Studio + seeding
   cp .env.example .env                        # site (repository root)
   ```

   In the root `.env`, set `VITE_SANITY_PROJECT_ID` to the same id. That is the
   only wiring between the two halves.
3. Install and run the Studio:

   ```bash
   cd studio
   yarn install
   yarn dev        # http://localhost:3333, signed in with your Sanity account
   ```
4. Deploy it, so editors do not need this repository:

   ```bash
   yarn deploy     # publishes to https://nyl-services.sanity.studio
   ```

   If the subdomain is taken, change `studioHost` in `sanity.cli.ts` and deploy
   again. Nothing in the site references the Studio's URL.

   `deployment.appId` in the same file is what makes `yarn deploy` update the
   existing application instead of asking for a hostname each time; the Studio
   itself is then reachable at the URL above (signed-in editors only) and in the
   Sanity dashboard under that app id.

## 2. Seed the content

The eight references and six products already shipped in `src/content/` are the
seed. They are imported once, with their photographs, so the Studio starts as an
editable copy of the live page:

```bash
cd studio
# Editor token from https://www.sanity.io/manage -> API -> Tokens
echo 'SANITY_WRITE_TOKEN="sk..."' >> .env
yarn import --dry-run    # lists what would be written; uploads nothing
yarn import              # uploads the photographs, writes the documents
```

- The script is idempotent: `_id`s are `project-<slug>` and `catalogue-<slug>`,
  so a re-run replaces rather than duplicates. A re-run **overwrites** any edit
  made to those documents, so run it once and edit in the Studio afterwards.
- The `_id`s contain no dot on purpose. The dataset's public read ACL is
  `_id in path("*")`, and GROQ reads a dot as a path separator, so a dotted id
  is invisible to visitors: the site stays empty while the Studio shows the
  documents. Anything created in the Studio gets a dotless UUID, which is why
  hand-created documents appear and seeded ones did not.
- Each photograph is uploaded once per run, even when several plates use it.
- After the import, **publish** the documents in the Studio. Imported documents
  are created as published already, so this is only needed after editing.

Once the site shows the CMS content, the photographs in `public/` are no longer
fetched by visitors. `yarn images:prune` in the repository root archives the ones
nothing references any more - run it only after the live check.

## 3. Inviting editors

<https://www.sanity.io/manage> → project → **Members** → *Invite member*. The
Free plan includes 20 seats and two roles: **Administrator** and **Viewer**.
There is no least-privilege "Editor" role below Growth ($15/seat/month), so a
Free-plan writer is an Administrator and can invite others and manage tokens.
Accept that, or upgrade when more than one person needs to write.

## 4. Day-to-day

| Task | How |
| --- | --- |
| Change copy, photo, order | Open the Studio, edit, **Publish** |
| Take a reference off the page | Unpublish it (keeps the document and its copy) |
| Put it back | Publish again |
| Reorder | Edit the **Ordre d'affichage** number (10, 20, 30… leave gaps) |
| Add a reference | Create → fill → set a unique `order` → Publish |

A published change reaches visitors within about a minute: the site reads
through Sanity's CDN (`useCdn: true`), which is what keeps a static page static.
Drafts are never visible to visitors - the site asks for `perspective:
"published"` explicitly.

## 5. Backup (there is no automatic one on Free)

Sanity only keeps automatic backups on Enterprise. Run an export monthly and
keep it somewhere that is not this repository:

```bash
cd studio
mkdir -p exports
yarn sanity datasets export production exports/nyl-$(date +%F).tar.gz
```

Restore into a scratch dataset when you need something back:

```bash
yarn sanity datasets import exports/nyl-2026-10-01.tar.gz --dataset production-restore
```

Keep the imported photographs themselves in `../nyl-image-originals` (the
archive the optimiser and the prune script use): the export references assets by
id, and a deleted asset cannot be restored from a document export.

## 6. What the site expects

Two document types, and the constraints that come from the layout:

- **project** — `image` required, `figures` at most **2** (the strip is drawn for
  two columns), `category` restricted to the three pillars, a unique `order`.
  The photograph is rendered with an empty `alt` on purpose: the card's text
  carries the information.
- **catalogueProduct** — `images` 1 to 3 (one photograph means no carousel
  controls), `alt` **required** on every photograph, `specs` at most 3 rows.

The site falls back to `src/content/` if the dataset cannot be read, so an empty
section means the query itself failed, not a missing document.
