"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  guideDone,
  isTypable,
  revealNext,
  startGuide,
  typableCount,
  typeText,
  type GuideState,
} from "@/lib/word-trainer";

/** After this many wrong keys on one letter, the letter is shown faintly. */
const HELP_AFTER = 3;

/**
 * Guided typing, as on easy-vocabulary.com: only letters are typed, spaces and
 * punctuation appear by themselves, and a wrong key adds nothing. "pale" shows
 * every letter faintly to copy; "hidden" shows only the slots.
 *
 * Give it a `key` per target: the component keeps its own progress.
 */
export function GuidedInput({
  target,
  mode,
  label,
  onDone,
  large = false,
  stage = false,
  before = "",
  after = "",
}: {
  target: string;
  mode: "pale" | "hidden";
  label: string;
  onDone: (errors: number) => void;
  large?: boolean;
  /** Centred, without a box: the word is the middle of the screen. */
  stage?: boolean;
  /** Fixed text around the typed part, e.g. the rest of a sentence with a gap. */
  before?: string;
  after?: string;
}) {
  const [state, setState] = useState<GuideState>(() => startGuide(target));
  const [flash, setFlash] = useState(0);
  const [cyrillic, setCyrillic] = useState(false);
  const [focused, setFocused] = useState(false);
  const stateRef = useRef(state);
  const finished = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const statusId = useId();

  useEffect(() => {
    input.current?.focus({ preventScroll: true });
    // Nothing to type (no letters at all): finish at once.
    if (guideDone(stateRef.current) && !finished.current) {
      finished.current = true;
      onDone(0);
    }
    // Runs once per target: the component is keyed by it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function commit(next: GuideState) {
    stateRef.current = next;
    setState(next);
    if (guideDone(next) && !finished.current) {
      finished.current = true;
      onDone(next.errors);
    }
  }

  function apply(text: string) {
    if (!text) return;
    const result = typeText(stateRef.current, text);
    setCyrillic(result.cyrillic);
    if (result.wrong > 0) setFlash((n) => n + 1);
    commit(result.state);
  }

  const done = guideDone(state);
  const letters = typableCount(target);
  const typedLetters = typableCount(target.slice(0, state.pos));
  // Indexed like state.pos (UTF-16), so the slots line up with the cursor.
  const chars = target.split("");
  // Split into words so a long sentence wraps between words, never inside one.
  const words: { text: string; start: number }[] = [];
  chars.forEach((ch, i) => {
    if (ch === " ") return;
    if (i === 0 || chars[i - 1] === " ") words.push({ text: ch, start: i });
    else words[words.length - 1].text += ch;
  });
  const fixed = (text: string, side: string) =>
    text
      .split(" ")
      .filter(Boolean)
      .map((w, k) => (
        <span key={`${side}${k}`} className="whitespace-nowrap">
          {w}
        </span>
      ));
  // The gap sticks to punctuation right after it ("a car." wraps as one piece).
  const glued = /^[^\s]/.test(after) ? (after.match(/^\S+/)?.[0] ?? "") : "";
  const afterRest = after.slice(glued.length);

  return (
    <div className="space-y-2">
      <div
        className={
          stage
            ? "relative px-2 py-2"
            : `relative rounded-md border bg-surface-2 px-3 py-3 ${
                focused && !done ? "border-accent" : "border-line"
              }`
        }
      >
        <p
          aria-hidden="true"
          className={`en flex flex-wrap gap-x-[0.5em] gap-y-2 font-semibold ${
            stage ? "justify-center text-center" : ""
          } ${large ? (stage ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl") : "text-xl sm:text-2xl"}`}
        >
          {fixed(before, "b")}
          {words.map((word, w) => (
            <span key={word.start} className="inline-flex whitespace-nowrap">
              {word.text.split("").map((ch, k) => {
                const i = word.start + k;
                const typed = i < state.pos;
                if (!isTypable(ch)) {
                  return (
                    <span key={i} className={typed ? "" : "text-muted"}>
                      {ch}
                    </span>
                  );
                }
                const current = i === state.pos;
                const showFaint = mode === "pale" || (current && state.wrongHere >= HELP_AFTER);
                const slotState = typed
                  ? "typed"
                  : showFaint
                    ? "pale"
                    : current
                      ? "current"
                      : "todo";
                return (
                  <span
                    key={current ? `${i}-${flash}` : i}
                    className={`guide-slot${typed && (before || after) ? " text-accent" : ""}`}
                    data-state={slotState}
                    data-wrong={current && flash > 0 && state.wrongHere > 0 ? "true" : undefined}
                  >
                    {typed || showFaint ? ch : " "}
                  </span>
                );
              })}
              {w === words.length - 1 && glued && <span>{glued}</span>}
            </span>
          ))}
          {fixed(afterRest, "a")}
        </p>
        {!done && (
          <input
            ref={input}
            // The field covers the letters, so tapping them opens the phone keyboard.
            className="absolute inset-0 h-full w-full cursor-text opacity-0"
            style={{ fontSize: 16 }}
            value=""
            onChange={(e) => apply(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            aria-label={label}
            aria-describedby={statusId}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            inputMode="text"
          />
        )}
      </div>

      <div
        className={`flex min-h-6 flex-wrap items-center gap-2 text-sm ${
          stage ? "justify-center" : "justify-between"
        }`}
      >
        <p id={statusId} role="status" className="text-muted">
          {done
            ? stage
              ? ""
              : state.errors === 0
                ? "Без жодної помилки."
                : `Готово. Помилок: ${state.errors}.`
            : cyrillic
              ? "Схоже, увімкнена українська розкладка. Перемкни на англійську."
              : !focused
                ? "Натисни на поле і друкуй."
                : `Літер: ${typedLetters} з ${letters}${state.errors ? ` · помилок: ${state.errors}` : ""}`}
        </p>
        {!done && mode === "hidden" && (
          <button
            type="button"
            className="px-2 py-1 text-sm text-accent underline underline-offset-4"
            onClick={() => {
              commit(revealNext(stateRef.current));
              input.current?.focus({ preventScroll: true });
            }}
          >
            Підказати літеру
          </button>
        )}
      </div>
    </div>
  );
}
