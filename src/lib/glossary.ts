import "server-only";
import { cards, lessons, phrasePacks } from "@/content";
import type { Block } from "@/content/types";
import { getPersonalCards } from "./personal-cards";

/*
 * Offline lookup for the selection tooltip: every English word, phrase or
 * sentence the course already translates (flashcards, reading glossaries,
 * examples, phrases) plus the learner's own cards.
 */

/** Lowercase, straight apostrophes, no surrounding punctuation or markup. */
export function glossaryKey(text: string): string {
  return text
    .toLowerCase()
    .replace(/[‘’ʼ]/g, "'")
    .replace(/\*\*|~~/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
}

/** "to deploy", "the build", "a bug" → also findable without the particle. */
function variants(key: string): string[] {
  const out = [key];
  const bare = key.replace(/^(to|the|a|an) /, "");
  if (bare !== key) out.push(bare);
  return out;
}

/** Simple English inflections, tried when the exact form is not in the glossary. */
function baseForms(word: string): string[] {
  const forms: string[] = [];
  const add = (f: string) => f.length > 1 && f !== word && forms.push(f);
  if (word.endsWith("ies")) add(word.slice(0, -3) + "y");
  if (word.endsWith("es")) add(word.slice(0, -2));
  if (word.endsWith("s")) add(word.slice(0, -1));
  if (word.endsWith("ied")) add(word.slice(0, -3) + "y");
  if (word.endsWith("ed")) {
    add(word.slice(0, -2));
    add(word.slice(0, -1));
    if (/(.)\1ed$/.test(word)) add(word.slice(0, -3));
  }
  if (word.endsWith("ing")) {
    add(word.slice(0, -3));
    add(word.slice(0, -3) + "e");
    if (/(.)\1ing$/.test(word)) add(word.slice(0, -4));
  }
  if (word.endsWith("'s")) add(word.slice(0, -2));
  return forms;
}

let index: Map<string, Set<string>> | undefined;

function buildIndex(): Map<string, Set<string>> {
  const map = new Map<string, Set<string>>();
  const put = (en: string, uk: string) => {
    if (!en || !uk) return;
    for (const key of variants(glossaryKey(en))) {
      if (!key) continue;
      const set = map.get(key) ?? new Set<string>();
      set.add(uk.replace(/\*\*|~~/g, "").trim());
      map.set(key, set);
    }
  };
  const blocks = (list: Block[]) => {
    for (const b of list) if (b.type === "examples") for (const e of b.items) put(e.en, e.uk);
  };

  for (const card of cards.values()) {
    put(card.en, card.uk);
    if (card.exampleUk) put(card.example, card.exampleUk);
  }
  for (const lesson of lessons.values()) {
    blocks(lesson.theory);
    for (const g of lesson.reading.glossary ?? []) put(g.en, g.uk);
    // Dialogue lines are left out: they carry the hero's deliberate mistake.
    for (const phrase of lesson.speaking.phrases) put(phrase.en, phrase.uk);
  }
  for (const pack of phrasePacks) for (const p of pack.phrases) put(p.en, p.uk);
  return map;
}

export function lookup(text: string): string[] {
  index ??= buildIndex();
  const key = glossaryKey(text);
  if (!key) return [];
  const own = getPersonalCards()
    .filter((c) => !c.archived && glossaryKey(c.en) === key)
    .map((c) => c.uk);
  const found = new Set<string>(own);
  for (const k of variants(key)) for (const uk of index.get(k) ?? []) found.add(uk);
  if (!found.size && !key.includes(" ")) {
    for (const form of baseForms(key)) {
      for (const uk of index.get(form) ?? []) found.add(uk);
      if (found.size) break;
    }
  }
  return [...found].slice(0, 4);
}
