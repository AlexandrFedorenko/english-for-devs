import Link from "next/link";
import { connection } from "next/server";
import { lessons, levels, tests } from "@/content";
import { getLessonProgress, getTestResults } from "@/lib/progress";

export const metadata = { title: "Курс · Help English" };

export default async function CoursePage() {
  await connection();
  const progress = getLessonProgress();
  const results = getTestResults();
  const total = levels.reduce((n, lv) => n + lv.units.reduce((m, u) => m + u.lessons.length, 0), 0);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-semibold">Програма курсу</h1>
        <p className="mt-2 max-w-2xl text-muted">
          {levels.length} рівнів, {total} уроків. Наприкінці кожного уроку є розмова з ChatGPT на
          його тему. Наприкінці рівня є тест із граматики й лексики.
        </p>
        <Link
          href="/assessment"
          className="mt-2 inline-block text-sm text-accent underline underline-offset-4"
        >
          Перевірити читання, аудіювання, письмо й говоріння окремо
        </Link>
      </div>

      {levels.map((lv) => {
        const test = tests.get(lv.id);
        const best = results
          .filter((r) => r.level === lv.id)
          .reduce((m, r) => Math.max(m, Math.round((r.correct / r.total) * 100)), -1);
        return (
          <section key={lv.id} id={lv.id} className="scroll-mt-6 space-y-4">
            <div>
              <div className="eyebrow">Рівень {lv.code}</div>
              <h2 className="text-2xl font-semibold">{lv.title}</h2>
              <p className="mt-1 max-w-2xl text-muted">{lv.description}</p>
              <p className="mt-1 max-w-2xl text-sm">
                <span className="font-semibold">Результат: </span>
                {lv.outcome}
              </p>
            </div>

            {lv.units.map((unit, ui) => (
              <div key={unit.title} className="card overflow-hidden">
                <div className="border-b border-line bg-accent-soft px-4 py-2 text-sm font-semibold">
                  Блок {ui + 1}. {unit.title}
                </div>
                <ul>
                  {unit.lessons.map((p) => {
                    const ready = lessons.has(p.id);
                    const done = progress.get(p.id);
                    const row = (
                      <div className="flex items-center gap-4 px-4 py-3">
                        <span className="w-14 shrink-0 font-mono text-xs text-muted">
                          {p.id.toUpperCase()}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="en text-lg font-semibold">{p.title}</div>
                          <div className="text-sm text-muted">
                            {p.grammar} · {p.vocabulary}
                          </div>
                        </div>
                        <span
                          className={`shrink-0 text-sm ${done ? "font-semibold text-good" : "text-muted"}`}
                        >
                          {done ? `${done.score}%` : ready ? "Почати" : "у розробці"}
                        </span>
                      </div>
                    );
                    return (
                      <li key={p.id} className="border-t border-line first:border-t-0">
                        {ready ? (
                          <Link href={`/lesson/${p.id}`} className="block hover:bg-accent-soft">
                            {row}
                          </Link>
                        ) : (
                          <div className="opacity-60">{row}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            {test && (
              <div className="card flex flex-wrap items-center justify-between gap-4 p-4">
                <div>
                  <div className="font-semibold">Граматика й лексика · {lv.code}</div>
                  <p className="text-sm text-muted">
                    {test.questions.length} запитань, прохідний бал {test.passPercent}%.
                    {best >= 0 && ` Найкращий результат: ${best}%.`}
                  </p>
                </div>
                <Link href={`/test/${lv.id}`} className="btn">
                  Пройти тест
                </Link>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
