import Link from "next/link";
import { notFound } from "next/navigation";
import { TestRunner } from "@/components/TestRunner";
import { levels, lexicon, lessons } from "@/content";
import { checkpointById } from "@/content/checkpoints";

export async function generateMetadata({ params }: PageProps<"/checkpoint/[id]">) {
  const checkpoint = checkpointById.get((await params).id);
  return {
    title: checkpoint ? `Контрольна ${checkpoint.id.toUpperCase()} · Help English` : "Help English",
  };
}

/** Checkpoint test after every four lessons, built from their exercises. */
export default async function CheckpointPage({ params }: PageProps<"/checkpoint/[id]">) {
  const checkpoint = checkpointById.get((await params).id);
  if (!checkpoint) notFound();
  const level = levels.find((l) => l.id === checkpoint.level)!;
  const first = checkpoint.lessonIds[0].toUpperCase();
  const last = checkpoint.lessonIds[checkpoint.lessonIds.length - 1].toUpperCase();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link href={`/course#${level.id}`} className="eyebrow hover:text-accent">
          ← Курс
        </Link>
        <h1 className="mt-1 text-3xl font-semibold">
          Контрольна {checkpoint.number} · {level.code}
        </h1>
        <p className="mt-2 text-muted">
          Короткий тест за уроками {first}–{last}: {checkpoint.test.questions.length} завдань з цих
          уроків. Прохідний бал — {checkpoint.test.passPercent}%. Якщо не вийде, повтори уроки зі
          списку в результатах.
        </p>
      </div>
      <TestRunner
        test={checkpoint.test}
        resultKey={checkpoint.id}
        backHref={`/course#${level.id}`}
        lexicon={[...lexicon]}
        topics={Object.fromEntries(
          [...lessons].map(([id, l]) => [id, `${id.toUpperCase()} · ${l.title}`]),
        )}
      />
    </div>
  );
}
