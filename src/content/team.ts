export interface TeamMember {
  image: string;
  name: string;
  role: string;
}

/**
 * Portraits are root-absolute paths served from `public/`: a relative path would
 * resolve against the document URL and 404 from a nested route.
 */
export const TEAM: TeamMember[] = [
  {
    image: "/boss.jpg",
    name: "Cédric NYEMBWE LUKASU",
    role: "Directeur Général",
  },
  { image: "/team2.jpg", name: "Sarah KUBANGU", role: "CEO & Co-fondateur" },
];
