import Link from "next/link";
import { notFound } from "next/navigation";
import { TestRunner } from "@/components/TestRunner";
import { levels, lexicon, lessons, tests } from "@/content";
import { LevelId } from "@/content/types";

/** Final test of a level with a pass mark and lessons to repeat. */
export default async function TestPage({ params }: PageProps<"/test/[level]">) {
  const parsed = LevelId.safeParse((await params).level);
  const test = parsed.success ? tests.get(parsed.data) : undefined;
  if (!test) notFound();
  const level = levels.find((l) => l.id === test.level)!;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link href={`/course#${level.id}`} className="eyebrow hover:text-accent">
          ← Курс
        </Link>
        <h1 className="mt-1 text-3xl font-semibold">Тест рівня {level.code}</h1>
        <p className="mt-2 text-muted">
          {test.exam
            ? "Тест у форматі іспиту: граматика й лексика, потім аудіювання й читання (входять в оцінку), а наприкінці письмо й говоріння для самоперевірки за критеріями."
            : "Виконай завдання на вибір відповіді, пропуски й переклад."}{" "}
          Для читання, аудіювання, письма та говоріння є{" "}
          <Link
            href={`/assessment?level=${level.id}`}
            className="text-accent underline underline-offset-4"
          >
            самоперевірка за навичками
          </Link>
          .
        </p>
      </div>
      <TestRunner
        test={test}
        lexicon={[...lexicon]}
        topics={Object.fromEntries(
          [...lessons].map(([id, l]) => [id, `${id.toUpperCase()} · ${l.title}`]),
        )}
      />
    </div>
  );
}
