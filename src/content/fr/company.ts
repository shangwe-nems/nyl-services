import { photo, placeholder, type Partner, type TeamMember, type Testimonial } from "../types";

export const VALUES = [
  {
    icon: "shield" as const,
    title: "Sécurité et protection",
    text: "Notre priorité absolue. Qu’il s’agisse de la maintenance d’une machine industrielle, de la gestion d’un entrepôt ou d’un chantier routier, nous appliquons des règles de sécurité strictes pour protéger nos équipes, vos collaborateurs et le public.",
    practice: [
      "Règles de sécurité appliquées en atelier, en entrepôt et sur chantier",
      "Protection de nos équipes, de vos collaborateurs et du public",
      "[À COMPLÉTER : pratiques sécurité formalisées (analyse de risques, EPI, accueil sécurité…)]",
    ],
  },
  {
    icon: "bulb" as const,
    title: "Innovation et agilité",
    text: "Nous concevons le génie industriel et la supply chain de demain. Grâce à une veille technologique constante, nous adaptons nos méthodes et créons des solutions sur mesure pour anticiper les mutations de vos marchés.",
    practice: [
      "Des solutions conçues pour vos conditions réelles",
      "Une fabrication locale qui raccourcit les délais",
      "Des méthodes ajustées à chaque retour d’expérience",
    ],
  },
  {
    icon: "award" as const,
    title: "Rigueur et excellence",
    text: "Le respect des délais, la maîtrise des coûts et la conformité aux standards au cœur de notre engagement opérationnel. Nous visons l’excellence dans chaque soudure, chaque flux logistique et chaque kilomètre de route.",
    practice: [
      "Un contrôle qualité à chaque étape de la fabrication",
      "Le respect des délais et la maîtrise des coûts",
      "La conformité aux standards exigés par nos clients",
    ],
  },
  {
    icon: "globe" as const,
    title: "Durabilité et impact local",
    text: "Nous construisons pour l’avenir. Nos projets intègrent une gestion responsable des ressources et participent au désenclavement et au développement économique des territoires.",
    practice: [
      "Recrutement et formation de compétences locales",
      "Fabrication et réparation sur place plutôt qu’importation",
      "Des ouvrages conçus pour durer",
    ],
  },
];

export const MISSION =
  "Accompagner les industries et les institutions dans leur croissance et leur modernisation, en concevant des solutions sur mesure qui optimisent la production, fluidifient les flux logistiques et bâtissent les infrastructures de demain.";

export const VISION =
  "[À COMPLÉTER : vision validée par la direction. Proposition : devenir le partenaire de référence des industriels et des institutions en Afrique centrale pour fabriquer, connecter et bâtir.]";

/** History timeline: only the registration year can be read from the RCCM number (22 = 2022; "GOM" is the issuing registry, to be confirmed). */
export const TIMELINE = [
  {
    year: "[À COMPLÉTER]",
    title: "Création de NYL SERVICES",
    text: "[À COMPLÉTER : date et contexte de création]",
  },
  {
    year: "2022",
    title: "Immatriculation au RCCM",
    text: "NYL SERVICES SARL est immatriculée sous le numéro CD/GOM/RCCM/22-B-01064. [À CONFIRMER]",
  },
  { year: "[À COMPLÉTER]", title: "Ouverture de l’atelier de fabrication", text: "[À COMPLÉTER]" },
  { year: "[À COMPLÉTER]", title: "Lancement du pôle BTP & routes", text: "[À COMPLÉTER]" },
  {
    year: "[À COMPLÉTER]",
    title: "Ouverture des agences",
    text: "[À COMPLÉTER : villes et années d’ouverture des 4 agences]",
  },
];

export const OFFICES = [
  {
    city: "Kinshasa",
    role: "Siège social",
    address: "728, avenue Tombalbaye, quartier Révolution, Gombe",
  },
  { city: "[À COMPLÉTER]", role: "Agence", address: "[À COMPLÉTER : adresse]" },
  { city: "[À COMPLÉTER]", role: "Agence", address: "[À COMPLÉTER : adresse]" },
  { city: "[À COMPLÉTER]", role: "Agence", address: "[À COMPLÉTER : adresse]" },
];

