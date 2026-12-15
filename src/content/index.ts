import { a0_00 } from "./lessons/a0/a0-00";
import { a0_01 } from "./lessons/a0/a0-01";
import { a0_02 } from "./lessons/a0/a0-02";
import { a0_03 } from "./lessons/a0/a0-03";
import { a0_04 } from "./lessons/a0/a0-04";
import { a0_05 } from "./lessons/a0/a0-05";
import { a0_06 } from "./lessons/a0/a0-06";
import { a0_07 } from "./lessons/a0/a0-07";
import { a0_08 } from "./lessons/a0/a0-08";
import { a1_01 } from "./lessons/a1/a1-01";
import { a1_02 } from "./lessons/a1/a1-02";
import { a1_03 } from "./lessons/a1/a1-03";
import { a1_04 } from "./lessons/a1/a1-04";
import { a1_05 } from "./lessons/a1/a1-05";
import { a1_06 } from "./lessons/a1/a1-06";
import { a1_07 } from "./lessons/a1/a1-07";
import { a1_08 } from "./lessons/a1/a1-08";
import { a1_09 } from "./lessons/a1/a1-09";
import { a1_10 } from "./lessons/a1/a1-10";
import { a1_11 } from "./lessons/a1/a1-11";
import { a1_12 } from "./lessons/a1/a1-12";
import { a1Unit3 } from "./lessons/a1/unit3";
import { a1Unit4 } from "./lessons/a1/unit4";
import { a2Unit1 } from "./lessons/a2/unit1";
import { a2Unit2 } from "./lessons/a2/unit2";
import { a2Unit3 } from "./lessons/a2/unit3";
import { a2Unit4 } from "./lessons/a2/unit4";
import { b1Unit1 } from "./lessons/b1/unit1";
import { b1Unit2 } from "./lessons/b1/unit2";
import { b1Unit2b } from "./lessons/b1/unit2b";
import { b1Unit3 } from "./lessons/b1/unit3";
import { b1Unit4 } from "./lessons/b1/unit4";
import { b1Unit4b } from "./lessons/b1/unit4b";
import { b2Unit1 } from "./lessons/b2/unit1";
import { b2Unit1b } from "./lessons/b2/unit1b";
import { b2Unit2 } from "./lessons/b2/unit2";
import { b2Unit2b } from "./lessons/b2/unit2b";
import { b2Unit3 } from "./lessons/b2/unit3";
import { b2Unit3b } from "./lessons/b2/unit3b";
import { b2Unit4 } from "./lessons/b2/unit4";
import { b2Unit4b } from "./lessons/b2/unit4b";
import { b2Unit5 } from "./lessons/b2/unit5";
import { b2Extras } from "./lessons/b2/extras";
import { c1Extras } from "./lessons/c1/extras";
import { c2Extras } from "./lessons/c2/extras";
import { c1Unit1 } from "./lessons/c1/unit1";
import { c1Unit2 } from "./lessons/c1/unit2";
import { c2Unit1 } from "./lessons/c2/unit1";
import { c2Unit2 } from "./lessons/c2/unit2";
import { a0Extras } from "./lessons/a0/extras";
import { a1Extras } from "./lessons/a1/extras";
import { a2Extras } from "./lessons/a2/extras";
import { b1Extras } from "./lessons/b1/extras";
import { withExtras, type LessonExtras } from "./lessons/extras";
import { levels } from "./levels";
import { phrasePacks } from "./phrases";
import { pictureFor } from "./pictures";
import { reference } from "./reference";
import {
  speakingCategories,
  speakingGuide,
  speakingLevels,
  speakingModes,
  speakingTopics,
} from "./speaking";
import { tenseContrasts, tenses } from "./tenses";
import { a0Test } from "./tests/a0";
import { a1Test } from "./tests/a1";
import { a2Test } from "./tests/a2";
import { b1Test } from "./tests/b1";
import { b2Test } from "./tests/b2";
import { c1Test } from "./tests/c1";
import { c2Test } from "./tests/c2";
import type { Card, Lesson, LevelId, LevelTest } from "./types";
import { wordPacks } from "./words";

