import { getLesson } from "@/content";
import {
  getLessonProgress,
  getMistakeQueue,
  getNextLessonId,
  getReviewQueue,
  getStreak,
} from "@/lib/progress";

/** Today's plan in numbers, for the desktop reminder notification. */
export async function GET() {
  const now = new Date();
  const next = getLesson(getNextLessonId(getLessonProgress()) ?? "");
  return Response.json({
    cards: getReviewQueue(now).length,
    mistakes: getMistakeQueue(now).length,
    streak: getStreak(now),
    nextLesson: next ? `${next.id.toUpperCase()} · ${next.title}` : null,
  });
}
