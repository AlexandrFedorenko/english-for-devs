import { describe, expect, it } from "vitest";
import { checkText } from "@/lib/check";
import { checkpoints, findReadyCheckpoint } from "./checkpoints";
import {
  cards,
  courseOrder,
  lessons,
  levels,
  lexicon,
  phrasePacks,
  reference,
  speakingCategories,
  speakingLevels,
  speakingModes,
  speakingTopics,
  tenseContrasts,
  tenses,
  tests,
  wordPacks,
} from "./index";
import {
  LessonSchema,
  LevelSchema,
  LevelTestSchema,
  PhrasePackSchema,
  ReferenceSectionSchema,
  SpeakingModeSchema,
  SpeakingTopicSchema,
  TenseContrastSchema,
  TenseSchema,
  WordPackSchema,
} from "./types";

/**
 * Content is data written by hand, so it gets the same treatment as code:
 * these tests catch broken lessons before a learner does.
 */

describe("syllabus", () => {
  it("matches the schema and has unique lesson ids", () => {
    levels.forEach((l) => LevelSchema.parse(l));
    expect(new Set(courseOrder).size).toBe(courseOrder.length);
  });
  it("lists every written lesson", () => {
    for (const id of lessons.keys()) expect(courseOrder).toContain(id);
  });

  it("has a distinct conversation prompt for every published lesson", () => {
    const prompts = Array.from(lessons.values(), (lesson) => lesson.speaking.prompt.trim());
    expect(prompts.every(Boolean)).toBe(true);
    expect(new Set(prompts).size).toBe(lessons.size);
  });

  it("pairs the original reading passages with distinct supplementary texts", () => {
    const texts = [...lessons.values()].flatMap(({ reading }) =>
      [reading.text, reading.extra?.text].filter((text) => text !== undefined),
    );
    expect(new Set(texts).size).toBe(texts.length);
    // Levels whose lessons are still being written (C1, C2) are checked once they have lessons.
    for (const level of levels.filter((lv) =>
      [...lessons.values()].some((lesson) => lesson.level === lv.id),
    )) {
      expect(
        [...lessons.values()].some((lesson) => lesson.level === level.id && lesson.reading.extra),
      ).toBe(true);
    }
  });
});

/** Levels already rewritten in the book-based format; grows stage by stage. */
const bookFormatLevels = ["a0", "a1", "a2", "b1", "b2", "c1", "c2"];
const castNames = ["Olena", "Mark", "Priya", "Tom", "Anna", "Dan", "Sara", "Ivan"];

describe.each([...lessons.values()].filter((l) => bookFormatLevels.includes(l.level)))(
  "book format $id",
  (lesson) => {
    it("has goals, a dialogue, a one-sentence rule, a summary and a self-check", () => {
      expect(lesson.goals?.length).toBeGreaterThanOrEqual(2);
      expect(lesson.dialogue).toBeDefined();
      expect(lesson.summary).toBeDefined();
      expect(lesson.selfCheck?.length).toBeGreaterThanOrEqual(3);
      expect(lesson.theory.some((b) => b.type === "rule")).toBe(true);
    });

    it("uses the recurring cast in its dialogue", () => {
      for (const line of lesson.dialogue?.lines ?? []) expect(castNames).toContain(line.speaker);
    });
  },
);

describe.each([...lessons.values()])("lesson $id", (lesson) => {
  it("matches the schema", () => {
    LessonSchema.parse(lesson);
  });

  it("has unique exercise ids", () => {
    const ids = lesson.exercises.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has cards with a correct id prefix and a usable cloze", () => {
    for (const c of lesson.cards) {
      expect(c.id.startsWith(`${lesson.id}:`)).toBe(true);
      expect(c.example.toLowerCase()).toContain(c.en.toLowerCase());
    }
  });

  it("has choice answers within range", () => {
    for (const ex of [...lesson.exercises, ...lesson.reading.questions]) {
      if (ex.type !== "choice") continue;
      expect(ex.answer).toBeLessThan(ex.options.length);
      for (const k of Object.keys(ex.wrong ?? {})) expect(Number(k)).not.toBe(ex.answer);
    }
  });

  it("accepts its own answers and rejects its own listed mistakes", () => {
    for (const ex of lesson.exercises) {
      if (ex.type !== "gap" && ex.type !== "translate") continue;
      for (const a of ex.answers) {
        expect(checkText(a, { ...ex, lexicon }).verdict, `${ex.id}: ${a}`).toBe("correct");
      }
      for (const m of ex.mistakes ?? []) {
        for (const wrong of m.match) {
          const r = checkText(wrong, { ...ex, lexicon });
          expect(r.verdict, `${ex.id}: ${wrong}`).toBe("wrong");
          expect(r.why).toBe(m.why);
        }
      }
    }
  });

  it("has gap prompts with exactly one blank", () => {
    for (const ex of lesson.exercises) {
      if (ex.type === "gap") expect(ex.prompt.split("___")).toHaveLength(2);
    }
  });
});

