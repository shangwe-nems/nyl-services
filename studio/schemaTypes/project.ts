import { defineArrayMember, defineField, defineType } from "sanity";
import { PILLARS, SECTORS } from "./categories";

/**
 * A case study: its card on /realisations and its own page
 * /realisations/<slug>. Changes reach the site at the next build (deploy hook).
 */
export const project = defineType({
  name: "project",
  title: "Réalisation",
  type: "document",
  groups: [
    { name: "card", title: "Carte", default: true },
    { name: "story", title: "Étude de cas" },
    { name: "media", title: "Photos" },
  ],
  fields: [
    defineField({ name: "title", title: "Titre", type: "string", group: "card", validation: (rule) => rule.required().max(90) }),
    defineField({
      name: "slug",
      title: "Identifiant d’URL",
      type: "slug",
      group: "card",
      description: "Devient l’adresse /realisations/<identifiant>. Ne plus le modifier après la mise en ligne.",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "pillar",
      title: "Pôle",
      type: "string",
      group: "card",
      options: { list: PILLARS, layout: "radio" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "sectors",
      title: "Secteurs",
      type: "array",
      group: "card",
      description: "Laisser vide si le secteur du client n’est pas connu.",
      of: [defineArrayMember({ type: "string" })],
      options: { list: SECTORS },
    }),
    defineField({
      name: "client",
      title: "Client (ou secteur, si anonymisé)",
      type: "string",
      group: "card",
      description: "Un nom de client ne se publie qu’avec son accord écrit.",
      validation: (rule) => rule.required().max(60),
    }),
    defineField({ name: "location", title: "Lieu", type: "string", group: "card", validation: (rule) => rule.required().max(60) }),
    defineField({ name: "coordinates", title: "Coordonnées (facultatif)", type: "string", group: "card", description: "Ex. « 4°19′S · 15°19′E »." }),
    defineField({
      name: "year",
      title: "Année",
      type: "string",
      group: "card",
      validation: (rule) => rule.required().regex(/^\d{4}$/, { name: "année sur quatre chiffres" }),
    }),
    defineField({ name: "duration", title: "Durée", type: "string", group: "card" }),
    defineField({ name: "summary", title: "Résumé", type: "text", rows: 3, group: "card", validation: (rule) => rule.required().max(320) }),
    defineField({ name: "featured", title: "À la une", type: "boolean", group: "card", initialValue: false }),
    defineField({ name: "context", title: "Contexte", type: "text", rows: 4, group: "story" }),
    defineField({ name: "challenge", title: "Le défi", type: "text", rows: 3, group: "story" }),
    defineField({ name: "solution", title: "Notre solution", type: "text", rows: 8, group: "story", description: "Séparer les paragraphes par une ligne vide." }),
    defineField({ name: "steps", title: "Déroulé", type: "array", group: "story", of: [defineArrayMember({ type: "step" })] }),
    defineField({ name: "figures", title: "Résultats chiffrés", type: "array", group: "story", of: [defineArrayMember({ type: "figure" })], validation: (rule) => rule.max(4) }),
    defineField({ name: "resultsNote", title: "Commentaire des résultats", type: "text", rows: 2, group: "story" }),
    defineField({
      name: "image",
      title: "Photo principale",
      type: "image",
      group: "media",
      options: { hotspot: true },
      description: "Paysage, 1600 px de large au minimum. Uniquement une photo réelle du projet.",
      fields: [defineField({ name: "alt", title: "Texte alternatif", type: "string" })],
    }),
    defineField({
      name: "photoBrief",
      title: "Photo attendue (si aucune photo)",
      type: "string",
      group: "media",
      description: "Tant qu’il n’y a pas de photo, le site affiche un emplacement décrivant la photo à fournir.",
    }),
    defineField({
      name: "gallery",
      title: "Galerie",
      type: "array",
      group: "media",
      of: [defineArrayMember({ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Texte alternatif", type: "string" })] })],
    }),
    defineField({ name: "order", title: "Ordre d’affichage", type: "number", group: "card" }),
  ],
  orderings: [{ title: "Ordre d’affichage", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "location", media: "image" } },
});
