import { levels, tests } from "./index";
import type { LevelId, TestQuestion } from "./types";

/**
 * Placement test (like the book's "Перевір себе" at the start): six questions per
 * level, A0 to C2, taken evenly from each level's final test. The learner moves
 * up while they answer at least four of six correctly.
 */
export interface PlacementSection {
  level: LevelId;
  code: string;
  questions: TestQuestion[];
}

export const PLACEMENT_PER_LEVEL = 6;
export const PLACEMENT_PASS = 4;

export const placement: PlacementSection[] = levels.flatMap((level) => {
  const test = tests.get(level.id);
  if (!test) return [];
  const pool = test.questions;
  const step = pool.length / PLACEMENT_PER_LEVEL;
  const questions = Array.from({ length: Math.min(PLACEMENT_PER_LEVEL, pool.length) }, (_, i) => {
    const q = pool[Math.floor(i * step + step / 2)];
    return { ...q, id: `${level.id}:${q.id}` };
  });
  return [{ level: level.id, code: level.code, questions }];
});
