/**
 * The products shown in the "Catalogue" section.
 *
 * ---------------------------------------------------------------------------
 * SAMPLE DATA - the six entries below are placeholders written to give the
 * plate grid its final shape, its final number of photographs and its final
 * specification rows. None of it is a confirmed NYL SERVICES reference yet:
 * replace the copy and drop the real product shots at the same `src` paths
 * before the section goes live, and nothing else has to change.
 *
 * Every path points at a file that already exists under `public/`, so
 * `yarn images:prune` keeps reporting nothing unreferenced while the real
 * photographs are still missing.
 * ---------------------------------------------------------------------------
 */

/** One photograph of a product. A product may carry one or several. */
export interface CatalogueImage {
  /** Root-absolute: served from `public/`, so it survives any route depth. */
  src: string;
  /** What the photograph shows - it is the product's only visual description. */
  alt: string;
}

/** One line of the specification sheet, e.g. "Charge par alvéole / 2 000 kg". */
export interface CatalogueSpec {
  label: string;
  value: string;
}

export interface CatalogueProduct {
  /** Stable React key. */
  slug: string;
  /** Product name, set as the card's heading. */
  name: string;
  /** Product family, printed opposite the plate number. */
  family: string;
  /** Two or three lines of copy: what it is, and what we do with it. */
  description: string;
  /**
   * In display order. A single entry renders as a plain photograph with no
   * carousel controls; from two entries up the card gets its own gallery.
   */
  images: CatalogueImage[];
  /** The three rows of the specification sheet, in reading order. */
  specs: CatalogueSpec[];
}

/**
 * The catalogue, in display order. The plate number printed on each card is
 * the item's position in this list, so reordering the array renumbers the
 * plates without touching the component.
 */
export const CATALOGUE: CatalogueProduct[] = [
  {
    slug: "rack-palettes-lourdes",
    name: "Rack à palettes lourdes",
    family: "Stockage industriel",
    description:
      "Étagères à palettes calculées pour les charges lourdes, débitées et galvanisées en atelier, puis montées sur site à partir d’un plan de calepinage fourni avec la commande.",
    images: [
      {
        src: "/warehouse.jpg",
        alt: "Travée de racks à palettes chargée de marchandises dans un entrepôt",
      },
    ],
    specs: [
      { label: "Charge par alvéole", value: "2 000 kg" },
      { label: "Hauteur utile", value: "6 000 mm" },
      { label: "Finition", value: "Galvanisé à chaud" },
    ],
  },
  {
    slug: "container-amenage",
    name: "Container aménagé",
    family: "Bureau de chantier",
    description:
      "Container maritime réhabilité en bureau, vestiaire ou magasin de chantier : isolation, électricité, menuiserie et peinture sont réalisées dans nos ateliers avant la livraison.",
    images: [
      {
        src: "/projects/project-7.jpg",
        alt: "Parc de conteneurs empilés prêts à être aménagés",
      },
      {
        src: "/bg4.jpg",
        alt: "Conteneur chargé sur un camion pour livraison sur chantier",
      },
    ],
    specs: [
      { label: "Surface utile", value: "14 m²" },
      { label: "Isolation", value: "Laine minérale" },
      { label: "Puissance", value: "3 kVA" },
    ],
  },
  {
    slug: "engins-manutention-aeroportuaire",
    name: "Engins de manutention aéroportuaire",
    family: "Manutention",
    description:
      "Châssis porte-bagages, chargeurs de soute et tracteurs de piste : structures soudées, contrôlées et remises en conformité selon les standards du transporteur.",
    images: [
      {
        src: "/projects/project-3.jpg",
        alt: "Chargeur de soute et chariots à bagages au pied d’un avion de ligne",
      },
      {
        src: "/projects/project-4.jpg",
        alt: "Tracteur de piste et conteneurs de fret aérien sur le tarmac",
      },
    ],
    specs: [
      { label: "Charge utile", value: "3 500 kg" },
      { label: "Structure", value: "Acier S235 soudé" },
      { label: "Contrôle", value: "Ressuage + visuel" },
    ],
  },
  {
    slug: "charpentes-structures",
    name: "Charpentes et structures",
    family: "Chaudronnerie",
    description:
      "Conception, découpe et assemblage de charpentes, passerelles et supports machines, de l’étude d’exécution au boulonnage sur site.",
    images: [
      {
        src: "/projects/project-1.jpg",
        alt: "Structure métallique d’une installation industrielle de nuit",
      },
      {
        src: "/welding5.jpg",
        alt: "Soudeur NYL SERVICES perçant une pièce d’acier en atelier",
      },
      {
        src: "/welding4.jpg",
        alt: "Soudeur NYL SERVICES assemblant un profilé métallique en atelier",
      },
    ],
    specs: [
      { label: "Nuance", value: "S235 / S355" },
      { label: "Assemblage", value: "Soudé et boulonné" },
      { label: "Protection", value: "Anticorrosion 2 couches" },
    ],
  },
  {
    slug: "chassis-remorques",
    name: "Châssis et remorques",
    family: "Logistique",
    description:
      "Châssis sur mesure pour charges lourdes et convois exceptionnels, renforcés selon la charge, la voie et le type de parcours à couvrir.",
    images: [
      {
        src: "/projects/project-6.jpg",
        alt: "Camion porte-conteneur sur une plateforme logistique",
      },
      {
        src: "/img6.jpg",
        alt: "Vue aérienne d’un terminal portuaire et de ses conteneurs",
      },
    ],
    specs: [
      { label: "Charge utile", value: "Jusqu’à 40 t" },
      { label: "Longueur", value: "13,60 m" },
      { label: "Essieux", value: "2 à 4" },
    ],
  },
  {
    slug: "buses-assainissement",
    name: "Buses et ouvrages d’assainissement",
    family: "BTP",
    description:
      "Buses, regards et dalots coulés pour les chantiers routiers, dimensionnés sur les débits d’eau pluviale du site et livrés au rythme de l’avancement.",
    images: [
      {
        src: "/road.jpg",
        alt: "Engins de terrassement sur un chantier routier, buses d’assainissement en arrière-plan",
      },
    ],
    specs: [
      { label: "Diamètre nominal", value: "Ø 400 à 1 000 mm" },
      { label: "Résistance", value: "Classe 135 A" },
      { label: "Pose", value: "Sur lit de sable" },
    ],
  },
];
