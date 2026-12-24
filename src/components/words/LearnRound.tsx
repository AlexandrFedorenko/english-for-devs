"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { learnTrainerWord, recordTrainerAnswer } from "@/app/actions";
import { prefetchSpeech, speak } from "@/components/Speak";
import {
  buildLearnSteps,
  clozeParts,
  isGradingStep,
  isMiss,
  roundStars,
  seededRandom,
  withRetry,
  type LearnStep,
  type TrainerWord,
} from "@/lib/word-trainer";
import { GuidedInput } from "./GuidedInput";
import { WordPicture } from "./WordPicture";

function SpeakerIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M19 5a10 10 0 0 1 0 14" />
    </svg>
  );
}

const STEP_TITLE: Record<LearnStep["kind"], string> = {
  see: "Подивись, послухай, надрукуй",
  cloze: "Встав слово в речення",
  recall: "Згадай слово",
  listen: "Послухай і надрукуй",
};

/** What the learner hears when a step starts and when it is done. */
function soundOf(step: LearnStep, word: TrainerWord, moment: "start" | "done"): string | undefined {
  if (step.kind === "cloze") return moment === "done" ? word.example : undefined;
  if (step.kind === "recall") return moment === "done" ? word.en : undefined;
  return word.en;
}

/**
 * One learn round, in the format of easy-vocabulary.com's Easiest Mode with
 * retrieval practice on top: every word is copied, used in its sentence,
 * recalled from memory after a pause, and finally typed by ear. See
 * buildLearnSteps for the order and why.
 */
