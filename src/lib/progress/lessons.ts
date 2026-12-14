/**
 * Lesson progress: completed lessons, where to continue, and exercise attempts.
 */
import "server-only";
import { courseOrder, lessons } from "@/content";
import { getDb } from "../db";
import { newCard, serialize } from "../srs";
import { getSetting } from "./settings";
import { iso, touchActivity } from "./shared";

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
