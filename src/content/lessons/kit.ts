import { learner } from "../learner";
import type { Block, Card, ChoiceExercise, Exercise, Lesson, Mistake } from "../types";

/**
 * Small authoring helpers so a lesson file reads as content, not as object syntax.
 * They only build plain data: everything is still validated by the Zod schemas.
 */

/* -------------------------------- Theory ------------------------------- */

export const h = (text: string): Block => ({ type: "h", text });
export const p = (text: string): Block => ({ type: "p", text });
export const tip = (text: string): Block => ({ type: "tip", text });
export const warn = (text: string): Block => ({ type: "warn", text });
/** "Запам'ятай просте правило": the whole rule in one sentence. */
export const rule = (text: string): Block => ({ type: "rule", text });
/** "Пастка для україномовних". */
export const trap = (text: string): Block => ({ type: "trap", text });
/** American vs British differences; the course itself uses American English. */
export const variant = (text: string): Block => ({ type: "variant", text });
/** False friends: [english, what it means, what it does not mean]. */
export const falseFriends = (...items: [string, string, string][]): Block => ({
  type: "falseFriend",
  items: items.map(([en, means, not]) => ({ en, means, not })),
});
export const table = (head: string[], rows: string[][]): Block => ({ type: "table", head, rows });
/** Example pairs: [English, Ukrainian]. */
export const ex = (...items: [string, string][]): Block => ({
  type: "examples",
  items: items.map(([en, uk]) => ({ en, uk })),
});

/* ------------------------------- Exercises ----------------------------- */

/** A predictable wrong answer: the reason first, then every spelling of it. */
export const m = (why: string, ...match: string[]): Mistake => ({ why, match });

export const choice = (
  id: string,
  prompt: string,
  options: string[],
  answer: number,
  explain: string,
  wrong?: Record<string, string>,
): ChoiceExercise => ({ id, type: "choice", prompt, options, answer, explain, wrong });

export const gap = (
  id: string,
  prompt: string,
  answers: string[],
  explain: string,
  mistakes?: Mistake[],
  hint?: string,
): Exercise => ({ id, type: "gap", prompt, answers, explain, mistakes, hint });

export const build = (
  id: string,
  promptUk: string,
  answer: string,
  extra: string[],
  explain: string,
  alt?: string[],
): Exercise => ({ id, type: "build", promptUk, answer, extra, explain, alt });

export const translate = (
  id: string,
  promptUk: string,
  answers: string[],
  explain: string,
  mistakes?: Mistake[],
): Exercise => ({ id, type: "translate", promptUk, answers, explain, mistakes });

export const dictation = (id: string, text: string, explain: string): Exercise => ({
  id,
  type: "dictation",
  text,
  explain,
});

export const write = (
  id: string,
  task: string,
  minWords: number,
  sample: string,
  explain: string,
): Exercise => ({ id, type: "write", task, minWords, sample, explain });

/* --------------------------------- Cards ------------------------------- */

/** Card factory bound to a lesson: ids become "<lessonId>:<slug>". */
export const cardsFor =
  (lessonId: string) =>
  (
    slug: string,
    en: string,
    uk: string,
    example: string,
    exampleUk: string,
    note?: string,
    ipa?: string,
  ): Card => ({ id: `${lessonId}:${slug}`, en, uk, example, exampleUk, note, ipa });

/* ------------------------- Speaking and listening ---------------------- */

const LEVEL_LABEL: Record<Lesson["level"], string> = {
  a0: "beginner (A0–A1)",
  a1: "A1",
  a2: "A2",
  b1: "B1",
  b2: "B2",
  c1: "C1",
  c2: "C2",
};

/**
 * Ready-to-paste prompt for ChatGPT voice mode. The frame (pace, one question
 * at a time, correct-and-repeat, feedback in Ukrainian) is the same in every
 * lesson; only the topic, grammar focus and activities change.
 */
export function tutorPrompt(o: {
  level: Lesson["level"];
  topic: string;
  focus: string;
  /** Activities in order, each one sentence. */
  steps: string[];
  /** Typical mistakes the tutor must catch. */
  watch: string;
  start: string;
}): string {
  const pace =
    o.level === "b1" || o.level === "b2" || o.level === "c1" || o.level === "c2"
      ? "Speak at a natural but clear pace."
      : "Speak slowly, use short and simple sentences.";
  const rules = [
    pace,
    ...o.steps,
    `Watch for these mistakes: ${o.watch}. When I make one, say the correct sentence, ask me to repeat it, then continue.`,
    "At the end give me short feedback in Ukrainian: 2 things I did well and 2 mistakes to work on.",
  ];
  return (
    `You are my English speaking partner. My level is ${LEVEL_LABEL[o.level]}, my native language is Ukrainian. ` +
    `I am ${learner.role} and I also build AI agents and LLM-based systems. Topic: ${o.topic}. Grammar focus: ${o.focus}.\n\nRules:\n` +
    rules.map((r, i) => `${i + 1}. ${r}`).join("\n") +
    `\n\nStart with: "${o.start}"`
  );
}

const BC = "https://learnenglish.britishcouncil.org/free-resources";

/** Link to a British Council LearnEnglish page, e.g. bc("listening/a2/morning-briefing", …). */
export const bc = (path: string, title: string, source: string, note: string) => ({
  title,
  url: `${BC}/${path}`,
  source: `British Council · ${source}`,
  note,
});

export const elllo = (level: "A1" | "A2" | "B1", note: string) => ({
  title: `ELLLO: короткі аудіо рівня ${level}`,
  url: `https://elllo.org/levels/${level}-English-Lessons/index.html`,
  source: `ELLLO · ${level}`,
  note,
});

/** Reading comprehension question. */
export const q = choice;
