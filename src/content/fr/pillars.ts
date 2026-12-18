import { photo, type Pillar } from "../types";

/**
 * The three business units, in display order. Each one feeds its own page
 * (/services/:slug), its card on the home and services pages, and the
 * Services mega menu.
 */
export const PILLARS: Pillar[] = [
  {
    slug: "genie-industriel",
    number: "01",
    name: "Génie industriel",
    short: "Génie industriel",
    icon: "gear",
    tagline: "L’innovation mécanique et technologique",
    summary:
      "Conception, fabrication en atelier, montage et maintenance d’équipements industriels sur mesure.",
    intro: [
      "Nous accompagnons la transformation et la modernisation de l’appareil productif de nos clients. De l’idée à l’exploitation, nous concevons, fabriquons et pérennisons les équipements dont votre production a besoin : machines de transformation, structures métalliques, équipements de manutention et de stockage.",
      "Notre bureau d’études et notre atelier travaillent ensemble, sous un même toit. Cette proximité réduit les allers-retours entre le plan et la pièce, sécurise les délais et vous donne un interlocuteur unique, responsable du résultat de bout en bout : de l’étude de votre cahier des charges jusqu’à la maintenance de l’équipement en service.",
    ],
    media: photo(
      "atelier-soudure-assemblage",
      "Soudeur de l’atelier NYL SERVICES assemblant un profilé métallique",
    ),
    challenges: [
      {
        title: "Un besoin que l’offre standard ne couvre pas",
        text: "Process spécifique, contraintes de place, matière première locale, énergie disponible : beaucoup d’équipements importés ne sont pas pensés pour vos conditions réelles d’exploitation. Nous partons de votre process, pas d’un catalogue.",
      },
      {
        title: "Des délais d’importation qui bloquent la production",
        text: "Attendre une machine ou une pièce de rechange venue de l’étranger immobilise votre outil pendant des semaines. Fabriquer et réparer localement raccourcit ce délai et réduit votre dépendance aux fournisseurs lointains.",
      },
      {
        title: "Des arrêts de production coûteux",
        text: "Chaque heure d’arrêt pèse sur vos coûts et vos engagements commerciaux. Un programme de maintenance adapté à vos équipements fait passer l’entretien de la réaction à l’anticipation.",
      },
      {
        title: "Des équipements à mettre en conformité",
        text: "Équipements vieillissants, exigences d’un donneur d’ordre ou d’un bailleur, standards d’un transporteur : nous diagnostiquons, renforçons et remettons en conformité les structures et les machines existantes.",
      },
    ],
    services: [
      {
        icon: "drafting",
        title: "Bureau d’études",
        text: "Nous analysons votre besoin sur site, rédigeons ou complétons le cahier des charges et proposons une solution technique chiffrée avant tout engagement de fabrication.",
        bullets: [
          "Relevés et observation du process sur site",
          "Note de calcul et dimensionnement",
          "Proposition technique et financière détaillée",
        ],
      },
      {
        icon: "layers",
        title: "Conception et modélisation",
        text: "Chaque équipement est modélisé et validé avec vous avant la première découpe : encombrement, ergonomie, accès pour la maintenance et intégration dans votre ligne.",
        bullets: [
          "Modélisation 3D et plans d’exécution",
          "Choix des matériaux et des nuances d’acier",
          "Validation technique avec vos équipes",
        ],
      },
      {
        icon: "weld",
        title: "Fabrication en atelier",
        text: "Chaudronnerie, découpe, soudure, assemblage et traitement de surface sont réalisés dans notre atelier, avec un contrôle qualité à chaque étape de la fabrication.",
        bullets: [
          "Chaudronnerie et charpente métallique",
          "Soudure et assemblage boulonné",
          "Galvanisation et protection anticorrosion",
        ],
      },
      {
        icon: "wrench",
        title: "Montage et mise en service",
        text: "Nos équipes livrent, installent, raccordent et mettent en service l’équipement chez vous, en organisant l’intervention pour limiter l’impact sur votre activité.",
        bullets: [
          "Transport et manutention jusqu’au site",
          "Montage, raccordement et essais",
          "Formation de vos opérateurs",
        ],
      },
      {
        icon: "pulse",
        title: "Maintenance préventive, curative et prédictive",
        text: "Nous construisons un programme de maintenance à la mesure de votre parc pour garantir un taux de disponibilité maximal et réduire les arrêts techniques.",
        bullets: [
          "Plan de maintenance préventive et visites programmées",
          "Interventions curatives et réparations",
          "Suivi de l’état des équipements pour anticiper les pannes",
        ],
      },
      {
        icon: "gear",
        title: "Sur-mesure et optimisation de la production",
        text: "Machines spéciales, lignes de transformation, équipements de manutention et de stockage : nous concevons ce qui n’existe pas encore et améliorons ce qui existe déjà.",
        bullets: [
          "Machines de transformation sur mesure",
          "Déploiement de lignes de production",
          "Amélioration de lignes existantes",
        ],
      },
    ],
    means: [
      {
        icon: "factory",
        title: "Un atelier de fabrication",
        text: "Découpe, chaudronnerie, soudure et assemblage réunis sur un même site. [À COMPLÉTER : localisation, surface et principaux équipements de l’atelier]",
      },
      {
        icon: "drafting",
        title: "Un bureau d’études intégré",
        text: "Des techniciens qui conçoivent, modélisent et suivent la fabrication de chaque équipement. [À COMPLÉTER : effectif et logiciels utilisés]",
      },
      {
        icon: "users",
        title: "Des équipes d’intervention",
        text: "Monteurs et techniciens de maintenance mobilisables sur vos sites. [À COMPLÉTER : effectif et zones d’intervention]",
      },
    ],
    methodNotes: [
      "Visite de votre site, observation du process et cadrage du cahier des charges.",
      "Modélisation de l’équipement et validation technique avant tout usinage.",
      "Fabrication et pré-montage dans notre atelier, contrôle qualité à chaque étape.",
      "Livraison, installation, raccordement et essais chez vous, puis formation des opérateurs.",
      "Programme de maintenance préventive, curative et prédictive sur la durée.",
    ],
    faq: [
      {
        question: "Pouvez-vous fabriquer une machine à partir d’un simple besoin, sans plan ?",
        answer:
          "Oui. Notre bureau d’études part de votre besoin et de l’observation de votre process pour rédiger le cahier des charges, puis modélise l’équipement. Vous validez la conception avant que la fabrication ne commence.",
      },
      {
        question: "Intervenez-vous sur des équipements que vous n’avez pas fabriqués ?",
        answer:
          "Oui. Nous diagnostiquons, réparons, renforçons et entretenons des équipements existants, quelle que soit leur origine, et pouvons les intégrer dans un programme de maintenance.",
      },
      {
        question: "Quelle est la différence entre maintenance préventive, curative et prédictive ?",
        answer:
          "La maintenance préventive suit un calendrier d’entretien pour éviter les pannes. La curative répare après une défaillance. La prédictive s’appuie sur le suivi de l’état réel des équipements pour intervenir juste avant qu’une panne ne survienne. Nous combinons les trois selon la criticité de chaque machine.",
      },
      {
        question: "Formez-vous les opérateurs à l’utilisation des équipements livrés ?",
        answer:
          "Oui. La mise en service comprend une formation de vos opérateurs à l’utilisation et à l’entretien courant de l’équipement.",
      },
      {
        question: "Dans quelles régions intervenez-vous ?",
        answer:
          "Nous intervenons sur l’ensemble de la République démocratique du Congo. Nos réalisations nous ont conduits notamment à Kinshasa, Lubumbashi et Kikwit. [À COMPLÉTER : préciser les zones couvertes et les pays d’intervention]",
      },
    ],
    seo: {
      title: "Génie industriel : conception, fabrication et maintenance d’équipements",
      description:
        "Bureau d’études, fabrication en atelier, montage sur site et maintenance préventive, curative et prédictive : NYL SERVICES conçoit vos équipements industriels sur mesure en RDC.",
    },
  },
  {
    slug: "supply-chain-logistique",
    number: "02",
    name: "Supply chain & logistique",
    short: "Supply chain",
    icon: "flow",
    tagline: "L’optimisation des flux et de la logistique",
    summary:
      "Pilotage des flux de bout en bout, transport multimodal, douane et conformité réglementaire.",
    intro: [
      "Parce que la réactivité est la clé de la compétitivité, nous orchestrons votre chaîne logistique pour la rendre plus agile, plus transparente et plus rentable. Approvisionnement, transport, dédouanement, stockage et distribution : nous pilotons chaque maillon et vous rendons compte de l’ensemble.",
      "En République démocratique du Congo, une cargaison franchit souvent plusieurs modes de transport, plusieurs frontières et plusieurs administrations avant d’arriver à destination. Notre rôle est de coordonner ces étapes, de sécuriser la conformité réglementaire et de vous donner une visibilité claire sur vos marchandises, du point d’origine au dernier kilomètre.",
    ],
    media: photo(
      "port-portiques-conteneurs",
      "Terminal portuaire : portiques de manutention et conteneurs empilés à quai",
    ),
    challenges: [
      {
        title: "Des flux dispersés entre plusieurs prestataires",
        text: "Transitaire, transporteurs, entrepositaire, agent en douane : multiplier les interlocuteurs dilue les responsabilités. Nous centralisons la coordination et devenons votre point de contact unique.",
      },
      {
        title: "Des délais de dédouanement imprévisibles",
        text: "Un document manquant ou une classification erronée suffit à immobiliser une cargaison. Nous préparons les dossiers en amont et suivons les opérations douanières jusqu’à la mainlevée.",
      },
      {
        title: "Des marchandises sensibles ou hors normes",
        text: "Produits de santé sous température dirigée, colis lourds, équipements industriels de grande dimension : chaque flux sensible demande un schéma logistique dédié.",
      },
      {
        title: "Un manque de visibilité sur les coûts et les délais",
        text: "Sans pilotage global, les surcoûts s’accumulent sans être identifiés. Notre démarche d’amélioration continue mesure, analyse et réduit vos coûts logistiques dans la durée.",
      },
    ],
    services: [
      {
        icon: "flow",
        title: "Supply chain globale",
        text: "Une approche de bout en bout pour une vision globale de vos flux, avec un interlocuteur unique qui coordonne l’ensemble des intervenants.",
        bullets: [
          "Pilotage global des flux",
          "Gestion centralisée des sous-traitants (Lead Logistics / Transport Provider)",
          "Démarche d’amélioration continue",
        ],
      },
      {
        icon: "ship",
        title: "Transport multimodal",
        text: "Une gestion optimisée des flux : nous choisissons et combinons les modes de transport selon vos délais, vos volumes et votre budget.",
        bullets: ["Fret maritime, aérien, ferroviaire et routier", "Door-to-door", "Express"],
      },
      {
        icon: "customs",
        title: "Douane et conformité réglementaire",
        text: "Un atout pour la fluidité de la chaîne logistique : nous sécurisons vos opérations douanières et vous aidons à maîtriser la réglementation.",
        bullets: [
          "Opérations douanières",
          "Conseil personnalisé et formation",
          "Sécurité cargo et sûreté",
        ],
      },
      {
        icon: "box",
        title: "Logistique de projet",
        text: "Des solutions sur mesure pour les projets d’envergure, du début à la fin : plans opérationnels, équipements spécialisés et transports exceptionnels.",
        bullets: [
          "Plans opérationnels et méthodes",
          "Équipements spécialisés et transports exceptionnels",
          "Accompagnement du début à la fin du projet",
        ],
      },
      {
        icon: "warehouse",
        title: "Logistique contractuelle et distribution",
        text: "Une gestion des stocks à haute valeur ajoutée : stockage, préparation et distribution locale de vos marchandises.",
        bullets: [
          "Centres d’approvisionnement et de distribution",
          "Distribution locale",
          "Logistique des retours",
        ],
      },
      {
        icon: "snow",
        title: "Chaîne du froid",
        text: "Des schémas logistiques sous température dirigée pour les produits sensibles, du dédouanement à la livraison du dernier kilomètre, avec traçabilité.",
        bullets: [
          "Transport et stockage sous température dirigée",
          "Traçabilité de bout en bout",
          "Coordination du dédouanement des produits sensibles",
        ],
      },
      {
        icon: "training",
        title: "Formation et renforcement des capacités",
        text: "Nous transmettons nos méthodes à vos équipes : procédures douanières, gestion des stocks, organisation logistique.",
        bullets: [
          "Formation aux procédures douanières",
          "Renforcement des équipes logistiques",
          "Accompagnement au changement",
        ],
      },
    ],
    means: [
      {
        icon: "users",
        title: "Un réseau de partenaires",
        text: "Transporteurs, transitaires et entrepositaires que nous coordonnons comme Lead Logistics Provider. [À COMPLÉTER : principaux corridors et partenaires logistiques]",
      },
      {
        icon: "customs",
        title: "Une compétence douanière",
        text: "Des équipes qui préparent, déposent et suivent vos déclarations. [À COMPLÉTER : agréments et bureaux de douane couverts]",
      },
      {
        icon: "truck",
        title: "Des moyens de transport et de stockage",
        text: "[À COMPLÉTER : flotte propre ou affrétée, entrepôts, capacités sous température dirigée]",
      },
    ],
    methodNotes: [
      "Analyse de vos flux, de vos volumes, de vos contraintes réglementaires et de vos délais.",
      "Conception du schéma logistique : modes, itinéraires, points de rupture, documents.",
      "Mise en place des prestataires, des procédures et des outils de suivi.",
      "Exécution des opérations : transport, dédouanement, stockage, livraison.",
      "Suivi des indicateurs et amélioration continue du schéma logistique.",
    ],
    faq: [
      {
        question: "Qu’est-ce qu’un Lead Logistics Provider ?",
        answer:
          "C’est un prestataire qui pilote l’ensemble de votre chaîne logistique pour votre compte : il sélectionne et coordonne les transporteurs, transitaires et entrepositaires, et vous rend compte de l’ensemble. Vous n’avez plus qu’un seul interlocuteur.",
      },
      {
        question: "Prenez-vous en charge le dédouanement ?",
        answer:
          "Oui. Nous préparons les dossiers, assurons les opérations douanières et suivons la cargaison jusqu’à la mainlevée. Nous proposons aussi du conseil et de la formation à vos équipes.",
      },
      {
        question: "Pouvez-vous transporter des produits sous température dirigée ?",
        answer:
          "Oui. Nous concevons des schémas logistiques sous température dirigée, notamment pour la distribution pharmaceutique, avec traçabilité du dédouanement jusqu’au dernier kilomètre.",
      },
      {
        question: "Quels modes de transport proposez-vous ?",
        answer:
          "Maritime, aérien, ferroviaire et routier, seuls ou combinés, en door-to-door ou en express selon l’urgence de votre envoi.",
      },
      {
        question: "Gérez-vous les retours de marchandises ?",
        answer:
          "Oui. La logistique des retours fait partie de notre offre de logistique contractuelle, au même titre que le stockage et la distribution locale.",
      },
    ],
    seo: {
      title: "Supply chain & logistique : transport multimodal, douane, chaîne du froid",
      description:
        "Pilotage global des flux, Lead Logistics Provider, transport maritime, aérien, ferroviaire et routier, dédouanement et chaîne du froid : NYL SERVICES orchestre votre logistique en RDC.",
    },
  },
  {
    slug: "btp-routes",
    number: "03",
    name: "BTP & aménagement des routes",
    short: "BTP & routes",
    icon: "road",
    tagline: "Connecter les territoires",
    summary: "Réhabilitation routière, voirie urbaine, terrassement, asphaltage et assainissement.",
    intro: [
      "Nous mettons notre savoir-faire en travaux publics au service du désenclavement et de la durabilité des infrastructures routières, un maillon essentiel du développement économique. Une route praticable relie les bassins de production aux marchés, les quartiers aux services et les sites industriels à leurs fournisseurs.",
      "De l’étude à la réception des travaux, nous conduisons des chantiers de réhabilitation et de construction de routes, de voirie urbaine et d’assainissement, en organisant le travail pour maintenir la circulation et l’accès des riverains autant que possible.",
    ],
    media: photo(
      "chantier-terrassement-route",
      "Engins de terrassement en action sur un chantier routier",
    ),
    challenges: [
      {
        title: "Des territoires enclavés",
        text: "Une piste impraticable à la saison des pluies coupe des bassins de production entiers de leurs marchés. La réhabilitation des axes structurants rend le trafic possible toute l’année.",
      },
      {
        title: "L’eau, première cause de dégradation",
        text: "Sans assainissement, une chaussée neuve se dégrade en quelques saisons. Nous dimensionnons fossés, buses et dalots sur les débits réels du site pour protéger l’ouvrage.",
      },
      {
        title: "Des chantiers en zone habitée",
        text: "En ville, le chantier doit avancer sans couper la vie du quartier. Nous phasons les travaux pour préserver l’accès des riverains et limiter la gêne.",
      },
      {
        title: "Des exigences de bailleurs et de maîtres d’ouvrage",
        text: "Sécurité, environnement, suivi et rapports : nous travaillons selon les exigences des maîtres d’ouvrage publics et des bailleurs de fonds.",
      },
    ],
    services: [
      {
        icon: "road",
        title: "Réhabilitation et construction de routes",
        text: "Travaux de réhabilitation d’axes existants et de construction de routes et de pistes rurales, pour désenclaver durablement les territoires.",
        bullets: [
          "Réhabilitation de routes et de pistes rurales",
          "Construction de nouveaux tronçons",
          "Reprofilage et renforcement de chaussée",
        ],
      },
      {
        icon: "shovel",
        title: "Terrassement",
        text: "Déblais, remblais, mise en forme et compactage de la plateforme : une fondation solide est la condition de la longévité de la route.",
        bullets: [
          "Déblais et remblais",
          "Mise en forme et compactage",
          "Préparation des plateformes",
        ],
      },
      {
        icon: "layers",
        title: "Asphaltage et revêtements",
        text: "Mise en œuvre des couches de chaussée et des revêtements adaptés au trafic attendu et aux conditions du site.",
        bullets: ["Couches de fondation et de base", "Revêtement en enrobé", "Pavage"],
      },
      {
        icon: "city",
        title: "Voirie urbaine",
        text: "Aménagement de rues et de quartiers : chaussée, pavage, bordures et trottoirs, en maintenant l’accès des riverains pendant les travaux.",
        bullets: [
          "Chaussées et pavage",
          "Bordures et trottoirs",
          "Phasage des travaux en zone habitée",
        ],
      },
      {
        icon: "drop",
        title: "Assainissement et gestion des eaux pluviales",
        text: "Conception et réalisation des systèmes de gestion des eaux qui garantissent la longévité des routes et protègent les quartiers.",
        bullets: ["Fossés et caniveaux", "Buses, regards et dalots", "Réseaux d’eaux pluviales"],
      },
      {
        icon: "bridge",
        title: "Ouvrages et protection",
        text: "Ouvrages d’art courants et structures de protection pour franchir les écoulements et stabiliser les abords de la route.",
        bullets: [
          "Ouvrages de franchissement",
          "Protection des talus",
          "Gestion de chantier et maîtrise d’œuvre",
        ],
      },
    ],
    means: [
      {
        icon: "truck",
        title: "Des engins de chantier",
        text: "[À COMPLÉTER : parc d’engins (terrassement, compactage, transport), en propre ou en location]",
      },
      {
        icon: "users",
        title: "Des équipes de chantier encadrées",
        text: "Conducteurs de travaux, chefs d’équipe et ouvriers qualifiés, recrutés autant que possible localement. [À COMPLÉTER : effectifs]",
      },
      {
        icon: "shield",
        title: "Une gestion de chantier rigoureuse",
        text: "Maîtrise d’œuvre conduite dans le respect des normes de sécurité et d’environnement exigées par le maître d’ouvrage.",
      },
    ],
    methodNotes: [
      "Reconnaissance du tracé, étude du trafic, des sols et des écoulements d’eau.",
      "Conception du profil de la chaussée et des ouvrages d’assainissement.",
      "Préparation du chantier, fabrication ou approvisionnement des ouvrages (buses, dalots).",
      "Exécution phasée des travaux, contrôle de chaque couche, réception avec le maître d’ouvrage.",
      "Recommandations d’entretien et interventions pour la pérennité de l’ouvrage.",
    ],
    faq: [
      {
        question: "Travaillez-vous pour des maîtres d’ouvrage publics ?",
        answer:
          "Oui. Nous intervenons pour des collectivités, des institutions et des projets financés par des bailleurs de fonds, en respectant leurs exigences de suivi, de sécurité et d’environnement.",
      },
      {
        question: "Pourquoi l’assainissement est-il si important pour une route ?",
        answer:
          "L’eau est la première cause de dégradation d’une chaussée. Des fossés, buses et dalots bien dimensionnés évacuent les eaux pluviales et prolongent fortement la durée de vie de la route.",
      },
      {
        question: "Pouvez-vous travailler sans couper la circulation ?",
        answer:
          "Nous phasons les travaux pour maintenir autant que possible la circulation et l’accès des riverains, notamment en voirie urbaine.",
      },
      {
        question: "Fabriquez-vous vos propres ouvrages d’assainissement ?",
        answer:
          "Nous fournissons des buses et ouvrages d’assainissement dimensionnés pour le chantier et livrés au rythme de l’avancement. Voir la fiche « Buses et ouvrages d’assainissement » de notre catalogue.",
      },
      {
        question: "Quelles régions couvrez-vous ?",
        answer:
          "Nos chantiers nous ont conduits notamment au Kongo-Central et à Kinshasa. [À COMPLÉTER : préciser les zones d’intervention BTP]",
      },
    ],
    seo: {
      title: "BTP & aménagement des routes : réhabilitation, voirie, assainissement",
      description:
        "Réhabilitation et construction de routes, terrassement, asphaltage, voirie urbaine et assainissement des eaux pluviales : NYL SERVICES connecte les territoires en RDC.",
    },
  },
];

export function getPillar(slug: string) {
  return PILLARS.find((pillar) => pillar.slug === slug);
}
