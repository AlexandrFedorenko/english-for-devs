"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { recordTrainerAnswer } from "@/app/actions";
import { prefetchSpeech, speak, SpeakButton } from "@/components/Speak";
import {
  buildMatchRound,
  buildPickRound,
  clozeParts,
  clozeWords,
  isMiss,
  seededRandom,
  shuffle,
  LEARN_ROUND_SIZE,
  ROUND_SIZE,
  type TrainerWord,
} from "@/lib/word-trainer";
import { GuidedInput } from "./GuidedInput";
import { LearnRound } from "./LearnRound";
import { WordPicture } from "./WordPicture";

export type TrainerMode = "learn" | "pick" | "match" | "recall" | "sentence" | "dictation";

const MODES: { id: TrainerMode; title: string; hint: string }[] = [
  {
    id: "learn",
    title: "Вчити нові",
    hint: "Слово, речення з пропуском, потім по пам'яті і на слух",
  },
  { id: "pick", title: "Обери значення", hint: "Бачиш слово, обираєш картинку" },
  { id: "match", title: "Знайди пари", hint: "З'єднай слова з картинками" },
  { id: "recall", title: "Згадай слово", hint: "Бачиш картинку, друкуєш слово" },
  { id: "sentence", title: "Встав у речення", hint: "Друкуєш пропущене слово" },
  { id: "dictation", title: "Диктант", hint: "Чуєш речення, друкуєш його" },
];

interface Answer {
  word: TrainerWord;
  correct: boolean;
}

/** Saves one game answer; a failed save never interrupts the game. */
function useAnswerLog() {
  const [saveFailed, setSaveFailed] = useState(false);
  const log = (word: TrainerWord, correct: boolean) => {
    void recordTrainerAnswer(word.id, correct).then(
      (r) => r.ok || setSaveFailed(true),
      () => setSaveFailed(true),
    );
  };
  return { log, saveFailed };
}

/* ================================= Trainer ================================ */

/**
 * The word trainer for one pack (or for the words with mistakes): a learn
 * mode that puts new words into the flashcards, and five short games.
 */
export function WordTrainer({
  words,
  learnIds,
  newLeft,
  seed,
  modes,
}: {
  words: TrainerWord[];
  learnIds: string[];
  newLeft: number;
  seed: number;
  modes: TrainerMode[];
}) {
  const sentenceWords = useMemo(() => clozeWords(words), [words]);
  const available = MODES.filter((m) => {
    if (!modes.includes(m.id)) return false;
    if (m.id === "pick") return words.length >= 4;
    if (m.id === "match") return words.length >= 3;
    if (m.id === "sentence") return sentenceWords.length > 0;
    if (m.id === "dictation") return words.some((w) => w.example !== w.en);
    return true;
  });
  const [mode, setMode] = useState<TrainerMode>(available[0]?.id ?? "recall");
  const [round, setRound] = useState(0);
  const [results, setResults] = useState<Answer[] | null>(null);
  const [learned, setLearned] = useState<ReadonlySet<string>>(() => new Set());
  const { log, saveFailed } = useAnswerLog();

  // A new seed for every round; the first one comes from the server, so the
  // server and the browser build the same first round.
  const roundSeed = seed + round * 7919;
  const typed = useMemo(() => {
    if (mode !== "recall" && mode !== "sentence" && mode !== "dictation") return [];
    const pool = mode === "sentence" ? sentenceWords : words;
    return shuffle(pool, seededRandom(roundSeed))
      .filter((w) => mode !== "dictation" || w.example !== w.en)
      .slice(0, ROUND_SIZE);
  }, [mode, roundSeed, sentenceWords, words]);
  const toLearn = useMemo(
    () => learnIds.flatMap((id) => (learned.has(id) ? [] : (words.find((w) => w.id === id) ?? []))),
    [learnIds, learned, words],
  );

  const choose = (next: TrainerMode) => {
    setMode(next);
    setResults(null);
    setRound((n) => n + 1);
  };
  const finish = (answers: Answer[]) => setResults(answers);
  const again = () => {
    setResults(null);
    setRound((n) => n + 1);
  };

  return (
    <div className="space-y-5">
      <nav aria-label="Режим тренування" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {available.map((m) => (
          <button
            key={m.id}
            type="button"
            className="btn w-full justify-center px-2 sm:w-auto sm:px-4"
            aria-pressed={m.id === mode}
            aria-current={m.id === mode ? "true" : undefined}
            title={m.hint}
            onClick={() => choose(m.id)}
          >
            {m.title}
          </button>
        ))}
      </nav>
      <p className="text-sm text-muted">{MODES.find((m) => m.id === mode)?.hint}.</p>

      {saveFailed && (
        <p role="alert" className="text-sm text-bad">
          Не вдалося зберегти частину відповідей. Гра працює далі.
        </p>
      )}

      <div className="card p-4 sm:p-6">
        {results ? (
          <RoundSummary answers={results} onAgain={again} />
        ) : mode === "learn" ? (
          <LearnMode
            key={round}
            words={toLearn}
            seed={roundSeed}
            newLeft={Math.max(0, newLeft - learned.size)}
            onLearned={(id) => setLearned((s) => new Set(s).add(id))}
          />
        ) : mode === "pick" ? (
          <PickGame key={round} words={words} seed={roundSeed} log={log} onFinish={finish} />
        ) : mode === "match" ? (
          <MatchGame key={round} words={words} seed={roundSeed} log={log} onFinish={finish} />
        ) : (
          <TypeGame
            key={`${mode}-${round}`}
            kind={mode}
            words={typed}
            log={log}
            onFinish={finish}
          />
        )}
      </div>
    </div>
  );
}

