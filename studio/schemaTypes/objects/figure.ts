import { defineField, defineType } from "sanity";

/**
 * One headline number on a featured card: a value and what it counts.
 *
 * Capped at two by the parent field, because `.project-figures li` is laid out
 * with `flex: 1` in a two-column strip - a third figure would squeeze all three
 * rather than wrap.
 */
export const figure = defineType({
  name: "figure",
  title: "Chiffre clé",
  type: "object",
  fields: [
    defineField({
      name: "value",
      title: "Valeur",
      type: "string",
      description: "Ce qui se lit en gros. Ex. « 12 », « 18 000 », « 24/7 ».",
      validation: (rule) => rule.required().max(12),
    }),
    defineField({
      name: "label",
      title: "Libellé",
      type: "string",
      description: "Ce que la valeur compte. Ex. « machines installées ».",
      validation: (rule) => rule.required().max(40),
    }),
  ],
  preview: {
    select: { title: "value", subtitle: "label" },
  },
});
