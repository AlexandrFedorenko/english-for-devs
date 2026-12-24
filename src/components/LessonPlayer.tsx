"use client";

/*
 * The lesson flow: rule → exercises → words → reading → speaking and listening
 * → summary. Progress inside an unfinished lesson is kept in localStorage
 * (src/lib/lesson-session.ts) so the learner can come back to the same step.
 */
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { acceptOwnAnswer, finishLesson, logAttempt } from "@/app/actions";
import type { Lesson } from "@/content/types";
import {
  emptyLessonSession,
  lessonResumeInfo,
  lessonSessionKey,
  lessonSteps,
  readLessonSession,
  type LessonSession,
} from "@/lib/lesson-session";
import { ExerciseView, type Outcome } from "./ExerciseView";
import { DialogueView, Goals, LessonSummary } from "./LessonExtras";
import { Blocks } from "./Rich";
import { LessonConversation, Practice, Reading, Words } from "./lesson/LessonSteps";

const subscribeToHydration = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

interface Props {
  lesson: Lesson;
  lexicon: string[];
  nextLessonId?: string;
  alreadyDone: boolean;
}

export function LessonPlayer(props: Props) {
  const ready = useSyncExternalStore(subscribeToHydration, clientReady, serverReady);
  return ready ? <ResumableLesson key={props.lesson.id} {...props} /> : <p>Завантажуємо урок…</p>;
}

