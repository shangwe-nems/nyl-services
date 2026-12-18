import type { Sector } from "../types";

/** Sectors served, in display order. Each gets a section of /secteurs. */
export const SECTORS: Sector[] = [
  {
    slug: "mines",
    name: "Mines",
    icon: "pickaxe",
    summary:
      "Équipements robustes, maintenance sur site et logistique d’approvisionnement pour des opérations minières qui ne peuvent pas s’arrêter.",
    needs: [
      "Maintenir la disponibilité d’équipements soumis à des conditions sévères",
      "Approvisionner des sites éloignés en pièces, consommables et équipements lourds",
      "Franchir les frontières et les corridors d’exportation sans immobiliser les cargaisons",
      "Disposer d’accès routiers praticables toute l’année",
    ],
    answers: [
      "Fabrication et réparation de structures, châssis et équipements de manutention",
      "Programmes de maintenance préventive, curative et prédictive",
      "Logistique de projet, transports exceptionnels et opérations douanières",
      "Réhabilitation de pistes et de routes d’accès",
    ],
    pillars: ["genie-industriel", "supply-chain-logistique", "btp-routes"],
  },
  {
    slug: "industrie-metallurgie",
    name: "Industrie & métallurgie",
    icon: "factory",
    summary:
      "Machines spéciales, lignes de production et maintenance pour moderniser l’appareil productif.",
    needs: [
      "Des équipements adaptés à un process que l’offre standard ne couvre pas",
      "Réduire les arrêts de production et la dépendance aux pièces importées",
      "Augmenter la capacité ou automatiser une ligne existante",
    ],
    answers: [
      "Conception et fabrication de machines sur mesure, comme des presses hydrauliques",
      "Déploiement et optimisation de lignes de production",
      "Maintenance et formation des opérateurs",
    ],
    pillars: ["genie-industriel", "supply-chain-logistique"],
  },
  {
    slug: "ong-humanitaire",
    name: "ONG & humanitaire",
    icon: "hands",
    summary:
      "Approvisionnement, équipements et logistique fiables pour des programmes qui doivent livrer, en temps et en heure, là où les besoins sont.",
    needs: [
      "Acheminer du matériel vers des zones difficiles d’accès",
      "Respecter les procédures d’achat et de reporting des organisations",
      "Équiper des bénéficiaires en machines adaptées et durables",
    ],
    answers: [
      "Fourniture et fabrication d’équipements, par exemple de transformation agricole",
      "Transport multimodal, dédouanement et distribution jusqu’au dernier kilomètre",
      "Installation et formation des utilisateurs sur place",
    ],
    pillars: ["genie-industriel", "supply-chain-logistique"],
  },
  {
    slug: "institutions-bailleurs",
    name: "Institutions & bailleurs de fonds",
    icon: "bank",
    summary:
      "Exécution rigoureuse et traçable de projets financés, dans le respect des exigences des bailleurs.",
    needs: [
      "Un prestataire capable de répondre aux exigences de qualité et de reporting des bailleurs",
      "Des livraisons et installations conformes au cahier des charges",
      "Des infrastructures durables pour des projets de développement",
    ],
    answers: [
      "Fourniture, livraison et installation d’équipements",
      "Travaux routiers et d’assainissement",
      "Suivi documenté de chaque étape du projet",
    ],
    pillars: ["genie-industriel", "supply-chain-logistique", "btp-routes"],
  },
  {
    slug: "sante-pharmaceutique",
    name: "Santé & pharmaceutique",
    icon: "health",
    summary:
      "Chaîne du froid, livraison et installation d’équipements médicaux, avec la traçabilité qu’exigent les produits de santé.",
    needs: [
      "Préserver la température des produits sensibles sur toute la chaîne",
      "Dédouaner rapidement des produits de santé",
      "Installer correctement des équipements médicaux",
    ],
    answers: [
      "Schémas logistiques sous température dirigée avec traçabilité",
      "Opérations douanières et conformité réglementaire",
      "Livraison et installation d’équipements médicaux",
    ],
    pillars: ["supply-chain-logistique", "genie-industriel"],
  },
  {
    slug: "agro-industrie",
    name: "Agro-industrie",
    icon: "leaf",
    summary:
      "Machines de transformation, lignes clés en main et désenclavement des bassins de production.",
    needs: [
      "Transformer la production localement pour créer de la valeur",
      "Des machines robustes, simples à entretenir",
      "Évacuer la production vers les marchés",
    ],
    answers: [
      "Machines de transformation agricole et lignes clés en main",
      "Maintenance et formation des opérateurs",
      "Réhabilitation des routes qui desservent les bassins de production",
    ],
    pillars: ["genie-industriel", "btp-routes", "supply-chain-logistique"],
  },
  {
    slug: "aeroportuaire",
    name: "Aéroportuaire",
    icon: "plane",
    summary:
      "Fabrication et remise en conformité d’équipements de manutention au sol, et fret aérien.",
    needs: [
      "Des équipements de piste disponibles et conformes aux standards des transporteurs",
      "Remplacer ou réparer des équipements sans attendre une importation",
      "Organiser l’acheminement du fret aérien",
    ],
    answers: [
      "Châssis porte-bagages, chargeurs de soute et tracteurs de piste",
      "Contrôle, réparation et remise en conformité",
      "Fret aérien et opérations douanières",
    ],
    pillars: ["genie-industriel", "supply-chain-logistique"],
  },
  {
    slug: "collectivites",
    name: "Collectivités",
    icon: "city",
    summary:
      "Voirie urbaine, assainissement et ouvrages pour des villes plus praticables et mieux protégées des eaux pluviales.",
    needs: [
      "Rendre praticables des rues fortement fréquentées",
      "Protéger les quartiers des inondations",
      "Conduire les travaux sans couper la vie du quartier",
    ],
    answers: [
      "Voirie urbaine : chaussée, pavage, bordures",
      "Réseaux d’assainissement et de gestion des eaux pluviales",
      "Phasage des travaux pour maintenir l’accès des riverains",
    ],
    pillars: ["btp-routes"],
  },
];

export function getSector(slug: string) {
  return SECTORS.find((sector) => sector.slug === slug);
}
