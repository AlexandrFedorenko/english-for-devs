import type { Mistake, TestQuestion } from "../types";

/** Compact builders for level-test questions; `topic` is the lesson to repeat on a mistake. */

export const tc = (
  id: string,
  topic: string,
  prompt: string,
  options: string[],
  answer: number,
  explain: string,
): TestQuestion => ({ id, topic, type: "choice", prompt, options, answer, explain });

export const tg = (
  id: string,
  topic: string,
  prompt: string,
  answers: string[],
  explain: string,
  mistakes?: Mistake[],
  hint?: string,
): TestQuestion => ({ id, topic, type: "gap", prompt, answers, explain, mistakes, hint });

export const tt = (
  id: string,
  topic: string,
  promptUk: string,
  answers: string[],
  explain: string,
  mistakes?: Mistake[],
): TestQuestion => ({ id, topic, type: "translate", promptUk, answers, explain, mistakes });
