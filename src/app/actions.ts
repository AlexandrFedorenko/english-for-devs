"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getLesson } from "@/content";
import { AiError, explainMistake, reviewWriting, type WritingReview } from "@/lib/ai";
import {
  addPhrasePack,
  completeLesson,
  getReviewQueue,
  rateCard,
  recordAttempt,
  saveTestResult,
  type ReviewItem,
} from "@/lib/progress";
import type { Grade } from "@/lib/srs";

type Result<T> = { ok: true; data: T } | { ok: false; error: string };

async function guard<T>(fn: () => Promise<T>): Promise<Result<T>> {
  try {
    return { ok: true, data: await fn() };
  } catch (e) {
    if (e instanceof AiError) return { ok: false, error: e.message };
    console.error(e);
    return { ok: false, error: "Щось пішло не так. Спробуй ще раз." };
  }
}

const Attempt = z.object({
  lessonId: z.string().max(40),
  exerciseId: z.string().max(40),
  verdict: z.enum(["correct", "typo", "wrong"]),
  answer: z.string().max(4000),
});

export async function logAttempt(input: z.infer<typeof Attempt>): Promise<void> {
  const a = Attempt.parse(input);
  recordAttempt(a.lessonId, a.exerciseId, a.verdict, a.answer);
}

export async function finishLesson(lessonId: string, score: number): Promise<void> {
  completeLesson(z.string().parse(lessonId), z.number().min(0).max(100).parse(score));
  revalidatePath("/", "layout");
}

export async function learnPhrasePack(packId: string): Promise<void> {
  addPhrasePack(z.string().max(40).parse(packId));
  revalidatePath("/", "layout");
}

export async function gradeCard(cardId: string, grade: number): Promise<ReviewItem[]> {
  rateCard(z.string().parse(cardId), z.number().int().min(1).max(4).parse(grade) as Grade);
  revalidatePath("/", "layout");
  return getReviewQueue();
}

export async function submitTest(
  level: string,
  correct: number,
  total: number,
  weak: string[],
): Promise<void> {
  saveTestResult(
    z.string().max(4).parse(level),
    z.number().int().min(0).parse(correct),
    z.number().int().positive().parse(total),
    z.array(z.string().max(40)).max(50).parse(weak),
  );
  revalidatePath("/", "layout");
}

export async function aiReviewWriting(
  lessonId: string,
  exerciseId: string,
  text: string,
): Promise<Result<WritingReview>> {
  return guard(async () => {
    const lesson = getLesson(lessonId);
    const ex = lesson?.exercises.find((e) => e.id === exerciseId);
    if (!lesson || ex?.type !== "write") throw new Error("Unknown writing exercise");
    const clean = z.string().min(1).max(3000).parse(text);
    const review = await reviewWriting({
      task: ex.task,
      grammar: lesson.grammar,
      level: lesson.level,
      text: clean,
    });
    recordAttempt(lessonId, exerciseId, review.errors.length ? "wrong" : "correct", clean);
    return review;
  });
}

export async function aiExplain(input: {
  lessonId: string;
  task: string;
  expected: string;
  answer: string;
}): Promise<Result<string>> {
  return guard(async () => {
    const lesson = getLesson(input.lessonId);
    return explainMistake({
      grammar: lesson?.grammar ?? "general English",
      task: z.string().max(600).parse(input.task),
      expected: z.string().max(600).parse(input.expected),
      answer: z.string().max(600).parse(input.answer),
    });
  });
}
