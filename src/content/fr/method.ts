import type { MethodStep } from "../types";

/** The five-step method, shared by the home timeline and /methode. */
export const METHOD: MethodStep[] = [
  {
    number: "01",
    title: "Étude du cahier des charges et du besoin",
    summary:
      "Nous partons de votre cahier des charges et de votre process réel, observés sur site.",
    detail:
      "Avant de proposer une solution, nous comprenons votre activité : contraintes de production, flux, environnement, délais et budget. Nous visitons votre site, rencontrons vos équipes et formalisons le besoin avec vous. Quand le cahier des charges n’existe pas, nous l’écrivons ensemble.",
    deliverables: [
      "Compte rendu de visite et relevés",
      "Cahier des charges validé",
      "Proposition technique et financière",
    ],
    commitments: [
      "Un interlocuteur dédié dès le premier échange",
      "Une proposition claire, détaillée poste par poste",
    ],
  },
  {
    number: "02",
    title: "Conception et modélisation",
    summary:
      "Modélisation de la solution et validation technique avant tout engagement de fabrication.",
    detail:
      "Notre bureau d’études traduit le besoin en solution concrète : modélisation de l’équipement, schéma logistique ou profil de chaussée. Vous voyez et validez la solution avant que la fabrication ou les travaux ne commencent, ce qui évite les mauvaises surprises.",
    deliverables: ["Plans et modèles", "Notes de calcul", "Planning prévisionnel"],
    commitments: [
      "Aucune fabrication sans votre validation",
      "Des choix techniques expliqués et justifiés",
    ],
  },
  {
    number: "03",
    title: "Fabrication et montage en atelier",
    summary: "Fabrication et pré-montage en atelier, tenus par un contrôle qualité à chaque étape.",
    detail:
      "Les équipements sont fabriqués et pré-montés dans notre atelier : découpe, chaudronnerie, soudure, assemblage et traitement de surface. Chaque étape fait l’objet d’un contrôle. Pour les projets logistiques et routiers, cette étape correspond à la mobilisation des moyens et à la préparation du chantier.",
    deliverables: [
      "Points d’avancement réguliers",
      "Contrôles qualité documentés",
      "Essais en atelier",
    ],
    commitments: ["Un suivi transparent de l’avancement", "Un contrôle à chaque étape"],
  },
  {
    number: "04",
    title: "Installation et mise en service sur site",
    summary:
      "Installation, raccordement et mise en service chez vous, en limitant l’impact sur votre activité.",
    detail:
      "Nous livrons, installons, raccordons et mettons en service sur votre site. L’intervention est organisée avec vos équipes pour limiter l’impact sur votre activité. La mise en service s’accompagne d’une formation de vos opérateurs et d’une réception formelle.",
    deliverables: [
      "Procès-verbal de mise en service",
      "Formation des opérateurs",
      "Dossier technique",
    ],
    commitments: [
      "Une intervention planifiée avec vos équipes",
      "Des opérateurs formés avant notre départ",
    ],
  },
  {
    number: "05",
    title: "Maintenance et pérennisation",
    summary: "Maintenance préventive, curative et prédictive pour pérenniser l’outil.",
    detail:
      "Une installation ne vaut que par sa durée de vie. Nous proposons un programme de maintenance adapté : visites préventives, interventions curatives et suivi de l’état des équipements pour anticiper les pannes. Pour la logistique, c’est la démarche d’amélioration continue qui prend le relais.",
    deliverables: [
      "Plan de maintenance",
      "Rapports d’intervention",
      "Recommandations d’amélioration",
    ],
    commitments: ["Un interlocuteur après la livraison", "Des interventions tracées"],
  },
];
