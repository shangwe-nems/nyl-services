/**
 * Option lists shared by the documents. Mirrors `PillarSlug` and `SectorSlug`
 * in src/content/types.ts: the site is typed against those unions, so a value
 * added here must be added there too (and to src/content/fr/*.ts).
 */
export const PILLARS = [
  { value: "genie-industriel", title: "Génie industriel" },
  { value: "supply-chain-logistique", title: "Supply chain & logistique" },
  { value: "btp-routes", title: "BTP & aménagement des routes" },
];

export const SECTORS = [
  { value: "mines", title: "Mines" },
  { value: "industrie-metallurgie", title: "Industrie & métallurgie" },
  { value: "ong-humanitaire", title: "ONG & humanitaire" },
  { value: "institutions-bailleurs", title: "Institutions & bailleurs de fonds" },
  { value: "sante-pharmaceutique", title: "Santé & pharmaceutique" },
  { value: "agro-industrie", title: "Agro-industrie" },
  { value: "aeroportuaire", title: "Aéroportuaire" },
  { value: "collectivites", title: "Collectivités" },
];
