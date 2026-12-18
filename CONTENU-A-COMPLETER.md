# Contenu à compléter ou à confirmer

Le site n'invente aucun fait vérifiable. Dans les fichiers sources, une
information manquante est signalée par un marqueur `[À COMPLÉTER : …]` ou
`[À CONFIRMER]`. **Ces marqueurs ne s'affichent jamais sur le site.** Le build
les retire automatiquement :
- **marqueur en fin de phrase** : il est supprimé, et la phrase reste ;
- **champ qui n'est qu'un marqueur** (durée, chiffre de résultat, nom, ville…) :
  il est masqué, avec sa ligne, sa carte ou sa section ;
- **`[À CONFIRMER]`** : seul le marqueur disparaît. L'information, reprise de
  l'ancien site ou du dépôt, **s'affiche** (par exemple « 12 machines »,
  « 18 000 m² », « Galvanisation »). À vérifier en priorité.

Cette liste recense donc ce qui manque sur le site. Pour remplir un point :
remplacer le marqueur par l'information validée, dans le fichier indiqué (ou
dans le Studio Sanity pour les réalisations et le catalogue), puis relancer
`yarn build`. L'information apparaît alors à sa place.

Avant la mise en ligne, cette commande doit afficher 0 :

```bash
grep -rcE "\[À (COMPLÉTER|CONFIRMER)" src/content src/routes | awk -F: '{s+=$2} END {print s}'
```

Les photos à fournir sont listées à part, dans [`PHOTOS-A-FOURNIR.md`](PHOTOS-A-FOURNIR.md).

---

## 1. Chiffres clés et identité — `src/content/fr/site.ts`

| Élément | Valeur actuelle | Action |
| --- | --- | --- |
| Pays couverts | 13 | Confirmer (le dépôt précédent affichait 15) **et fournir la liste des 13 pays** (`company.ts`, `COUNTRIES_NOTE`) |
| Partenaires | 22 | Confirmer (dépôt précédent : 25) |
| Agences | 4 | Confirmer (dépôt précédent : 5) et donner les villes (voir §4) |
| Professionnels | 90 | Confirmer (dépôt précédent : 100) |
| WhatsApp | +243 994 340 508 | Confirmer que la ligne principale est bien joignable sur WhatsApp |
| Capital social | `[À COMPLÉTER]` | Mentions légales |
| Hébergeur du site | `[À COMPLÉTER]` | Nom, adresse, téléphone : obligatoire dans les mentions légales |
| RCCM | CD/GOM/RCCM/22-B-01064 | Confirmer le greffe d'immatriculation : le code « GOM » désigne en principe Goma, alors que le siège est à Kinshasa-Gombe |

## 2. Pôles d'activité — `src/content/fr/pillars.ts`

**Génie industriel**
- Atelier : localisation, surface, principaux équipements
- Bureau d'études : effectif, logiciels utilisés
- Équipes de maintenance : effectif, zones d'intervention
- Zones couvertes et pays d'intervention

**Supply chain & logistique**
- Principaux corridors et partenaires logistiques
- Agréments et bureaux de douane couverts
- Flotte (en propre ou affrétée), entrepôts, capacités sous température dirigée

**BTP & aménagement des routes**
- Parc d'engins (terrassement, compactage, transport), en propre ou en location
- Effectifs
- Zones d'intervention

## 3. Réalisations — `src/content/fr/projects.ts` (ou Studio Sanity)

Les huit études de cas sont **rédigées à partir des résumés existants**. Le
contexte, le défi, la solution et le déroulé sont des reformulations
plausibles, à **faire relire et corriger par le chef de projet** de chacune.
Les données chiffrées n'ont pas été inventées.

