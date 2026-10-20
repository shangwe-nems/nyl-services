import { defineField, defineType } from "sanity";

/**
 * One line of a plate's specification sheet: a label on the left, a value on
 * the right.
 *
 * The plate grid is drawn for three rows; more than that pushes the cards out of
 * step with each other, which is why the parent field caps the array at three.
 */
export const spec = defineType({
  name: "spec",
  title: "Caractéristique",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Intitulé",
      type: "string",
      description: "Ex. « Charge par alvéole ».",
      validation: (rule) => rule.required().max(30),
    }),
    defineField({
      name: "value",
      title: "Valeur",
      type: "string",
      description: "Ex. « 2 000 kg ».",
      validation: (rule) => rule.required().max(30),
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "value" },
  },
});
