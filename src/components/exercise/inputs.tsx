"use client";

/* Answer inputs of the closed exercise types: choice, gap, sentence building, typed text. */
import { useMemo, useState } from "react";
import type { Exercise } from "@/content/types";
import { checkText, normalize, seededShuffle, type CheckResult } from "@/lib/check";

/* ------------------------------- Choice ------------------------------- */

export function Choice({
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

export function Gap({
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

export function Build({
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

export function Typed({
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
