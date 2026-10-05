import { a0_01 } from "./lessons/a0/a0-01";
import { a0_02 } from "./lessons/a0/a0-02";
import { a0_03 } from "./lessons/a0/a0-03";
import { a0_04 } from "./lessons/a0/a0-04";
import { a0_05 } from "./lessons/a0/a0-05";
import { a0_06 } from "./lessons/a0/a0-06";
import { levels } from "./levels";
import { reference } from "./reference";
import { a0Test } from "./tests/a0";
import type { Card, Lesson, LevelId, LevelTest } from "./types";

/** Register new lessons and tests here; everything else is derived. */
const lessonList: Lesson[] = [a0_01, a0_02, a0_03, a0_04, a0_05, a0_06];
const testList: LevelTest[] = [a0Test];

export { levels, reference };

export const lessons: ReadonlyMap<string, Lesson> = new Map(lessonList.map((x) => [x.id, x]));
export const tests: ReadonlyMap<LevelId, LevelTest> = new Map(testList.map((x) => [x.level, x]));

/** Lesson ids in course order, including ones that are planned but not written yet. */
export const courseOrder: string[] = levels.flatMap((lv) =>
  lv.units.flatMap((u) => u.lessons.map((p) => p.id)),
);

export const cards: ReadonlyMap<string, Card & { lessonId: string }> = new Map(
  lessonList.flatMap((ls) => ls.cards.map((c) => [c.id, { ...c, lessonId: ls.id }] as const)),
);

export function getLesson(id: string): Lesson | undefined {
  return lessons.get(id);
}

export function nextLessonId(id: string): string | undefined {
  const next = courseOrder[courseOrder.indexOf(id) + 1];
  return next && lessons.has(next) ? next : undefined;
}

const FUNCTION_WORDS =
  "a an the i you he she it we they am is are not no yes my your his her its our their this that these those in on at to of for with from and but or so there here do does did have has had can will";

/**
 * Every real word form used in the course. The answer checker refuses to
 * treat one real word typed instead of another as a mere typo.
 */
export const lexicon: ReadonlySet<string> = (() => {
  const words = new Set(FUNCTION_WORDS.split(" "));
  const add = (text: string) => {
    for (const w of text.toLowerCase().match(/[a-z']+/g) ?? []) words.add(w);
  };
  for (const ls of lessonList) {
    for (const c of ls.cards) {
      add(c.en);
      add(c.example);
    }
    for (const ex of ls.exercises) {
      if (ex.type === "gap" || ex.type === "translate") ex.answers.forEach(add);
      if (ex.type === "build") add(ex.answer);
      if (ex.type === "dictation") add(ex.text);
      if (ex.type === "choice") ex.options.forEach(add);
    }
    add(ls.reading.text);
  }
  return words;
})();
