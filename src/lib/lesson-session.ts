import { z } from "zod";
import type { Lesson } from "@/content/types";

/** New steps go at the end so saved sessions keep pointing at the same step. */
export const lessonSteps = [
  "Вступ і правило",
  "Вправи",
  "Слова",
  "Читання й вимова",
  "Слухання й розмова",
  "Підсумок",
] as const;

const LessonSessionSchema = z.object({
  signature: z.string(),
  step: z.number().int().min(0).lt(lessonSteps.length),
  position: z.number().int().nonnegative(),
  firstTry: z.array(z.boolean()),
  draft: z.string().max(3000),
  updatedAt: z.number().int().nonnegative().optional(),
});

export type LessonSession = z.infer<typeof LessonSessionSchema>;

export const lessonSessionKey = (id: string) => `help-english:lesson:v1:${id}`;

export type ResumeLesson = {
  id: string;
  title: string;
  signature: string;
  total: number;
};

export function lessonResumeInfo(lesson: Lesson): ResumeLesson {
  return {
    id: lesson.id,
    title: lesson.title,
    signature: JSON.stringify(lesson.exercises.map(({ id, type }) => [id, type])),
    total: lesson.exercises.length,
  };
}

export function findLessonResume(
  candidates: readonly ResumeLesson[],
  storage: Pick<Storage, "getItem">,
) {
  let latest: { id: string; step: number; updatedAt: number } | undefined;
  for (const { id, signature, total } of candidates) {
    const raw = storage.getItem(lessonSessionKey(id));
    if (!raw) continue;
    const session = readLessonSession(raw, signature, total);
    const { step, position, draft, updatedAt } = session;
    if (updatedAt === undefined && !step && !position && !draft) continue;
    if (!latest || (updatedAt ?? 0) > latest.updatedAt) {
      latest = { id, step, updatedAt: updatedAt ?? 0 };
    }
  }
  return latest;
}

export function emptyLessonSession(signature: string): LessonSession {
  return { signature, step: 0, position: 0, firstTry: [], draft: "" };
}

export function readLessonSession(
  raw: string | null,
  signature: string,
  total: number,
): LessonSession {
  if (raw) {
    try {
      const parsed = LessonSessionSchema.safeParse(JSON.parse(raw));
      if (parsed.success) {
        const session = parsed.data;
        const retries = session.firstTry.filter((ok) => !ok).length;
        if (
          session.signature === signature &&
          session.firstTry.length === Math.min(session.position, total) &&
          session.position <= total + retries
        ) {
          return session;
        }
      }
    } catch {
      // An invalid saved session can be replaced by a fresh one.
    }
  }
  return emptyLessonSession(signature);
}
