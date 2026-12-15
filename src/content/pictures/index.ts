import { pictureKey } from "./codepoints";
import type { FluentEntry } from "./fluent";
import fluentIndex from "./fluent-index.json";
import { pictureMap } from "./map";

export { pictureKey } from "./codepoints";
export { pictureMap } from "./map";

const fluent = fluentIndex as Record<string, FluentEntry>;

/** Credit line for the pictures (Fluent Emoji, MIT), shown wherever pictures appear. */
export const pictureCredit = {
  text: "Картинки: Microsoft Fluent Emoji, MIT",
  href: "https://github.com/microsoft/fluentui-emoji",
} as const;

/** Public URL of the picture for an English word or phrase of the course, if it has one. */
export function pictureFor(en: string): string | undefined {
  const emoji = pictureMap[en.trim().toLowerCase()];
  return emoji ? `/pictures/${pictureKey(emoji)}.png` : undefined;
}

/**
 * Words that name an emoji: its CLDR name ("bread", "hot pepper") and, when
 * that is not taken, its first keyword. Later keywords are loose associations
 * ("car" lists "automobile" but "fire" lists "tool") and are left out.
 */
let byWord: Map<string, string> | undefined;
function wordIndex(): Map<string, string> {
  if (byWord) return byWord;
  byWord = new Map();
  for (const pass of [0, 1]) {
    for (const [key, entry] of Object.entries(fluent)) {
      const word = entry.words[pass];
      if (word && !byWord.has(word)) byWord.set(word, key);
    }
  }
  return byWord;
}

/** Emoji key whose Fluent picture shows the word, if a picture exists for it. */
export function fluentKeyFor(en: string): string | undefined {
  const word = en
    .trim()
    .toLowerCase()
    .replace(/^(?:a|an|the|to) /, "");
  return wordIndex().get(word);
}

export function isFluentKey(key: string): boolean {
  return Object.hasOwn(fluent, key);
}

export function fluentEntry(key: string): FluentEntry | undefined {
  return Object.hasOwn(fluent, key) ? fluent[key] : undefined;
}

/**
 * Picture for a word the learner added: the course picture when there is one,
 * otherwise a Fluent emoji found by name, fetched once through /api/picture
 * and kept on disk.
 */
export function pictureForAny(en: string): string | undefined {
  const own = pictureFor(en);
  if (own) return own;
  const key = fluentKeyFor(en);
  return key ? `/api/picture/${key}` : undefined;
}
