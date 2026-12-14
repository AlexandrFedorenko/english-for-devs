/**
 * Mistake review: wrong exercise answers come back in small batches after
 * 1, 3 and 7 days, with a similar exercise from the same lesson when possible.
 */
import "server-only";
import { lessons } from "@/content";
import type { Exercise } from "@/content/types";
import { dayKey } from "../dates";
import { getDb } from "../db";
import { touchActivity } from "./shared";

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
