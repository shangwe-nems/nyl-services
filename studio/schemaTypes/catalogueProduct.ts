import { defineField, defineType } from "sanity";

/**
 * One plate in the catalogue: a photograph (or a short gallery of them), a
 * museum label, the copy, and three rows of specification.
 *
 * `alt` is required here, unlike on a project: the photograph is the product's
 * only visual description, so there is no surrounding text that could stand in
 * for it.
 */
export const catalogueProduct = defineType({
  name: "catalogueProduct",
  title: "Produit du catalogue",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nom",
      type: "string",
      validation: (rule) => rule.required().max(60),
    }),
    defineField({
      name: "slug",
      title: "Identifiant d’URL",
      type: "slug",
      description:
        "Généré depuis le nom. Il sert de clé de rendu : le modifier ne casse rien, mais évitez de le faire après la mise en ligne.",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "family",
      title: "Famille",
      type: "string",
      description:
        "S’affiche à côté du numéro de planche. Ex. « Stockage industriel ».",
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      description: "Deux ou trois lignes : ce que c’est, et ce que nous en faisons.",
      validation: (rule) => rule.required().max(400),
    }),
    defineField({
      name: "images",
      title: "Photographies",
      type: "array",
      description:
        "Une seule photo donne un cadre simple, sans flèches. Deux ou trois donnent un carrousel propre à cette planche.",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Texte alternatif",
              type: "string",
              description:
                "Ce que la photo montre, pour qui ne la voit pas. Obligatoire : sur cette section, la photographie est la seule description du produit.",
              validation: (rule) => rule.required().max(160),
            }),
          ],
        },
      ],
      validation: (rule) => rule.required().min(1).max(3),
    }),
    defineField({
      name: "specs",
      title: "Fiche technique",
      type: "array",
      of: [{ type: "spec" }],
      description:
        "Trois lignes : c’est la hauteur pour laquelle la grille de planches est dessinée.",
      validation: (rule) => rule.required().min(1).max(3),
    }),
    defineField({
      name: "order",
      title: "Ordre d’affichage",
      type: "number",
      description:
        "Croissant. Il fixe aussi le numéro de planche imprimé (01, 02, …). Laissez des écarts (10, 20, 30…) pour intercaler sans tout renuméroter.",
      initialValue: 100,
      validation: (rule) => rule.required().integer().min(0),
    }),
  ],
  orderings: [
    {
      title: "Ordre d’affichage",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "family", media: "images.0" },
  },
});
