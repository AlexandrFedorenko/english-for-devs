import Link from "next/link";
import { submitWeeklyCheck } from "@/app/actions";
import { ResultForm, TaskResponse } from "@/components/ResultForm";
import { TaskRatingFields } from "@/components/TaskRatingFields";
import { getLesson } from "@/content";
import { taskRatings } from "@/content/assessment";
import { practice } from "@/content/practice";
import { LevelId, levelIds } from "@/content/types";
import { getWeeklyTask } from "@/content/weekly";
import { weekKey } from "@/lib/dates";
import { getSkillAssessments, getWeeklyChecks } from "@/lib/learning-progress";
import { getNextLessonId } from "@/lib/progress";

export const metadata = { title: "Завдання тижня · Help English" };

const formatWeek = new Intl.DateTimeFormat("uk-UA", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** Weekly challenge: a short written or spoken task, one result per week. */
export default async function WeeklyPage({ searchParams }: PageProps<"/weekly">) {
  const query = await searchParams;
  const week = weekKey();
  const history = getWeeklyChecks();
  const current = history.find((entry) => entry.week === week);
  const fallback = getLesson(getNextLessonId() ?? "")?.level ?? "b2";
  const skill = getWeeklyTask(week, fallback).skill;
  const level =
    LevelId.safeParse(query.level).data ??
    getSkillAssessments().get(skill)?.recommendation ??
    fallback;
  const task = getWeeklyTask(week, level);

  return (
    <div className="max-w-2xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Завдання тижня</h1>
        <p className="text-muted">
          Виконай одну робочу або побутову ситуацію без зразка. Збережи свою відповідь чи нотатку й
          оцінку, щоб бачити, які завдання вже даються самостійно.
        </p>
      </header>
      {current ? (
        <p role="status" className="rounded-lg bg-accent-soft p-4 font-medium">
          Результат цього тижня збережено.
        </p>
      ) : (
        <>
          <nav
            className="flex flex-wrap gap-2 border-b border-line pb-4"
            aria-label="Рівень завдання"
          >
            {levelIds.map((item) => (
              <Link
                key={item}
                href={`/weekly?level=${item}`}
                className="btn"
                aria-current={item === level ? "page" : undefined}
              >
                {item.toUpperCase()}
              </Link>
            ))}
          </nav>
          <section className="space-y-4" key={level}>
            <div>
              <p className="eyebrow">
                {practice[task.skill].title} · {level.toUpperCase()}
              </p>
              <h2 className="text-xl font-semibold">{task.title}</h2>
            </div>
            <p>{task.prompt}</p>
            <ul className="list-disc space-y-1 pl-5 text-muted">
              {task.checks.map((check) => (
                <li key={check}>{check}</li>
              ))}
            </ul>
            <ResultForm
              action={submitWeeklyCheck.bind(null, week, level)}
              label="Зберегти результат"
            >
              <TaskResponse
                save
                label={
                  task.skill === "writing"
                    ? "Твоя відповідь англійською"
                    : "Нотатка після усної відповіді"
                }
                placeholder={
                  task.skill === "writing"
                    ? "Write in English…"
                    : "Запиши вдалу фразу або те, що хочеш покращити."
                }
              />
              <TaskRatingFields />
            </ResultForm>
          </section>
        </>
      )}
      {history.length > 0 && (
        <section aria-labelledby="weekly-history" className="space-y-3 border-t border-line pt-5">
          <h2 id="weekly-history" className="text-xl font-semibold">
            Історія завдань
          </h2>
          <ul className="divide-y divide-line">
            {history.map((entry) => (
              <li key={entry.week} className="space-y-1 py-3">
                <details>
                  <summary className="cursor-pointer font-medium">{entry.title}</summary>
                  <p className="mt-2 whitespace-pre-wrap wrap-anywhere">{entry.response}</p>
                </details>
                <p className="text-sm text-muted">
                  <time dateTime={entry.week}>{formatWeek.format(new Date(entry.week))}</time>
                  {" · "}
                  {entry.level.toUpperCase()} · {practice[entry.skill].title} ·{" "}
                  {taskRatings[entry.rating]}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <Link href="/homework" className="btn">
        До домашніх завдань
      </Link>
    </div>
  );
}
