import "server-only";
import { cards as allCards, courseOrder, lessons, phrasePacks } from "@/content";
import { dayKey, streak } from "./dates";
import { db } from "./db";
import {
  deserialize,
  newCard,
  NEW_CARDS_PER_DAY,
  previewIntervals,
  review,
  serialize,
  State,
  type Grade,
} from "./srs";

const iso = (d: Date) => d.toISOString();

function touchActivity(now: Date) {
  db.prepare("INSERT OR IGNORE INTO activity (day) VALUES (?)").run(dayKey(now));
}

/* ------------------------------- Lessons ------------------------------ */

export interface LessonProgress {
  completedAt: string;
  score: number;
}

export function getLessonProgress(): Map<string, LessonProgress> {
  const rows = db.prepare("SELECT lesson_id, completed_at, score FROM lesson_progress").all() as {
    lesson_id: string;
    completed_at: string;
    score: number;
  }[];
  return new Map(rows.map((r) => [r.lesson_id, { completedAt: r.completed_at, score: r.score }]));
}

/** First written lesson that is not completed yet. */
export function getNextLessonId(): string | undefined {
  const done = getLessonProgress();
  return courseOrder.find((id) => lessons.has(id) && !done.has(id));
}

export function recordAttempt(
  lessonId: string,
  exerciseId: string,
  verdict: string,
  answer: string,
) {
  const now = new Date();
  db.prepare(
    "INSERT INTO attempts (lesson_id, exercise_id, verdict, answer, created_at) VALUES (?, ?, ?, ?, ?)",
  ).run(lessonId, exerciseId, verdict, answer.slice(0, 2000), iso(now));
  touchActivity(now);
}

/** Marks the lesson done (keeps the best score) and unlocks its flashcards. */
export function completeLesson(lessonId: string, score: number) {
  const lesson = lessons.get(lessonId);
  if (!lesson) throw new Error(`Unknown lesson: ${lessonId}`);
  const now = new Date();
  db.transaction(() => {
    db.prepare(
      `INSERT INTO lesson_progress (lesson_id, completed_at, score) VALUES (?, ?, ?)
       ON CONFLICT (lesson_id) DO UPDATE SET score = MAX(score, excluded.score)`,
    ).run(lessonId, iso(now), Math.round(score));
    const insert = db.prepare(
      "INSERT OR IGNORE INTO card_state (card_id, due, state, fsrs, created_at) VALUES (?, ?, ?, ?, ?)",
    );
    for (const card of lesson.cards) {
      const fresh = newCard(now);
      insert.run(card.id, iso(fresh.due), fresh.state, serialize(fresh), iso(now));
    }
    touchActivity(now);
  })();
}

/* ------------------------------ Flashcards ---------------------------- */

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
  isNew: boolean;
  intervals: Record<number, string>;
}

function newCardsDoneToday(now: Date): number {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const row = db
    .prepare("SELECT COUNT(*) AS n FROM review_log WHERE was_new = 1 AND reviewed_at >= ?")
    .get(iso(start)) as { n: number };
  return row.n;
}

/** Cards to study now: everything due, plus a daily-capped batch of new cards. */
export function getReviewQueue(now: Date = new Date()): ReviewItem[] {
  // Like Anki's "learn ahead": cards in short learning steps are shown in the
  // same session instead of making the learner wait a few minutes.
  const ahead = new Date(now.getTime() + LEARN_AHEAD_MS);
  const due = db
    .prepare(
      `SELECT * FROM card_state
       WHERE (state = ? AND due <= ?) OR (state IN (?, ?) AND due <= ?)
       ORDER BY due`,
    )
    .all(State.Review, iso(now), State.Learning, State.Relearning, iso(ahead)) as CardRow[];
  const newLeft = Math.max(0, NEW_CARDS_PER_DAY - newCardsDoneToday(now));
  const fresh = db
    .prepare("SELECT * FROM card_state WHERE state = ? ORDER BY created_at, rowid LIMIT ?")
    .all(State.New, newLeft) as CardRow[];
  return [...due, ...fresh]
    .filter((r) => allCards.has(r.card_id))
    .map((r) => ({
      id: r.card_id,
      isNew: r.state === State.New,
      intervals: previewIntervals(deserialize(r.fsrs), now),
    }));
}

export function rateCard(cardId: string, grade: Grade, now: Date = new Date()) {
  const row = db.prepare("SELECT * FROM card_state WHERE card_id = ?").get(cardId) as
    CardRow | undefined;
  if (!row) throw new Error(`Card is not unlocked: ${cardId}`);
  const next = review(deserialize(row.fsrs), grade, now);
  db.transaction(() => {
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
  })();
}

export interface DeckEntry {
  id: string;
  due: string;
  state: number;
  stability: number;
}

export function getDeck(): DeckEntry[] {
  const rows = db.prepare("SELECT * FROM card_state ORDER BY created_at, rowid").all() as CardRow[];
  return rows
    .filter((r) => allCards.has(r.card_id))
    .map((r) => ({
      id: r.card_id,
      due: r.due,
      state: r.state,
      stability: deserialize(r.fsrs).stability,
    }));
}

/** Adds every phrase of a pack to the deck; already added phrases are kept as they are. */
export function addPhrasePack(packId: string) {
  const pack = phrasePacks.find((p) => p.id === packId);
  if (!pack) throw new Error(`Unknown phrase pack: ${packId}`);
  const now = new Date();
  db.transaction(() => {
    const insert = db.prepare(
      "INSERT OR IGNORE INTO card_state (card_id, due, state, fsrs, created_at) VALUES (?, ?, ?, ?, ?)",
    );
    for (const phrase of pack.phrases) {
      const fresh = newCard(now);
      insert.run(phrase.id, iso(fresh.due), fresh.state, serialize(fresh), iso(now));
    }
  })();
}

/** Ids of all cards already in the learner's deck. */
export function getDeckIds(): Set<string> {
  const rows = db.prepare("SELECT card_id FROM card_state").all() as { card_id: string }[];
  return new Set(rows.map((r) => r.card_id));
}

/* -------------------------------- Tests ------------------------------- */

export interface TestResult {
  level: string;
  correct: number;
  total: number;
  weak: string[];
  createdAt: string;
}

export function saveTestResult(level: string, correct: number, total: number, weak: string[]) {
  const now = new Date();
  db.prepare(
    "INSERT INTO test_results (level, correct, total, weak, created_at) VALUES (?, ?, ?, ?, ?)",
  ).run(level, correct, total, JSON.stringify(weak), iso(now));
  touchActivity(now);
}

export function getTestResults(): TestResult[] {
  const rows = db.prepare("SELECT * FROM test_results ORDER BY created_at DESC").all() as {
    level: string;
    correct: number;
    total: number;
    weak: string;
    created_at: string;
  }[];
  return rows.map((r) => ({
    level: r.level,
    correct: r.correct,
    total: r.total,
    weak: JSON.parse(r.weak) as string[],
    createdAt: r.created_at,
  }));
}

/* -------------------------------- Stats ------------------------------- */

export function getStreak(now: Date = new Date()): number {
  const rows = db.prepare("SELECT day FROM activity").all() as { day: string }[];
  return streak(
    rows.map((r) => r.day),
    now,
  );
}
