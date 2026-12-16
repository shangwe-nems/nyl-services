import { defineField, defineType } from "sanity";

/** One step of a case study's "Déroulé". */
export const step = defineType({
  name: "step",
  title: "Étape",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Titre", type: "string", validation: (rule) => rule.required().max(60) }),
    defineField({ name: "text", title: "Description", type: "text", rows: 2, validation: (rule) => rule.required().max(240) }),
  ],
  preview: { select: { title: "title", subtitle: "text" } },
});
