"use client";

/* Verdict and explanation shown after a checked answer. */
import { useState } from "react";
import type { CheckResult, Verdict } from "@/lib/check";
import { Rich } from "../Rich";
import { SpeakButton } from "../Speak";

const VERDICT: Record<Verdict, { title: string; cls: string }> = {
  correct: { title: "Правильно", cls: "border-good bg-good-soft" },
  typo: { title: "Правильно, але з одруківкою", cls: "border-warn bg-warn-soft" },
  wrong: { title: "Не зовсім", cls: "border-bad bg-bad-soft" },
};

export function Feedback({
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
