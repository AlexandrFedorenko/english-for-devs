import "server-only";
import { recommendedLevel, type AssessmentSkill, type TaskRating } from "@/content/assessment";
import type { LevelId } from "@/content/types";
import { getWeeklyTask, type WeeklySkill } from "@/content/weekly";
import { getDb } from "./db";
import { weekKey } from "./dates";
import { completePractice } from "./progress";

interface AssessmentResult {
  skill: AssessmentSkill;
  assessedLevel: LevelId;
  rating: TaskRating;
  correct: number | null;
}

/** Latest skill-check result per skill (listening, reading, writing, speaking). */
export function getSkillAssessments() {
  const rows = getDb()
    .prepare(
      "SELECT skill, assessed_level AS assessedLevel, rating, correct FROM skill_assessments",
    )
    .all() as AssessmentResult[];
  return new Map(
    rows.map((row) => [
      row.skill,
      { ...row, recommendation: recommendedLevel(row.assessedLevel, row.rating) },
    ]),
  );
}

export function saveSkillAssessment({ skill, assessedLevel, rating, correct }: AssessmentResult) {
  getDb()
    .prepare(
      `
    INSERT INTO skill_assessments VALUES (?, ?, ?, ?)
    ON CONFLICT (skill) DO UPDATE SET
      assessed_level = excluded.assessed_level, rating = excluded.rating, correct = excluded.correct
  `,
    )
    .run(skill, assessedLevel, rating, correct);
}

interface WeeklyCheck {
  week: string;
  level: LevelId;
  skill: WeeklySkill;
  title: string;
  rating: TaskRating;
  response: string;
}

export function getWeeklyChecks() {
  return getDb()
    .prepare("SELECT * FROM weekly_checks ORDER BY week DESC LIMIT 8")
    .all() as WeeklyCheck[];
}

export function hasWeeklyCheck(week: string): boolean {
  return getDb().prepare("SELECT 1 FROM weekly_checks WHERE week = ?").get(week) !== undefined;
}

export function saveWeeklyCheck(
  week: string,
  level: LevelId,
  rating: TaskRating,
  response: string,
  now: Date = new Date(),
) {
  if (week !== weekKey(now)) return false;
  const task = getWeeklyTask(week, level);
  const db = getDb();
  db.transaction(() => {
    const saved = db
      .prepare("INSERT OR IGNORE INTO weekly_checks VALUES (?, ?, ?, ?, ?, ?)")
      .run(week, level, task.skill, task.title, rating, response);
    if (saved.changes) completePractice(task.skill, now);
  })();
  return true;
}