/* ================================ Summary ================================= */

function RoundSummary({ answers, onAgain }: { answers: Answer[]; onAgain: () => void }) {
  const right = answers.filter((a) => a.correct).length;
  const missed = answers.filter((a) => !a.correct);
  const again = useRef<HTMLButtonElement>(null);
  useEffect(() => again.current?.focus(), []);
  return (
    <section aria-label="Підсумок раунду" className="space-y-4">
      <div className="eyebrow">Раунд завершено</div>
      <p className="text-2xl font-semibold" role="status">
        Правильно: {right} з {answers.length}
      </p>
      {missed.length > 0 ? (
        <div className="space-y-2">
          <p className="text-muted">
            Ці слова потрапили до списку «Слова з помилками». Два правильні відповіді поспіль
            приберуть їх звідти.
          </p>
          <ul className="flex flex-wrap gap-2">
            {missed.map(({ word }) => (
              <li key={word.id} className="rounded-md border border-line px-3 py-1.5">
                <span className="en font-semibold">{word.en}</span>{" "}
                <span className="text-muted">— {word.uk}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-good">Без помилок.</p>
      )}
      <div className="flex flex-wrap gap-2">
        <button ref={again} type="button" className="btn btn-primary" onClick={onAgain}>
          Ще раунд
        </button>
        <Link href="/words/mistakes" className="btn">
          Слова з помилками
        </Link>
      </div>
    </section>
  );
}

/* ================================== Learn ================================= */

/** Today's new words, a round of LEARN_ROUND_SIZE at a time. */
function LearnMode({
  words: initial,
  newLeft,
  seed,
  onLearned,
}: {
  words: TrainerWord[];
  newLeft: number;
  seed: number;
  onLearned: (id: string) => void;
}) {
  // Fixed for the session: learned words leave the parent's list, not this one.
  const [words] = useState(initial);
  const [round, setRound] = useState(0);
  const batch = words.slice(round * LEARN_ROUND_SIZE, (round + 1) * LEARN_ROUND_SIZE);

  if (batch.length === 0) {
    return (
      <div className="space-y-3">
        <p className="text-lg font-semibold">
          {newLeft === 0
            ? "На сьогодні нові слова закінчились"
            : "Нових слів тут немає: усі вже вивчені"}
        </p>
        <p className="text-muted">
          {newLeft === 0
            ? "Щодня можна почати до 10 нових слів: цей ліміт спільний із картками, щоб повторень не ставало забагато. Потренуйся в іграх або повтори картки."
            : "Тепер вони повертаються в картках за розкладом. Ігри допоможуть закріпити їх швидше."}
        </p>
        <Link href="/cards" className="btn">
          До карток
        </Link>
      </div>
    );
  }

  return (
    <LearnRound
      key={round}
      words={batch}
      seed={seed + round}
      moreLeft={words.length - (round + 1) * LEARN_ROUND_SIZE}
      onLearned={onLearned}
      onNextRound={() => setRound((r) => r + 1)}
    />
  );
}

/* =============================== Pick the picture ========================= */

interface GameProps {
  words: TrainerWord[];
  seed: number;
  log: (word: TrainerWord, correct: boolean) => void;
  onFinish: (answers: Answer[]) => void;
}

function PickGame({ words, seed, log, onFinish }: GameProps) {
  const [questions] = useState(() => buildPickRound(words, seededRandom(seed)));
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const nextButton = useRef<HTMLButtonElement>(null);
  const q = questions[index];

  // Stops the sound when the question changes or the game is closed.
  useEffect(() => (q ? speak(q.word.en) : undefined), [q]);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (chosen && chosen !== q?.word.id) nextButton.current?.focus();
  }, [chosen, q]);

  if (!q) return null;
  // Pictures only when every option has one; otherwise all options show the translation.
  const visual = q.options.every((o) => o.picture);

  const advance = (list: Answer[]) => {
    setChosen(null);
    if (index + 1 < questions.length) setIndex(index + 1);
    else onFinish(list);
  };

  const pick = (option: TrainerWord) => {
    if (chosen) return;
    const correct = option.id === q.word.id;
    const list = [...answers, { word: q.word, correct }];
    setChosen(option.id);
    setAnswers(list);
    log(q.word, correct);
    if (correct) timer.current = setTimeout(() => advance(list), 650);
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-between text-sm text-muted">
        <span>
          {index + 1} з {questions.length}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="en text-3xl font-semibold">{q.word.en}</span>
        <SpeakButton text={q.word.en} />
      </div>
      <div className="grid grid-cols-2 gap-3" role="group" aria-label="Варіанти значення">
        {q.options.map((option) => {
          const isAnswer = option.id === q.word.id;
          const state = !chosen
            ? ""
            : isAnswer
              ? "border-good bg-good-soft"
              : option.id === chosen
                ? "border-bad bg-bad-soft"
                : "opacity-60";
          return (
            <button
              key={option.id}
              type="button"
              disabled={!!chosen}
              onClick={() => pick(option)}
              aria-label={option.uk}
              className={`flex min-h-28 flex-col items-center justify-center gap-2 rounded-lg border border-line bg-surface-2 p-3 text-center transition-colors hover:border-accent disabled:cursor-default ${state}`}
            >
              {visual ? (
                <WordPicture src={option.picture!} size={80} eager />
              ) : (
                <span className="text-lg">{option.uk}</span>
              )}
              {chosen && visual && <span className="text-sm text-muted">{option.uk}</span>}
            </button>
          );
        })}
      </div>
      {chosen && chosen !== q.word.id && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-bad" role="status">
            Ні: <span className="en font-semibold">{q.word.en}</span> — це «{q.word.uk}».
          </p>
          <button
            ref={nextButton}
            type="button"
            className="btn btn-primary"
            onClick={() => advance(answers)}
          >
            Далі
          </button>
        </div>
      )}
    </div>
  );
}

