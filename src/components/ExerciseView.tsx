"use client";

/*
 * One exercise of any type: renders the right input, checks the answer locally
 * (src/lib/check.ts) and shows feedback. Used by lessons, tests, placement,
 * practice and mistake review.
 */
import { useState } from "react";
import type { Exercise } from "@/content/types";
import { checkText, type CheckResult, type Verdict } from "@/lib/check";
import { Feedback } from "./exercise/Feedback";
import { Build, Choice, Gap, Typed } from "./exercise/inputs";
import { Write, type WritingContext, type WritingDraft } from "./exercise/Write";
import { SpeakButton } from "./Speak";

export type { WritingContext };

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
  writingDraft?: WritingDraft;
  onChecked?: (outcome: Outcome) => void;
  /** Offers "Мій варіант теж правильний" after a wrong gap or translation answer. */
  onAcceptOwn?: (answer: string) => Promise<boolean>;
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
