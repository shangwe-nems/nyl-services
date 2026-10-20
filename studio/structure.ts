import type { StructureBuilder } from "sanity/structure";

/**
 * Two lists, in the order the page reads them, and nothing else.
 *
 * A single flat list of two types is the whole content model: the site has one
 * page, and every document in it either is a reference or is a plate in the
 * catalogue. Grouping by anything else would only add clicks.
 *
 * Both lists are sorted by each type's default ordering (`order asc`, declared
 * on the schema), so the Studio shows the documents in the order the page does.
 */
export const structure = (S: StructureBuilder) =>
  S.list()
    .title("Contenu")
    .items([
      S.documentTypeListItem("project").title("Réalisations"),
      S.documentTypeListItem("catalogueProduct").title("Catalogue"),
    ]);
