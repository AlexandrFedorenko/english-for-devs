import "server-only";
import type { Lesson } from "@/content/types";
import { getDb } from "../db";
import { iso } from "./shared";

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
