"use client";

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { finishLesson, logAttempt } from "@/app/actions";
import type { Lesson } from "@/content/types";
import { CopyButton } from "./CopyButton";
import { ExerciseView, type Outcome } from "./ExerciseView";
import { Blocks } from "./Rich";
import { SpeakButton } from "./Speak";

const STEPS = ["Правило", "Вправи", "Слова", "Читання", "Говоріння й слухання"] as const;

interface Props {
  lesson: Lesson;
  lexicon: string[];
  aiEnabled: boolean;
  nextLessonId?: string;
  alreadyDone: boolean;
}

export function LessonPlayer({ lesson, lexicon, aiEnabled, nextLessonId, alreadyDone }: Props) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [pending, start] = useTransition();
  const lex = useMemo(() => new Set(lexicon), [lexicon]);

  const complete = () =>
    start(async () => {
      await finishLesson(lesson.id, score ?? 0);
      setFinished(true);
    });

  if (finished) {
    return (
      <div className="card space-y-4 p-8 text-center">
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
    );
  }

  return (
    <div className="space-y-6">
      <nav className="flex flex-wrap gap-1 border-b border-line" aria-label="Кроки уроку">
        {STEPS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(i)}
            aria-current={step === i ? "step" : undefined}
            className={`-mb-px cursor-pointer border-b-2 px-3 py-2 text-sm ${
              step === i
                ? "border-accent font-semibold text-ink"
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
          <Blocks blocks={lesson.theory} />
        </section>
      )}

      {/* Kept mounted so progress survives switching tabs. */}
      <section hidden={step !== 1}>
        <ExerciseRun lesson={lesson} lexicon={lex} aiEnabled={aiEnabled} onScore={setScore} />
      </section>

      {step === 2 && <Words lesson={lesson} />}
      <section hidden={step !== 3}>
        <Reading lesson={lesson} lexicon={lex} />
      </section>
      {step === 4 && <Practice lesson={lesson} />}

      <div className="flex items-center justify-between border-t border-line pt-4">
        <button
          type="button"
          className="btn"
          disabled={step === 0}
          onClick={() => setStep(step - 1)}
        >
          Назад
        </button>
        {step < STEPS.length - 1 ? (
          <button type="button" className="btn btn-primary" onClick={() => setStep(step + 1)}>
            Далі: {STEPS[step + 1]}
          </button>
        ) : (
          <button type="button" className="btn btn-primary" disabled={pending} onClick={complete}>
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
  aiEnabled,
  onScore,
}: {
  lesson: Lesson;
  lexicon: ReadonlySet<string>;
  aiEnabled: boolean;
  onScore: (score: number) => void;
}) {
  const total = lesson.exercises.length;
  /** Indices to show; exercises answered wrong are appended once for a retry. */
  const [queue, setQueue] = useState<number[]>(() => lesson.exercises.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [checked, setChecked] = useState(false);
  const [firstTry, setFirstTry] = useState<Record<number, boolean>>({});

  const index = queue[pos];
  const exercise = lesson.exercises[index];

  if (pos >= queue.length) {
    const right = Object.values(firstTry).filter(Boolean).length;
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
          onClick={() => {
            setQueue(lesson.exercises.map((_, i) => i));
            setPos(0);
            setFirstTry({});
            setChecked(false);
          }}
        >
          Пройти вправи ще раз
        </button>
      </div>
    );
  }

  const onChecked = (o: Outcome) => {
    setChecked(true);
    void logAttempt({
      lessonId: lesson.id,
      exerciseId: exercise.id,
      verdict: o.verdict,
      answer: o.answer,
    });
    const isRetry = index in firstTry;
    const ok = o.verdict !== "wrong";
    const nextFirstTry = isRetry ? firstTry : { ...firstTry, [index]: ok };
    if (!isRetry) {
      setFirstTry(nextFirstTry);
      if (!ok) setQueue((q) => [...q, index]);
    }
    if (Object.keys(nextFirstTry).length === total) {
      onScore(Math.round((Object.values(nextFirstTry).filter(Boolean).length / total) * 100));
    }
  };

  const isRetry = pos >= total;

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
          <div
            className="h-full bg-accent transition-all"
            style={{ width: `${(pos / queue.length) * 100}%` }}
          />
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
          lessonId={lesson.id}
          aiEnabled={aiEnabled}
          onChecked={onChecked}
        />
      </div>
      {checked && (
        <button
          type="button"
          autoFocus
          className="btn btn-primary"
          onClick={() => {
            setChecked(false);
            setPos(pos + 1);
          }}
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
                <span className="en text-xl font-semibold">{c.en}</span>
                {c.ipa && <span className="ml-2 font-mono text-sm text-muted">/{c.ipa}/</span>}
                <div>{c.uk}</div>
              </div>
              <SpeakButton text={`${c.en}. ${c.example}`} />
            </div>
            <div className="border-l-2 border-line pl-3">
              <div className="en">{c.example}</div>
              <div className="text-sm text-muted">{c.exampleUk}</div>
            </div>
            {c.note && <p className="text-sm text-muted">{c.note}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------- Reading ------------------------------ */

function Reading({ lesson, lexicon }: { lesson: Lesson; lexicon: ReadonlySet<string> }) {
  const { reading } = lesson;
  return (
    <div className="space-y-6">
      <div className="card space-y-4 p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="en text-2xl">{reading.title}</h3>
          <SpeakButton text={reading.text} label="Прослухати текст" />
        </div>
        <p className="en whitespace-pre-line text-lg leading-relaxed">{reading.text}</p>
        {reading.glossary && (
          <dl className="flex flex-wrap gap-x-5 gap-y-1 border-t border-line pt-3 text-sm">
            {reading.glossary.map((g) => (
              <div key={g.en}>
                <dt className="en inline font-semibold">{g.en}</dt>
                <dd className="inline text-muted"> — {g.uk}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <p className="text-sm text-muted">
        Спершу прочитай мовчки, потім уголос. Натисни на динамік і повторюй за диктором реченнями.
      </p>
      {reading.questions.map((q) => (
        <div key={q.id} className="card p-6">
          <ExerciseView exercise={q} lexicon={lexicon} onChecked={() => {}} />
        </div>
      ))}
    </div>
  );
}

/* ------------------------- Speaking & listening ------------------------ */

function Practice({ lesson }: { lesson: Lesson }) {
  const { speaking, listening } = lesson;
  return (
    <section className="space-y-8">
      <div className="space-y-4">
        <div>
          <div className="eyebrow">Говоріння з ChatGPT · 10 хвилин</div>
          <h3 className="text-xl font-semibold">{speaking.topic}</h3>
        </div>
        <ol className="list-decimal space-y-1 pl-5 text-sm text-muted">
          <li>Повтори вголос фрази-опори нижче.</li>
          <li>Скопіюй промпт, встав у ChatGPT і ввімкни голосовий режим.</li>
          <li>Говори повними реченнями. Помилки — це нормально, асистент їх виправить.</li>
        </ol>
        <ul className="grid gap-2 sm:grid-cols-2">
          {speaking.phrases.map((p) => (
            <li key={p.en} className="card flex items-start justify-between gap-3 p-3">
              <div>
                <div className="en text-lg">{p.en}</div>
                <div className="text-sm text-muted">{p.uk}</div>
              </div>
              <SpeakButton text={p.en} />
            </li>
          ))}
        </ul>
        <div className="card space-y-3 p-4">
          <pre className="max-h-64 overflow-auto whitespace-pre-wrap font-mono text-sm">
            {speaking.prompt}
          </pre>
          <CopyButton text={speaking.prompt} label="Скопіювати промпт" />
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="eyebrow">Слухання · 5–10 хвилин</div>
          <h3 className="text-xl font-semibold">Що послухати до цього уроку</h3>
        </div>
        <ul className="space-y-2">
          {listening.map((l) => (
            <li key={l.url} className="card p-4">
              <a
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="en text-lg font-semibold text-accent underline underline-offset-4"
              >
                {l.title}
              </a>
              <div className="eyebrow mt-1">{l.source}</div>
              <p className="mt-1 text-sm text-muted">{l.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
