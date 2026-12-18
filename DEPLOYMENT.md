# Déploiement et exploitation

`README.md` résume le projet ; ce fichier est le guide d'exploitation.

## 0. Ce qui est déployé, et où

| Élément | Nature | Où | Comment |
| --- | --- | --- | --- |
| **Site** | HTML statique prégénéré (`build/client/`) | Vercel ou tout hébergement Apache | `yarn build`, puis push git (Vercel) ou envoi des fichiers (Apache) |
| **Studio** | interface d'édition (`studio/`) | hébergement Sanity, <https://nyl-services.sanity.studio> | `yarn deploy` dans `studio/` |
| **Content Lake** | dataset `production` du projet `ppd4tliq` | serveurs Sanity | écrit depuis le Studio |
| **API e-mail** | reçoit les formulaires | Render, `email-api-mjum.onrender.com` | hors de ce dépôt |

**Le site lit Sanity une seule fois, au build.** Chaque page de réalisation et
de produit est prégénérée avec son contenu : un visiteur ne contacte jamais
Sanity. En conséquence :

- **publier dans le Studio ne change pas le site tant qu'on ne relance pas un
  build** (voir §3, *deploy hook*) ;
- si Sanity est vide ou injoignable pendant le build, chaque section retombe
  sur le contenu livré dans `src/content/fr/`. Le build n'échoue pas, mais le
  site affiche alors le contenu du dépôt.

## 1. Prérequis

- **Node ≥ 20.19** pour le site (`.nvmrc`). Le Studio (`sanity@6`) demande
  Node ≥ 22.12 : utiliser `nvm use 22` dans `studio/`.
- **Yarn 4.17.1** via Corepack : `corepack enable`. `yarn -v` doit afficher
  `4.17.1` ; Yarn 1 ne lit pas ces lockfiles.

## 2. Construire le site

```bash
yarn install --immutable
yarn build
```

`yarn build` enchaîne :
1. `react-router typegen` et `tsc` : le build échoue si les types sont faux ;
2. `react-router build` : prérendu de chaque route dans
   `build/client/<chemin>/index.html`, avec un fichier `.data` par page pour
   la navigation côté client ;
3. `scripts/postbuild.mjs` : `404.html`, `sitemap.xml` (toutes les pages
   indexables) et `robots.txt`.

Pour vérifier localement comme en production : `yarn preview`, puis
<http://localhost:4173>. Une URL inconnue doit renvoyer la page 404 avec le
statut 404.

### Variables d'environnement (lues au build uniquement)

| Variable | Défaut | Rôle |
| --- | --- | --- |
| `VITE_SITE_URL` | `https://nylservices.com` | URL canonique, Open Graph, JSON-LD, sitemap. **À régler sur le domaine réel.** |
| `VITE_API_URL` | `https://email-api-mjum.onrender.com` | API des formulaires |
| `VITE_SANITY_PROJECT_ID` | vide | vide = contenu du dépôt seulement ; `ppd4tliq` = lire Sanity |
| `VITE_SANITY_DATASET` | `production` | |
| `VITE_SANITY_API_VERSION` | `2026-03-01` | |

Toute variable `VITE_*` est publique (incluse dans le JavaScript livré). N'y
mettre aucun secret. Les anciennes variables `VITE_EMAIL_HOST/PORT/USER/PASS`
ne sont plus lues : **les supprimer des réglages de l'hébergeur**, et changer
le mot de passe SMTP s'il y a été saisi.

## 3. Vercel

`vercel.json` règle :
- la commande de build et le dossier de sortie `build/client` ;
- les URL sans `.html` ni barre finale ;
- le cache long des fichiers `/assets/*` (noms versionnés) ;
- les en-têtes de sécurité de base.

Il n'y a **pas** de réécriture « tout vers `index.html` » : chaque page existe
réellement, et une URL inconnue reçoit `404.html` avec le statut 404.