export function LearnRound({
  words,
  seed,
  moreLeft,
  onLearned,
  onNextRound,
}: {
  words: TrainerWord[];
  seed: number;
  /** New words still waiting after this round (for "next round"). */
  moreLeft: number;
  onLearned: (id: string) => void;
  onNextRound: () => void;
}) {
  const byId = useMemo(() => new Map(words.map((w) => [w.id, w])), [words]);
  // Seeded, so the server and the browser build the same order.
  const [steps, setSteps] = useState(() => buildLearnSteps(words, seededRandom(seed)));
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<{ errors: number; miss: boolean } | null>(null);
  const [errorsByWord, setErrorsByWord] = useState<Record<string, number>>({});
  const [misses, setMisses] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [saveFailed, setSaveFailed] = useState(false);
  const continueButton = useRef<HTMLButtonElement>(null);

  const step = steps[index];
  const word = step ? byId.get(step.wordId) : undefined;

  // Sound at the start of a step, and the next clips fetched ahead of time.
  useEffect(() => {
    if (!step || !word) return;
    for (const next of steps.slice(index + 1, index + 3)) {
      const w = byId.get(next.wordId);
      if (w) prefetchSpeech(next.kind === "cloze" ? w.example : w.en);
    }
    if (step.kind === "cloze") prefetchSpeech(word.example);
    const text = soundOf(step, word, "start");
    return text ? speak(text) : undefined;
  }, [step, word, steps, index, byId]);

  useEffect(() => {
    if (result) continueButton.current?.focus();
  }, [result]);

  if (words.length === 0) return null;

  if (!step || !word) {
    const stars = roundStars(misses);
    return (
      <section aria-label="Підсумок раунду" className="space-y-5 text-center">
        <div className="eyebrow">Раунд завершено</div>
        <p className="text-4xl tracking-widest text-warn" aria-label={`${stars} з 3 зірок`}>
          {"★".repeat(stars)}
          <span className="opacity-25">{"★".repeat(3 - stars)}</span>
        </p>
        <p className="text-lg font-semibold" role="status">
          {misses === 0 ? "Жодної помилки по пам'яті" : `Помилок по пам'яті: ${misses}`}
          {best >= 3 ? ` · найдовша серія: ${best}` : ""}
        </p>
        <ul className="mx-auto grid max-w-md grid-cols-1 gap-2 text-left sm:grid-cols-2">
          {words.map((w) => (
            <li
              key={w.id}
              className="flex items-center gap-3 rounded-lg border border-line bg-surface-2 p-2"
            >
              {w.picture ? (
                <WordPicture src={w.picture} size={40} />
              ) : (
                <span className="w-10" aria-hidden="true" />
              )}
              <span>
                <span className="en block font-semibold">{w.en}</span>
                <span className="text-sm text-muted">{w.uk}</span>
              </span>
            </li>
          ))}
        </ul>
        {saveFailed && (
          <p role="alert" className="text-sm text-bad">
            Деякі слова не вдалося зберегти. Спробуй вивчити їх ще раз.
          </p>
        )}
        <p className="text-muted">
          Слова вже в картках: перше повторення буде скоро, далі паузи ростуть.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {moreLeft > 0 ? (
            <button type="button" className="btn btn-primary" onClick={onNextRound} autoFocus>
              Ще {Math.min(moreLeft, words.length)} нових слів
            </button>
          ) : (
            <Link href="/cards" className="btn btn-primary">
              Повторити картки
            </Link>
          )}
        </div>
      </section>
    );
  }

  const parts = step.kind === "cloze" ? clozeParts(word.example, word.en) : undefined;
  const target = parts?.word ?? word.en;
  const testing = step.kind === "recall" || step.kind === "listen";

  const done = (errors: number) => {
    const miss = testing && isMiss(target, errors);
    const total = (errorsByWord[word.id] ?? 0) + errors;
    setErrorsByWord((all) => ({ ...all, [word.id]: total }));
    setResult({ errors, miss });
    if (testing) {
      void recordTrainerAnswer(word.id, !miss).catch(() => undefined);
      if (miss) {
        setMisses((n) => n + 1);
        setStreak(0);
        setSteps((list) => withRetry(list, index));
      } else {
        const next = streak + 1;
        setStreak(next);
        setBest((b) => Math.max(b, next));
      }
    }
    if (isGradingStep(steps, index)) {
      void learnTrainerWord(word.id, total).then(
        (r) => (r.ok ? onLearned(word.id) : setSaveFailed(true)),
        () => setSaveFailed(true),
      );
    }
    const text = soundOf(step, word, "done");
    if (text) speak(text);
  };

  const advance = () => {
    setResult(null);
    setIndex((i) => i + 1);
  };

  const progress = Math.round((index / steps.length) * 100);
  const showPicture = step.kind !== "listen" || result;

  return (
    <div className="flex min-h-[30rem] flex-col">
      <div className="flex items-center gap-3">
        <div
          className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2"
          role="progressbar"
          aria-label="Прогрес раунду"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-accent transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span
          className={`min-w-16 text-right text-sm font-semibold ${streak >= 3 ? "text-warn" : "text-muted"}`}
          aria-label={`Серія без помилок: ${streak}`}
        >
          {streak >= 3 ? `🔥 ${streak}` : `${index + 1}/${steps.length}`}
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-4 py-6 text-center">
        <p className="eyebrow">
          {STEP_TITLE[step.kind]}
          {step.retry ? " · ще раз" : ""}
        </p>

        {showPicture && word.picture ? (
          <WordPicture
            key={word.id}
            src={word.picture}
            size={step.kind === "cloze" ? 120 : 168}
            eager
            className="word-pop drop-shadow-lg"
          />
        ) : step.kind === "listen" && !result ? (
          <button
            type="button"
            className="flex h-32 w-32 items-center justify-center rounded-full border-2 border-accent bg-accent-soft text-accent transition-transform hover:scale-105"
            onClick={() => speak(word.en)}
            aria-label="Прослухати ще раз"
          >
            <SpeakerIcon size={56} />
          </button>
        ) : null}

        {(step.kind === "see" || step.kind === "recall" || result) && (
          <p className="text-xl text-muted">
            {word.uk}
            {step.kind === "see" && word.ipa && (
              <span className="ml-3 font-mono text-base">/{word.ipa}/</span>
            )}
          </p>
        )}

        <div className="w-full max-w-xl">
          {step.kind === "cloze" && parts ? (
            <GuidedInput
              key={`${index}-${step.kind}-${word.id}`}
              target={parts.word}
              before={parts.before}
              after={parts.after}
              mode="hidden"
              stage
              label={`Встав пропущене слово в речення: ${word.exampleUk}`}
              onDone={done}
            />
          ) : (
            <GuidedInput
              key={`${index}-${step.kind}-${word.id}`}
              target={word.en}
              mode={step.kind === "see" ? "pale" : "hidden"}
              stage
              large
              label={
                step.kind === "see"
                  ? `Надрукуй слово ${word.en}`
                  : step.kind === "recall"
                    ? `Надрукуй англійською: ${word.uk}`
                    : "Надрукуй слово, яке почуєш"
              }
              onDone={done}
            />
          )}
        </div>

        {step.kind === "cloze" && <p className="text-muted">{word.exampleUk}</p>}

        {/* Before the answer, sound would give the word away in cloze and recall. */}
        {(step.kind === "see" || step.kind === "listen" || result) && (
          <div className="flex gap-2">
            <button
              type="button"
              className="btn inline-flex items-center gap-2"
              onClick={() => speak(step.kind === "cloze" ? word.example : word.en)}
              title="Прослухати"
            >
              <SpeakerIcon /> Слухати
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => speak(step.kind === "cloze" ? word.example : word.en, 0.7)}
              title="Повільно"
            >
              Повільно
            </button>
          </div>
        )}
      </div>

      <div
        className={`-mx-4 -mb-4 flex min-h-20 items-center justify-between gap-3 border-t px-4 py-3 sm:-mx-6 sm:-mb-6 sm:px-6 ${
          !result
            ? "border-line"
            : result.miss
              ? "border-bad bg-bad-soft"
              : "border-good bg-good-soft"
        }`}
      >
        <div role="status" className="text-left">
          {result &&
            (result.miss ? (
              <>
                <p className="font-semibold text-bad">Майже. Це слово повернеться ще раз.</p>
                <p className="en text-sm">{word.en}</p>
              </>
            ) : (
              <>
                <p className="font-semibold text-good">
                  {result.errors === 0 ? "Правильно!" : `Готово, помилок: ${result.errors}`}
                </p>
                {(step.kind === "cloze" || testing) && (
                  <p className="en text-sm text-muted">{word.example}</p>
                )}
              </>
            ))}
        </div>
        <button
          ref={continueButton}
          type="button"
          className="btn btn-primary min-w-32"
          disabled={!result}
          onClick={advance}
        >
          Далі
        </button>
      </div>
    </div>
  );
}
