# Photos réelles à fournir

Le site n'affiche plus aucun emplacement « Photo à fournir ». En attendant les
photos réelles de NYL, chaque emplacement est soit **illustré par une photo libre
de droits** (voir le tableau ci-dessous), soit **retiré de la galerie**. Les
crédits de ces photos sont listés dans `src/content/fr/photo-credits.ts` et
affichés sur la page Mentions légales : **retirer l'entrée de crédit quand on
retire la photo**.

Une réalisation publiée dans Sanity sans photo reprend la photo de son pôle.
Les portraits de l'équipe manquants s'affichent comme une silhouette neutre.

## Illustrations provisoires (à remplacer par des photos réelles)

| Identifiant | Illustration actuelle (`src/assets/photos/`) |
| --- | --- |
| `realisation-axe-routier-avant` | `piste-boueuse-saison-pluies` |
| `realisation-axe-routier-assainissement` | `travaux-chaussee-engins` |
| `realisation-axe-routier-apres` | `route-asphaltee-campagne` |
| `realisation-maintenance-lubumbashi` | `atelier-maintenance-machines` |
| `realisation-maintenance-atelier` | `revision-moteur-atelier` |
| `realisation-maintenance-intervention` | `technicien-reglage-machine` |
| `realisation-chaine-du-froid` | `glaciere-vaccins-enregistreurs` (basse résolution) |
| `realisation-voirie-kinshasa` | `pose-paves-hexagonaux` |
| `realisation-voirie-pavage` | `chantier-pavage-bordures` |
| `realisation-voirie-caniveaux` | `fosse-drainage-ouvrage-beton` |
| `realisation-presse-hydraulique` | `atelier-percage-soudure` (photo d'atelier) |
| `realisation-presse-atelier` | `atelier-soudure-assemblage` (photo d'atelier) |
| `realisation-kasumbalesa-hub` | `parc-camions-attente` |
| `realisation-ligne-agroalimentaire` | `atelier-conditionnement-alimentaire` |
| `realisation-plateforme-quai` | `quai-chargement-entrepot` |
| `produit-container-amenage-exterieur` | `containers-bureaux-empiles` |
| `produit-container-amenage-interieur` | `container-bureau-interieur` |
| `produit-remorque-atelier` | `remorque-plateau` |
| `produit-buses-stock` | `buses-beton-stock` |
| `produit-buses-pose` | `pose-buse-metallique` |

**Retirés faute d'image convenable** (à rajouter dans la galerie quand la photo
existe) : `realisation-chaine-du-froid-stockage`,
`realisation-chaine-du-froid-livraison`, `realisation-presse-modelisation`,
`realisation-ligne-agro-machine`, `produit-rack-atelier`.

## Consignes de prise de vue

- **Format** : paysage (3:2 ou 4:3), **2000 px de large minimum**, JPEG de bonne qualité.
  Le site génère lui-même les versions AVIF/WebP et les tailles adaptées.
- **Portraits** : carré ou 4:5, fond neutre ou atelier, 1000 px minimum.
- Lumière du jour, équipes en EPI. Pas de visage de tiers sans autorisation, pas de
  plaque d'immatriculation ni de document lisible.
- Nommer le fichier avec l'**identifiant** ci-dessous (par exemple `realisation-presse-atelier.jpg`).

## Comment remplacer un emplacement

- **Réalisations et catalogue** : déposer la photo dans le Studio Sanity, sur
  la fiche concernée (champ « Photo principale », « Galerie » ou « Photos »),
  publier, puis relancer le build.
- **Autres pages** :
  1. copier le fichier dans `src/assets/photos/` (ou `src/assets/people/`
     pour un portrait) ;
  2. ajouter son nom au type `PhotoId` dans `src/content/types.ts` ;
  3. remplacer l'illustration provisoire (ou ajouter l'entrée retirée) par
     `photo("nom-du-fichier", "texte alternatif")` dans le fichier de contenu ;
  4. supprimer l'illustration provisoire et son entrée dans `photo-credits.ts`.

## Liste (31 photos)

### Réalisations

