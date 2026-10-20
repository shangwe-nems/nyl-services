import { defineField, defineType } from "sanity";
import { PROJECT_CATEGORIES } from "./categories";

/**
 * One client reference: the card in the "Réalisations" grid, and - when
 * `featured` is on - the larger card above the filters.
 *
 * The photograph carries no `alt` on purpose. On this section the image is
 * decoration beside a record whose title, category, client, place and summary
 * are all text; the site renders it with an empty `alt` so a screen reader
 * skips it instead of announcing a duplicate.
 */
export const project = defineType({
  name: "project",
  title: "Réalisation",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Titre",
      type: "string",
      validation: (rule) => rule.required().max(90),
    }),
    defineField({
      name: "slug",
      title: "Identifiant d’URL",
      type: "slug",
      description:
        "Généré depuis le titre. Il sert de clé de rendu : le modifier ne casse rien, mais évitez de le faire après la mise en ligne.",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Pôle",
      type: "string",
      description:
        "Détermine la puce de filtrage sous les cartes à la une. La liste est celle des trois expertises.",
      options: { list: [...PROJECT_CATEGORIES], layout: "radio" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "client",
      title: "Client / secteur",
      type: "string",
      description:
        "Aucun nom de client n’est publié : c’est le secteur qui s’affiche. Ex. « Secteur agroalimentaire ».",
      validation: (rule) => rule.required().max(60),
    }),
    defineField({
      name: "location",
      title: "Lieu",
      type: "string",
      validation: (rule) => rule.required().max(60),
    }),
    defineField({
      name: "year",
      title: "Année",
      type: "string",
      description: "Quatre chiffres. S’affiche en pastille sur la photo.",
      validation: (rule) =>
        rule
          .required()
          .regex(/^\d{4}$/, { name: "année sur quatre chiffres", invert: false }),
    }),
    defineField({
      name: "summary",
      title: "Résumé",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(320),
    }),
    defineField({
      name: "image",
      title: "Photographie",
      type: "image",
      options: { hotspot: true },
      description:
        "Paysage, 1600 px de large au minimum. Le cadre fait 260 px de haut (380 px sur les cartes à la une) : le point focal décide de ce qui reste visible.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "figures",
      title: "Chiffres clés",
      type: "array",
      of: [{ type: "figure" }],
      description:
        "Deux au maximum. La bande de chiffres est dessinée pour deux colonnes, et n’apparaît que sur les cartes à la une.",
      validation: (rule) => rule.max(2),
    }),
    defineField({
      name: "featured",
      title: "À la une",
      type: "boolean",
      description:
        "La carte passe en grand, au-dessus des filtres. La mise en page est dessinée pour deux : au-delà, la paire devient une pile.",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Ordre d’affichage",
      type: "number",
      description:
        "Croissant. Laissez des écarts (10, 20, 30…) pour pouvoir intercaler une réalisation sans tout renuméroter.",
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
    select: { title: "title", subtitle: "category", media: "image" },
  },
});
