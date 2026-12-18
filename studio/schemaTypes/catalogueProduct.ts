import { defineArrayMember, defineField, defineType } from "sanity";
import { PILLARS, SECTORS } from "./categories";

/** A catalogue sheet: its card on /catalogue and its page /catalogue/<slug>. */
export const catalogueProduct = defineType({
  name: "catalogueProduct",
  title: "Produit du catalogue",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Nom", type: "string", validation: (rule) => rule.required().max(80) }),
    defineField({ name: "slug", title: "Identifiant d’URL", type: "slug", options: { source: "name", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({ name: "family", title: "Famille", type: "string", description: "Sert au filtre du catalogue. Ex. « Stockage industriel ».", validation: (rule) => rule.required().max(40) }),
    defineField({ name: "pillar", title: "Pôle", type: "string", options: { list: PILLARS, layout: "radio" }, initialValue: "genie-industriel" }),
    defineField({ name: "summary", title: "Résumé (carte)", type: "text", rows: 2, validation: (rule) => rule.required().max(220) }),
    defineField({ name: "description", title: "Description", type: "text", rows: 6, description: "Séparer les paragraphes par une ligne vide." }),
    defineField({
      name: "images",
      title: "Photos",
      type: "array",
      of: [defineArrayMember({ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Texte alternatif", type: "string", validation: (rule) => rule.required() })] })],
      description: "La première photo sert de vignette. Uniquement des photos réelles du produit.",
    }),
    defineField({ name: "specs", title: "Caractéristiques techniques", type: "array", of: [defineArrayMember({ type: "spec" })] }),
    defineField({ name: "options", title: "Options", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "uses", title: "Usages", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "sectors", title: "Secteurs", type: "array", of: [defineArrayMember({ type: "string" })], options: { list: SECTORS } }),
    defineField({ name: "datasheet", title: "Fiche technique (PDF)", type: "file", options: { accept: "application/pdf" } }),
    defineField({ name: "order", title: "Ordre d’affichage", type: "number" }),
  ],
  orderings: [{ title: "Ordre d’affichage", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "family", media: "images.0" } },
});
