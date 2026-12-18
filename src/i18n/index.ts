import { typoDeep } from "~/lib/typo";
import { fr } from "./fr";

/**
 * Interface strings, with the i18next calling convention kept on purpose:
 * `const { t } = useTranslation(); t("nav.home")`, `{{name}}` interpolation and
 * `_one` / `_other` plurals chosen by Intl.PluralRules. A full i18n library
 * would add ~40 kB of JavaScript to every page for one locale; swapping one in
 * later only means changing this file.
 *
 * Adding a language: write `en.ts` with the same shape (`typeof fr` enforces
 * it), add it to DICTIONARIES and pass the locale from a route segment.
 */
const DICTIONARIES = { fr: typoDeep(fr) } as const;
type Locale = keyof typeof DICTIONARIES;
const LOCALE: Locale = "fr";

type Params = Record<string, string | number> & { count?: number };

const plurals = new Intl.PluralRules(LOCALE);

function lookup(key: string): unknown {
  let node: unknown = DICTIONARIES[LOCALE];
  for (const part of key.split(".")) {
    node =
      node !== null && typeof node === "object"
        ? (node as Record<string, unknown>)[part]
        : undefined;
  }
  return node;
}

export function t(key: string, params?: Params): string {
  let value =
    params?.count !== undefined ? lookup(`${key}_${plurals.select(params.count)}`) : undefined;
  value ??= lookup(params?.count !== undefined ? `${key}_other` : key) ?? lookup(key);
  if (typeof value !== "string") {
    if (import.meta.env.DEV) console.warn(`i18n: missing key « ${key} »`);
    return key;
  }
  if (!params) return value;
  return value.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, name: string) => {
    const param = params[name];
    if (param === undefined) return match;
    return typeof param === "number" ? param.toLocaleString(LOCALE) : param;
  });
}

const translation = { t, i18n: { language: LOCALE } };

/** Same shape as react-i18next's hook, so components read naturally. */
export const useTranslation = () => translation;