1. Importer le dépôt dans Vercel, *Framework preset* : « Other ».
2. Renseigner les variables du tableau ci-dessus (Production et Preview).
3. **Deploy hook** pour Sanity :
   - dans Vercel, *Settings → Git → Deploy Hooks*, créer un hook sur la
     branche de production et copier son URL ;
   - dans <https://www.sanity.io/manage>, projet `ppd4tliq`, *API → Webhooks*,
     créer un webhook :
     - URL : celle du hook Vercel ;
     - dataset : `production` ;
     - déclencheur : création, mise à jour et suppression ;
     - filtre : `_type in ["project", "catalogueProduct"]` ;
     - méthode : POST.

     Chaque publication relance alors un build, en 1 à 2 minutes.

## 4. Apache (cPanel, mutualisé, VPS)

1. `yarn build` sur une machine de développement ou en CI.
2. Envoyer **le contenu** de `build/client/`, `.htaccess` compris, à la racine
   du site.
3. Le `.htaccess` fourni :
   - sert `/page` à partir de `/page/index.html`, sans redirection ;
   - redirige `/page/` vers `/page` ;
   - force le HTTPS ;
   - répond `404.html` avec un vrai statut 404 ;
   - compresse le texte ;
   - met en cache long `/assets/*`.

   Il nécessite `mod_rewrite` et `AllowOverride All`, ce qui est le cas de la
   plupart des hébergements cPanel.

Sans hébergeur capable de lancer un build (mutualisé), une publication Sanity
demande de refaire les étapes 1 et 2. Pour automatiser, utiliser une action
GitHub déclenchée par le webhook Sanity (`repository_dispatch`) qui construit
puis envoie les fichiers par FTP/SSH.

## 5. Sanity : Studio et données

Voir `studio/README.md` pour le détail (connexion, import initial, invitations,
sauvegardes). Les points à retenir :

- **Schémas** (`studio/schemaTypes/`) : ils reflètent les types du site.
  - Réalisation : pôle, secteurs, client, lieu, coordonnées, année, durée,
    résumé, contexte, défi, solution, déroulé, résultats chiffrés, photo
    principale, galerie.
  - Produit : famille, pôle, résumé, description, photos, caractéristiques,
    options, usages, secteurs, fiche PDF.

  Ajouter un pôle ou un secteur se fait à la fois dans
  `studio/schemaTypes/categories.ts` et dans `src/content/types.ts`.
- **Import initial** : `cd studio && yarn import --dry-run`, puis `yarn import`.
  Le contenu du dépôt est copié dans Sanity, avec ses photos. Un nouvel import
  écrase les modifications faites dans le Studio.
- **Une réalisation sans photo** est acceptée. Le champ « Photo attendue »
  décrit la photo à fournir, et le site affiche un emplacement à la place
  d'une image hors sujet.
- **Identifiant d'URL** : ne plus le modifier après la mise en ligne, sinon
  l'ancienne adresse renvoie une 404.

## 6. Formulaires

Le site envoie les formulaires à l'API Render en JSON :
- `/email/contact` : `full_name`, `email`, `phone`, `city`, `message` ;
- `/email/quote` : les mêmes champs, plus `urgency` et des booléens par
  prestation.

Le destinataire, la validation côté serveur et la limitation de débit sont
gérés (ou non) par cette API, dont le code n'est pas dans ce dépôt. Points à
vérifier côté API :

- **CORS** : autoriser le domaine du site.
- **Validation et limitation de débit côté serveur** : le navigateur valide
  et impose 60 s entre deux envois, mais ces protections se contournent.
- **Destinataire** : il devrait être configurable par variable
  d'environnement de l'API.
- **Mise en veille** : une instance Render gratuite s'endort. Le premier envoi
  peut prendre 30 à 60 s ; le formulaire prévient l'utilisateur au bout de
  6 s.
- **Pièces jointes** : non prises en charge. Le formulaire de devis invite à
  envoyer plans et photos par e-mail.

## 7. Contrôles avant mise en ligne

- [ ] `grep -rcE "\[À (COMPLÉTER|CONFIRMER)" src/content src/routes` ne trouve plus rien
      (voir `CONTENU-A-COMPLETER.md`).
- [ ] `VITE_SITE_URL` pointe sur le domaine réel (canonique, sitemap, partage).
- [ ] Un envoi réel de chaque formulaire arrive dans la bonne boîte.
- [ ] Le sitemap `https://<domaine>/sitemap.xml` est déclaré dans Google Search Console.
- [ ] Une URL inconnue renvoie bien le statut 404 sur l'hébergement réel.
