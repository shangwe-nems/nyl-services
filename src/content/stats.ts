export type StatBorder = "right" | "bottom";

export interface Stat {
  value: string;
  label: string;
  borders: StatBorder[];
}

export const STATS: Stat[] = [
  { value: "15", label: "Pays", borders: ["right"] },
  { value: "25", label: "Partenaires", borders: ["right"] },
  { value: "5", label: "Agences", borders: ["right", "bottom"] },
  { value: "100", label: "Professionnels", borders: ["bottom"] },
];
