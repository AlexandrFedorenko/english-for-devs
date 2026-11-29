import Link from "next/link";
import { connection } from "next/server";
import { getLesson, levels } from "@/content";
import { practice, practiceSkills } from "@/content/practice";
import { weekKey } from "@/lib/dates";
import { hasWeeklyCheck } from "@/lib/learning-progress";
import {
  getLessonProgress,
  getMistakeQueue,
  getNextLessonId,
  getStartLessonId,
  getPracticeWeek,
  getReviewQueue,
  getStreak,
} from "@/lib/progress";

export default async function Home() {
  await connection();
  const now = new Date();
  const progress = getLessonProgress();
  const queue = getReviewQueue(now);
  const mistakes = getMistakeQueue(now);
  const weeklyDone = hasWeeklyCheck(weekKey(now));
  const streak = getStreak(now);
  const nextId = getNextLessonId(progress);
  const next = nextId ? getLesson(nextId) : undefined;
  const { daysBySkill, doneToday } = getPracticeWeek(now);
  const focus =
    doneToday.size === 0
      ? [...practiceSkills].sort((a, b) => (daysBySkill.get(a) ?? 0) - (daysBySkill.get(b) ?? 0))[0]
      : undefined;
  const today = new Intl.DateTimeFormat("uk-UA", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(now);

  return (
    <div className="space-y-10">
      <header className="practice-grid hud flex flex-wrap items-end justify-between gap-4 border border-line p-5 sm:p-8">
        <div className="practice-intro space-y-2">
          <p className="eyebrow">{today}</p>
          <h1 className="text-3xl sm:text-5xl">План на сьогодні</h1>
          <p className="text-muted">Картки, наступний урок і одна практика за вибором.</p>
        </div>
        <div className="flex items-baseline gap-2 border-l border-accent pl-3">
          <span className="font-mono text-2xl text-accent tabular-nums">{streak}</span>
          <span className="text-sm text-muted">дн. поспіль</span>
        </div>
      </header>

      {progress.size === 0 && !getStartLessonId() && (
        <section className="card flex flex-wrap items-center justify-between gap-4 border-l-4 border-l-accent p-5">
          <div>
            <h2 className="text-lg font-semibold">Не знаєш, з чого почати?</h2>
            <p className="text-sm text-muted">
              Пройди тест-розподіл за 5–15 хвилин, і ми підкажемо, з якого уроку стартувати.
            </p>
          </div>
          <Link href="/placement" className="btn btn-primary">
            Визначити рівень
          </Link>
        </section>
      )}

      <ol className="divide-y divide-line border-y border-line">
        <li className="flex flex-wrap items-center justify-between gap-4 py-5">
          <div>
            <p className="eyebrow">Пригадування · 5 хв</p>
            <h2 className="text-lg font-semibold">
              {queue.length > 0 ? `Карток у черзі: ${queue.length}` : "Черга карток порожня"}
            </h2>
            <p className="text-sm text-muted">
              Скажи відповідь з пам’яті, перш ніж відкрити картку.
            </p>
          </div>
          <Link href="/cards" className={`btn ${queue.length > 0 ? "btn-primary" : ""}`}>
            {queue.length > 0 ? "Повторити картки" : "Відкрити картки"}
          </Link>
        </li>
        <li className="flex flex-wrap items-center justify-between gap-4 py-5">
          <div>
            <h2 className="text-lg font-semibold">Робота над помилками</h2>
            <p className="text-sm text-muted">
              {mistakes.length
                ? `Вправ у наступній підбірці: ${mistakes.length}`
                : "На сьогодні повторень немає"}
            </p>
          </div>
          <Link href="/mistakes" className="btn">
            {mistakes.length ? "Повторити помилки" : "Відкрити повторення"}
          </Link>
        </li>
        <li className="flex flex-wrap items-center justify-between gap-4 py-5">
          <div className="max-w-xl">
            <p className="eyebrow">
              {next ? `Урок ${next.id.toUpperCase()} · ${next.minutes} хв` : "Курс A0–C2"}
            </p>
            {next ? (
              <>
                <h2 lang="en" className="en text-xl font-semibold">
                  {next.title}
                </h2>
                <p className="text-sm text-muted">{next.goal}</p>
              </>
            ) : (
              <h2 className="text-lg font-semibold">Усі доступні уроки пройдено</h2>
            )}
          </div>
          <Link
            href={next ? `/lesson/${next.id}` : "/course"}
            className={`btn ${next && queue.length === 0 ? "btn-primary" : ""}`}
          >
            {next ? "Відкрити урок" : "Перейти до тестів"}
          </Link>
        </li>
        <li className="flex flex-wrap items-center justify-between gap-4 py-5">
          <div className="max-w-xl">
            <p className="eyebrow">
              {focus ? `Практика · ${practice[focus].minutes} хв` : "Практика"}
            </p>
            <h2 className="text-lg font-semibold">
              {focus ? practice[focus].title : "Практику на сьогодні відмічено"}
            </h2>
            {focus && <p className="text-sm text-muted">{practice[focus].goal}</p>}
          </div>
          <Link href={focus ? `/practice?skill=${focus}` : "/practice"} className="btn">
            {focus ? "Почати практику" : "Відкрити практику"}
          </Link>
        </li>
      </ol>

      <section aria-label="Самоперевірка й завдання тижня" className="grid gap-3 sm:grid-cols-2">
        <Link href="/assessment" className="card block p-4 hover:border-accent">
          <h2 className="font-semibold">Самоперевірка за навичками</h2>
          <p className="text-sm text-muted">Підбери рівень для кожної навички.</p>
        </Link>
        <Link href="/weekly" className="card block p-4 hover:border-accent">
          <h2 className="font-semibold">Завдання тижня</h2>
          <p className="text-sm text-muted">
            {weeklyDone
              ? "Результат цього тижня збережено."
              : "Виконай одну ситуацію й зафіксуй результат."}
          </p>
        </Link>
      </section>

      <section aria-labelledby="practice-week" className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="practice-week" className="text-xl font-semibold">
            Практика за останні 7 днів
          </h2>
          <Link
            href="/method"
            className="text-sm font-medium text-accent underline underline-offset-4"
          >
            Як розподілити час
          </Link>
        </div>
        <p className="text-sm text-muted">
          Дні, коли ти позначав практику. План пропонує те, що ти робив рідше.
        </p>
        <ul className="divide-y divide-line">
          {practiceSkills.map((skill) => (
            <li key={skill}>
              <Link
                href={`/practice?skill=${skill}`}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 rounded-md px-2 py-2 hover:bg-accent-soft"
              >
                <span className="font-medium">{practice[skill].title}</span>
                <span className="text-right text-sm tabular-nums text-muted">
                  {daysBySkill.get(skill) ?? 0} / 7 дн.
                </span>
                {doneToday.has(skill) && (
                  <span className="text-sm text-good">Відмічено сьогодні</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Пройдені уроки за рівнями</h2>
        <ul className="divide-y divide-line">
          {levels.map((level) => {
            const all = level.units.flatMap((unit) => unit.lessons);
            const done = all.filter((lesson) => progress.has(lesson.id)).length;
            return (
              <li key={level.id}>
                <Link
                  href={`/course#${level.id}`}
                  className="flex items-baseline justify-between gap-4 rounded-md px-2 py-2 hover:bg-accent-soft"
                >
                  <span className="font-medium">
                    {level.code} · {level.title}
                  </span>
                  <span className="shrink-0 text-sm tabular-nums text-muted">
                    {done} / {all.length}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
