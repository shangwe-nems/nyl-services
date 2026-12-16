/**
 * French typography, applied once to every content string instead of being
 * typed by hand: typographic apostrophe, no-break space before « : » and
 * inside guillemets, narrow no-break space before ; ! ? and between thousands.
 * URLs and identifiers are untouched: none of them contains a space.
 */
const NBSP = " ";
const NNBSP = " ";

export function typo(text: string): string {
  return text
    .replace(/(\p{L})'(\p{L})/gu, "$1’$2")
    .replace(/ :(?=\s|$)/g, `${NBSP}:`)
    .replace(/ ([;!?])(?=\s|$|\))/g, `${NNBSP}$1`)
    .replace(/« /g, `«${NBSP}`)
    .replace(/ »/g, `${NBSP}»`)
    .replace(/(\d) (\d{3})(?!\d)/g, `$1${NNBSP}$2`)
    .replace(/(\d) (kg|t|m|mm|m²|km|kVA|%|h)(?=[\s.,;)]|$)/g, `$1${NBSP}$2`);
}

/** Markers left in the copy for the company to fill in. */
export const TODO_PATTERN = /(\[À (?:COMPLÉTER|CONFIRMER)[^\]]*\])/;
const TODO_GLOBAL = /\s*\[À (?:COMPLÉTER|CONFIRMER)[^\]]*\]/g;

/**
 * Remove the markers from a text. They stay in the source files (and in
 * CONTENU-A-COMPLETER.md) but are never published: a sentence keeps its
 * confirmed part, a text that was only a marker becomes "".
 */
export function stripTodos(text: string): string {
  return TODO_PATTERN.test(text) ? text.replace(TODO_GLOBAL, "").trim() : text;
}

interface Prepared {
  value: unknown;
  /** A string that only held a marker. */
  emptied: boolean;
  /** A list item (no list inside it) one of whose texts only held a marker. */
  drop: boolean;
}

function prepare(value: unknown): Prepared {
  if (typeof value === "string") {
    const text = stripTodos(typo(value));
    return { value: text, emptied: text === "" && value !== "", drop: false };
  }
  if (Array.isArray(value)) {
    const items = value.map(prepare).filter((item) => !item.emptied && !item.drop);
    return { value: items.map((item) => item.value), emptied: false, drop: false };
  }
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value).map(([key, item]) => [key, prepare(item)] as const);
    const isLeaf = entries.every(([, item]) => !Array.isArray(item.value));
    return {
      value: Object.fromEntries(entries.map(([key, item]) => [key, item.value])),
      emptied: false,
      drop: isLeaf && entries.some(([, item]) => item.emptied),
    };
  }
  return { value, emptied: false, drop: false };
}

/**
 * Deep-apply `typo` to every string of a plain data structure and unpublish
 * the markers: a marker inside a sentence is removed, a field that was only a
 * marker becomes "", and a list item missing one of its texts (a figure
 * without its value, an office without its city, a person without a name…)
 * is left out of its list. Pages hide empty fields and empty lists.
 */
export function typoDeep<T>(value: T): T {
  return prepare(value).value as T;
}
