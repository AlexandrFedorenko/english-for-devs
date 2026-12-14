/** Results of level tests and checkpoints. */
import "server-only";
import { getDb } from "../db";
import { iso, touchActivity } from "./shared";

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
