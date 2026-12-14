"use client";

/* Free writing: the draft, comparison with a sample and a ChatGPT review prompt. */
import { useState } from "react";
import type { Exercise } from "@/content/types";
import { type CheckResult } from "@/lib/check";
import { CopyButton } from "../CopyButton";
import { Rich } from "../Rich";

/** A draft kept by the parent, so it survives leaving the step. */
export type WritingDraft = { value: string; onChange: (value: string) => void };

export interface WritingContext {
  level: string;
  grammar: string;
}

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

export function Write({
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
  draft?: WritingDraft;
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
