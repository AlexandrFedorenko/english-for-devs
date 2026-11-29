import "server-only";
import type { Lesson } from "@/content/types";
import { cards as allCards, courseOrder, lessons, packCardIds, type DeckCard } from "@/content";
import type { PracticeSkill } from "@/content/practice";
import type { Exercise } from "@/content/types";
import { dayKey, streak } from "./dates";
import { getDb } from "./db";
import { getPersonalCard, getPersonalCards, toDeckCard } from "./personal-cards";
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
  getDb().prepare("INSERT OR IGNORE INTO activity (day) VALUES (?)").run(dayKey(now));
}

/* ------------------------------- Lessons ------------------------------ */

export interface LessonProgress {
  completedAt: string;
  score: number;
}

export function getLessonProgress(): Map<string, LessonProgress> {
  const rows = getDb()
    .prepare("SELECT lesson_id, completed_at, score FROM lesson_progress")
    .all() as {
    lesson_id: string;
    completed_at: string;
    score: number;
  }[];
  return new Map(rows.map((r) => [r.lesson_id, { completedAt: r.completed_at, score: r.score }]));
}

/* --------------------------- Accepted answers -------------------------- */

/**
 * The learner's own answers they marked as correct ("Мій варіант теж правильний").
 * They count as correct from then on, and the wrong attempts with that answer
 * leave the mistake review.
 */
export function acceptAnswer(
  lessonId: string,
  exerciseId: string,
  answer: string,
  now = new Date(),
) {
  const db = getDb();
  const clean = answer.trim().slice(0, 500);
  db.transaction(() => {
    db.prepare(
      "INSERT OR IGNORE INTO accepted_answers (lesson_id, exercise_id, answer, created_at) VALUES (?, ?, ?, ?)",
    ).run(lessonId, exerciseId, clean, iso(now));
    const wrong = db
      .prepare(
        "SELECT id FROM attempts WHERE lesson_id = ? AND exercise_id = ? AND verdict = 'wrong' AND answer = ?",
      )
      .all(lessonId, exerciseId, answer.slice(0, 2000)) as { id: number }[];
    for (const { id } of wrong) {
      db.prepare("DELETE FROM mistake_reviews WHERE wrong_attempt_id = ?").run(id);
      db.prepare("DELETE FROM attempts WHERE id = ?").run(id);
    }
    db.prepare(
      "INSERT INTO attempts (lesson_id, exercise_id, verdict, answer, created_at) VALUES (?, ?, 'correct', ?, ?)",
    ).run(lessonId, exerciseId, clean, iso(now));
  })();
}

/** Accepted answers of one lesson: exercise id → answers. */
export function getAcceptedAnswers(lessonId: string): Record<string, string[]> {
  const rows = getDb()
    .prepare("SELECT exercise_id, answer FROM accepted_answers WHERE lesson_id = ?")
    .all(lessonId) as { exercise_id: string; answer: string }[];
  const map: Record<string, string[]> = {};
  for (const r of rows) (map[r.exercise_id] ??= []).push(r.answer);
  return map;
}

/** Adds accepted answers to a lesson's gap and translation exercises. */
export function withAcceptedAnswers<T extends { id: string; exercises: Lesson["exercises"] }>(
  lesson: T,
): T {
  const accepted = getAcceptedAnswers(lesson.id);
  return {
    ...lesson,
    exercises: lesson.exercises.map((ex) =>
      (ex.type === "gap" || ex.type === "translate") && accepted[ex.id]
        ? { ...ex, answers: [...ex.answers, ...accepted[ex.id]] }
        : ex,
    ),
  };
}

/* ------------------------------ Settings ------------------------------ */

export function getSetting(key: string): string | undefined {
  const row = getDb().prepare("SELECT value FROM app_settings WHERE key = ?").get(key) as
    { value: string } | undefined;
  return row?.value;
}

export function setSetting(key: string, value: string | null) {
  if (value === null) getDb().prepare("DELETE FROM app_settings WHERE key = ?").run(key);
  else
    getDb()
      .prepare(
        "INSERT INTO app_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
      )
      .run(key, value);
}

/** Where the placement test suggested starting; earlier lessons are skipped, not completed. */
export function getStartLessonId(): string | undefined {
  const id = getSetting("start_lesson");
  return id && lessons.has(id) ? id : undefined;
}

/**
 * First written lesson that is not completed yet, counting from the lesson the
 * placement test suggested (if any); falls back to the very beginning.
 */
export function getNextLessonId(done = getLessonProgress()): string | undefined {
  const open = (id: string) => lessons.has(id) && !done.has(id);
  const start = getStartLessonId();
  const from = start ? courseOrder.indexOf(start) : 0;
  return courseOrder.slice(from).find(open) ?? courseOrder.find(open);
}

export function recordAttempt(
  lessonId: string,
  exerciseId: string,
  verdict: string,
  answer: string,
) {
  const now = new Date();
  getDb()
    .prepare(
      "INSERT INTO attempts (lesson_id, exercise_id, verdict, answer, created_at) VALUES (?, ?, ?, ?, ?)",
    )
    .run(lessonId, exerciseId, verdict, answer.slice(0, 2000), iso(now));
  touchActivity(now);
}

/* -------------------------- Mistake review --------------------------- */

const MISTAKE_BATCH_SIZE = 5;
const MISTAKE_INTERVALS = [1, 3, 7];

export interface MistakeItem {
  attemptId: number;
  lessonId: string;
  grammar: string;
  exercise: Exclude<Exercise, { type: "write" }>;
  alternate: boolean;
}

