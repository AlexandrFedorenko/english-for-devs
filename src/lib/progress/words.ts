/**
 * Word trainer progress: learning new words into the FSRS deck, pack stars,
 * and the list of words the learner keeps getting wrong in the word games.
 *
 * Games never change the FSRS schedule: only a deliberate recall (a flashcard,
 * or the first time a word is learned) is graded, so the schedule stays honest.
 */
import "server-only";
import { cards as allCards, wordPacks, type DeckCard } from "@/content";
import { getDb } from "../db";
import { getPersonalCard, toDeckCard } from "../personal-cards";
import { deserialize, newCard, NEW_CARDS_PER_DAY, serialize, State, type Grade } from "../srs";
import { learnGrade, packStars, ROUND_SIZE, type WordProgress } from "../word-trainer";
import { getDeck, newCardsDoneToday, rateCard } from "./cards";
import { iso, touchActivity } from "./shared";

/** A word mistake is cleared after this many right answers in a row. */
export const MISTAKE_CLEAR_STREAK = 2;

const isPhrase = (card: DeckCard) => card.source.startsWith("ph-");

/**
 * A card the word trainer can use: a lesson or word-pack word, or one of the
 * learner's own cards that is not archived. Phrasebook entries are not words.
 */
export function wordCard(cardId: string): DeckCard | undefined {
  if (cardId.startsWith("personal:")) {
    const own = getPersonalCard(cardId);
    return own && !own.archived ? toDeckCard(own) : undefined;
  }
  const card = allCards.get(cardId);
  return card && !isPhrase(card) ? card : undefined;
}

export function isWordCard(cardId: string): boolean {
  return wordCard(cardId) !== undefined;
}

function progressByCard(ids: readonly string[]): Map<string, WordProgress> {
  const out = new Map<string, WordProgress>();
  if (ids.length === 0) return out;
  const db = getDb();
  const statement = db.prepare("SELECT state, fsrs FROM card_state WHERE card_id = ?");
  for (const id of ids) {
    const row = statement.get(id) as { state: number; fsrs: string } | undefined;
    if (row) out.set(id, { state: row.state, stability: deserialize(row.fsrs).stability });
  }
  return out;
}

export interface PackProgress {
  stars: 0 | 1 | 2 | 3;
  learned: number;
  total: number;
}

/** Stars and learned counts for every word pack, keyed by pack id. */
export function getPackProgress(): Map<string, PackProgress> {
  const rows = getDb()
    .prepare("SELECT card_id, state, fsrs FROM card_state WHERE card_id LIKE 'w-%'")
    .all() as { card_id: string; state: number; fsrs: string }[];
  const byId = new Map(
    rows.map((r) => [r.card_id, { state: r.state, stability: deserialize(r.fsrs).stability }]),
  );
  return new Map(
    wordPacks.map((pack) => [pack.id, packStars(pack.words.map((w) => byId.get(w.id)))]),
  );
}

/** How many new words can still be learned today (shared with flashcards). */
export function newWordsLeftToday(now: Date = new Date()): number {
  return Math.max(0, NEW_CARDS_PER_DAY - newCardsDoneToday(now));
}

/**
 * The next words of a pack to learn: not yet studied, in pack order, at most
 * one round and never past today's limit of new cards.
 */
export function getLearnBatch(cardIds: readonly string[], now: Date = new Date()): string[] {
  const progress = progressByCard(cardIds);
  const fresh = cardIds.filter((id) => {
    const p = progress.get(id);
    return !p || p.state === State.New;
  });
  return fresh.slice(0, Math.min(ROUND_SIZE, newWordsLeftToday(now)));
}

/**
 * Records a word learned in the trainer. A word seen for the first time joins
 * the deck and gets its first FSRS grade from the number of mistakes; a word
 * already being reviewed keeps its schedule. Returns whether it was graded.
 */
export function learnWord(cardId: string, errors: number, now: Date = new Date()): boolean {
  if (!isWordCard(cardId)) throw new Error(`Not a word card: ${cardId}`);
  const db = getDb();
  return db
    .transaction(() => {
      const fresh = newCard(now);
      db.prepare(
        "INSERT OR IGNORE INTO card_state (card_id, due, state, fsrs, created_at) VALUES (?, ?, ?, ?, ?)",
      ).run(cardId, iso(fresh.due), fresh.state, serialize(fresh), iso(now));
      const row = db.prepare("SELECT state FROM card_state WHERE card_id = ?").get(cardId) as {
        state: number;
      };
      touchActivity(now);
      if (row.state !== State.New || newWordsLeftToday(now) === 0) return false;
      return rateCard(cardId, learnGrade(errors) as Grade, now);
    })
    .immediate();
}

/** A game answer: a miss adds the word to the mistake list, right answers clear it. */
export function recordWordResult(cardId: string, correct: boolean, now: Date = new Date()) {
  if (!isWordCard(cardId)) throw new Error(`Not a word card: ${cardId}`);
  const db = getDb();
  db.transaction(() => {
    if (!correct) {
      db.prepare(
        `INSERT INTO word_mistakes (card_id, misses, streak, last_missed) VALUES (?, 1, 0, ?)
         ON CONFLICT (card_id) DO UPDATE SET misses = misses + 1, streak = 0, last_missed = excluded.last_missed`,
      ).run(cardId, iso(now));
    } else {
      db.prepare("UPDATE word_mistakes SET streak = streak + 1 WHERE card_id = ?").run(cardId);
      db.prepare("DELETE FROM word_mistakes WHERE card_id = ? AND streak >= ?").run(
        cardId,
        MISTAKE_CLEAR_STREAK,
      );
    }
    touchActivity(now);
  })();
}

/** Words with open mistakes, the most missed first. */
export function getMistakeWords(limit = 50): DeckCard[] {
  const rows = getDb()
    .prepare("SELECT card_id FROM word_mistakes ORDER BY misses DESC, last_missed DESC LIMIT ?")
    .all(limit) as { card_id: string }[];
  return rows.flatMap((r) => wordCard(r.card_id) ?? []);
}

/** At most this many words go to the "my cards" games, so the page stays small. */
export const MY_WORDS_LIMIT = 300;

/**
 * Words for the "my cards" trainer: every word in the learner's deck — lesson
 * words, added packs and their own cards — except phrasebook entries.
 *
 * `learnIds` are the words still waiting for their first study, the learner's
 * own cards first and the newest of them first: a word they just added is the
 * next one to learn. `words` holds them plus the studied words for the games,
 * the most recently added first.
 */
export function getMyWords(now: Date = new Date()): { words: DeckCard[]; learnIds: string[] } {
  const deck = getDeck().filter((entry) => !isPhrase(entry.card));
  const newest = [...deck].reverse();
  const waiting = newest.filter((entry) => entry.state === State.New);
  const own = (entry: (typeof deck)[number]) => entry.id.startsWith("personal:");
  const learnIds = [...waiting.filter(own), ...waiting.filter((e) => !own(e)).reverse()]
    .slice(0, Math.min(ROUND_SIZE, newWordsLeftToday(now)))
    .map((entry) => entry.id);
  const learn = new Set(learnIds);
  const studied = newest.filter((entry) => entry.state !== State.New);
  const words = [
    ...deck.filter((entry) => learn.has(entry.id)),
    ...studied.slice(0, MY_WORDS_LIMIT - learn.size),
  ].map((entry) => ({ ...entry.card, id: entry.id }));
  return { words, learnIds };
}

export function countMistakeWords(): number {
  return getDb().prepare("SELECT COUNT(*) FROM word_mistakes").pluck().get() as number;
}
