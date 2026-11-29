"use client";

import { useMemo, useState } from "react";
import type { Exercise } from "@/content/types";
import { checkText, normalize, seededShuffle, type CheckResult, type Verdict } from "@/lib/check";
import { CopyButton } from "./CopyButton";
import { Rich } from "./Rich";
import { SpeakButton } from "./Speak";

export interface Outcome {
  verdict: Verdict;
  answer: string;
}

interface Props {
  exercise: Exercise;
  lexicon?: ReadonlySet<string>;
  /** Lesson focus used in the ChatGPT review prompt for free writing. */
  context?: WritingContext;
  /** Level tests hide explanations until the end. */
  quiet?: boolean;
  /** Keep the draft editable after feedback in stand-alone writing practice. */
  allowRevision?: boolean;
  writingDraft?: { value: string; onChange: (value: string) => void };
  onChecked?: (outcome: Outcome) => void;
  /** Offers "Мій варіант теж правильний" after a wrong gap or translation answer. */
  onAcceptOwn?: (answer: string) => Promise<boolean>;
}

export interface WritingContext {
  level: string;
  grammar: string;
}

const emptyLexicon: ReadonlySet<string> = new Set();

const TYPE_LABEL: Record<Exercise["type"], string> = {
  choice: "Обери правильний варіант",
  gap: "Заповни пропуск",
  build: "Склади речення",
  translate: "Переклади англійською",
  dictation: "Послухай і запиши",
  write: "Напиши сам",
};

export function ExerciseView({
  exercise: ex,
  lexicon = emptyLexicon,
  context,
  quiet,
  allowRevision,
  writingDraft,
  onChecked,
  onAcceptOwn,
}: Props) {
  const [result, setResult] = useState<CheckResult | null>(null);
  const [answer, setAnswer] = useState("");

  const finish = (res: CheckResult, given: string) => {
    setResult(res);
    setAnswer(given);
    onChecked?.({ verdict: res.verdict, answer: given });
  };

  const done = result !== null;

  return (
    <div className="space-y-5">
      <div className="eyebrow">{TYPE_LABEL[ex.type]}</div>

      {ex.type === "choice" && <Choice ex={ex} done={done} picked={answer} onPick={finish} />}
      {ex.type === "gap" && <Gap ex={ex} done={done} lexicon={lexicon} onSubmit={finish} />}
      {ex.type === "build" && <Build ex={ex} done={done} onSubmit={finish} />}
      {ex.type === "translate" && (
        <Typed
          prompt={<p className="text-xl">{ex.promptUk}</p>}
          done={done}
          onSubmit={(v) =>
            finish(checkText(v, { answers: ex.answers, mistakes: ex.mistakes, lexicon }), v)
          }
        />
      )}
      {ex.type === "dictation" && (
        <Typed
          prompt={
            <div className="flex flex-wrap gap-2">
              <SpeakButton text={ex.text}>Звичайний темп</SpeakButton>
              <SpeakButton text={ex.text} rate={0.6}>
                Повільно
              </SpeakButton>
            </div>
          }
          done={done}
          onSubmit={(v) => finish(checkText(v, { answers: [ex.text], lexicon }), v)}
        />
      )}
      {ex.type === "write" && (
        <Write
          ex={ex}
          context={context}
          done={done}
          onSubmit={finish}
          allowRevision={allowRevision}
          draft={writingDraft}
        />
      )}

      {done && !quiet && ex.type !== "write" && (
        <Feedback
          result={result}
          explain={ex.explain}
          accept={
            onAcceptOwn && (ex.type === "gap" || ex.type === "translate")
              ? () => onAcceptOwn(answer)
              : undefined
          }
        />
      )}
    </div>
  );
}

/* ------------------------------- Choice ------------------------------- */

function Choice({
  ex,
  done,
  picked,
  onPick,
}: {
  ex: Extract<Exercise, { type: "choice" }>;
  done: boolean;
  picked: string;
  onPick: (r: CheckResult, given: string) => void;
}) {
  return (
    <>
      <p className="en text-2xl">{ex.prompt}</p>
      <div className="grid gap-2 sm:grid-cols-3">
        {ex.options.map((opt, i) => {
          const isAnswer = i === ex.answer;
          const isPicked = done && picked === opt;
          const tone = !done
            ? ""
            : isAnswer
              ? "border-good bg-good-soft"
              : isPicked
                ? "border-bad bg-bad-soft"
                : "opacity-60";
          return (
            <button
              key={opt}
              type="button"
              disabled={done}
              className={`btn en justify-start py-3 text-lg disabled:cursor-default disabled:opacity-100 ${tone}`}
              onClick={() =>
                onPick(
                  {
                    verdict: isAnswer ? "correct" : "wrong",
                    expected: ex.options[ex.answer],
                    why: isAnswer ? undefined : ex.wrong?.[String(i)],
                  },
                  opt,
                )
              }
            >
              {opt}
            </button>
          );
        })}
      </div>
    </>
  );
}