export function getMistakeQueue(now: Date = new Date()): MistakeItem[] {
  const rows = getDb()
    .prepare(
      `
      WITH recent AS (
        SELECT lesson_id, exercise_id, MAX(id) AS attempt_id
        FROM attempts WHERE verdict = 'wrong' GROUP BY lesson_id, exercise_id
      )
      SELECT recent.*, COALESCE(review.correct_streak, 0) AS stage
      FROM recent LEFT JOIN mistake_reviews review ON review.wrong_attempt_id = recent.attempt_id
      WHERE review.wrong_attempt_id IS NULL OR review.due_day <= ?
      ORDER BY review.due_day IS NULL, review.due_day, recent.attempt_id DESC
    `,
    )
    .all(dayKey(now)) as {
    lesson_id: string;
    exercise_id: string;
    attempt_id: number;
    stage: number;
  }[];

  const queue: MistakeItem[] = [];
  for (const row of rows) {
    const lesson = lessons.get(row.lesson_id);
    const original = lesson?.exercises.find((exercise) => exercise.id === row.exercise_id);
    if (!lesson || !original || original.type === "write") continue;

    const alternatives = lesson.exercises.filter(
      (exercise) => exercise.type === original.type && exercise.id !== original.id,
    );
    const exercise = (row.stage > 0 ? alternatives[row.stage - 1] : undefined) ?? original;
    if (exercise.type === "write") continue;

    queue.push({
      attemptId: row.attempt_id,
      lessonId: lesson.id,
      grammar: lesson.grammar,
      exercise,
      alternate: exercise.id !== original.id,
    });
    if (queue.length === MISTAKE_BATCH_SIZE) break;
  }
  return queue;
}

export function recordMistakeReview(attemptId: number, correct: boolean, now: Date = new Date()) {
  const db = getDb();
  db.transaction(() => {
    const row = db
      .prepare(
        `
        SELECT a.lesson_id, a.exercise_id, r.correct_streak AS stage, r.due_day
        FROM attempts a LEFT JOIN mistake_reviews r ON r.wrong_attempt_id = a.id
        WHERE a.id = ? AND a.verdict = 'wrong' AND NOT EXISTS (
          SELECT 1 FROM attempts newer WHERE newer.lesson_id = a.lesson_id
          AND newer.exercise_id = a.exercise_id AND newer.verdict = 'wrong' AND newer.id > a.id
        )
      `,
      )
      .get(attemptId) as
      | { lesson_id: string; exercise_id: string; stage: number | null; due_day: string | null }
      | undefined;
    if (!row || (row.stage !== null && (row.due_day === null || row.due_day > dayKey(now)))) return;
    const exercise = lessons.get(row.lesson_id)?.exercises.find((ex) => ex.id === row.exercise_id);
    if (!exercise || exercise.type === "write") return;

    const stage = row.stage ?? 0;
    const interval = correct ? MISTAKE_INTERVALS[stage] : 1;
    const due = new Date(now);
    if (interval !== undefined) due.setDate(due.getDate() + interval);
    db.prepare(
      `
      INSERT INTO mistake_reviews (wrong_attempt_id, correct_streak, due_day) VALUES (?, ?, ?)
      ON CONFLICT (wrong_attempt_id) DO UPDATE SET
        correct_streak = excluded.correct_streak, due_day = excluded.due_day
    `,
    ).run(attemptId, correct ? stage + 1 : 0, interval === undefined ? null : dayKey(due));
    touchActivity(now);
  }).immediate();
}

/** Marks the lesson done (keeps the best score) and unlocks its flashcards. */
export function completeLesson(lessonId: string, score: number) {
  const lesson = lessons.get(lessonId);
  if (!lesson) throw new Error(`Unknown lesson: ${lessonId}`);
  const now = new Date();
  const db = getDb();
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
  card: DeckCard;
  isNew: boolean;
  intervals: Record<number, string>;
  reps: number;
  revision: number;
}

function newCardsDoneToday(now: Date): number {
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
  getDb()
    .prepare(
      "INSERT INTO test_results (level, correct, total, weak, created_at) VALUES (?, ?, ?, ?, ?)",
    )
    .run(level, correct, total, JSON.stringify(weak), iso(now));
  touchActivity(now);
}

export function getTestResults(): TestResult[] {
  const rows = getDb().prepare("SELECT * FROM test_results ORDER BY created_at DESC").all() as {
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

export function completePractice(skill: PracticeSkill, now: Date = new Date()) {
  const db = getDb();
  db.transaction(() => {
    db.prepare("INSERT OR IGNORE INTO practice_log (day, skill) VALUES (?, ?)").run(
      dayKey(now),
      skill,
    );
    touchActivity(now);
  })();
}

export function getPracticeWeek(now: Date = new Date()) {
  const start = new Date(now);
  start.setDate(start.getDate() - 6);
  const today = dayKey(now);
  const rows = getDb()
    .prepare("SELECT day, skill FROM practice_log WHERE day BETWEEN ? AND ?")
    .all(dayKey(start), today) as { day: string; skill: PracticeSkill }[];

  const daysBySkill = new Map<PracticeSkill, number>();
  const doneToday = new Set<PracticeSkill>();
  for (const { day, skill } of rows) {
    daysBySkill.set(skill, (daysBySkill.get(skill) ?? 0) + 1);
    if (day === today) doneToday.add(skill);
  }
  return { daysBySkill, doneToday };
}

export function getStreak(now: Date = new Date()): number {
  const rows = getDb().prepare("SELECT day FROM activity").all() as { day: string }[];
  return streak(
    rows.map((r) => r.day),
    now,
  );
}
