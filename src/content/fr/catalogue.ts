import { photo, type Product } from "../types";

/**
 * Equipment built in the NYL SERVICES workshop. Specifications are those of
 * the current site; options, uses and data sheets the company still has to
 * confirm carry a marker. Also the fallback when Sanity cannot be read.
 */
export const PRODUCTS: Product[] = [
  {
    slug: "rack-palettes-lourdes",
    name: "Rack à palettes lourdes",
    family: "Stockage industriel",
    pillar: "genie-industriel",
    summary:
      "Étagères à palettes calculées pour les charges lourdes, galvanisées à chaud et montées sur site.",
    description: [
      "Nos racks à palettes sont calculés pour les charges lourdes, débités et galvanisés en atelier, puis montés sur site à partir d’un plan de calepinage fourni avec la commande.",
      "La galvanisation à chaud protège durablement l’acier contre la corrosion, y compris dans les entrepôts humides ou peu ventilés. Le plan de calepinage optimise l’implantation des travées dans votre bâtiment.",
    ],
    media: [
      photo("entrepot-racks-palettes", "Allée d’entrepôt bordée de racks à palettes chargés"),
    ],
    specs: [
      { label: "Charge par alvéole", value: "2 000 kg" },
      { label: "Hauteur utile", value: "6 000 mm" },
      { label: "Finition", value: "Galvanisé à chaud" },
      { label: "Livré avec", value: "Plan de calepinage" },
    ],
    options: [
      "Dimensions des travées adaptées à vos palettes [À CONFIRMER]",
      "Montage sur site par nos équipes",
      "[À COMPLÉTER : autres options (protections de pied, platelages…)]",
    ],
    uses: [
      "Entrepôts et centres de distribution",
      "Magasins de pièces détachées",
      "Stockage de matières premières et de produits finis",
    ],
    sectors: ["mines", "industrie-metallurgie", "agro-industrie"],
    datasheet: null,
  },
  {
    slug: "container-amenage",
    name: "Container aménagé",
    family: "Bureau de chantier",
    pillar: "genie-industriel",
    summary:
      "Container maritime réhabilité en bureau, vestiaire ou magasin de chantier, livré prêt à l’emploi.",
    description: [
      "Un container maritime réhabilité et aménagé en bureau, vestiaire ou magasin de chantier. L’isolation, l’électricité, la menuiserie et la peinture sont réalisées dans nos ateliers avant la livraison.",
      "Le container arrive sur votre site prêt à l’emploi : il suffit de le poser et de le raccorder. Il peut être déplacé d’un chantier à l’autre au fil de vos projets.",
    ],
    media: [
      photo(
        "containers-bureaux-empiles",
        "Containers aménagés en bureaux, superposés, avec fenêtres",
      ),
      photo(
        "container-bureau-interieur",
        "Intérieur d’un container aménagé : parois isolées, fenêtre et revêtement de sol",
      ),
    ],
    specs: [
      { label: "Surface utile", value: "14 m²" },
      { label: "Isolation", value: "Laine minérale" },
      { label: "Puissance électrique", value: "3 kVA" },
      { label: "Aménagements", value: "Bureau, vestiaire ou magasin" },
    ],
    options: [
      "Aménagement bureau, vestiaire ou magasin de chantier",
      "[À COMPLÉTER : climatisation, sanitaires, autres longueurs de container]",
    ],
    uses: ["Bases vie et bureaux de chantier", "Vestiaires", "Magasins et stockage sécurisé"],
    sectors: ["mines", "collectivites", "ong-humanitaire"],
    datasheet: null,
  },
  {
    slug: "equipements-aeroportuaires",
    name: "Équipements aéroportuaires",
    family: "Manutention",
    pillar: "genie-industriel",
    summary:
      "Châssis porte-bagages, chargeurs de soute et tracteurs de piste : fabrication, contrôle et remise en conformité.",
    description: [
      "Châssis porte-bagages, chargeurs de soute et tracteurs de piste : nous fabriquons des structures soudées, contrôlées et remises en conformité selon les standards du transporteur.",
      "Chaque structure fait l’objet d’un contrôle par ressuage et d’un contrôle visuel des soudures. Nous intervenons aussi sur les équipements existants pour les réparer et les remettre en conformité.",
    ],
    media: [
      photo(
        "aeroport-chargeur-soute",
        "Chargeur de soute et chariots à bagages au pied d’un avion de ligne",
      ),
      photo("aeroport-tracteur-piste", "Tracteur de piste et chariots de fret sur le tarmac"),
    ],
    specs: [
      { label: "Charge utile", value: "3 500 kg" },
      { label: "Structure", value: "Acier S235 soudé" },
      { label: "Contrôle", value: "Ressuage + visuel" },
    ],
    options: [
      "Fabrication neuve ou remise en conformité d’équipements existants",
      "[À COMPLÉTER : autres équipements de piste proposés]",
    ],
    uses: ["Manutention des bagages", "Chargement des soutes", "Remorquage sur piste"],
    sectors: ["aeroportuaire"],
    datasheet: null,
  },
  {
    slug: "charpentes-structures",
    name: "Charpentes et structures",
    family: "Chaudronnerie",
    pillar: "genie-industriel",
    summary:
      "Charpentes, passerelles et supports machines, de l’étude d’exécution au boulonnage sur site.",
    description: [
      "Conception, découpe et assemblage de charpentes, passerelles et supports machines, de l’étude d’exécution au boulonnage sur site.",
      "Nous travaillons les nuances S235 et S355 selon les efforts à reprendre, en assemblage soudé ou boulonné, avec une protection anticorrosion en deux couches.",
    ],
    media: [
      photo(
        "atelier-soudure-assemblage",
        "Soudeur de l’atelier NYL SERVICES assemblant un profilé métallique",
      ),
      photo(
        "atelier-percage-soudure",
        "Technicien de l’atelier NYL SERVICES perçant une pièce d’acier",
      ),
      photo("site-industriel-structure", "Structure métallique d’une installation industrielle"),
    ],
    specs: [
      { label: "Nuance", value: "S235 / S355" },
      { label: "Assemblage", value: "Soudé et boulonné" },
      { label: "Protection", value: "Anticorrosion 2 couches" },
    ],
    options: [
      "Étude d’exécution par notre bureau d’études",
      "Montage et boulonnage sur site",
      "Galvanisation [À CONFIRMER]",
    ],
    uses: [
      "Bâtiments industriels et hangars",
      "Passerelles et plateformes",
      "Supports de machines",
    ],
    sectors: ["mines", "industrie-metallurgie", "agro-industrie"],
    datasheet: null,
  },
  {
    slug: "chassis-remorques",
    name: "Châssis et remorques",
    family: "Logistique",
    pillar: "genie-industriel",
    summary:
      "Châssis sur mesure pour charges lourdes et convois exceptionnels, renforcés selon la charge et le parcours.",
    description: [
      "Châssis sur mesure pour charges lourdes et convois exceptionnels, renforcés selon la charge, la voie et le type de parcours à couvrir.",
      "Nous adaptons le nombre d’essieux et le renforcement de la structure à vos charges et à l’état des routes empruntées.",
    ],
    media: [
      photo("camion-porte-conteneur", "Camion et remorque porte-conteneur"),
      photo("remorque-plateau", "Remorque plateau à châssis acier"),
    ],
    specs: [
      { label: "Charge utile", value: "Jusqu’à 40 t" },
      { label: "Longueur", value: "13,60 m" },
      { label: "Essieux", value: "2 à 4" },
    ],
    options: [
      "Nombre d’essieux selon la charge",
      "Renforcement selon le parcours",
      "[À COMPLÉTER : autres longueurs, plateau, porte-conteneur, porte-engin]",
    ],
    uses: ["Transport de conteneurs", "Charges lourdes", "Convois exceptionnels"],
    sectors: ["mines", "industrie-metallurgie"],
    datasheet: null,
  },
  {
    slug: "buses-ouvrages-assainissement",
    name: "Buses et ouvrages d’assainissement",
    family: "BTP",
    pillar: "btp-routes",
    summary:
      "Buses, regards et dalots coulés pour les chantiers routiers, dimensionnés sur les débits d’eaux pluviales.",
    description: [
      "Buses, regards et dalots coulés pour les chantiers routiers, dimensionnés sur les débits d’eaux pluviales du site et livrés au rythme de l’avancement.",
      "Ces ouvrages évacuent l’eau hors de la chaussée et protègent durablement la route : ils sont la première défense contre sa dégradation.",
    ],
    media: [
      photo("buses-beton-stock", "Buses en béton stockées sur un parc avant livraison"),
      photo("pose-buse-metallique", "Pose d’une buse sous chaussée, vue du dessus"),
    ],
    specs: [
      { label: "Diamètre nominal", value: "Ø 400 à 1 000 mm" },
      { label: "Résistance", value: "Classe 135 A" },
      { label: "Pose", value: "Sur lit de sable" },
    ],
    options: [
      "Buses, regards et dalots",
      "Livraison au rythme de l’avancement du chantier",
      "[À COMPLÉTER : autres diamètres et ouvrages]",
    ],
    uses: ["Traversées de chaussée", "Réseaux d’eaux pluviales", "Voirie urbaine"],
    sectors: ["collectivites", "institutions-bailleurs"],
    datasheet: null,
  },
];

export const PRODUCT_FAMILIES = [...new Set(PRODUCTS.map((product) => product.family))];
