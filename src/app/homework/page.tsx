import Link from "next/link";
import { connection } from "next/server";
import { getLesson } from "@/content";
import { findReadyCheckpoint } from "@/content/checkpoints";
import { getWeeklyTask } from "@/content/weekly";
import { weekKey } from "@/lib/dates";
import { getSkillAssessments, hasWeeklyCheck } from "@/lib/learning-progress";
import {
  getLessonProgress,
  getMistakeQueue,
  getNextLessonId,
  getTestResults,
} from "@/lib/progress";

export const metadata = { title: "Домашні завдання · Help English" };

/** Homework: the weekly task, a ready checkpoint and reviews that are due. */
export default async function HomeworkPage() {
  await connection();
  const now = new Date();
  const week = weekKey(now);
  const level = getLesson(getNextLessonId() ?? "")?.level ?? "b2";
  const skill = getWeeklyTask(week, level).skill;
  const results = getSkillAssessments();
  const task = getWeeklyTask(week, results.get(skill)?.recommendation ?? level);
  const done = hasWeeklyCheck(week);
  const due = getMistakeQueue(now).length;
  const checkpoint = findReadyCheckpoint(new Set(getLessonProgress().keys()), getTestResults());

  return (
    <div className="mx-auto max-w-3xl space-y-7">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl">Домашні завдання</h1>
        <p className="text-muted">Після уроку застосуй вивчене і перевір, що запам’яталося.</p>
      </header>
      <section
        aria-labelledby="weekly-task"
        className="hud space-y-4 border border-line bg-surface p-5 sm:p-7"
      >
        <div className="space-y-1">
          <p className="eyebrow">Завдання тижня</p>
          <h2 id="weekly-task" className="text-2xl">
            {done ? "Виконано цього тижня" : task.title}
          </h2>
          <p className="text-muted">
            {done ? "Твоя відповідь і самооцінка збережені в історії." : task.prompt}
          </p>
        </div>
        <Link href="/weekly" className={done ? "btn" : "btn btn-primary"}>
          {done ? "Переглянути результат" : "Відкрити завдання"}
        </Link>
      </section>
      <section aria-labelledby="homework-checks" className="space-y-3">
        <h2 id="homework-checks" className="text-xl">
          Перевірки й повторення
        </h2>
        <ul className="divide-y divide-line border-y border-line">
          {checkpoint && (
            <li className="py-4">
              <Link
                href={`/checkpoint/${checkpoint.id}`}
                className="font-semibold text-accent underline underline-offset-4"
              >
                Контрольна {checkpoint.number} · {checkpoint.level.toUpperCase()}
              </Link>
              <p className="mt-1 text-sm text-muted">Підсумкова перевірка за пройденим блоком.</p>
            </li>
          )}
          <li className="py-4">
            <Link
              href="/assessment"
              className="font-semibold text-accent underline underline-offset-4"
            >
              Самоперевірка за навичками
            </Link>
            <p className="mt-1 text-sm text-muted">
              Читання, аудіювання, письмо й говоріння. Перевірено навичок: {results.size} з 4.
            </p>
          </li>
          <li className="py-4">
            <Link
              href="/mistakes"
              className="font-semibold text-accent underline underline-offset-4"
            >
              Робота над помилками
            </Link>
            <p className="mt-1 text-sm text-muted">
              {due ? `Вправ до повторення: ${due}.` : "На сьогодні повторень немає."}
            </p>
          </li>
        </ul>
      </section>
    </div>
  );
}