/* --------------------------------- Gap -------------------------------- */

function Gap({
  ex,
  done,
  lexicon,
  onSubmit,
}: {
  ex: Extract<Exercise, { type: "gap" }>;
  done: boolean;
  lexicon: ReadonlySet<string>;
  onSubmit: (r: CheckResult, given: string) => void;
}) {
  const [value, setValue] = useState("");
  const [before, after] = ex.prompt.split("___");
  const width = Math.max(6, ...ex.answers.map((a) => a.length)) + 3;
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim() && !done) {
          onSubmit(
            checkText(value, { answers: ex.answers, mistakes: ex.mistakes, lexicon }),
            value,
          );
        }
      }}
    >
      <p className="en text-2xl leading-loose">
        {before}
        <input
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={done}
          aria-label="Пропущене слово"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          style={{ width: `${width}ch` }}
          className="mx-1 border-b-2 border-accent bg-transparent px-1 text-center outline-none disabled:border-line"
        />
        {after}
      </p>
      {ex.hint && <p className="text-sm text-muted">Підказка: {ex.hint}</p>}
      {!done && (
        <button className="btn btn-primary" disabled={!value.trim()}>
          Перевірити
        </button>
      )}
    </form>
  );
}

/* -------------------------------- Build ------------------------------- */

function Build({
  ex,
  done,
  onSubmit,
}: {
  ex: Extract<Exercise, { type: "build" }>;
  done: boolean;
  onSubmit: (r: CheckResult, given: string) => void;
}) {
  const tiles = useMemo(
    () => seededShuffle([...ex.answer.split(" "), ...(ex.extra ?? [])], ex.id + ex.answer),
    [ex],
  );
  const [picked, setPicked] = useState<number[]>([]);
  const sentence = picked.map((i) => tiles[i]).join(" ");

  const check = () => {
    const ok = [ex.answer, ...(ex.alt ?? [])].map(normalize).includes(normalize(sentence));
    onSubmit({ verdict: ok ? "correct" : "wrong", expected: ex.answer }, sentence);
  };

  return (
    <div className="space-y-4">
      <p className="text-xl">{ex.promptUk}</p>
      <div className="flex min-h-14 flex-wrap items-center gap-2 rounded-lg border border-dashed border-line p-3">
        {picked.length === 0 && <span className="text-sm text-muted">Натискай слова нижче</span>}
        {picked.map((i, pos) => (
          <button
            key={`${i}-${pos}`}
            type="button"
            disabled={done}
            className="btn en text-lg"
            onClick={() => setPicked(picked.filter((_, p) => p !== pos))}
          >
            {tiles[i]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {tiles.map((t, i) => (
          <button
            key={i}
            type="button"
            disabled={done || picked.includes(i)}
            className="btn en text-lg disabled:opacity-25"
            onClick={() => setPicked([...picked, i])}
          >
            {t}
          </button>
        ))}
      </div>
      {!done && (
        <button type="button" className="btn btn-primary" disabled={!picked.length} onClick={check}>
          Перевірити
        </button>
      )}
    </div>
  );
}

/* ---------------------------- Typed sentence --------------------------- */

function Typed({
  prompt,
  done,
  onSubmit,
}: {
  prompt: React.ReactNode;
  done: boolean;
  onSubmit: (value: string) => void;
}) {
  const [value, setValue] = useState("");
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim() && !done) onSubmit(value);
      }}
    >
      {prompt}
      <input
        autoFocus
        className="input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={done}
        placeholder="Type in English…"
        aria-label="Відповідь англійською"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
      />
      {!done && (
        <button className="btn btn-primary" disabled={!value.trim()}>
          Перевірити
        </button>
      )}
    </form>
  );
}

/* -------------------------------- Write ------------------------------- */

/** A ready-to-paste request for a ChatGPT review of free writing. */
export function writingReviewPrompt(task: string, text: string, context?: WritingContext): string {
  const focus = context
    ? `My level: ${context.level.toUpperCase()}. Grammar focus of the lesson: ${context.grammar}.\n`
    : "";
  return (
    "You are my English teacher. I am a Ukrainian-speaking adult learner.\n" +
    focus +
    `The task (in Ukrainian): ${task}\n\n` +
    `My text:\n"""\n${text.trim()}\n"""\n\n` +
    "Correct only real mistakes and keep my wording and level. " +
    "List each mistake as: wrong → right — a short reason in Ukrainian. " +
    "Then give the full corrected text and one sentence in Ukrainian about what I did well."
  );
}

