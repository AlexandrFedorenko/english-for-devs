import { courseOrder, lessons, levels } from "./index";
import type { Exercise, LevelId, LevelTest, TestQuestion } from "./types";

/**
 * Checkpoints: a short mixed test after every four lessons of a level, built
 * from the lessons' own exercises (translation drills first, then choice and
 * gap). A final group of one lesson is merged into the previous checkpoint.
 */
export interface Checkpoint {
  id: string;
  level: LevelId;
  number: number;
  lessonIds: string[];
  test: LevelTest;
}

const SIZE = 4;
/** Aim for about 12 questions per checkpoint. */
const TARGET = 12;
const PASS = 70;

type Testable = Extract<Exercise, { type: "choice" | "gap" | "translate" }>;
const testable = (ex: Exercise): ex is Testable =>
  ex.type === "choice" || ex.type === "gap" || ex.type === "translate";

/** Up to `count` exercises spread across the lesson: one drill, then the rest evenly. */
function pick(lessonId: string, count: number): TestQuestion[] {
  const lesson = lessons.get(lessonId)!;
  const pool = lesson.exercises.filter(testable);
  const drills = pool.filter((ex) => ex.id.includes("-d"));
  const others = pool.filter((ex) => !ex.id.includes("-d"));
  const chosen: Testable[] = drills.length ? [drills[drills.length - 1]] : [];
  const step = others.length / Math.max(1, count - chosen.length);
  for (let i = 0; chosen.length < count && i < others.length; i++) {
    const ex = others[Math.min(others.length - 1, Math.floor(i * step + step / 2))];
    if (!chosen.includes(ex)) chosen.push(ex);
  }
  return chosen.map((ex) => ({ ...ex, id: `${lessonId}:${ex.id}`, topic: lessonId }));
}

function build(): Checkpoint[] {
  const result: Checkpoint[] = [];
  for (const level of levels) {
    const ids = courseOrder.filter((id) => lessons.get(id)?.level === level.id);
    const groups: string[][] = [];
    for (let i = 0; i < ids.length; i += SIZE) groups.push(ids.slice(i, i + SIZE));
    if (groups.length > 1 && groups[groups.length - 1].length < 2) {
      groups[groups.length - 2].push(...groups.pop()!);
    }
    groups.forEach((lessonIds, i) => {
      const id = `${level.id}-cp${i + 1}`;
      result.push({
        id,
        level: level.id,
        number: i + 1,
        lessonIds,
        test: {
          level: level.id,
          passPercent: PASS,
          questions: lessonIds.flatMap((lessonId) =>
            pick(lessonId, Math.min(4, Math.ceil(TARGET / lessonIds.length))),
          ),
        },
      });
    });
  }
  return result;
}

export const checkpoints: Checkpoint[] = build();
export const checkpointById: ReadonlyMap<string, Checkpoint> = new Map(
  checkpoints.map((c) => [c.id, c]),
);
/** The checkpoint that follows a lesson, keyed by the last lesson of its group. */
export const checkpointAfter: ReadonlyMap<string, Checkpoint> = new Map(
  checkpoints.map((c) => [c.lessonIds[c.lessonIds.length - 1], c]),
);

export function findReadyCheckpoint(
  completed: ReadonlySet<string>,
  results: readonly { level: string; correct: number; total: number }[],
  lessonId?: string,
) {
  return checkpoints.find(
    ({ id, lessonIds, test }) =>
      (!lessonId || lessonIds.includes(lessonId)) &&
      lessonIds.every((lesson) => completed.has(lesson)) &&
      !results.some(
        (result) =>
          result.level === id &&
          result.total > 0 &&
          Math.round((result.correct / result.total) * 100) >= test.passPercent,
      ),
  );
}