export const COUNTRIES_NOTE = "[À COMPLÉTER : liste des 13 pays couverts]";

export const GOVERNANCE = [
  {
    title: "Direction générale",
    text: "Cédric NYEMBWE LUKASU, Directeur Général, assure la direction de l’entreprise et la représente légalement.",
  },
  {
    title: "Associés",
    text: "Sarah KUBANGU, CEO et cofondatrice. [À COMPLÉTER : répartition des rôles entre CEO et Directeur Général]",
  },
  {
    title: "Comité de direction",
    text: "[À COMPLÉTER : composition du comité de direction et des responsables de pôle]",
  },
];

/** Shown as they appear on the current site, without any edit. */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Nous avons reçu des machines de transformation agricole de bonne qualité et dans un délai réduit grâce à NYL SERVICES",
    name: "Prof Ir Bienvenue",
    role: "PICAGL Projet",
    portrait: photo("temoin-picagl", ""),
  },
  {
    quote:
      "Nos équipements médicaux nous sont bien parvenus et ont été bien installés. Merci NYL SERVICES.",
    name: "Michael Mulumba",
    role: "Fonds Social",
    portrait: photo("temoin-fonds-social", ""),
  },
  {
    quote:
      "Je n’y croyais pas encore jusqu’à ce que je sois servi en fourniture par Nyl services au moment où je le voulais.",
    name: "Olivier RUKENGWA",
    role: "CEO de Oliver Soft",
    portrait: photo("temoin-oliversoft", ""),
  },
];

/** Logos in src/assets/partners, keyed by file name. */
export const PARTNERS: Partner[] = [
  { name: "PICAGL", logo: "picagl" },
  { name: "Banque mondiale", logo: "banque-mondiale" },
  { name: "Welthungerhilfe", logo: "welthungerhilfe" },
  { name: "U.A.C.", logo: "uac" },
  { name: "Oxfam", logo: "oxfam" },
  { name: "Premidis", logo: "premidis" },
  { name: "SaTEC Congo", logo: "satec-congo" },
  { name: "Fonds Social de la RDC", logo: "fonds-social-rdc" },
  { name: "Mercy Corps", logo: "mercy-corps" },
  { name: "Oliversoft", logo: "oliversoft" },
];

export const TEAM: TeamMember[] = [
  {
    name: "Cédric NYEMBWE LUKASU",
    role: "Directeur Général",
    group: "direction",
    portrait: photo("cedric-nyembwe-lukasu", "Portrait de Cédric NYEMBWE LUKASU", "50% 20%"),
  },
  {
    name: "Sarah KUBANGU",
    role: "CEO & cofondatrice",
    group: "direction",
    portrait: photo("sarah-kubangu", "Portrait de Sarah KUBANGU", "50% 20%"),
  },
  {
    name: "[À COMPLÉTER : nom]",
    role: "Responsable du pôle Génie industriel",
    group: "poles",
    portrait: placeholder(
      "equipe-resp-genie-industriel",
      "portrait du responsable du pôle Génie industriel",
    ),
  },
  {
    name: "[À COMPLÉTER : nom]",
    role: "Responsable du pôle Supply chain & logistique",
    group: "poles",
    portrait: placeholder(
      "equipe-resp-supply-chain",
      "portrait du responsable du pôle Supply chain & logistique",
    ),
  },
  {
    name: "[À COMPLÉTER : nom]",
    role: "Responsable du pôle BTP & routes",
    group: "poles",
    portrait: placeholder("equipe-resp-btp", "portrait du responsable du pôle BTP & routes"),
  },
  {
    name: "[À COMPLÉTER : nom]",
    role: "Responsable QHSE",
    group: "support",
    portrait: placeholder("equipe-resp-qhse", "portrait du responsable QHSE"),
  },
  {
    name: "[À COMPLÉTER : nom]",
    role: "Responsable administratif et financier",
    group: "support",
    portrait: placeholder("equipe-raf", "portrait du responsable administratif et financier"),
  },
  {
    name: "[À COMPLÉTER : nom]",
    role: "Responsable commercial",
    group: "support",
    portrait: placeholder("equipe-commercial", "portrait du responsable commercial"),
  },
];