function ResumableLesson({ lesson, lexicon, nextLessonId, alreadyDone }: Props) {
  const storageKey = lessonSessionKey(lesson.id);
  const { signature, total } = lessonResumeInfo(lesson);
  const [session, setSession] = useState(() => {
    try {
      return readLessonSession(localStorage.getItem(storageKey), signature, total);
    } catch {
      return emptyLessonSession(signature);
    }
  });
  const latestSession = useRef(session);
  const [finished, setFinished] = useState<Awaited<ReturnType<typeof finishLesson>> | null>(null);
  const [pending, start] = useTransition();
  const lex = useMemo(() => new Set(lexicon), [lexicon]);
  const { step, firstTry } = session;
  const score =
    firstTry.length === lesson.exercises.length
      ? Math.round((firstTry.filter(Boolean).length / firstTry.length) * 100)
      : null;

  useEffect(() => {
    if (!alreadyDone) saveSession(storageKey, latestSession.current);
  }, [alreadyDone, storageKey]);

  function updateSession(changes: Partial<LessonSession>) {
    const next = { ...latestSession.current, ...changes };
    latestSession.current = next;
    setSession(next);
    saveSession(storageKey, next);
  }

  const complete = () =>
    start(async () => {
      const result = await finishLesson(lesson.id, score ?? 0);
      try {
        localStorage.removeItem(storageKey);
      } catch {
        // Completed lessons are stored in SQLite.
      }
      setFinished(result);
    });

  if (finished) {
    return (
      <div className="space-y-6">
        <div className="card space-y-4 p-6 text-center sm:p-8">
          <div className="eyebrow">Урок завершено</div>
          <h2 className="en text-3xl">{lesson.title}</h2>
          {score !== null && <p className="text-lg">Вправи з першої спроби: {score}%</p>}
          <p className="text-muted">
            {finished.checkpointId
              ? "Блок уроків пройдено. Перевір себе зараз або повернися до контрольної з домашніх завдань."
              : "Картки з уроку вже в колоді. Перше повторення краще зробити сьогодні."}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={finished.checkpointId ? `/checkpoint/${finished.checkpointId}` : "/cards"}
              className="btn btn-primary"
            >
              {finished.checkpointId ? "Пройти контрольну" : "Повторити картки"}
            </Link>
            {lesson.cards.length > 0 && (
              <Link href={`/words/${lesson.id}`} className="btn">
                Потренувати слова
              </Link>
            )}
            {nextLessonId && (
              <Link href={`/lesson/${nextLessonId}`} className="btn">
                Наступний урок
              </Link>
            )}
            <Link
              href="/homework"
              className={
                finished.checkpointId
                  ? "px-2 py-2 text-sm text-accent underline underline-offset-4"
                  : "btn"
              }
            >
              Домашні завдання
            </Link>
          </div>
        </div>
        <LessonConversation speaking={lesson.speaking} completed />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Phones: six numbered steps in one row and the current step's name under them. */}
      <nav className="space-y-2 border-b border-line pb-3 sm:hidden" aria-label="Кроки уроку">
        <div className="flex gap-1.5">
          {lessonSteps.map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => updateSession({ step: i })}
              aria-current={step === i ? "step" : undefined}
              aria-label={`${i + 1}. ${label}`}
              className={`h-11 flex-1 cursor-pointer rounded-md border text-sm font-semibold tabular-nums ${
                step === i
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-line text-muted hover:text-ink"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <p className="text-sm" aria-hidden="true">
          <span className="text-muted">
            Крок {step + 1} з {lessonSteps.length} ·{" "}
          </span>
          <span className="font-semibold text-ink">{lessonSteps[step]}</span>
        </p>
      </nav>
      <nav className="hidden flex-wrap gap-1 border-b border-line sm:flex" aria-label="Кроки уроку">
        {lessonSteps.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => updateSession({ step: i })}
            aria-current={step === i ? "step" : undefined}
            className={`-mb-px min-h-11 cursor-pointer border-b-2 px-3 py-2 text-sm ${
              step === i
                ? "border-accent font-semibold text-accent"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            <span className="mr-1.5 text-xs opacity-60">{i + 1}</span>
            {label}
          </button>
        ))}
      </nav>

      {step === 0 && (
        <section className="space-y-6">
          <Goals lesson={lesson} />
          {lesson.dialogue && <DialogueView dialogue={lesson.dialogue} />}
          <Blocks blocks={lesson.theory} audioExamples />
        </section>
      )}

      {/* Kept mounted so progress survives switching tabs. */}
      <section hidden={step !== 1}>
        <ExerciseRun
          lesson={lesson}
          lexicon={lex}
          session={session}
          updateSession={updateSession}
        />
      </section>

      {step === 2 && <Words lesson={lesson} />}
      <section hidden={step !== 3}>
        <Reading lesson={lesson} lexicon={lex} active={step === 3} />
      </section>
      {step === 4 && <Practice lesson={lesson} />}
      {step === 5 && <LessonSummary lesson={lesson} />}

      {step === lessonSteps.length - 1 && score === null && (
        <p className="text-sm text-muted">
          Виконай усі вправи кроку «Вправи», щоб отримати оцінку з першої спроби.
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
        <button
          type="button"
          className="btn"
          disabled={step === 0}
          onClick={() => updateSession({ step: step - 1 })}
        >
          Назад
        </button>
        {step < lessonSteps.length - 1 ? (
          <button
            type="button"
            className={step === 1 ? "btn" : "btn btn-primary"}
            onClick={() => updateSession({ step: step + 1 })}
          >
            Далі: {lessonSteps[step + 1]}
          </button>
        ) : (
          <button type="button" className="btn" disabled={pending} onClick={complete}>
            {alreadyDone ? "Завершити ще раз" : "Завершити урок"}
          </button>
        )}
      </div>
    </div>
  );
}

function saveSession(key: string, session: LessonSession) {
  try {
    localStorage.setItem(key, JSON.stringify({ ...session, updatedAt: Date.now() }));
  } catch {
    // The current run remains usable if browser storage is unavailable.
  }
}

/* ------------------------------ Exercises ----------------------------- */

function ExerciseRun({
  lesson,
  lexicon,
  session,
  updateSession,
}: {
  lesson: Lesson;
  lexicon: ReadonlySet<string>;
  session: LessonSession;
  updateSession: (changes: Partial<LessonSession>) => void;
}) {
  const { position, firstTry, draft } = session;
  // The saved position advances immediately. Keep the feedback visible until the learner moves on.
  const [checked, setChecked] = useState<Outcome | null>(null);
  const pos = checked ? position - 1 : position;
  const total = lesson.exercises.length;
  const retries = lesson.exercises.filter((_, i) => firstTry[i] === false);
  const queue = [...lesson.exercises, ...retries];
  const exercise = queue[pos];

  if (pos >= queue.length) {
    const right = firstTry.filter(Boolean).length;
    return (
      <div className="card space-y-2 p-6 text-center">
        <div className="eyebrow">Вправи виконано</div>
        <p className="text-2xl font-semibold">
          {right} з {total} з першої спроби
        </p>
        <p className="text-muted">
          Переходь до слів уроку. Якщо результат нижчий за 70%, перечитай правило й пройди вправи ще
          раз завтра.
        </p>
        <button
          type="button"
          className="btn"
          onClick={() => updateSession({ position: 0, firstTry: [], draft: "" })}
        >
          Пройти вправи ще раз
        </button>
      </div>
    );
  }

  const isRetry = pos >= total;
  const onChecked = (outcome: Outcome) => {
    const firstResults = isRetry ? firstTry : [...firstTry, outcome.verdict !== "wrong"];
    setChecked(outcome);
    updateSession({ firstTry: firstResults, position: pos + 1, draft: "" });
    void logAttempt({
      lessonId: lesson.id,
      exerciseId: exercise.id,
      verdict: outcome.verdict,
      answer: outcome.answer,
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-sm bg-line">
          <div className="h-full bg-accent" style={{ width: `${(pos / queue.length) * 100}%` }} />
        </div>
        <span className="text-sm tabular-nums text-muted">
          {pos + 1} / {queue.length}
        </span>
      </div>
      {isRetry && <p className="text-sm text-warn">Повторна спроба: тут була помилка.</p>}
      <div className="card p-6">
        <ExerciseView
          key={`${exercise.id}-${pos}`}
          exercise={exercise}
          lexicon={lexicon}
          context={lesson}
          writingDraft={{
            value: checked?.answer ?? draft,
            onChange: (value) => updateSession({ draft: value }),
          }}
          onChecked={onChecked}
          onAcceptOwn={async (answer) => {
            const res = await acceptOwnAnswer(lesson.id, exercise.id, answer);
            if (res.ok && !isRetry) {
              const firstResults = [...firstTry];
              firstResults[pos] = true;
              updateSession({ firstTry: firstResults });
            }
            return res.ok;
          }}
        />
      </div>
      {checked && (
        <button
          type="button"
          autoFocus
          className="btn btn-primary"
          onClick={() => setChecked(null)}
        >
          {pos + 1 < queue.length ? "Наступна вправа" : "Завершити вправи"}
        </button>
      )}
    </div>
  );
}