/* =============================== Match the pairs ========================== */

function MatchGame({ words, seed, log, onFinish }: GameProps) {
  const [round] = useState(() => buildMatchRound(words, seededRandom(seed)));
  const [selected, setSelected] = useState<{ side: "left" | "right"; id: string } | null>(null);
  const [matched, setMatched] = useState<Set<string>>(() => new Set());
  const [missed, setMissed] = useState<Set<string>>(() => new Set());
  const [wrongPair, setWrongPair] = useState<string[]>([]);
  const visual = round.right.every((w) => w.picture);

  const tap = (side: "left" | "right", id: string) => {
    if (matched.has(id)) return;
    setWrongPair([]);
    if (!selected || selected.side === side) {
      setSelected({ side, id });
      return;
    }
    const leftId = side === "left" ? id : selected.id;
    const rightId = side === "right" ? id : selected.id;
    setSelected(null);
    if (leftId === rightId) {
      const next = new Set(matched).add(leftId);
      setMatched(next);
      const word = round.left.find((w) => w.id === leftId)!;
      log(word, !missed.has(leftId));
      if (next.size === round.left.length) {
        onFinish(round.left.map((w) => ({ word: w, correct: !missed.has(w.id) })));
      }
    } else {
      setWrongPair([leftId, rightId]);
      // Only the English word is marked: that is the one the learner did not know.
      setMissed((m) => new Set(m).add(leftId));
    }
  };

  const cell = (side: "left" | "right", word: TrainerWord) => {
    const isMatched = matched.has(word.id);
    const isSelected = selected?.side === side && selected.id === word.id;
    const isWrong =
      (side === "left" && wrongPair[0] === word.id) ||
      (side === "right" && wrongPair[1] === word.id);
    return (
      <button
        key={word.id}
        type="button"
        disabled={isMatched}
        aria-pressed={isSelected}
        aria-label={side === "left" ? word.en : word.uk}
        onClick={() => tap(side, word.id)}
        className={`flex min-h-16 w-full items-center justify-center rounded-lg border p-2 text-center transition-colors ${
          isMatched
            ? "border-good bg-good-soft opacity-70"
            : isWrong
              ? "border-bad bg-bad-soft"
              : isSelected
                ? "border-accent bg-accent-soft"
                : "border-line bg-surface-2 hover:border-accent"
        }`}
      >
        {side === "left" ? (
          <span className="en text-lg font-semibold">{word.en}</span>
        ) : visual ? (
          <WordPicture src={word.picture!} size={52} eager />
        ) : (
          <span>{word.uk}</span>
        )}
      </button>
    );
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted" role="status">
        Знайдено пар: {matched.size} з {round.left.length}
      </p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">{round.left.map((w) => cell("left", w))}</div>
        <div className="space-y-2">{round.right.map((w) => cell("right", w))}</div>
      </div>
    </div>
  );
}