function Write({
  ex,
  context,
  done,
  onSubmit,
  allowRevision,
  draft,
}: {
  ex: Extract<Exercise, { type: "write" }>;
  context?: WritingContext;
  done: boolean;
  onSubmit: (r: CheckResult, given: string) => void;
  allowRevision?: boolean;
  draft?: Props["writingDraft"];
}) {
  const [localValue, setValue] = useState("");
  const value = draft?.value ?? localValue;
  const words = value.trim().split(/\s+/).filter(Boolean).length;
  const enough = words >= ex.minWords;

  const selfCheck = () => onSubmit({ verdict: "correct", expected: ex.sample }, value);

  return (
    <div className="space-y-4">
      <p className="text-lg">{ex.task}</p>
      <textarea
        className="input min-h-36"
        value={value}
        onChange={(e) => (draft?.onChange ?? setValue)(e.target.value)}
        maxLength={3000}
        disabled={done && !allowRevision}
        placeholder="Write in English…"
        aria-label="Твій текст англійською"
        spellCheck={false}
      />
      <div className="flex flex-wrap items-center gap-3">
        {!done && (
          <button type="button" className="btn btn-primary" disabled={!enough} onClick={selfCheck}>
            Порівняти зі зразком
          </button>
        )}
        <span className={`text-sm ${enough ? "text-good" : "text-muted"}`}>
          {words} / {ex.minWords} слів
        </span>
      </div>

      {done && (
        <div className="card space-y-3 p-4">
          <div>
            <div className="eyebrow mb-1">Зразок</div>
            <p className="en text-lg">{ex.sample}</p>
          </div>
          <p className="text-sm text-muted">
            <Rich text={ex.explain} />
          </p>
          {allowRevision && (
            <p className="text-sm text-muted">
              Повернися до своєї чернетки й перепиши одне речення з урахуванням зразка.
            </p>
          )}
          {value.trim() && (
            <div className="space-y-1 border-t border-line pt-3">
              <p className="text-sm">
                Хочеш детальний розбір? Скопіюй запит із твоїм текстом і встав його в ChatGPT.
              </p>
              <CopyButton
                text={writingReviewPrompt(ex.task, value, context)}
                label="Скопіювати запит для ChatGPT"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ------------------------------- Feedback ------------------------------ */

const VERDICT: Record<Verdict, { title: string; cls: string }> = {
  correct: { title: "Правильно", cls: "border-good bg-good-soft" },
  typo: { title: "Правильно, але з одруківкою", cls: "border-warn bg-warn-soft" },
  wrong: { title: "Не зовсім", cls: "border-bad bg-bad-soft" },
};

function Feedback({
  result,
  explain,
  accept,
}: {
  result: CheckResult;
  explain: string;
  accept?: () => Promise<boolean>;
}) {
  const [accepted, setAccepted] = useState<"no" | "saving" | "yes" | "failed">("no");
  const v = VERDICT[accepted === "yes" ? "correct" : result.verdict];

  return (
    <div className={`space-y-3 rounded-lg border-l-4 px-4 py-3 ${v.cls}`} role="status">
      <div className="font-semibold">{v.title}</div>

      {result.verdict !== "correct" && (
        <div>
          <span className="text-sm text-muted">Правильна відповідь: </span>
          <span className="en text-lg font-semibold">{result.expected}</span>
          <SpeakButton text={result.expected} className="ml-2 align-middle" />
        </div>
      )}

      {result.diff && result.diff.some((d) => d.status !== "ok") && (
        <p className="en text-lg">
          {result.diff.map((d, i) => (
            <span
              key={i}
              className={
                d.status === "ok"
                  ? ""
                  : d.status === "wrong"
                    ? "text-bad line-through"
                    : "rounded bg-surface px-1 font-semibold text-good"
              }
            >
              {d.word}{" "}
            </span>
          ))}
        </p>
      )}

      {result.why && (
        <p className="font-medium">
          <Rich text={result.why} />
        </p>
      )}
      <p className="text-sm">
        <Rich text={explain} />
      </p>

      {accept && result.verdict === "wrong" && accepted !== "yes" && (
        <div className="space-y-1 border-t border-line pt-3">
          <button
            type="button"
            className="btn"
            disabled={accepted === "saving"}
            onClick={async () => {
              setAccepted("saving");
              setAccepted((await accept()) ? "yes" : "failed");
            }}
          >
            Мій варіант теж правильний
          </button>
          <p className="text-xs text-muted">
            Натискай, лише якщо впевнений: відповідь зарахується, прийматиметься надалі й не
            потрапить у повторення помилок. Сумніваєшся — спитай ChatGPT.
          </p>
          {accepted === "failed" && <p className="text-sm text-bad">Не вдалося зберегти.</p>}
        </div>
      )}
      {accepted === "yes" && (
        <p className="border-t border-line pt-3 text-sm text-good">
          Зараховано. Цей варіант прийматиметься й надалі.
        </p>
      )}
    </div>
  );
}
