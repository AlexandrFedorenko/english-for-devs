import Link from "next/link";
import { connection } from "next/server";
import { HomeStart } from "@/components/HomeStart";
import { getLesson, lessons, levels } from "@/content";
import { practice, practiceSkills } from "@/content/practice";
import { lessonResumeInfo } from "@/lib/lesson-session";
import {
  getLessonProgress,
  getMistakeQueue,
  getNextLessonId,
  getPracticeWeek,
  getReviewQueue,
  getStartLessonId,
  getStreak,
} from "@/lib/progress";

/** Dashboard „Сьогодні“: recall, the next lesson and one suggested practice. */
export default async function Home() {
  await connection();
  const now = new Date();
  const progress = getLessonProgress();
  const firstVisit = progress.size === 0 && !getStartLessonId();
  const nextId = getNextLessonId(progress);
  const next = nextId ? getLesson(nextId) : undefined;
  // Legacy sessions lack timestamps, so the suggested lesson comes first when they tie.
  const resumeCandidates = [...lessons.values()]
    .filter((lesson) => lesson.id !== nextId && !progress.has(lesson.id))
    .map(lessonResumeInfo);
  if (next) resumeCandidates.unshift(lessonResumeInfo(next));
  const cardsDue = getReviewQueue(now).length;
  const mistakesDue = getMistakeQueue(now).length;
  const streak = getStreak(now);
  const { daysBySkill, doneToday } = getPracticeWeek(now);
  const focus = practiceSkills.reduce((least, skill) =>
    (daysBySkill.get(skill) ?? 0) < (daysBySkill.get(least) ?? 0) ? skill : least,
  );

  const nextLesson = next && {
    href: `/lesson/${next.id}`,
    label: "Відкрити урок",
    title: next.title,
    description: next.goal,
    time: `${next.id.toUpperCase()} · ${next.minutes} хв`,
    language: "en",
  };
  const suggested =
    cardsDue > 0
      ? {
          href: "/cards",
          label: "Повторити картки",
          title: "Пригадай слова й фрази",
          description: `Карток до повторення: ${cardsDue}.`,
          time: "Картки на сьогодні",
        }
      : (nextLesson ??
        (mistakesDue > 0
          ? {
              href: "/mistakes",
              label: "Повторити помилки",
              title: "Повернись до складних вправ",
              description: `Вправ до повторення: ${mistakesDue}.`,
              time: "Робота над помилками",
            }
          : {
              href: `/practice?skill=${focus}`,
              label: "Відкрити практику",
              title: practice[focus].title,
              description: practice[focus].goal,
              time: `${practice[focus].minutes} хв`,
            }));

  return (
    <div className="mx-auto max-w-3xl space-y-7 sm:space-y-9">
      <HomeStart candidates={resumeCandidates}>
        {firstVisit && nextLesson ? (
          <>
            <header className="practice-grid hud space-y-5 border border-line p-5 sm:p-8">
              <div className="practice-intro space-y-3">
                <h1 className="text-3xl sm:text-4xl">Почни з першого уроку</h1>
                <div className="max-w-lg space-y-1">
                  <p className="font-semibold">
                    <span lang="en">{nextLesson.title}</span>
                    <span className="ml-2 text-sm font-normal text-muted">
                      · {next?.minutes} хв
                    </span>
                  </p>
                  <p className="text-muted">{nextLesson.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link href={nextLesson.href} className="btn btn-primary">
                  Почати урок A0
                </Link>
                <Link
                  href="/placement"
                  className="py-2 text-sm text-accent underline underline-offset-4"
                >
                  Уже трохи знаєш англійську? Визнач свій рівень
                </Link>
              </div>
            </header>
            <section aria-labelledby="learning-steps" className="space-y-3">
              <h2 id="learning-steps" className="text-xl">
                Як проходити курс
              </h2>
              <ol className="list-decimal space-y-2 pl-6 marker:font-mono marker:text-accent">
                <li className="pl-1">
                  <strong>Пройди урок.</strong> Прочитай правило, прослухай приклади й зроби вправи.
                </li>
                <li className="pl-1">
                  <strong>Повтори картки.</strong> Слова з уроку додадуться після завершення.
                </li>
                <li className="pl-1">
                  <strong>Закріпи вивчене.</strong> Виконай завдання тижня й перевір себе.
                </li>
              </ol>
            </section>
          </>
        ) : (
          <>
            <header className="space-y-2">
              <h1 className="text-3xl sm:text-4xl">План на сьогодні</h1>
              {streak > 0 && (
                <p className="text-sm text-muted">Днів із практикою поспіль: {streak}.</p>
              )}
            </header>
            <section
              aria-labelledby="next-action"
              className="practice-grid hud space-y-4 border border-line p-5 sm:p-8"
            >
              <div className="practice-intro space-y-2">
                <p className="eyebrow">{suggested.time}</p>
                <h2
                  id="next-action"
                  lang={"language" in suggested ? suggested.language : undefined}
                  className="text-2xl"
                >
                  {suggested.title}
                </h2>
                <p className="text-muted">{suggested.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link href={suggested.href} className="btn btn-primary">
                  {suggested.label}
                </Link>
                {nextLesson && suggested.href !== nextLesson.href && (
                  <Link
                    href={nextLesson.href}
                    className="px-2 py-2 text-sm text-accent underline underline-offset-4"
                  >
                    Перейти до уроку {next?.id.toUpperCase()}
                  </Link>
                )}
              </div>
            </section>
          </>
        )}
      </HomeStart>

      <section
        aria-label="Матеріали для навчання"
        className="divide-y divide-line border-y border-line"
      >
        {cardsDue > 0 && (
          <Link href="/cards?mode=quick" className="block py-4 hover:text-accent">
            <span className="font-semibold underline decoration-line underline-offset-4">
              У мене 5 хвилин
            </span>
            <p className="mt-1 text-sm text-muted">Повтори до п’яти карток із черги.</p>
          </Link>
        )}
        <Link href="/homework" className="block py-4 hover:text-accent">
          <span className="font-semibold underline decoration-line underline-offset-4">
            Домашні завдання
          </span>
          <p className="mt-1 text-sm text-muted">
            Завдання тижня, робота над помилками й перевірки за навичками.
          </p>
        </Link>
        {!firstVisit && (
          <Link href="/practice" className="block py-4 hover:text-accent">
            <span className="font-semibold underline decoration-line underline-offset-4">
              Додаткова практика
            </span>
            <p className="mt-1 text-sm text-muted">Обери навичку для короткого тренування.</p>
          </Link>
        )}
      </section>

      {!firstVisit && (
        <details className="space-y-4">
          <summary className="min-h-11 cursor-pointer py-2 font-semibold text-accent">
            Мій прогрес
          </summary>
          <section aria-labelledby="practice-week" className="space-y-2">
            <h2 id="practice-week" className="text-lg">
              Практика за останні 7 днів
            </h2>
            <ul className="divide-y divide-line">
              {practiceSkills.map((skill) => (
                <li key={skill}>
                  <Link
                    href={`/practice?skill=${skill}`}
                    className="flex flex-wrap justify-between gap-2 py-2 hover:text-accent"
                  >
                    <span>{practice[skill].title}</span>
                    <span className="text-sm tabular-nums text-muted">
                      {daysBySkill.get(skill) ?? 0} / 7 дн.
                      {doneToday.has(skill) && " · сьогодні виконано"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="level-progress" className="space-y-2">
            <h2 id="level-progress" className="text-lg">
              Пройдені уроки за рівнями
            </h2>
            <ul className="divide-y divide-line">
              {levels.map((level) => {
                const all = level.units.flatMap((unit) => unit.lessons);
                const done = all.filter(({ id }) => progress.has(id)).length;
                return (
                  <li key={level.id}>
                    <Link
                      href={`/course#${level.id}`}
                      className="flex justify-between gap-3 py-2 hover:text-accent"
                    >
                      <span>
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
        </details>
      )}
    </div>
  );
}
