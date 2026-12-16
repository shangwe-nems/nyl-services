# NYL SERVICES — site vitrine

Site multipage de NYL SERVICES SARL (génie industriel, supply chain &
logistique, BTP & routes, RDC). Chaque page est **prégénérée en HTML statique**
au build : contenu, balises meta et JSON-LD sont lisibles sans JavaScript.
React prend ensuite le relais (hydratation) pour la navigation, les filtres et
les formulaires.

| | |
| --- | --- |
| Framework | React 19 + React Router 7 (mode framework, `ssr: false` + `prerender`) |
| Styles | Tailwind CSS v4 : jetons dans `src/styles/app.css` (`@theme`) |
| Polices | Inter (texte) et Archivo (titres), auto-hébergées (`@fontsource-variable`) |
| Images | `vite-imagetools` : AVIF / WebP / JPEG, plusieurs tailles, `<picture>` |
| Contenu | fichiers TypeScript typés (`src/content`), MDX pour les actualités, Sanity (réalisations, catalogue) lu au build |
| Formulaires | React Hook Form + Zod → API e-mail existante (Render) |
| Qualité | TypeScript strict, ESLint 9, Prettier |

## Démarrer

Prérequis : **Node ≥ 20.19** (voir `.nvmrc`) et Yarn 4 via Corepack.

```bash
nvm use                 # Node 20.19
corepack enable
yarn install
cp .env.example .env    # facultatif : tout a une valeur par défaut
yarn dev                # http://localhost:5173
```

| Commande | Effet |
| --- | --- |
| `yarn dev` | serveur de développement |
| `yarn build` | types + prérendu de toutes les pages dans `build/client/`, puis `404.html`, `sitemap.xml`, `robots.txt` |
| `yarn preview` | sert `build/client/` comme en production (vraies 404, compression) sur http://localhost:4173 |
| `yarn typecheck` / `yarn lint` / `yarn format` | contrôles |

## Organisation

```
src/
  root.tsx              mise en page commune, JSON-LD Organization/LocalBusiness
  routes.ts             table des routes
  routes/*.tsx          une page par fichier (meta, loader, composant)
  components/
    layout/             en-tête (méga-menus, menu mobile), pied de page, WhatsApp, fil d'Ariane
    sections/           blocs de page réutilisables (hero, cartes, chiffres, FAQ, filtres…)
    forms/              champs, formulaire de contact, devis en 4 étapes
    ui/                 bouton, icône, média (photo ou emplacement), Tx (surligne les marqueurs)
  content/
    types.ts            types de tout le contenu
    fr/*.ts             textes et données (pôles, secteurs, réalisations, catalogue, entreprise, pages)
    news/*.mdx          actualités
    repository.ts       lecture Sanity au build, avec repli sur fr/*.ts
    paths.ts            liste des pages de détail à prégénérer
  lib/                  SEO, formulaires, typographie française, images
  i18n/                 libellés d'interface (fr.ts) et t()
  styles/app.css        jetons de design et composants CSS
scripts/                postbuild (404, sitemap, robots) et serveur de prévisualisation
studio/                 Sanity Studio (voir studio/README.md)
```

## Ajouter du contenu

Tout texte passe par `typo()` : apostrophes typographiques, espaces insécables
avant `: ; ! ?`. On écrit donc normalement (`l'atelier`, `Délai : 3 mois`).

**Une réalisation ou un produit** : dans le Studio Sanity (recommandé), puis
relancer le build. Sans Sanity, ajouter une entrée à
`src/content/fr/projects.ts` ou `catalogue.ts` : la page de détail, la carte,
les filtres et le sitemap suivent automatiquement.

**Une actualité** : créer `src/content/news/mon-article.mdx` :

```mdx
---
title: "Titre de l'article"
date: "2027-01-15"            # entre guillemets : chaîne AAAA-MM-JJ
category: "Entreprise"        # Chantier | Livraison | Partenariat | Entreprise
summary: "Une ou deux phrases pour la carte et la meta description."
photo: "atelier-soudure-assemblage"   # un fichier de src/assets/photos (facultatif)
alt: "Description de la photo"
---

Texte en Markdown…
```

**Une photo** : voir [`PHOTOS-A-FOURNIR.md`](PHOTOS-A-FOURNIR.md). Les photos
manquantes sont des emplacements décrits ; aucune photo hors sujet n'est utilisée.

**Une langue** : les libellés d'interface sont dans `src/i18n/fr.ts` (un
`en.ts` de même forme est vérifié par TypeScript). Les contenus sont rangés
par langue dans `src/content/fr/`. Il reste à ajouter un segment de langue
aux routes.

## Contenu manquant

Rien n'est inventé. Dans les sources, chaque information manquante porte un
marqueur `[À COMPLÉTER : …]` ou `[À CONFIRMER]`, recensé dans
[`CONTENU-A-COMPLETER.md`](CONTENU-A-COMPLETER.md). Le site ne les affiche
jamais : `typoDeep` (`src/lib/typo.ts`) retire le marqueur d'une phrase et
masque un champ, une carte ou une section qui n'avait qu'un marqueur.

## Formulaires

Contact et devis envoient en JSON à l'API e-mail existante
(`VITE_API_URL`, par défaut `https://email-api-mjum.onrender.com`,
routes `/email/contact` et `/email/quote`). Côté navigateur :
- validation Zod ;
- champ piège anti-robot ;
- délai de 60 s entre deux envois ;
- message si le serveur (en veille sur Render) tarde à répondre ;
- saisie conservée en cas d'échec.

**Limites, car le code de l'API n'est pas dans ce dépôt** :
- la validation et la limitation de débit côté serveur, le destinataire
  (configuré dans l'API) et les pièces jointes relèvent de l'API ;
- le formulaire de devis invite donc à envoyer les plans et photos par e-mail.

## Déploiement

Le résultat de `yarn build` (`build/client/`) est un site statique. Il se
déploie sur Vercel (`vercel.json`) ou sur un hébergement Apache
(`public/.htaccess`). Les détails, la reconstruction après une publication
Sanity et les variables d'environnement sont dans
[`DEPLOYMENT.md`](DEPLOYMENT.md).
