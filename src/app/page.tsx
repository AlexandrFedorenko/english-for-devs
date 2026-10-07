import Link from "next/link";
import { connection } from "next/server";
import { getLesson, lessons, levels } from "@/content";
import { getLessonProgress, getNextLessonId, getReviewQueue, getStreak } from "@/lib/progress";

export default async function Home() {
  await connection();
  const progress = getLessonProgress();
  const queue = getReviewQueue();
  const streak = getStreak();
  const nextId = getNextLessonId();
  const next = nextId ? getLesson(nextId) : undefined;
  const today = new Intl.DateTimeFormat("uk-UA", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="eyebrow">{today}</div>
          <h1 className="text-3xl font-semibold">План на сьогодні</h1>
        </div>
        <div className="text-right">
          <div className="text-3xl font-semibold tabular-nums">{streak}</div>
          <div className="eyebrow">днів поспіль</div>
        </div>
      </div>

      <ol className="space-y-3">
        <li className="card flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <div className="eyebrow">1 · Повторення · 5 хв</div>
            <p className="text-lg font-semibold">
              {queue.length > 0 ? `Карток до повторення: ${queue.length}` : "Картки повторено"}
            </p>
            <p className="text-sm text-muted">
              Починай із карток: спершу згадати старе, потім братися за нове.
            </p>
          </div>
          <Link href="/cards" className={`btn ${queue.length > 0 ? "btn-primary" : ""}`}>
            {queue.length > 0 ? "Повторити" : "Відкрити картки"}
          </Link>
        </li>

        <li className="card flex flex-wrap items-center justify-between gap-4 p-5">
          {next ? (
            <>
              <div className="max-w-xl">
                <div className="eyebrow">
                  2 · Урок {next.id.toUpperCase()} · {next.minutes} хв
                </div>
                <p className="en text-2xl font-semibold">{next.title}</p>
                <p className="text-sm text-muted">{next.goal}</p>
              </div>
              <Link href={`/lesson/${next.id}`} className="btn btn-primary">
                Почати урок
              </Link>
            </>
          ) : (
            <div>
              <div className="eyebrow">2 · Урок</div>
              <p className="text-lg font-semibold">Усі доступні уроки пройдено</p>
              <p className="text-sm text-muted">
                Пройди тест рівня на сторінці курсу й повторюй картки, поки готуються наступні
                уроки.
              </p>
            </div>
          )}
        </li>

        <li className="card flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="max-w-xl">
            <div className="eyebrow">3 · Жива практика</div>
            <p className="text-lg font-semibold">Скажи вголос те, що вивчив</p>
            <p className="text-sm text-muted">
              На останньому кроці кожного уроку є готовий промпт для голосової розмови з ChatGPT. На
              живому занятті чи мітингу спробуй ужити хоча б одну конструкцію з сьогоднішнього
              уроку. Окремі сценарії для розмови — робота, співбесіди, клієнти, подорожі — зібрано в
              розділі «Розмова».
            </p>
          </div>
          <Link href="/speaking" className="btn">
            Сценарії розмов
          </Link>
        </li>
      </ol>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Прогрес за рівнями</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {levels.map((lv) => {
            const all = lv.units.flatMap((u) => u.lessons);
            const done = all.filter((p) => progress.has(p.id)).length;
            const written = all.filter((p) => lessons.has(p.id)).length;
            return (
              <Link
                key={lv.id}
                href={`/course#${lv.id}`}
                className="card block p-4 hover:border-accent"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-semibold">
                    {lv.code} · {lv.title}
                  </span>
                  <span className="text-sm tabular-nums text-muted">
                    {done} / {all.length}
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full bg-accent"
                    style={{ width: `${(done / all.length) * 100}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-muted">
                  {written === all.length
                    ? "Усі уроки готові"
                    : written === 0
                      ? "Програму складено, уроки в розробці"
                      : `Готово уроків: ${written} з ${all.length}`}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