/** Register new lessons and tests here; everything else is derived. */
const writtenLessons: Lesson[] = [
  ...[a0_00, a0_01, a0_02, a0_03, a0_04, a0_05, a0_06, a0_07, a0_08],
  ...[a1_01, a1_02, a1_03, a1_04, a1_05, a1_06],
  ...[a1_07, a1_08, a1_09, a1_10, a1_11, a1_12],
  ...a1Unit3,
  ...a1Unit4,
  ...a2Unit1,
  ...a2Unit2,
  ...a2Unit3,
  ...a2Unit4,
  ...b1Unit1,
  ...b1Unit2,
  ...b1Unit2b,
  ...b1Unit3,
  ...b1Unit4,
  ...b1Unit4b,
  ...b2Unit1,
  ...b2Unit1b,
  ...b2Unit2,
  ...b2Unit2b,
  ...b2Unit3,
  ...b2Unit3b,
  ...b2Unit4,
  ...b2Unit4b,
  ...b2Unit5,
  ...c1Unit1,
  ...c1Unit2,
  ...c2Unit1,
  ...c2Unit2,
];
/** Book-based extras per level (goals, dialogue, rule, summary, self-check, drills). */
const extras: Record<string, LessonExtras> = {
  ...a0Extras,
  ...a1Extras,
  ...a2Extras,
  ...b1Extras,
  ...b2Extras,
  ...c1Extras,
  ...c2Extras,
};
const lessonList: Lesson[] = writtenLessons.map((lesson) => withExtras(lesson, extras[lesson.id]));
const testList: LevelTest[] = [a0Test, a1Test, a2Test, b1Test, b2Test, c1Test, c2Test];

export { levels, phrasePacks, reference, tenseContrasts, tenses, wordPacks };
export { speakingCategories, speakingGuide, speakingLevels, speakingModes, speakingTopics };

/** Content registry: every lesson by id, plus derived lookups. */
export const lessons: ReadonlyMap<string, Lesson> = new Map(lessonList.map((x) => [x.id, x]));
export const tests: ReadonlyMap<LevelId, LevelTest> = new Map(testList.map((x) => [x.level, x]));

/** Lesson ids in course order, including ones that are planned but not written yet. */
export const courseOrder: string[] = levels.flatMap((lv) =>
  lv.units.flatMap((u) => u.lessons.map((p) => p.id)),
);

/**
 * A flashcard plus where it comes from (a lesson id, a phrase pack id or a word
 * pack id) and, for picturable words, the URL of its picture.
 */
export type DeckCard = Card & { source: string; picture?: string };

const withPicture = (card: Card, source: string): DeckCard => {
  const picture = pictureFor(card.en);
  return picture ? { ...card, source, picture } : { ...card, source };
};

/** Every flashcard in the app: lesson vocabulary, word packs and phrasebook entries. */
export const cards: ReadonlyMap<string, DeckCard> = new Map([
  ...lessonList.flatMap((ls) => ls.cards.map((c) => [c.id, withPicture(c, ls.id)] as const)),
  ...wordPacks.flatMap((pack) => pack.words.map((c) => [c.id, withPicture(c, pack.id)] as const)),
  ...phrasePacks.flatMap((pack) =>
    pack.phrases.map(
      (p) =>
        [
          p.id,
          // A phrase is its own example: the whole chunk is what gets recalled.
          {
            id: p.id,
            en: p.en,
            uk: p.uk,
            example: p.en,
            exampleUk: p.uk,
            note: p.note,
            source: pack.id,
          },
        ] as const,
    ),
  ),
]);

export function getLesson(id: string): Lesson | undefined {
  return lessons.get(id);
}

export function nextLessonId(id: string): string | undefined {
  // Planned lessons that are not written yet are skipped.
  return courseOrder.slice(courseOrder.indexOf(id) + 1).find((next) => lessons.has(next));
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
  for (const pack of phrasePacks) pack.phrases.forEach((p) => add(p.en));
  for (const pack of wordPacks) {
    for (const c of pack.words) {
      add(c.en);
      add(c.example);
    }
  }
  return words;
})();

/** Card ids of a phrase or word pack, or undefined for an unknown pack. */
export function packCardIds(packId: string): string[] | undefined {
  return (
    phrasePacks.find((p) => p.id === packId)?.phrases.map((p) => p.id) ??
    wordPacks.find((p) => p.id === packId)?.words.map((c) => c.id)
  );
}
