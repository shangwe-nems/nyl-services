import { catalogueProduct } from "./catalogueProduct";
import { figure } from "./objects/figure";
import { spec } from "./objects/spec";
import { project } from "./project";

/**
 * Everything the Studio knows about.
 *
 * Two documents and two objects: the objects only exist inside a document, and
 * neither is reusable elsewhere, but naming them keeps the Studio's array
 * editors labelled ("Ajouter un chiffre clé") instead of generic.
 */
export const schemaTypes = [project, catalogueProduct, figure, spec];