export const QHSE = {
  intro:
    "La qualité de nos ouvrages, la santé et la sécurité des personnes et le respect de l’environnement ne sont pas des options. Ils guident la manière dont nous concevons, fabriquons et intervenons, sur chaque chantier et dans chaque atelier.",
  pillars: [
    {
      icon: "award" as const,
      title: "Qualité",
      text: "Chaque étape de nos projets fait l’objet d’un contrôle : validation de la conception, contrôles en cours de fabrication, essais avant livraison, réception formelle avec le client. Les structures de nos équipements aéroportuaires, par exemple, sont contrôlées par ressuage et contrôle visuel.",
      points: [
        "Validation de la conception par le client avant fabrication",
        "Contrôle qualité à chaque étape de la fabrication",
        "[À COMPLÉTER : procédures qualité formalisées]",
      ],
    },
    {
      icon: "health" as const,
      title: "Hygiène et santé",
      text: "Nous veillons aux conditions de travail de nos équipes en atelier comme sur chantier : postes de travail adaptés, équipements de protection, organisation des horaires et des bases vie.",
      points: [
        "[À COMPLÉTER : équipements de protection fournis]",
        "[À COMPLÉTER : suivi médical, premiers secours]",
      ],
    },
    {
      icon: "shield" as const,
      title: "Sécurité",
      text: "La sécurité est notre priorité absolue. Nous appliquons des règles de sécurité strictes pour protéger nos équipes, vos collaborateurs et le public, en atelier comme sur chantier.",
      points: [
        "[À COMPLÉTER : démarche de prévention (analyse de risques, accueil sécurité, causeries)]",
        "[À COMPLÉTER : indicateurs sécurité (taux de fréquence, jours sans accident)]",
      ],
    },
    {
      icon: "leaf" as const,
      title: "Environnement",
      text: "Nous intégrons une gestion responsable des ressources : réparer et reconditionner plutôt que remplacer, gérer les déchets de chantier et d’atelier, protéger les sols et les écoulements d’eau autour de nos chantiers routiers.",
      points: [
        "Réparation et reconditionnement des équipements",
        "Gestion des déchets d’atelier et de chantier",
        "Respect des exigences environnementales des maîtres d’ouvrage",
      ],
    },
  ],
  standards:
    "[À COMPLÉTER : normes et référentiels suivis (par exemple ISO 9001, ISO 45001, ISO 14001, normes de soudage) et certifications obtenues ou en cours. Ne rien publier qui ne soit pas effectivement obtenu.]",
  training: [
    "[À COMPLÉTER : formations sécurité suivies par nos équipes]",
    "Formation des opérateurs de nos clients à la mise en service",
    "Formation et renforcement des capacités en logistique et en douane",
  ],
  localImpact: [
    "Recrutement de compétences locales sur nos chantiers et dans notre atelier",
    "Fabrication et maintenance en RDC plutôt qu’importation",
    "Désenclavement des territoires par nos travaux routiers",
    "[À COMPLÉTER : actions RSE menées (communautés, formation, partenariats)]",
  ],
};

export const CAREERS = {
  intro:
    "Soudeurs, chaudronniers, techniciens de maintenance, logisticiens, déclarants en douane, conducteurs de travaux : nos métiers sont concrets et nos projets visibles. Rejoindre NYL SERVICES, c’est contribuer à fabriquer, connecter et bâtir en République démocratique du Congo.",
  reasons: [
    {
      title: "Des projets concrets",
      text: "Des équipements qui sortent de notre atelier, des routes qui désenclavent, des flux qui arrivent à destination.",
    },
    {
      title: "Trois métiers, une entreprise",
      text: "Génie industriel, supply chain et BTP : des passerelles entre les métiers et des projets variés.",
    },
    {
      title: "Apprendre sur le terrain",
      text: "Atelier, entrepôt, chantier : nos métiers s’apprennent au contact de projets réels. [À COMPLÉTER : politique de formation interne]",
    },
  ],
  /** Open positions. Empty: the page then shows the spontaneous application. */
  openings: [] as {
    title: string;
    pillar: string;
    location: string;
    type: string;
    summary: string;
  }[],
  applicationEmail: "contact@nylservices.com",
};