/* ====================== Recall, finish the sentence, dictation ============ */

function TypeGame({
  kind,
  words,
  log,
  onFinish,
}: {
  kind: "recall" | "sentence" | "dictation";
  words: TrainerWord[];
  log: (word: TrainerWord, correct: boolean) => void;
  onFinish: (answers: Answer[]) => void;
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [result, setResult] = useState<boolean | null>(null);
  const next = useRef<HTMLButtonElement>(null);
  const word = words[index];
  const parts = word && kind === "sentence" ? clozeParts(word.example, word.en) : undefined;
  const target = !word ? "" : kind === "dictation" ? word.example : (parts?.word ?? word.en);

  useEffect(() => {
    if (!word) return;
    if (kind === "recall") prefetchSpeech(word.en);
    if (kind === "dictation") return speak(word.example, 0.85);
  }, [kind, word]);
  useEffect(() => {
    if (result !== null) next.current?.focus();
  }, [result]);

  if (!word) return <p className="text-muted">Для цієї гри тут поки немає слів.</p>;

  const done = (errors: number) => {
    const correct = !isMiss(target, errors);
    setResult(correct);
    setAnswers((list) => [...list, { word, correct }]);
    log(word, correct);
    if (kind !== "dictation") speak(kind === "sentence" ? word.example : word.en);
  };

  const advance = () => {
    setResult(null);
    if (index + 1 < words.length) setIndex(index + 1);
    else onFinish(answers);
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-between text-sm text-muted">
        <span>
          {index + 1} з {words.length}
        </span>
      </div>

      {kind === "recall" && (
        <div className="flex flex-wrap items-center gap-4">
          {word.picture && <WordPicture src={word.picture} size={112} eager />}
          <p className="text-2xl font-semibold">{word.uk}</p>
        </div>
      )}
      {kind === "sentence" && parts && (
        <div className="space-y-1">
          <p className="en text-xl">
            {parts.before}
            <span className="font-semibold text-accent">_____</span>
            {parts.after}
          </p>
          <p className="text-sm text-muted">{word.exampleUk}</p>
        </div>
      )}
      {kind === "dictation" && (
        <div className="flex flex-wrap items-center gap-2">
          <SpeakButton text={word.example} rate={0.85}>
            Ще раз
          </SpeakButton>
          <SpeakButton text={word.example} rate={0.7}>
            Повільно
          </SpeakButton>
        </div>
      )}

      <GuidedInput
        key={`${kind}-${word.id}`}
        target={target}
        mode="hidden"
        large={kind === "recall"}
        label={
          kind === "recall"
            ? `Надрукуй англійською: ${word.uk}`
            : kind === "sentence"
              ? "Надрукуй пропущене слово"
              : "Надрукуй речення, яке почуєш"
        }
        onDone={done}
      />

      {result !== null && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="status">
            <p className={result ? "text-good" : "text-bad"}>
              {result ? "Правильно." : "Слово піде у список помилок."}
            </p>
            {kind !== "dictation" && (
              <p className="text-sm text-muted">
                <span className="en">{word.example}</span>
              </p>
            )}
            {kind === "dictation" && <p className="text-sm text-muted">{word.exampleUk}</p>}
          </div>
          <button ref={next} type="button" className="btn btn-primary" onClick={advance}>
            {index + 1 < words.length ? "Далі" : "Підсумок"}
          </button>
        </div>
      )}
    </div>
  );
}
