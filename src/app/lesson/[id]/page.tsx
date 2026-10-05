import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { LessonPlayer } from "@/components/LessonPlayer";
import { getLesson, lexicon, nextLessonId } from "@/content";
import { aiEnabled } from "@/lib/ai";
import { getLessonProgress } from "@/lib/progress";

export async function generateMetadata({ params }: PageProps<"/lesson/[id]">) {
  const lesson = getLesson((await params).id);
  return { title: lesson ? `${lesson.title} · Help English` : "Help English" };
}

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
      </div>
      <LessonPlayer
        lesson={lesson}
        lexicon={[...lexicon]}
        aiEnabled={aiEnabled()}
        nextLessonId={nextLessonId(lesson.id)}
        alreadyDone={getLessonProgress().has(lesson.id)}
      />
    </div>
  );
}
