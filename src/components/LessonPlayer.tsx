"use client";

import Link from "next/link";
import { useMemo, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { acceptOwnAnswer, finishLesson, logAttempt } from "@/app/actions";
import type { Lesson } from "@/content/types";
import {
  emptyLessonSession,
  lessonSteps,
  readLessonSession,
  type LessonSession,
} from "@/lib/lesson-session";
import { CopyButton } from "./CopyButton";
import { ExerciseView, type Outcome } from "./ExerciseView";
import { DialogueView, Goals, LessonSummary } from "./LessonExtras";
import { PronounceCheck } from "./PronounceCheck";
import { ReadAloud } from "./ReadAloud";
import { SaveCardButton } from "./SaveCardButton";
import { Blocks } from "./Rich";
import { SpeakButton } from "./Speak";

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
  const storageKey = `help-english:lesson:v1:${lesson.id}`;
  const signature = JSON.stringify(lesson.exercises.map(({ id, type }) => [id, type]));
  const [session, setSession] = useState(() => {
    try {
      return readLessonSession(
        localStorage.getItem(storageKey),
        signature,
        lesson.exercises.length,
      );
    } catch {
      return emptyLessonSession(signature);
    }
  });
  const latestSession = useRef(session);
  const [finished, setFinished] = useState(false);
  const [pending, start] = useTransition();
  const lex = useMemo(() => new Set(lexicon), [lexicon]);
  const { step, firstTry } = session;
  const score =
    firstTry.length === lesson.exercises.length
      ? Math.round((firstTry.filter(Boolean).length / firstTry.length) * 100)
      : null;

  function updateSession(changes: Partial<LessonSession>) {
    const next = { ...latestSession.current, ...changes };
    latestSession.current = next;
    setSession(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // The current run remains usable if browser storage is unavailable.
    }
  }

  const complete = () =>
    start(async () => {
      await finishLesson(lesson.id, score ?? 0);
      try {
        localStorage.removeItem(storageKey);
      } catch {
        // Completed lessons are stored in SQLite.
      }
      setFinished(true);
    });

  if (finished) {
    return (
      <div className="space-y-6">
        <div className="card space-y-4 p-6 text-center sm:p-8">
          <div className="eyebrow">Урок завершено</div>
          <h2 className="en text-3xl">{lesson.title}</h2>
          {score !== null && <p className="text-lg">Вправи з першої спроби: {score}%</p>}
          <p className="text-muted">
            {lesson.cards.length} нових карток додано до повторення. Перше повторення краще зробити
            сьогодні.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/cards" className="btn btn-primary">
              Повторити картки
            </Link>
            {nextLessonId && (
              <Link href={`/lesson/${nextLessonId}`} className="btn">
                Наступний урок
              </Link>
            )}
            <Link href="/" className="btn">
              На головну
            </Link>
          </div>
        </div>
        <LessonConversation speaking={lesson.speaking} completed />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <nav className="flex flex-wrap gap-1 border-b border-line" aria-label="Кроки уроку">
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

/* -------------------------------- Words ------------------------------- */

function Words({ lesson }: { lesson: Lesson }) {
  return (
    <section className="space-y-4">
      <p className="text-muted">
        Прочитай кожне слово вголос разом із прикладом. Після завершення уроку ці картки
        з&apos;являться в розділі «Картки» й повертатимуться за розкладом інтервального повторення.
      </p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {lesson.cards.map((c) => (
          <li key={c.id} className="card space-y-2 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span lang="en" className="en text-xl font-semibold">
                  {c.en}
                </span>
                {c.ipa && <span className="ml-2 font-mono text-sm text-muted">/{c.ipa}/</span>}
                <div>{c.uk}</div>
              </div>
              <SpeakButton text={c.en} label={`Прослухати слово або фразу: ${c.en}`} />
            </div>
            <div className="flex items-start justify-between gap-3 border-l-2 border-line pl-3">
              <div className="min-w-0">
                <div lang="en" className="en">
                  {c.example}
                </div>
                <div className="text-sm text-muted">{c.exampleUk}</div>
              </div>
              <SpeakButton text={c.example} label={`Прослухати приклад: ${c.example}`} />
            </div>
            {c.note && <p className="text-sm text-muted">{c.note}</p>}
            <PronounceCheck text={c.example} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------- Reading ------------------------------ */

function Reading({
  lesson,
  lexicon,
  active,
}: {
  lesson: Lesson;
  lexicon: ReadonlySet<string>;
  active: boolean;
}) {
  const { reading } = lesson;
  return (
    <div className="space-y-6">
      <section aria-labelledby="lesson-reading" className="card space-y-4 p-4 sm:p-6">
        <h2 id="lesson-reading" className="eyebrow">
          Текст уроку
        </h2>
        {active && <ReadAloud text={reading.text} title={reading.title} />}
        {reading.glossary && (
          <dl className="flex flex-wrap gap-x-5 gap-y-1 border-t border-line pt-3 text-sm">
            {reading.glossary.map((g) => (
              <div key={g.en}>
                <dt lang="en" className="en inline font-semibold">
                  {g.en}
                </dt>
                <dd className="inline text-muted"> — {g.uk}</dd>
              </div>
            ))}
          </dl>
        )}
        {reading.translation && (
          <details className="border-t border-line pt-2">
            <summary className="min-h-11 cursor-pointer py-2 text-accent">
              Показати переклад
            </summary>
            <p className="whitespace-pre-line text-muted">{reading.translation}</p>
          </details>
        )}
      </section>
      <section aria-labelledby="reading-questions" className="space-y-3">
        <h2 id="reading-questions" className="text-xl">
          Перевір розуміння
        </h2>
        <p className="text-sm text-muted">
          {lesson.level === "a0" || lesson.level === "a1"
            ? "Прочитай текст або прослухай його. Скажи, про кого чи про що він, і відповідай на запитання."
            : "Сформулюй головну думку англійською, потім відповідай на запитання й знайди підтвердження в тексті."}
        </p>
        {reading.questions.map((q) => (
          <div key={q.id} className="card p-4 sm:p-6">
            <ExerciseView exercise={q} lexicon={lexicon} />
          </div>
        ))}
      </section>
    </div>
  );
}

/* ------------------------- Listening & conversation ------------------- */

/** Text for listening practice: the extra text (new to the learner), else the dialogue, else the reading. */
function listeningSource(lesson: Lesson): { title: string; text: string; task?: string } {
  if (lesson.reading.extra) return lesson.reading.extra;
  if (lesson.dialogue)
    return { title: lesson.dialogue.title, text: lesson.dialogue.lines.map((l) => l.en).join(" ") };
  return { title: lesson.reading.title, text: lesson.reading.text };
}

function Practice({ lesson }: { lesson: Lesson }) {
  const source = listeningSource(lesson);
  return (
    <div className="space-y-8">
      <section className="card space-y-4 p-4 sm:p-6" aria-labelledby="lesson-listening">
        <div>
          <div className="eyebrow">Аудіювання · 5–10 хв</div>
          <h2 id="lesson-listening" className="text-xl">
            Слухай без тексту
          </h2>
        </div>
        <ol className="list-decimal space-y-1 pl-5 text-sm">
          <li>Прослухай запис двічі, не дивлячись у текст.</li>
          <li>Скажи вголос, про що він: хто, що, де, коли — кількома реченнями англійською.</li>
          <li>Відкрий текст і перевір, що пропустив.</li>
          <li>Увімкни «Пауза, щоб повторити» й повтори кожне речення за диктором.</li>
        </ol>
        <div className="flex flex-wrap gap-2">
          <SpeakButton text={source.text} rate={1}>
            Прослухати
          </SpeakButton>
          <SpeakButton text={source.text} rate={0.7}>
            Повільніше
          </SpeakButton>
        </div>
        {source.task && <p className="text-sm text-muted">Завдання: {source.task}</p>}
        <details className="border-t border-line pt-2">
          <summary className="min-h-11 cursor-pointer py-2 text-accent">Показати текст</summary>
          <ReadAloud text={source.text} title={source.title} />
        </details>
      </section>

      <LessonConversation speaking={lesson.speaking} />

      {lesson.listening.length > 0 && (
        <details className="border-t border-line pt-2">
          <summary className="min-h-11 cursor-pointer py-2 text-sm text-muted">
            Додатково в інтернеті (необов&apos;язково)
          </summary>
          <ul className="divide-y divide-line">
            {lesson.listening.map((item) => (
              <li key={item.url} className="space-y-1 py-3">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-accent underline underline-offset-4"
                >
                  {item.title}
                </a>
                <p className="text-sm text-muted">{item.note}</p>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

function LessonConversation({
  speaking,
  completed = false,
}: {
  speaking: Lesson["speaking"];
  completed?: boolean;
}) {
  const prompt =
    speaking.prompt.trim() +
    "\n\n" +
    "Keep the conversation on this topic. Ask one question at a time and wait for my answer. " +
    "In your final feedback, write out one useful phrase from our conversation with its Ukrainian translation " +
    "and a short English example so I can save it as a flashcard.";

  return (
    <section aria-labelledby="lesson-conversation" className="card hud space-y-4 p-4 sm:p-6">
      <div className="space-y-1">
        <p className="eyebrow">Розмова з ChatGPT · близько 10 хв</p>
        <h2 id="lesson-conversation" className="text-xl">
          {speaking.topic}
        </h2>
        <p className="text-muted">
          Скопіюй промпт і надішли його в новому чаті. Відповідай англійською голосом або текстом.
        </p>
      </div>

      <div className="flex flex-wrap items-start gap-2">
        <CopyButton text={prompt} label="Скопіювати промпт" primary={!completed} />
        <a href="https://chatgpt.com/" target="_blank" rel="noreferrer" className="btn">
          Відкрити ChatGPT
          <span className="sr-only"> у новій вкладці</span>
        </a>
      </div>
      <details className="border-t border-line pt-2">
        <summary className="min-h-11 cursor-pointer py-2 font-medium text-accent">
          Показати промпт
        </summary>
        <pre
          lang="en"
          role="region"
          aria-label="Текст промпту"
          tabIndex={0}
          className="max-h-72 overflow-auto whitespace-pre-wrap wrap-anywhere rounded-md bg-bg p-3 font-mono text-sm"
        >
          {prompt}
        </pre>
      </details>

      {!completed && (
        <details className="border-t border-line pt-2">
          <summary className="min-h-11 cursor-pointer py-2 font-medium text-accent">
            Фрази для розмови
          </summary>
          <ul className="divide-y divide-line">
            {speaking.phrases.map((phrase) => (
              <li key={phrase.en} className="flex items-center justify-between gap-3 py-2">
                <div className="min-w-0">
                  <p lang="en" className="font-semibold">
                    {phrase.en}
                  </p>
                  <p className="text-sm text-muted">{phrase.uk}</p>
                </div>
                <span className="flex gap-1">
                  <SpeakButton text={phrase.en} />
                  <SaveCardButton en={phrase.en} uk={phrase.uk} />
                </span>
              </li>
            ))}
          </ul>
        </details>
      )}

      <p className="border-t border-line pt-3 text-sm text-muted">
        Після розмови повтори виправлене речення вголос і{" "}
        <Link
          href="/cards/personal?new=1"
          className="font-medium text-accent underline underline-offset-4"
        >
          збережи корисну фразу в картках
        </Link>
        .
      </p>
    </section>
  );
}
