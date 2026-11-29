import type { Dialogue, Exercise, Lesson } from "../types";
import { falseFriends, rule, trap, variant } from "./kit";

/**
 * The book-based parts of a lesson, kept per level next to the lessons they
 * belong to (lessons/<level>/extras.ts) and merged in by `withExtras`.
 *
 * - goals: "Після уроку ти зможеш…"
 * - dialogue: an opening scene where Olena makes a typical mistake
 * - rule: the whole rule in one sentence; trap / falseFriends / variant: callouts
 * - summary + bridge to the next lesson, selfCheck: questions answered aloud
 * - drills: extra short translations from Ukrainian (sentence-building practice)
 */
export interface LessonExtras {
  goals?: string[];
  dialogue?: Dialogue;
  rule?: string;
  trap?: string;
  falseFriends?: [string, string, string][];
  variant?: string;
  summary?: { points: string[]; bridge?: string };
  selfCheck?: { q: string; a: string }[];
  drills?: Exercise[];
}

/** Adds extras to a lesson. Fields already written inside the lesson win. */
export function withExtras(lesson: Lesson, extras?: LessonExtras): Lesson {
  if (!extras) return lesson;
  const callouts = [
    ...(extras.trap ? [trap(extras.trap)] : []),
    ...(extras.falseFriends ? [falseFriends(...extras.falseFriends)] : []),
    ...(extras.variant ? [variant(extras.variant)] : []),
    ...(extras.rule ? [rule(extras.rule)] : []),
  ];
  return {
    ...lesson,
    goals: lesson.goals ?? extras.goals,
    dialogue: lesson.dialogue ?? extras.dialogue,
    summary: lesson.summary ?? extras.summary,
    selfCheck: lesson.selfCheck ?? extras.selfCheck,
    theory: lesson.theory.some((b) => b.type === "rule")
      ? lesson.theory
      : [...lesson.theory, ...callouts],
    exercises: [...lesson.exercises, ...(extras.drills ?? [])],
  };
}

/** Short Ukrainian → English translation drills: [promptUk, ...accepted answers]. */
export function drills(
  lessonId: string,
  explain: string,
  ...items: [string, ...string[]][]
): Exercise[] {
  return items.map(([promptUk, ...answers], i) => ({
    id: `${lessonId}-d${i + 1}`,
    type: "translate",
    promptUk,
    answers,
    explain,
  }));
}
