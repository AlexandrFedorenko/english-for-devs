"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { assessments, AssessmentSkill, TaskRating } from "@/content/assessment";
import { findReadyCheckpoint } from "@/content/checkpoints";
import { PracticeSkill } from "@/content/practice";
import { LevelId } from "@/content/types";
import { lookup } from "@/lib/glossary";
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
  getLessonProgress,
  getReviewQueue,
  getTestResults,
  rateCard,
  recordAttempt,
  recordMistakeReview,
  saveTestResult,
  acceptAnswer,
  isWordCard,
  learnWord,
  recordWordResult,
  setSetting,
} from "@/lib/progress";
import type { Grade } from "@/lib/srs";

type Result<T> = { ok: true; data: T } | { ok: false; error: string };

async function guard<T>(fn: () => Promise<T>): Promise<Result<T>> {
  try {
    return { ok: true, data: await fn() };
  } catch (e) {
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

/** Records one exercise attempt; wrong ones feed the mistake review. */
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

export async function finishLesson(lessonId: string, score: number) {
  completeLesson(z.string().parse(lessonId), z.number().min(0).max(100).parse(score));
  const checkpoint = findReadyCheckpoint(
    new Set(getLessonProgress().keys()),
    getTestResults(),
    lessonId,
  );
  revalidatePath("/", "layout");
  return { checkpointId: checkpoint?.id };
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

/* ------------------------------ Word trainer ----------------------------- */

const WordCardId = z.string().max(100).refine(isWordCard, "Unknown word");

/**
 * A word finished in the trainer's learn mode. No page revalidation: the
 * trainer keeps its own state, and every page that shows progress is dynamic.
 */
export async function learnTrainerWord(cardId: string, errors: number) {
  return guard(async () =>
    learnWord(WordCardId.parse(cardId), z.number().int().min(0).max(1000).parse(errors)),
  );
}

/** One answer in a word game; misses feed the "words with mistakes" list. */
export async function recordTrainerAnswer(cardId: string, correct: boolean) {
  return guard(async () => recordWordResult(WordCardId.parse(cardId), z.boolean().parse(correct)));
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
    z.union([LevelId, z.string().regex(/^(a0|a1|a2|b1|b2|c1|c2)-cp\d{1,2}$/)]).parse(level),
    z.number().int().min(0).parse(correct),
    z.number().int().positive().parse(total),
    z.array(z.string().max(40)).max(50).parse(weak),
  );
  revalidatePath("/", "layout");
}

/** Remembers where the placement test suggested starting, then opens that lesson. */
export async function startFromLesson(lessonId: string | null) {
  const id = z
    .string()
    .regex(/^[a-z0-9]+-\d{2}$/)
    .nullable()
    .parse(lessonId);
  setSetting("start_lesson", id);
  revalidatePath("/", "layout");
  redirect(id ? `/lesson/${id}` : "/course");
}

/** "Мій варіант теж правильний": accept the learner's answer for this exercise from now on. */
export async function acceptOwnAnswer(lessonId: string, exerciseId: string, answer: string) {
  return guard(async () => {
    acceptAnswer(
      z.string().max(40).parse(lessonId),
      z.string().max(60).parse(exerciseId),
      z.string().trim().min(1).max(500).parse(answer),
    );
    revalidatePath("/mistakes");
    revalidatePath("/");
  });
}

/** One-click save from a lesson: a phrase with its translation, optionally the sentence it came from. */
export async function quickSaveCard(input: {
  en: string;
  uk: string;
  example?: string;
  exampleUk?: string;
}): Promise<"saved" | "duplicate" | string> {
  const fields = PersonalCardFields.safeParse({
    en: input.en,
    uk: input.uk,
    example: input.example ?? "",
    exampleUk: input.example ? (input.exampleUk ?? "") : "",
    note: "",
  });
  if (!fields.success) {
    return (
      fields.error.issues.find((issue) => issue.code === "custom")?.message ??
      "Вкажи слово англійською та переклад."
    );
  }
  const result = await guard(async () => savePersonalCard(fields.data));
  if (!result.ok) return result.error;
  if (result.data === "duplicate") return "duplicate";
  revalidatePath("/cards", "layout");
  return "saved";
}

/** Translations the course already knows for a selected word or phrase. */
export async function lookupTranslation(text: string): Promise<string[]> {
  const parsed = z.string().max(160).safeParse(text);
  if (!parsed.success) return [];
  const result = await guard(async () => lookup(parsed.data));
  return result.ok ? result.data : [];
}
