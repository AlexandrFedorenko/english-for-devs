import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { LessonPlayer } from "@/components/LessonPlayer";
import { getLesson, lexicon, nextLessonId } from "@/content";
import { getLessonProgress, withAcceptedAnswers } from "@/lib/progress";

export async function generateMetadata({ params }: PageProps<"/lesson/[id]">) {
  const lesson = getLesson((await params).id);
  return { title: lesson ? `${lesson.title} · Help English` : "Help English" };
}

/** One lesson, played step by step by LessonPlayer. */
export default async function LessonPage({ params }: PageProps<"/lesson/[id]">) {
  await connection();
  const { id } = await params;
  const lesson = getLesson(id);
  if (!lesson) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Link href={`/course#${lesson.level}`} className="eyebrow hover:text-accent">
          ← Курс · {lesson.id.toUpperCase()} · {lesson.minutes} хв
        </Link>
        <h1 className="en mt-1 text-4xl font-semibold">{lesson.title}</h1>
        <p className="mt-2 text-lg">{lesson.goal}</p>
        <p className="mt-1 text-sm text-muted">
          Граматика: {lesson.grammar}. Лексика: {lesson.vocabulary}.
        </p>
        {lesson.cards.length > 0 && (
          <Link
            href={`/words/${lesson.id}`}
            className="mt-2 inline-block text-sm text-accent underline underline-offset-4"
          >
            Тренажер слів уроку ({lesson.cards.length})
          </Link>
        )}
      </div>
      <LessonPlayer
        lesson={withAcceptedAnswers(lesson)}
        lexicon={[...lexicon]}
        nextLessonId={nextLessonId(lesson.id)}
        alreadyDone={getLessonProgress().has(lesson.id)}
      />
    </div>
  );
}
