/**
 * Single entry point for the copy. Everything goes through `typoDeep`, so the
 * source files can be written with plain spaces and still render with correct
 * French typography. Switching locale later means importing `./en/*` here.
 */
import { typoDeep } from "~/lib/typo";
import * as catalogue from "./fr/catalogue";
import * as company from "./fr/company";
import * as method from "./fr/method";
import * as pillars from "./fr/pillars";
import * as sectors from "./fr/sectors";
import * as site from "./fr/site";

export const COMPANY = typoDeep(site.COMPANY);
export const LEGAL = typoDeep(site.LEGAL);
export const CONTACT = typoDeep(site.CONTACT);
export const SOCIALS = site.SOCIALS;
export const KEY_FIGURES = typoDeep(site.KEY_FIGURES);

export const PILLARS = typoDeep(pillars.PILLARS);
export const SECTORS = typoDeep(sectors.SECTORS);
export const METHOD = typoDeep(method.METHOD);

export const VALUES = typoDeep(company.VALUES);
export const MISSION = typoDeep(company.MISSION);
export const VISION = typoDeep(company.VISION);
export const TIMELINE = typoDeep(company.TIMELINE);
export const OFFICES = typoDeep(company.OFFICES);
export const COUNTRIES_NOTE = typoDeep(company.COUNTRIES_NOTE);
export const GOVERNANCE = typoDeep(company.GOVERNANCE);
export const TESTIMONIALS = typoDeep(company.TESTIMONIALS);
export const PARTNERS = company.PARTNERS;
export const TEAM = typoDeep(company.TEAM);
export const QHSE = typoDeep(company.QHSE);
export const CAREERS = typoDeep(company.CAREERS);

export const PRODUCT_FAMILIES = typoDeep(catalogue.PRODUCT_FAMILIES);

export const pillarBySlug = (slug: string) => PILLARS.find((pillar) => pillar.slug === slug);
export const sectorBySlug = (slug: string) => SECTORS.find((sector) => sector.slug === slug);

import * as pages from "./fr/pages";
export const PAGES = typoDeep(pages.PAGES);

export { PHOTO_CREDITS } from "./fr/photo-credits";
