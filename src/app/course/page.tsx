import Link from "next/link";
import { Fragment } from "react";
import { connection } from "next/server";
import { lessons, levels, tests } from "@/content";
import { checkpointAfter } from "@/content/checkpoints";
import { getLessonProgress, getTestResults } from "@/lib/progress";

export const metadata = { title: "Курс · Help English" };

/** Course map A0–C2 with progress per level and lesson. */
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
        <Link
          href="/placement"
          className="mt-1 block text-sm text-accent underline underline-offset-4"
        >
          Тест-розподіл: з якого уроку почати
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
                    const checkpoint = checkpointAfter.get(p.id);
                    const checkpointBest = checkpoint
                      ? results
                          .filter((r) => r.level === checkpoint.id)
                          .reduce(
                            (m, r) => Math.max(m, Math.round((r.correct / r.total) * 100)),
                            -1,
                          )
                      : -1;
                    return (
                      <Fragment key={p.id}>
                        <li className="border-t border-line first:border-t-0">
                          {ready ? (
                            <Link href={`/lesson/${p.id}`} className="block hover:bg-accent-soft">
                              {row}
                            </Link>
                          ) : (
                            <div className="opacity-60">{row}</div>
                          )}
                        </li>
                        {checkpoint && (
                          <li className="border-t border-line bg-accent-soft/40">
                            <Link
                              href={`/checkpoint/${checkpoint.id}`}
                              className="flex items-center gap-4 px-4 py-3 hover:bg-accent-soft"
                            >
                              <span className="w-14 shrink-0 font-mono text-xs text-accent">
                                ✓ {checkpoint.number}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="font-semibold">
                                  Контрольна {checkpoint.number}
                                </span>
                                <span className="block text-sm text-muted">
                                  {checkpoint.test.questions.length} завдань за уроками{" "}
                                  {checkpoint.lessonIds[0].toUpperCase()}–
                                  {checkpoint.lessonIds[
                                    checkpoint.lessonIds.length - 1
                                  ].toUpperCase()}
                                </span>
                              </span>
                              <span
                                className={`shrink-0 text-sm ${
                                  checkpointBest >= checkpoint.test.passPercent
                                    ? "font-semibold text-good"
                                    : "text-muted"
                                }`}
                              >
                                {checkpointBest >= 0 ? `${checkpointBest}%` : "Пройти"}
                              </span>
                            </Link>
                          </li>
                        )}
                      </Fragment>
                    );
                  })}
                </ul>
              </div>
            ))}

            {test && (
              <div className="card flex flex-wrap items-center justify-between gap-4 p-4">
                <div>
                  <div className="font-semibold">
                    Тест рівня {lv.code}
                    {test.exam ? " · у форматі іспиту" : ""}
                  </div>
                  <p className="text-sm text-muted">
                    {test.questions.length} запитань з граматики й лексики
                    {test.exam ? ", аудіювання, читання, письмо й говоріння" : ""}, прохідний бал{" "}
                    {test.passPercent}%.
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
