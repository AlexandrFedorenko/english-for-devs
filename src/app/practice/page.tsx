import Link from "next/link";
import { finishPractice } from "@/app/actions";
import { CopyButton } from "@/components/CopyButton";
import { ExerciseView } from "@/components/ExerciseView";
import { ReadAloud } from "@/components/ReadAloud";
import { RetellTimer } from "@/components/RetellTimer";
import { SpeakButton } from "@/components/Speak";
import { courseOrder, getLesson, lessons } from "@/content";
import { practice, practiceSkills, PracticeSkill } from "@/content/practice";
import { LevelId, levelIds, type Lesson } from "@/content/types";
import { getSkillAssessments } from "@/lib/learning-progress";
import { getLessonProgress, getNextLessonId, getPracticeWeek } from "@/lib/progress";

export const metadata = { title: "Практика · Help English" };

function practiceHref(skill: PracticeSkill, level: LevelId, lesson?: string) {
  const query = new URLSearchParams({ skill, level });
  if (lesson) query.set("lesson", lesson);
  return `/practice?${query}`;
}

function Transcript({ lesson, withAudio = false }: { lesson: Lesson; withAudio?: boolean }) {
  return (
    <div className="space-y-3">
      {withAudio ? (
        <ReadAloud text={lesson.reading.text} title={lesson.reading.title} />
      ) : (
        <p lang="en" className="en whitespace-pre-line text-lg leading-relaxed">
          {lesson.reading.text}
        </p>
      )}
      {lesson.reading.glossary && (
        <dl className="space-y-1 border-t border-line pt-3 text-sm">
          {lesson.reading.glossary.map(({ en, uk }) => (
            <div key={en}>
              <dt lang="en" className="en inline font-semibold">
                {en}
              </dt>
              <dd className="inline text-muted"> — {uk}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

function InputPractice({ lesson, listening }: { lesson: Lesson; listening: boolean }) {
  return (
    <div className="space-y-6">
      {listening ? (
        <>
          <ol className="list-decimal space-y-1 pl-5">
            <li>Прослухай текст і сформулюй головну думку одним реченням.</li>
            <li>Прослухай ще раз і відповідай на запитання. Почни зі здогадки без варіантів.</li>
            <li>Відкрий текст, звір деталі й повтори за голосом одну коротку фразу.</li>
          </ol>
          <SpeakButton text={lesson.reading.text} label="Відтворити озвучення браузера">
            Відтворити озвучення браузера
          </SpeakButton>
        </>
      ) : (
        <>
          <p>Прочитай текст цілком. Сформулюй головну думку, потім повернись по деталі.</p>
          <Transcript lesson={lesson} withAudio />
        </>
      )}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Перевір розуміння</h3>
        {lesson.reading.questions.map((question) => (
          <div key={question.id} className="border-t border-line pt-4">
            <ExerciseView exercise={question} />
          </div>
        ))}
      </div>
      {listening && (
        <>
          <details className="rounded-lg border border-line bg-surface p-4">
            <summary className="cursor-pointer font-medium">Показати текст</summary>
            <div className="mt-3">
              <Transcript lesson={lesson} />
            </div>
          </details>
          <div>
            <h3 className="text-lg font-semibold">Додаткове аудіювання</h3>
            <ul className="mt-2 space-y-2">
              {lesson.listening.map(({ url, title, source, note }) => (
                <li key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-accent underline underline-offset-4"
                  >
                    <span lang="en">{title}</span> · {source}
                  </a>
                  <p className="text-sm text-muted">{note}</p>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

function OutputPractice({ lesson, skill }: { lesson: Lesson; skill: "writing" | "speaking" }) {
  if (skill === "writing") {
    const exercise = lesson.exercises.find((item) => item.type === "write");
    return exercise && <ExerciseView exercise={exercise} context={lesson} allowRevision />;
  }

  const { topic, phrases, prompt } = lesson.speaking;
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">{topic}</h3>
      <p>
        Поклич співрозмовника або скопіюй промпт для голосового режиму ChatGPT. Почни з двох фраз зі
        списку, постав уточнювальне запитання й попроси виправити одну помилку. Повтори фразу в
        новому реченні. Для самостійної практики зіграй обидві ролі вголос.
      </p>
      <ul className="divide-y divide-line border-y border-line">
        {phrases.map(({ en, uk }) => (
          <li key={en} className="flex items-center justify-between gap-4 py-3">
            <div>
              <div lang="en" className="en text-lg">
                {en}
              </div>
              <div className="text-sm text-muted">{uk}</div>
            </div>
            <SpeakButton text={en} />
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3">
        <CopyButton text={prompt} label="Скопіювати промпт" />
        <Link
          href={lesson.level === "a0" ? "/speaking" : `/speaking#${lesson.level}`}
          className="btn"
        >
          Усі сценарії
        </Link>
      </div>
    </div>
  );
}

function FluencyPractice({ lesson }: { lesson: Lesson }) {
  const beginner = lesson.level === "a0" || lesson.level === "a1";
  return (
    <div className="space-y-4">
      <p>
        {beginner
          ? "Прочитай текст і запам’ятай дві-три думки. Розкажи їх своїми словами за 60, 45 і 30 секунд."
          : "Прочитай текст, запам’ятай три ключові думки й перекажи їх за 120, 90 і 60 секунд."}{" "}
        Між раундами залиш ті самі думки та прибери зайві паузи. Якщо бракує часу, скороти деталі.
      </p>
      <details className="rounded-lg border border-line bg-surface p-4">
        <summary className="cursor-pointer font-medium">{lesson.reading.title}</summary>
        <div className="mt-3">
          <Transcript lesson={lesson} />
        </div>
      </details>
      <RetellTimer rounds={beginner ? [60, 45, 30] : [120, 90, 60]} />
    </div>
  );
}

/** Practice by skill (reading, listening, writing, speaking, fluency) at a chosen level. */
export default async function PracticePage({ searchParams }: PageProps<"/practice">) {
  const query = await searchParams;
  const skill = PracticeSkill.safeParse(query.skill).data ?? "listening";
  const progress = getLessonProgress();
  const nextId = getNextLessonId(progress);
  const next = nextId ? lessons.get(nextId) : undefined;
  const assessmentSkill = skill === "fluency" ? "speaking" : skill;
  const skillAssessments = getSkillAssessments();
  const recommendation = skillAssessments.get(assessmentSkill)?.recommendation;
  const explicitLevel = LevelId.safeParse(query.level).data;
  const level = explicitLevel ?? recommendation ?? next?.level ?? "b2";
  const material = courseOrder
    .map(getLesson)
    .filter(
      (lesson): lesson is Lesson =>
        lesson?.level === level &&
        (skill !== "writing" || lesson.exercises.some((ex) => ex.type === "write")),
    );
  const latest = material.findLast((lesson) => progress.has(lesson.id));
  const lesson =
    material.find((lesson) => lesson.id === query.lesson) ??
    (skill === "fluency" ? latest : undefined) ??
    material.find((lesson) => !progress.has(lesson.id)) ??
    material.at(-1);
  const index = lesson ? material.indexOf(lesson) : -1;
  const previous = index > 0 ? material[index - 1] : undefined;
  const following = index >= 0 ? material[index + 1] : undefined;
  const done = getPracticeWeek().doneToday;

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Практика англійської</h1>
        <p className="text-muted">
          Обери навичку й рівень. Після вправи познач її в плані на сьогодні.
        </p>
        <Link
          href={`/assessment?skill=${assessmentSkill}`}
          className="text-sm text-accent underline underline-offset-4"
        >
          {recommendation
            ? `Самоперевірка · рекомендовано ${recommendation.toUpperCase()}`
            : "Підібрати рівень для практики"}
        </Link>
      </header>
      <div className="space-y-3 border-b border-line pb-5">
        <nav aria-label="Навичка" className="flex flex-wrap gap-2">
          {practiceSkills.map((item) => (
            <Link
              key={item}
              href={
                item === skill ||
                (explicitLevel && !skillAssessments.has(item === "fluency" ? "speaking" : item))
                  ? practiceHref(item, level)
                  : `/practice?skill=${item}`
              }
              aria-current={item === skill ? "page" : undefined}
              className="btn"
            >
              {practice[item].title}
            </Link>
          ))}
        </nav>
        <nav aria-label="Рівень" className="grid grid-cols-7 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
          {levelIds.map((item) => (
            <Link
              key={item}
              href={practiceHref(skill, item)}
              aria-current={item === level ? "page" : undefined}
              className={`flex min-h-11 items-center justify-center rounded-md text-sm font-semibold hover:bg-accent-soft sm:min-h-0 sm:px-3 sm:py-1 ${item === level ? "bg-accent-soft text-ink" : "text-muted"}`}
            >
              {item.toUpperCase()}
            </Link>
          ))}
        </nav>
      </div>
      <section key={`${skill}-${lesson?.id}`} className="max-w-2xl space-y-5">
        <header>
          <h2 className="text-2xl font-semibold">{practice[skill].title}</h2>
          <p className="text-sm text-muted">
            {level.toUpperCase()} · {practice[skill].minutes} хв
          </p>
        </header>
        {lesson ? (
          <>
            <nav
              aria-label="Матеріал для вправи"
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm"
            >
              <span className="text-muted">
                Матеріал {index + 1} / {material.length}
              </span>
              {previous && (
                <Link
                  href={practiceHref(skill, level, previous.id)}
                  className="text-accent underline underline-offset-4"
                >
                  ← Попередній
                </Link>
              )}
              {following && (
                <Link
                  href={practiceHref(skill, level, following.id)}
                  className="text-accent underline underline-offset-4"
                >
                  Наступний →
                </Link>
              )}
            </nav>
            {(skill === "listening" || skill === "reading") && (
              <InputPractice lesson={lesson} listening={skill === "listening"} />
            )}
            {(skill === "writing" || skill === "speaking") && (
              <OutputPractice lesson={lesson} skill={skill} />
            )}
            {skill === "fluency" && <FluencyPractice lesson={lesson} />}
            <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
              {done.has(skill) ? (
                <p role="status" className="font-medium text-good">
                  Практику за сьогодні відмічено
                </p>
              ) : (
                <form action={finishPractice.bind(null, skill)}>
                  <button type="submit" className="btn btn-primary">
                    Позначити виконаним
                  </button>
                </form>
              )}
              <Link href="/" className="btn">
                До плану на сьогодні
              </Link>
              <Link
                href={`/lesson/${lesson.id}`}
                className="text-sm text-accent underline underline-offset-4"
              >
                Урок {lesson.id.toUpperCase()}
              </Link>
            </div>
          </>
        ) : (
          <p className="text-muted">Для цього рівня поки немає матеріалу для цієї навички.</p>
        )}
      </section>
    </div>
  );
}