describe("cards", () => {
  it("have globally unique ids", () => {
    const fromLessons = [...lessons.values()].reduce((n, l) => n + l.cards.length, 0);
    const fromPhrases = phrasePacks.reduce((n, p) => n + p.phrases.length, 0);
    const fromWords = wordPacks.reduce((n, p) => n + p.words.length, 0);
    expect(cards.size).toBe(fromLessons + fromPhrases + fromWords);
  });
});

describe.each([...tests.values()])("test $level", (test) => {
  it("matches the schema and points at real lessons", () => {
    LevelTestSchema.parse(test);
    for (const q of test.questions) expect(lessons.has(q.topic), q.id).toBe(true);
  });
  it("accepts its own answers and rejects its own listed mistakes", () => {
    for (const q of test.questions) {
      if (q.type === "choice") continue;
      for (const a of q.answers)
        expect(checkText(a, { ...q, lexicon }).verdict, q.id).toBe("correct");
      for (const m of q.mistakes ?? []) {
        for (const wrong of m.match) {
          expect(checkText(wrong, { ...q, lexicon }).verdict, `${q.id}: ${wrong}`).toBe("wrong");
        }
      }
    }
  });
});

describe("reference", () => {
  it("matches the schema with unique ids", () => {
    reference.forEach((s) => ReferenceSectionSchema.parse(s));
    expect(new Set(reference.map((s) => s.id)).size).toBe(reference.length);
  });
});

describe("phrasebook", () => {
  it("matches the schema and prefixes phrase ids with the pack id", () => {
    for (const pack of phrasePacks) {
      PhrasePackSchema.parse(pack);
      for (const p of pack.phrases) expect(p.id.startsWith(`${pack.id}:`), p.id).toBe(true);
    }
  });
});

describe("speaking", () => {
  it("has topics that match the schema with unique ids", () => {
    speakingTopics.forEach((t) => SpeakingTopicSchema.parse(t));
    expect(new Set(speakingTopics.map((t) => t.id)).size).toBe(speakingTopics.length);
    expect(speakingTopics.length).toBeGreaterThanOrEqual(60);
  });

  it("covers every level and uses only known categories", () => {
    for (const level of speakingLevels) {
      expect(speakingTopics.filter((t) => t.level === level).length, level).toBeGreaterThanOrEqual(
        10,
      );
    }
    for (const t of speakingTopics) {
      expect(speakingLevels, t.id).toContain(t.level);
      expect(speakingCategories, t.id).toContain(t.category);
      expect(t.id.startsWith(`sp-${t.level}-`), t.id).toBe(true);
    }
  });

  it("has self-contained prompts: level label, feedback in Ukrainian, enough detail", () => {
    for (const t of speakingTopics) {
      expect(t.prompt.length, t.id).toBeGreaterThanOrEqual(400);
      expect(t.prompt, t.id).toContain(`my level is ${t.level.toUpperCase()},`);
      expect(t.prompt, t.id).toContain("feedback in Ukrainian");
      expect(t.prompt, t.id).toContain("Start now with:");
    }
  });

  it("has practice modes that match the schema with unique ids", () => {
    speakingModes.forEach((m) => SpeakingModeSchema.parse(m));
    expect(new Set(speakingModes.map((m) => m.id)).size).toBe(speakingModes.length);
    expect(speakingModes.length).toBeGreaterThanOrEqual(5);
    for (const m of speakingModes) {
      expect(m.prompt.length, m.id).toBeGreaterThanOrEqual(400);
      expect(m.prompt, m.id).toContain("in Ukrainian");
    }
  });
});