| Identifiant | Photo attendue | Pages |
| --- | --- | --- |
| `realisation-axe-routier-avant` | État de l'axe routier provincial avant les travaux (ornières, zones inondées) | étude de cas axe routier |
| `realisation-axe-routier-assainissement` | Pose de buses ou de dalots d'assainissement sur l'axe routier | étude de cas axe routier |
| `realisation-axe-routier-apres` | Tronçon réhabilité et asphalté après réception | étude de cas axe routier |
| `realisation-maintenance-lubumbashi` | Technicien NYL en intervention sur une machine de production, site de Lubumbashi | **photo principale** : réalisations, génie industriel |
| `realisation-maintenance-atelier` | Atelier de maintenance aménagé sur le site du client | étude de cas maintenance |
| `realisation-maintenance-intervention` | Intervention curative (démontage, remplacement de pièce) | étude de cas maintenance |
| `realisation-chaine-du-froid` | Chargement de colis pharmaceutiques isothermes dans un véhicule réfrigéré | **photo principale** : réalisations, supply chain |
| `realisation-chaine-du-froid-stockage` | Chambre froide ou stockage sous température dirigée, avec enregistreur | étude de cas chaîne du froid |
| `realisation-chaine-du-froid-livraison` | Livraison du dernier kilomètre de produits de santé | étude de cas chaîne du froid |
| `realisation-voirie-kinshasa` | Rue pavée avec bordures et caniveaux, quartier de Kinshasa, après travaux | **photo principale** : réalisations, BTP |
| `realisation-voirie-pavage` | Pose de pavés et de bordures par les équipes NYL | étude de cas voirie |
| `realisation-voirie-caniveaux` | Réalisation des caniveaux d'eaux pluviales | étude de cas voirie |
| `realisation-presse-hydraulique` | Presse hydraulique fabriquée par NYL, installée chez le client à Kikwit | **photo principale** : réalisations, génie industriel |
| `realisation-presse-modelisation` | Capture de la modélisation 3D de la presse | étude de cas presse |
| `realisation-presse-atelier` | Presse en cours de fabrication dans l'atelier NYL | étude de cas presse |
| `realisation-kasumbalesa-hub` | Zone de consolidation des marchandises à Kasumbalesa | étude de cas hub |
| `realisation-ligne-agroalimentaire` | Vue d'ensemble de la ligne de transformation installée à Kinshasa | **photo principale** : accueil, réalisations, génie industriel |
| `realisation-ligne-agro-machine` | Gros plan sur une machine de la ligne | étude de cas ligne agroalimentaire |
| `realisation-plateforme-quai` | Quai de chargement de la plateforme logistique de Kinshasa | étude de cas plateforme |

### Catalogue

| Identifiant | Photo attendue | Pages |
| --- | --- | --- |
| `produit-container-amenage-exterieur` | Container aménagé en bureau de chantier, vue extérieure (porte, fenêtre) | **photo principale** : accueil, catalogue, services |
| `produit-container-amenage-interieur` | Intérieur : isolation, éclairage, mobilier | fiche container |
| `produit-rack-atelier` | Lisses et échelles de rack galvanisées dans l'atelier, avant livraison | fiche racks |
| `produit-remorque-atelier` | Remorque ou châssis fabriqué par NYL, vue de profil dans l'atelier | fiche châssis |
| `produit-buses-stock` | Buses en béton coulées par NYL, stockées avant livraison | **photo principale** : catalogue, BTP |
| `produit-buses-pose` | Pose d'une buse sur lit de sable sur un chantier routier | fiche buses |

### Équipe (portraits)

| Identifiant | Portrait attendu |
| --- | --- |
| `equipe-resp-genie-industriel` | Responsable du pôle Génie industriel |
| `equipe-resp-supply-chain` | Responsable du pôle Supply chain & logistique |
| `equipe-resp-btp` | Responsable du pôle BTP & routes |
| `equipe-resp-qhse` | Responsable QHSE |
| `equipe-raf` | Responsable administratif et financier |
| `equipe-commercial` | Responsable commercial |

## Photos d'illustration actuellement utilisées

Ces photos sont **dans le sujet**, mais ce sont pour la plupart des photos de
banque d'images reprises de l'ancien site, pas des photos de NYL. Les
remplacer par des photos réelles renforcera la crédibilité du site.

| Fichier (`src/assets/photos/`) | Utilisation | Origine probable |
| --- | --- | --- |
| `atelier-percage-soudure`, `atelier-soudure-assemblage` | Accueil, génie industriel, image de partage | **Probablement NYL** (à confirmer) |
| `chantier-terrassement-route` | BTP, axe routier | Banque d'images |
| `entrepot-racks-palettes` | Fiche racks | Banque d'images |
| `camion-porte-conteneur`, `conteneurs-empiles` | Supply chain, hub, plateforme | Banque d'images |
| `port-*`, `navire-*`, `terminal-portuaire-vue-aerienne` | Supply chain, secteurs | Banque d'images |
| `aeroport-*`, `avion-fret-decollage` | Équipements aéroportuaires, secteur aéroportuaire | Banque d'images |
| `site-industriel-structure` | Charpentes, industrie | Banque d'images |

**Les droits d'usage de ces photos sont à vérifier.** Une photo de banque
d'images sans licence doit être retirée.

Sources haute définition : les originaux non recadrés sont dans l'historique
git (anciens `src/assets/img/*.jpg`, commit `125ca2c`).
