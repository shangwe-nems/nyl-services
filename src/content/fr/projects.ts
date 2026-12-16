import { photo, type Project } from "../types";

/**
 * Case studies, newest first within each pillar. This list is also the
 * fallback used when the Sanity dataset cannot be read.
 *
 * The narratives are written from the short summaries of the current site:
 * every precise figure, duration or result that the company has not supplied
 * is an « À COMPLÉTER » marker, and the whole text is to be validated by
 * NYL SERVICES (see CONTENU-A-COMPLETER.md).
 */
export const PROJECTS: Project[] = [
  {
    slug: "rehabilitation-axe-routier-provincial",
    title: "Réhabilitation d’un axe routier provincial",
    pillar: "btp-routes",
    sectors: [],
    client: "Travaux publics",
    location: "Kongo-Central",
    year: "2023",
    duration: "[À COMPLÉTER : durée du chantier]",
    summary:
      "Terrassement, asphaltage et assainissement d’un tronçon structurant pour le désenclavement des bassins de production.",
    media: photo("chantier-terrassement-route", "Engins de terrassement sur un chantier routier"),
    gallery: [
      photo(
        "piste-boueuse-saison-pluies",
        "Piste en terre ravinée par les pluies, bordée de végétation tropicale",
      ),
      photo("travaux-chaussee-engins", "Pelle hydraulique et balisage sur un chantier de chaussée"),
      photo("route-asphaltee-campagne", "Route asphaltée traversant une plaine verdoyante"),
    ],
    context:
      "Dans le Kongo-Central, plusieurs bassins de production agricole dépendent d’un même axe routier pour acheminer leurs récoltes vers les marchés. Dégradé par le trafic et les saisons des pluies, ce tronçon structurant devenait difficilement praticable, renchérissant le transport et isolant une partie des producteurs.",
    challenge:
      "Il fallait rendre l’axe praticable toute l’année et durablement : reprendre une plateforme affaiblie, traiter les points où l’eau stagnait et ravinait la chaussée, puis poser un revêtement capable de supporter le passage des camions chargés.",
    solution: [
      "Nous avons traité la route comme un ouvrage complet et non comme une simple couche de surface. Le terrassement a permis de reprendre la plateforme et d’assurer une fondation stable. L’assainissement a été conçu en même temps que la chaussée : fossés et ouvrages d’évacuation dimensionnés pour éloigner l’eau de la route, première cause de sa dégradation.",
      "Le revêtement asphalté a ensuite été mis en œuvre sur la plateforme préparée. Le chantier a été organisé par sections pour limiter l’interruption du trafic sur un axe dont dépend l’économie locale.",
    ],
    steps: [
      {
        title: "Reconnaissance",
        text: "Relevé de l’état de la chaussée, identification des zones de stagnation d’eau et des points critiques.",
      },
      {
        title: "Terrassement",
        text: "Reprise de la plateforme, déblais, remblais, mise en forme et compactage.",
      },
      {
        title: "Assainissement",
        text: "Réalisation des fossés et des ouvrages d’évacuation des eaux pluviales.",
      },
      {
        title: "Asphaltage",
        text: "Mise en œuvre des couches de chaussée et du revêtement, puis réception.",
      },
    ],
    results: [
      { value: "[À COMPLÉTER]", label: "kilomètres réhabilités" },
      { value: "[À COMPLÉTER]", label: "ouvrages d’assainissement" },
    ],
    resultsNote:
      "Le tronçon réhabilité contribue au désenclavement des bassins de production qu’il dessert.",
    featured: true,
  },
  {
    slug: "atelier-maintenance-industrielle",
    title: "Atelier de maintenance industrielle",
    pillar: "genie-industriel",
    sectors: ["industrie-metallurgie"],
    client: "Industrie manufacturière",
    location: "Lubumbashi",
    coordinates: "11°40′S · 27°29′E",
    year: "2022",
    duration: "[À COMPLÉTER : durée de la mission]",
    summary:
      "Programme de maintenance préventive, curative et prédictive pour augmenter la disponibilité de l’outil de production.",
    media: photo(
      "atelier-maintenance-machines",
      "Atelier de maintenance équipé de machines-outils et de postes de soudure",
    ),
    gallery: [
      photo("revision-moteur-atelier", "Technicien révisant un moteur monté sur un bâti d’atelier"),
      photo(
        "technicien-reglage-machine",
        "Technicien en intervention sur une machine de production",
      ),
    ],
    context:
      "Un industriel manufacturier de Lubumbashi subissait des arrêts de production répétés. La maintenance était essentiellement curative : on réparait après la panne, avec des délais d’attente de pièces qui allongeaient chaque arrêt.",
    challenge:
      "L’objectif était de passer d’une maintenance subie à une maintenance organisée, pour augmenter la disponibilité de l’outil de production et réduire le nombre et la durée des arrêts techniques.",
    solution: [
      "Nous avons mis en place un programme de maintenance combinant trois approches. La maintenance préventive, avec un calendrier d’entretien adapté à chaque équipement selon sa criticité. La maintenance curative, organisée pour réduire le délai d’intervention. La maintenance prédictive, fondée sur le suivi de l’état des équipements pour intervenir avant la panne.",
      "Le programme s’appuie sur un atelier de maintenance et sur la capacité de NYL SERVICES à fabriquer ou reconditionner localement certaines pièces, ce qui réduit la dépendance aux délais d’importation.",
    ],
    steps: [
      {
        title: "Inventaire et diagnostic",
        text: "Recensement des équipements, historique des pannes et classement par criticité.",
      },
      {
        title: "Plan de maintenance",
        text: "Définition des gammes d’entretien préventif et des fréquences d’intervention.",
      },
      {
        title: "Organisation de l’atelier",
        text: "Mise en place des moyens d’intervention et du stock de pièces critiques.",
      },
      {
        title: "Suivi et amélioration",
        text: "Suivi des interventions et ajustement du programme selon les résultats.",
      },
    ],
    results: [
      { value: "[À COMPLÉTER]", label: "taux de disponibilité atteint" },
      { value: "[À COMPLÉTER]", label: "équipements couverts" },
    ],
  },
  {
    slug: "chaine-du-froid-distribution-pharmaceutique",
    title: "Chaîne du froid pour la distribution pharmaceutique",
    pillar: "supply-chain-logistique",
    sectors: ["sante-pharmaceutique"],
    client: "Santé & distribution",
    location: "Matadi",
    coordinates: "5°49′S · 13°27′E",
    year: "2024",
    duration: "[À COMPLÉTER : durée de la mission]",
    summary:
      "Schéma logistique sous température dirigée, du dédouanement à la livraison du dernier kilomètre, avec traçabilité de bout en bout.",
    media: photo(
      "glaciere-vaccins-enregistreurs",
      "Glacière isotherme équipée d’enregistreurs de température",
    ),
    gallery: [],
    context:
      "Un acteur de la santé et de la distribution devait acheminer des produits pharmaceutiques sensibles à la température depuis Matadi, principal port du pays, jusqu’à leurs points de distribution. Une rupture de la chaîne du froid, même brève, peut rendre un lot inutilisable.",
    challenge:
      "Maintenir la température requise à chaque étape, y compris pendant les opérations de dédouanement, souvent les plus longues, et pouvoir prouver à tout moment que la chaîne n’a pas été rompue.",
    solution: [
      "Nous avons conçu un schéma logistique sous température dirigée couvrant l’ensemble du parcours : dédouanement, stockage, transport et livraison du dernier kilomètre. Les dossiers douaniers sont préparés en amont pour réduire le temps d’immobilisation des produits au port.",
      "La traçabilité est assurée de bout en bout : chaque étape est documentée, ce qui permet de suivre les lots et de démontrer le respect des conditions de conservation jusqu’au destinataire.",
    ],
    steps: [
      {
        title: "Cartographie du parcours",
        text: "Identification de chaque point de rupture de charge et de ses risques thermiques.",
      },
      {
        title: "Préparation douanière",
        text: "Constitution des dossiers en amont pour réduire l’immobilisation au port.",
      },
      {
        title: "Transport sous température dirigée",
        text: "Moyens de stockage et de transport adaptés aux exigences des produits.",
      },
      {
        title: "Traçabilité",
        text: "Documentation de chaque étape jusqu’à la livraison du dernier kilomètre.",
      },
    ],
    results: [
      { value: "[À COMPLÉTER]", label: "lots livrés" },
      { value: "[À COMPLÉTER]", label: "points de livraison desservis" },
    ],
  },
  {
    slug: "voirie-urbaine-reseau-assainissement",
    title: "Voirie urbaine et réseau d’assainissement",
    pillar: "btp-routes",
    sectors: ["collectivites"],
    client: "Collectivité locale",
    location: "Kinshasa",
    coordinates: "4°19′S · 15°19′E",
    year: "2022",
    duration: "[À COMPLÉTER : durée du chantier]",
    summary:
      "Pavage, bordures et ouvrages de gestion des eaux pluviales dans un quartier très fréquenté, chantier conduit sans couper l’accès des riverains.",
    media: photo(
      "pose-paves-hexagonaux",
      "Pavés autobloquants en cours de pose le long d’une bordure",
    ),
    gallery: [
      photo("chantier-pavage-bordures", "Chantier de pavage : pavés, bordures et balisage"),
      photo(
        "fosse-drainage-ouvrage-beton",
        "Fossé d’évacuation des eaux pluviales et ouvrage de sortie en béton",
      ),
    ],
    context:
      "Dans un quartier densément fréquenté de Kinshasa, une collectivité locale souhaitait rendre une voirie plus praticable et mettre fin aux stagnations d’eau qui la dégradaient à chaque saison des pluies.",
    challenge:
      "Réaliser pavage, bordures et réseau d’eaux pluviales dans une zone où les riverains, les commerces et la circulation ne pouvaient pas être interrompus pendant toute la durée des travaux.",
    solution: [
      "Le chantier a été phasé par tronçons pour conserver en permanence l’accès des riverains. Le réseau de gestion des eaux pluviales a été réalisé en même temps que la chaussée, pour que l’eau soit évacuée hors de la voie au lieu d’y stagner.",
      "Le pavage et les bordures ont ensuite été posés sur une plateforme préparée, en coordination avec la collectivité pour limiter la gêne.",
    ],
    steps: [
      {
        title: "Phasage",
        text: "Découpage du chantier en tronçons pour maintenir l’accès riverain.",
      },
      {
        title: "Assainissement",
        text: "Réalisation des caniveaux et ouvrages de gestion des eaux pluviales.",
      },
      {
        title: "Plateforme",
        text: "Préparation et compactage de la plateforme de la voirie.",
      },
      {
        title: "Pavage et bordures",
        text: "Pose des pavés et des bordures, puis réception avec la collectivité.",
      },
    ],
    results: [
      { value: "[À COMPLÉTER]", label: "mètres linéaires de voirie" },
      { value: "[À COMPLÉTER]", label: "mètres de caniveaux" },
    ],
    resultsNote: "Chantier conduit sans couper l’accès des riverains.",
  },
  {
    slug: "presse-hydraulique-sur-mesure",
    title: "Presse hydraulique sur mesure",
    pillar: "genie-industriel",
    sectors: ["industrie-metallurgie"],
    client: "Secteur métallurgique",
    location: "Kikwit",
    coordinates: "5°02′S · 18°49′E",
    year: "2023",
    duration: "[À COMPLÉTER : durée du projet]",
    summary:
      "Modélisation et fabrication d’un équipement répondant à un cahier des charges que l’offre standard ne couvrait pas, puis formation des opérateurs.",
    media: photo(
      "atelier-percage-soudure",
      "Atelier de fabrication métallique : perçage et soudure",
    ),
    gallery: [
      photo(
        "atelier-soudure-assemblage",
        "Soudure et assemblage d’une structure en acier dans l’atelier",
      ),
    ],
    context:
      "Un acteur du secteur métallurgique à Kikwit avait besoin d’une presse hydraulique adaptée à son process. Les modèles disponibles sur le marché ne répondaient pas à son cahier des charges.",
    challenge:
      "Concevoir un équipement unique, fiable et sûr, fabriqué localement, puis rendre les équipes du client autonomes dans son utilisation.",
    solution: [
      "Notre bureau d’études a modélisé la presse à partir du cahier des charges du client, en validant avec lui le dimensionnement et l’ergonomie avant la fabrication. L’équipement a ensuite été fabriqué dans notre atelier, avec des contrôles à chaque étape.",
      "Après l’installation et la mise en service, nous avons formé les opérateurs à l’utilisation de la presse et à son entretien courant.",
    ],
    steps: [
      { title: "Cahier des charges", text: "Analyse du process et des contraintes du client." },
      {
        title: "Modélisation",
        text: "Conception et validation technique de la presse avec le client.",
      },
      {
        title: "Fabrication",
        text: "Fabrication et assemblage en atelier, contrôles qualité.",
      },
      {
        title: "Mise en service et formation",
        text: "Installation sur site, essais et formation des opérateurs.",
      },
    ],
    results: [
      { value: "[À COMPLÉTER]", label: "tonnes de capacité de la presse" },
      { value: "[À COMPLÉTER]", label: "opérateurs formés" },
    ],
  },
  {
    slug: "hub-consolidation-dedouanement",
    title: "Hub de consolidation et dédouanement",
    pillar: "supply-chain-logistique",
    sectors: [],
    client: "Commerce international",
    location: "Kasumbalesa",
    coordinates: "12°16′S · 27°48′E",
    year: "2021",
    duration: "[À COMPLÉTER : durée de la mission]",
    summary:
      "Mise en place d’un point de consolidation aérien et maritime, avec accompagnement douanier et conformité réglementaire des cargaisons.",
    media: photo("camion-porte-conteneur", "Camion porte-conteneur prêt au départ"),
    gallery: [
      photo("parc-camions-attente", "Camions de transport stationnés sur une aire de regroupement"),
    ],
    context:
      "Kasumbalesa est l’un des principaux points de passage routier entre la RDC et la Zambie, sur le corridor qui relie le Katanga aux ports de l’océan Indien. Un acteur du commerce international y faisait transiter des cargaisons d’origines aériennes et maritimes.",
    challenge:
      "Regrouper des envois arrivés par différents modes, sécuriser leur conformité réglementaire et réduire le temps d’attente à la frontière, où chaque jour d’immobilisation a un coût.",
    solution: [
      "Nous avons mis en place un point de consolidation où les marchandises sont réceptionnées, contrôlées et regroupées avant leur passage en douane. Les dossiers sont préparés en amont pour fluidifier les opérations.",
      "Notre accompagnement douanier couvre la préparation documentaire, les déclarations et le suivi jusqu’à la mainlevée, afin de garantir la conformité réglementaire de chaque cargaison.",
    ],
    steps: [
      { title: "Réception", text: "Réception et contrôle des envois aériens et maritimes." },
      { title: "Consolidation", text: "Regroupement des marchandises par destination." },
      { title: "Dédouanement", text: "Préparation des dossiers, déclarations et suivi." },
      { title: "Acheminement", text: "Départ des cargaisons conformes vers leur destination." },
    ],
    results: [
      { value: "[À COMPLÉTER]", label: "cargaisons traitées" },
      { value: "[À COMPLÉTER]", label: "délai moyen de dédouanement" },
    ],
  },
  {
    slug: "ligne-transformation-agroalimentaire",
    title: "Ligne de transformation agroalimentaire clé en main",
    pillar: "genie-industriel",
    sectors: ["agro-industrie"],
    client: "Secteur agroalimentaire",
    location: "Kinshasa",
    coordinates: "4°19′S · 15°19′E",
    year: "2024",
    duration: "9 mois [À CONFIRMER]",
    summary:
      "Conception, fabrication et installation d’une ligne complète de transformation, de la réception de la matière première au conditionnement.",
    media: photo(
      "atelier-conditionnement-alimentaire",
      "Opératrices en tenue d’hygiène au poste de conditionnement d’une unité agroalimentaire",
    ),
    gallery: [],
    context:
      "Un acteur du secteur agroalimentaire à Kinshasa souhaitait transformer localement sa matière première, de la réception jusqu’au conditionnement, plutôt que de dépendre de produits transformés ailleurs.",
    challenge:
      "Concevoir une ligne cohérente, dont chaque machine s’enchaîne avec la suivante, puis l’installer et la mettre en service dans les délais du client.",
    solution: [
      "Nous avons pris en charge le projet clé en main : étude du process, conception de chaque poste, fabrication en atelier, installation et mise en service. La ligne couvre l’ensemble du flux, de la réception de la matière première au conditionnement.",
      "Les opérateurs ont été formés à l’exploitation et à l’entretien courant de la ligne.",
    ],
    steps: [
      { title: "Étude du process", text: "Analyse du flux de transformation souhaité." },
      { title: "Conception", text: "Conception de chaque machine et de leur enchaînement." },
      { title: "Fabrication", text: "Fabrication et essais en atelier." },
      { title: "Installation", text: "Installation, mise en service et formation." },
    ],
    results: [
      { value: "12", label: "machines installées [À CONFIRMER]" },
      { value: "9", label: "mois de déploiement [À CONFIRMER]" },
    ],
    featured: true,
  },
  {
    slug: "plateforme-logistique-multimodale",
    title: "Plateforme logistique multimodale",
    pillar: "supply-chain-logistique",
    sectors: [],
    client: "Opérateur logistique",
    location: "Kinshasa",
    coordinates: "4°19′S · 15°19′E",
    year: "2023",
    duration: "[À COMPLÉTER : durée de la mission]",
    summary:
      "Pilotage global des flux, gestion des sous-traitants et mise en place d’un centre de distribution pour desservir le Grand Kinshasa.",
    media: photo("entrepot-racks-palettes", "Allée d’entrepôt bordée de racks à palettes chargés"),
    gallery: [
      photo("quai-chargement-entrepot", "Quais de chargement d’un entrepôt avec remorques à quai"),
    ],
    context:
      "Un opérateur logistique devait desservir l’ensemble du Grand Kinshasa à partir d’un point unique et coordonner de nombreux sous-traitants de transport.",
    challenge:
      "Mettre en place un centre de distribution efficace et reprendre la main sur des flux dispersés entre plusieurs prestataires.",
    solution: [
      "En tant que Lead Logistics Provider, nous avons pris en charge le pilotage global des flux et la gestion centralisée des sous-traitants. Le centre de distribution a été organisé pour recevoir, stocker et préparer les commandes à destination de tout le Grand Kinshasa.",
      "Une démarche d’amélioration continue suit les indicateurs de la plateforme pour ajuster l’organisation dans le temps.",
    ],
    steps: [
      {
        title: "Diagnostic des flux",
        text: "Cartographie des flux et des sous-traitants existants.",
      },
      { title: "Conception", text: "Organisation du centre de distribution et des tournées." },
      {
        title: "Mise en place",
        text: "Démarrage de l’exploitation et coordination des sous-traitants.",
      },
      { title: "Amélioration continue", text: "Suivi des indicateurs et ajustements." },
    ],
    results: [
      { value: "18 000", label: "m² opérés [À CONFIRMER]" },
      { value: "24/7", label: "exploitation [À CONFIRMER]" },
    ],
  },
];
