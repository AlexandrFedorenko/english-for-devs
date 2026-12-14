import Link from "next/link";
import { submitSkillAssessment } from "@/app/actions";
import { ResultForm, TaskResponse } from "@/components/ResultForm";
import { SpeakButton } from "@/components/Speak";
import { TaskRatingFields } from "@/components/TaskRatingFields";
import { getLesson } from "@/content";
import { assessments, AssessmentSkill, taskRatings } from "@/content/assessment";
import { practice } from "@/content/practice";
import { LevelId, levelIds } from "@/content/types";
import { getSkillAssessments } from "@/lib/learning-progress";
import { getNextLessonId } from "@/lib/progress";

export const metadata = { title: "Самоперевірка · Help English" };

/** Skill check: a suggested level per skill from short tasks and self-rating. */
export default async function AssessmentPage({ searchParams }: PageProps<"/assessment">) {
  const query = await searchParams;
  const skill = AssessmentSkill.safeParse(query.skill).data ?? "listening";
  const results = getSkillAssessments();
  const latest = results.get(skill);
  const level =
    LevelId.safeParse(query.level).data ??
    latest?.assessedLevel ??
    getLesson(getNextLessonId() ?? "")?.level ??
    "b2";
  const result = latest?.assessedLevel === level ? latest : undefined;
  const task = assessments[level][skill];
  const nextLevel = levelIds[levelIds.indexOf(level) + 1];
  const href = (target: LevelId) => `/assessment?skill=${skill}&level=${target}`;

  return (
    <div className="max-w-2xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Самоперевірка за навичками</h1>
        <p className="text-muted">
          Обери приблизний рівень і виконай коротке завдання. Кожна навичка має власну рекомендацію
          для практики. Перевірку можна пройти знову на іншому рівні.
        </p>
      </header>
      <nav className="flex flex-wrap gap-2" aria-label="Навички самоперевірки">
        {AssessmentSkill.options.map((item) => (
          <Link
            key={item}
            href={`/assessment?skill=${item}`}
            className="btn"
            aria-current={item === skill ? "page" : undefined}
          >
            {practice[item].title}
            {results.has(item) && ` · ${results.get(item)?.recommendation.toUpperCase()}`}
          </Link>
        ))}
      </nav>
      <nav className="flex flex-wrap gap-2 border-b border-line pb-4" aria-label="Рівень завдання">
        {levelIds.map((item) => (
          <Link
            key={item}
            href={href(item)}
            className="btn"
            aria-current={item === level ? "page" : undefined}
          >
            {item.toUpperCase()}
          </Link>
        ))}
      </nav>
      <section className="space-y-5" key={`${skill}-${level}`}>
        <h2 className="text-xl font-semibold">
          {practice[skill].title} · {level.toUpperCase()}
        </h2>
        {result && (
          <div className="space-y-3 rounded-lg bg-accent-soft p-4">
            <p role="status" className="font-semibold">
              Рекомендований рівень для практики · {result.recommendation.toUpperCase()}
            </p>
            <p className="text-sm">
              {result.correct === null
                ? taskRatings[result.rating]
                : `Правильні відповіді: ${result.correct} з 2.`}
            </p>
            {"questions" in task && (
              <details className="text-sm">
                <summary className="cursor-pointer font-medium">
                  Переглянути правильні відповіді
                </summary>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {task.questions.map(({ prompt, options, correct }) => (
                    <li key={prompt}>
                      {prompt} <strong>{options[correct]}</strong>
                    </li>
                  ))}
                </ul>
                {skill === "listening" && (
                  <p lang="en" className="en mt-2">
                    {task.text}
                  </p>
                )}
              </details>
            )}
            <div className="flex flex-wrap gap-2">
              <Link href={`/practice?skill=${skill}`} className="btn">
                Практикувати
              </Link>
              {nextLevel && result.rating === "independent" && (
                <Link href={href(nextLevel)} className="btn">
                  Спробувати {nextLevel.toUpperCase()}
                </Link>
              )}
            </div>
          </div>
        )}
        <ResultForm
          action={submitSkillAssessment.bind(null, skill, level)}
          label={"questions" in task ? "Перевірити відповіді" : "Зберегти самооцінку"}
        >
          {"questions" in task ? (
            <>
              {skill === "listening" ? (
                <div className="space-y-3">
                  <p>Прослухай озвучення й відповідай на два запитання.</p>
                  <SpeakButton text={task.text}>Прослухати</SpeakButton>
                </div>
              ) : (
                <p lang="en" className="en text-xl">
                  {task.text}
                </p>
              )}
              {task.questions.map(({ prompt, options }, index) => (
                <fieldset key={prompt} className="space-y-2">
                  <legend className="mb-2 font-semibold">{prompt}</legend>
                  {options.map((option, i) => (
                    <label key={option} className="flex cursor-pointer items-center gap-2">
                      <input
                        type="radio"
                        name={`answer-${index}`}
                        value={i}
                        required
                        className="accent-accent"
                      />
                      {option}
                    </label>
                  ))}
                </fieldset>
              ))}
            </>
          ) : (
            <>
              <p>{task.prompt} Зроби першу спробу без зразка й перекладача.</p>
              <ul className="list-disc space-y-1 pl-5 text-muted">
                {task.checks.map((check) => (
                  <li key={check}>{check}</li>
                ))}
              </ul>
              {skill === "writing" && (
                <TaskResponse label="Чернетка для самоперевірки" placeholder="Write in English…" />
              )}
              <TaskRatingFields />
            </>
          )}
        </ResultForm>
      </section>
    </div>
  );
}
