import "server-only";
import { dayKey } from "../dates";
import { getDb } from "../db";

/** Timestamps are stored as ISO strings in SQLite. */
export const iso = (d: Date) => d.toISOString();

/** Marks the day as active; feeds the streak on the dashboard. */
export function touchActivity(now: Date) {
  getDb().prepare("INSERT OR IGNORE INTO activity (day) VALUES (?)").run(dayKey(now));
}