describe("tenses", () => {
  it("match the schema and point at lessons from the course map", () => {
    tenseContrasts.forEach((c) => TenseContrastSchema.parse(c));
    for (const t of tenses) {
      TenseSchema.parse(t);
      for (const id of t.lessons) expect(courseOrder, `${t.id}: ${id}`).toContain(id);
    }
    expect(new Set(tenses.map((t) => t.id)).size).toBe(tenses.length);
  });
  it("have drills that accept their answers and reject their listed mistakes", () => {
    for (const t of tenses) {
      for (const ex of t.drill) {
        if (ex.type === "choice") {
          expect(ex.answer, `${t.id}/${ex.id}`).toBeLessThan(ex.options.length);
          continue;
        }
        for (const a of ex.answers) {
          expect(checkText(a, { ...ex, lexicon }).verdict, `${t.id}/${ex.id}: ${a}`).toBe(
            "correct",
          );
        }
        for (const m of ex.mistakes ?? []) {
          for (const wrong of m.match) {
            expect(checkText(wrong, { ...ex, lexicon }).verdict, `${t.id}/${ex.id}: ${wrong}`).toBe(
              "wrong",
            );
          }
        }
      }
    }
  });
});

describe("word packs", () => {
  it("match the schema, prefix ids with the pack id and have a usable cloze", () => {
    for (const pack of wordPacks) {
      WordPackSchema.parse(pack);
      for (const c of pack.words) {
        expect(c.id.startsWith(`${pack.id}:`), c.id).toBe(true);
        expect(c.example.toLowerCase(), c.id).toContain(c.en.toLowerCase());
      }
    }
  });

  it("never repeat a word that is already a lesson card or in another pack", () => {
    const seen = new Map<string, string>();
    const all = [
      ...[...lessons.values()].flatMap((l) => l.cards),
      ...wordPacks.flatMap((p) => p.words),
    ];
    for (const c of all) {
      const key = c.en.toLowerCase();
      expect(seen.get(key), `"${c.en}" is in both ${seen.get(key)} and ${c.id}`).toBeUndefined();
      seen.set(key, c.id);
    }
  });
});

describe("checkpoints", () => {
  it("offers a check after the whole block and keeps it available until it is passed", () => {
    const [checkpoint] = checkpoints;
    const completed = new Set(checkpoint.lessonIds.slice(0, -1));
    expect(findReadyCheckpoint(completed, [])).toBeUndefined();
    completed.add(checkpoint.lessonIds.at(-1)!);
    const weakAttempt = { level: checkpoint.id, correct: 4, total: 10 };
    expect(findReadyCheckpoint(completed, [weakAttempt], checkpoint.lessonIds[0])?.id).toBe(
      checkpoint.id,
    );
    expect(findReadyCheckpoint(completed, [weakAttempt])?.id).toBe(checkpoint.id);
    expect(
      findReadyCheckpoint(completed, [weakAttempt, { ...weakAttempt, correct: 7 }]),
    ).toBeUndefined();
  });
  it("cover every written lesson exactly once, about every four lessons", () => {
    const covered = checkpoints.flatMap((c) => c.lessonIds);
    expect(new Set(covered).size).toBe(covered.length);
    expect(covered.length).toBe(lessons.size);
    for (const c of checkpoints) {
      expect(c.lessonIds.length, c.id).toBeGreaterThanOrEqual(2);
      expect(c.lessonIds.length, c.id).toBeLessThanOrEqual(5);
      expect(
        c.lessonIds.every((id) => lessons.get(id)?.level === c.level),
        c.id,
      ).toBe(true);
    }
  });

  it("have enough unique questions from each of their lessons", () => {
    for (const c of checkpoints) {
      const ids = c.test.questions.map((q) => q.id);
      expect(new Set(ids).size, c.id).toBe(ids.length);
      expect(ids.length, c.id).toBeGreaterThanOrEqual(8);
      for (const lessonId of c.lessonIds) {
        expect(
          c.test.questions.some((q) => q.topic === lessonId),
          `${c.id} ${lessonId}`,
        ).toBe(true);
      }
    }
  });
});

describe("exam parts", () => {
  it("exist for B2, C1 and C2 with answers in range", () => {
    for (const level of ["b2", "c1", "c2"] as const) {
      const exam = tests.get(level)?.exam;
      expect(exam, level).toBeDefined();
      for (const q of [...exam!.listening.questions, ...exam!.reading.questions]) {
        expect(q.answer, q.id).toBeLessThan(q.options.length);
      }
    }
  });
});
