import { z } from "zod";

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
});

export type LessonSession = z.infer<typeof LessonSessionSchema>;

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
