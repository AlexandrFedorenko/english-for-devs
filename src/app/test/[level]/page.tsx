import Link from "next/link";
import { notFound } from "next/navigation";
import { TestRunner } from "@/components/TestRunner";
import { levels, lexicon, lessons, tests } from "@/content";
import { LevelId } from "@/content/types";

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
        <p className="mt-2 text-muted">{level.outcome}</p>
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