| Réalisation | À compléter | À confirmer |
| --- | --- | --- |
| Réhabilitation d'un axe routier provincial | durée ; km réhabilités ; nombre d'ouvrages d'assainissement | client (« Travaux publics ») |
| Atelier de maintenance industrielle | durée ; taux de disponibilité ; nombre d'équipements couverts | |
| Chaîne du froid pharmaceutique | durée ; lots livrés ; points de livraison | |
| Voirie urbaine et assainissement | durée ; mètres linéaires de voirie ; mètres de caniveaux | |
| Presse hydraulique sur mesure | durée ; tonnage de la presse ; opérateurs formés | |
| Hub de consolidation et dédouanement | durée ; cargaisons traitées ; délai moyen de dédouanement | secteur du client (laissé vide) |
| Ligne agroalimentaire clé en main | | « 12 machines », « 9 mois » (repris de l'ancien dépôt) |
| Plateforme logistique multimodale | durée | « 18 000 m² », « 24/7 » (repris de l'ancien dépôt) ; secteur (laissé vide) |

Les secteurs ne sont renseignés que lorsque le client est connu. Pour l'axe
routier, le hub de Kasumbalesa et la plateforme logistique, indiquer le
secteur pour que ces projets apparaissent dans le filtre « Secteur ».

**Accord des clients** : ne publier le nom d'un client qu'avec son accord écrit.

## 4. Entreprise — `src/content/fr/company.ts`

- **Vision** : une proposition est en place (« devenir le partenaire de
  référence des industriels et des institutions en Afrique centrale pour
  fabriquer, connecter et bâtir »), à valider ou remplacer par la direction.
- **Valeurs** : pratiques sécurité formalisées (analyse de risques, EPI,
  accueil sécurité…).
- **Historique** : date et contexte de création ; année d'ouverture de
  l'atelier ; année de lancement du pôle BTP ; villes et années d'ouverture
  des agences. L'immatriculation en 2022 est déduite du numéro RCCM : à
  confirmer.
- **Agences** : trois agences hors Kinshasa (ville et adresse).
- **Pays couverts** : liste des 13 pays.
- **Gouvernance** : répartition des rôles entre CEO et Directeur Général ;
  composition du comité de direction et des responsables de pôle.
- **Équipe** : nom et portrait des six responsables (pôles, QHSE, RAF,
  commercial). Seuls Cédric NYEMBWE LUKASU et Sarah KUBANGU sont nommés.
- **QHSE** :
  - procédures qualité formalisées ;
  - EPI fournis ;
  - suivi médical et premiers secours ;
  - démarche de prévention ;
  - indicateurs sécurité (taux de fréquence, jours sans accident) ;
  - normes suivies et certifications **effectivement obtenues** ;
  - formations sécurité ;
  - actions RSE.
- **Carrières** : politique de formation interne. Il n'y a aucune offre
  ouverte pour l'instant ; la page invite aux candidatures spontanées.
- **Témoignages** : les trois citations sont reprises mot pour mot de
  l'ancien site. Confirmer que leurs auteurs acceptent qu'elles soient
  republiées.

## 5. Catalogue — `src/content/fr/catalogue.ts` (ou Studio Sanity)

- **Racks à palettes** :
  - les dimensions des travées « adaptées à vos palettes » sont à confirmer ;
  - autres options (protections de pied, platelages…).
- **Container aménagé** : climatisation, sanitaires, autres longueurs de container.
- **Équipements aéroportuaires** : autres équipements de piste proposés.
- **Charpentes** : galvanisation, à confirmer.
- **Châssis et remorques** : autres longueurs, plateau, porte-conteneur, porte-engin.
- **Buses** : autres diamètres et ouvrages.
- **Fiches techniques PDF** : aucune pour l'instant. La page produit l'indique
  et propose de la demander. Pour en publier une, l'ajouter dans le Studio
  (champ « Fiche technique »).

## 6. Actualités — `src/content/news/*.mdx`

Les deux articles portent une date provisoire, à remplacer par la date réelle
dans le champ `date:` en tête de fichier, puis supprimer le commentaire
`{/* [À COMPLÉTER …] */}` en fin de texte :
- `nouveau-site-nyl-services.mdx` : date de mise en ligne effective ;
- `catalogue-equipements-atelier.mdx` : date de publication réelle.

## 7. Pages légales

- **Mentions légales** : capital social, hébergeur (voir §1).
- **Confidentialité** (`src/routes/privacy.tsx`, marqueurs en commentaires JSX) :
  - section « Durée de conservation », absente tant qu'elle n'est pas rédigée ;
  - cadre légal applicable et date de mise à jour ;
  - prestataire d'envoi des formulaires et localisation de ses serveurs
    (l'API e-mail actuellement hébergée sur Render).

## 8. Textes rédigés à valider (sans marqueur)

Ces textes ne contiennent pas de fait chiffré, mais ils engagent l'entreprise.
Ils sont à relire :
- **Méthode** (`src/content/fr/method.ts`) : les cinq étapes, leurs livrables
  et les **engagements** pris à chaque étape (suivi transparent, contrôle à chaque étape, interlocuteur après la livraison…).
- **Pôles** : défis, services et FAQ de chaque page pilier.
- **Secteurs** (`src/content/fr/sectors.ts`) : enjeux et réponses par secteur.
- **Accueil et pages** (`src/content/fr/pages.ts`) : accroches et textes d'introduction.
- **Mission** : reprise de l'ancien site.
