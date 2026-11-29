"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getLesson } from "@/content";
import { assessments, AssessmentSkill, TaskRating } from "@/content/assessment";
import { PracticeSkill } from "@/content/practice";
import { LevelId } from "@/content/types";
import { AiError, explainMistake, reviewWriting, type WritingReview } from "@/lib/ai";
import { saveSkillAssessment, saveWeeklyCheck } from "@/lib/learning-progress";
import {
  PersonalCardFields,
  savePersonalCard,
  setPersonalCardArchived,
} from "@/lib/personal-cards";
import {
  addPack,
  completeLesson,
  completePractice,
  getReviewQueue,
  rateCard,
  recordAttempt,
  recordMistakeReview,
  saveTestResult,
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
  if (a.verdict === "wrong") {
    revalidatePath("/mistakes");
    revalidatePath("/");
  }
}

export async function submitMistakeReview(
  attemptId: number,
  verdict: z.infer<typeof Attempt>["verdict"],
) {
  return guard(async () => {
    const id = z.number().int().positive().parse(attemptId);
    const result = Attempt.shape.verdict.parse(verdict);
    recordMistakeReview(id, result !== "wrong");
    revalidatePath("/mistakes");
    revalidatePath("/");
  });
}

export async function finishLesson(lessonId: string, score: number): Promise<void> {
  completeLesson(z.string().parse(lessonId), z.number().min(0).max(100).parse(score));
  revalidatePath("/", "layout");
}

export async function finishPractice(skill: string): Promise<void> {
  completePractice(PracticeSkill.parse(skill));
  revalidatePath("/practice");
  revalidatePath("/");
}

export async function submitSkillAssessment(
  skill: string,
  level: string,
  _error: string | null,
  data: FormData,
): Promise<string | null> {
  const entry = z.object({ skill: AssessmentSkill, level: LevelId }).safeParse({ skill, level });
  if (!entry.success) return "Обери навичку та рівень ще раз.";
  const selected = entry.data;
  let correct: number | null = null;
  let rating: TaskRating;
  if (selected.skill === "reading" || selected.skill === "listening") {
    const answers = z
      .array(z.enum(["0", "1", "2"]))
      .length(2)
      .safeParse([data.get("answer-0"), data.get("answer-1")]);
    if (!answers.success) return "Відповідай на обидва запитання.";
    correct = assessments[selected.level][selected.skill].questions.filter(
      (question, index) => question.correct === Number(answers.data[index]),
    ).length;
    rating = correct === 2 ? "independent" : correct === 1 ? "supported" : "not-yet";
  } else {
    const response = TaskRating.safeParse(data.get("rating"));
    if (!response.success) return "Обери оцінку виконання.";
    rating = response.data;
  }
  const result = await guard(async () => {
    saveSkillAssessment({ skill: selected.skill, assessedLevel: selected.level, rating, correct });
    revalidatePath("/assessment");
    revalidatePath("/practice");
    revalidatePath("/weekly");
  });
  return result.ok ? null : result.error;
}

export async function submitWeeklyCheck(
  week: string,
  level: string,
  _error: string | null,
  data: FormData,
): Promise<string | null> {
  const parsed = z
    .object({ level: LevelId, rating: TaskRating, response: z.string().trim().min(1).max(3000) })
    .safeParse({ level, rating: data.get("rating"), response: data.get("response") });
  if (!parsed.success) return "Додай відповідь або коротку нотатку й обери оцінку.";
  const result = await guard(async () => {
    const { level, rating, response } = parsed.data;
    if (!saveWeeklyCheck(week, level, rating, response)) {
      return "Тиждень змінився. Онови сторінку, щоб отримати нове завдання.";
    }
    revalidatePath("/weekly");
    revalidatePath("/practice");
    revalidatePath("/");
    return null;
  });
  return result.ok ? result.data : result.error;
}

export async function learnPack(packId: string): Promise<void> {
  addPack(z.string().max(40).parse(packId));
  revalidatePath("/", "layout");
}

export async function gradeCard(cardId: string, grade: number, reps: number, revision: number) {
  const now = new Date();
  const counter = z.number().int().nonnegative();
  const applied = rateCard(
    z.string().max(100).parse(cardId),
    z.number().int().min(1).max(4).parse(grade) as Grade,
    now,
    { reps: counter.parse(reps), revision: counter.parse(revision) },
  );
  revalidatePath("/", "layout");
  return { applied, queue: getReviewQueue(now) };
}

const PersonalCardId = z.string().regex(/^personal:[a-f0-9-]{36}$/);

export async function savePersonalCardForm(
  editing: { id: string; revision: number } | null,
  _error: string | null,
  data: FormData,
) {
  const edit = z
    .object({ id: PersonalCardId, revision: z.number().int().positive() })
    .nullable()
    .safeParse(editing);
  if (!edit.success) return "Картку не знайдено.";
  const fields = PersonalCardFields.safeParse({
    en: data.get("en"),
    uk: data.get("uk"),
    example: data.get("example"),
    exampleUk: data.get("exampleUk"),
    note: data.get("note"),
  });
  if (!fields.success) {
    return (
      fields.error.issues.find((issue) => issue.code === "custom")?.message ??
      "Вкажи англійське слово або фразу та підказку українською."
    );
  }
  const result = await guard(async () => savePersonalCard(fields.data, edit.data ?? undefined));
  if (!result.ok) return result.error;
  if (result.data === "missing") return "Картку не знайдено.";
  if (result.data === "changed") return "Картку вже оновлено. Відкрий редагування знову.";
  if (result.data === "duplicate") return "Така картка вже є. Перевір також архів.";
  revalidatePath("/cards", "layout");
  revalidatePath("/");
  redirect("/cards/personal?saved=1");
}

export async function archivePersonalCardForm(id: string, archived: boolean) {
  setPersonalCardArchived(PersonalCardId.parse(id), z.boolean().parse(archived));
  revalidatePath("/cards", "layout");
  revalidatePath("/");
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
