/**
 * Flashcards: the FSRS review queue, ratings, the learner's deck and word packs.
 * Course cards and personal cards share one queue.
 */
import "server-only";
import { cards as allCards, packCardIds, type DeckCard } from "@/content";
import { getDb } from "../db";
import { getPersonalCard, getPersonalCards, toDeckCard } from "../personal-cards";
import {
  deserialize,
  newCard,
  NEW_CARDS_PER_DAY,
  previewIntervals,
  review,
  serialize,
  State,
  type Grade,
} from "../srs";
import { iso, touchActivity } from "./shared";

const LEARN_AHEAD_MS = 15 * 60 * 1000;

interface CardRow {
  card_id: string;
  due: string;
  state: number;
  fsrs: string;
  created_at: string;
}

export interface ReviewItem {
  id: string;
  card: DeckCard;
  isNew: boolean;
  intervals: Record<number, string>;
  reps: number;
  revision: number;
}

/** New cards first studied since midnight; the daily limit counts these. */
export function newCardsDoneToday(now: Date): number {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const row = getDb()
    .prepare("SELECT COUNT(*) AS n FROM review_log WHERE was_new = 1 AND reviewed_at >= ?")
    .get(iso(start)) as { n: number };
  return row.n;
}

/** Cards to study now: everything due, plus a daily-capped batch of new cards. */
export function getReviewQueue(now: Date = new Date()): ReviewItem[] {
  // Like Anki's "learn ahead": cards in short learning steps are shown in the
  // same session instead of making the learner wait a few minutes.
  const ahead = new Date(now.getTime() + LEARN_AHEAD_MS);
  const db = getDb();
  const due = db
    .prepare(
      `SELECT * FROM card_state
       WHERE (state = ? AND due <= ?) OR (state IN (?, ?) AND due <= ?)
       ORDER BY due`,
    )
    .all(State.Review, iso(now), State.Learning, State.Relearning, iso(ahead)) as CardRow[];
  const newLeft = Math.max(0, NEW_CARDS_PER_DAY - newCardsDoneToday(now));
  const personal = new Map(
    getPersonalCards()
      .filter((card) => !card.archived)
      .map((card) => [card.id, card]),
  );
  const fresh = db
    .prepare("SELECT * FROM card_state WHERE state = ? ORDER BY created_at, rowid")
    .iterate(State.New) as Iterable<CardRow>;
  const queue: ReviewItem[] = [];

  function add(row: CardRow): boolean {
    const privateCard = personal.get(row.card_id);
    const card = privateCard ? toDeckCard(privateCard) : allCards.get(row.card_id);
    if (!card) return false;
    const state = deserialize(row.fsrs);
    queue.push({
      id: row.card_id,
      card,
      isNew: row.state === State.New,
      intervals: previewIntervals(state, now),
      reps: state.reps,
      revision: privateCard?.revision ?? 0,
    });
    return true;
  }

  for (const row of due) add(row);
  let remaining = newLeft;
  if (remaining > 0) {
    for (const row of fresh) {
      if (add(row)) remaining--;
      if (remaining === 0) break;
    }
  }
  return queue;
}

export function rateCard(
  cardId: string,
  grade: Grade,
  now: Date = new Date(),
  expected?: Pick<ReviewItem, "reps" | "revision">,
): boolean {
  const db = getDb();
  return db
    .transaction(() => {
      const row = db.prepare("SELECT * FROM card_state WHERE card_id = ?").get(cardId) as
        CardRow | undefined;
      if (!row) return false;
      const personal = allCards.has(cardId) ? undefined : getPersonalCard(cardId);
      if (personal?.archived || (!personal && !allCards.has(cardId))) return false;
      const state = deserialize(row.fsrs);
      if (
        expected &&
        (expected.reps !== state.reps || expected.revision !== (personal?.revision ?? 0))
      ) {
        return false;
      }
      const next = review(state, grade, now);
      db.prepare("UPDATE card_state SET due = ?, state = ?, fsrs = ? WHERE card_id = ?").run(
        iso(next.due),
        next.state,
        serialize(next),
        cardId,
      );
      db.prepare(
        "INSERT INTO review_log (card_id, rating, was_new, reviewed_at) VALUES (?, ?, ?, ?)",
      ).run(cardId, grade, row.state === State.New ? 1 : 0, iso(now));
      touchActivity(now);
      return true;
    })
    .immediate();
}

export interface DeckEntry {
  id: string;
  card: DeckCard;
  due: string;
  state: number;
  stability: number;
}

export function getDeck(): DeckEntry[] {
  const rows = getDb()
    .prepare("SELECT * FROM card_state ORDER BY created_at, rowid")
    .all() as CardRow[];
  const personal = new Map(
    getPersonalCards()
      .filter((card) => !card.archived)
      .map((card) => [card.id, toDeckCard(card)]),
  );
  return rows.flatMap((row) => {
    const card = personal.get(row.card_id) ?? allCards.get(row.card_id);
    return card
      ? [
          {
            id: row.card_id,
            card,
            due: row.due,
            state: row.state,
            stability: deserialize(row.fsrs).stability,
          },
        ]
      : [];
  });
}

/** Adds every card of a phrase or word pack to the deck; cards already there are kept as they are. */
export function addPack(packId: string) {
  const ids = packCardIds(packId);
  if (!ids) throw new Error(`Unknown pack: ${packId}`);
  const now = new Date();
  const db = getDb();
  db.transaction(() => {
    const insert = db.prepare(
      "INSERT OR IGNORE INTO card_state (card_id, due, state, fsrs, created_at) VALUES (?, ?, ?, ?, ?)",
    );
    for (const id of ids) {
      const fresh = newCard(now);
      insert.run(id, iso(fresh.due), fresh.state, serialize(fresh), iso(now));
    }
  })();
}

/** Ids of all cards already in the learner's deck. */
export function getDeckIds(): Set<string> {
  const rows = getDb().prepare("SELECT card_id FROM card_state").all() as { card_id: string }[];
  return new Set(rows.map((r) => r.card_id));
}
