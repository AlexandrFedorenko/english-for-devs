/** Practice log and the day streak shown on the dashboard. */
import "server-only";
import type { PracticeSkill } from "@/content/practice";
import { dayKey, streak } from "../dates";
import { getDb } from "../db";
import { touchActivity } from "./shared";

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
