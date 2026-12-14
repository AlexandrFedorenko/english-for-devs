"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { submitMistakeReview } from "@/app/actions";
import type { MistakeItem } from "@/lib/progress";
import { ExerciseView, type Outcome } from "./ExerciseView";

/** Runs one batch of mistake-review exercises and records each result. */
export function MistakeReview({ items, lexicon }: { items: MistakeItem[]; lexicon: string[] }) {
  // Keep the starting set visible even when a save refreshes the server-side queue.
  const [batch] = useState(items);
  const [lex] = useState(() => new Set(lexicon));
  const [position, setPosition] = useState(0);
  const [outcome, setOutcome] = useState<Outcome>();
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const item = batch[position];

  if (!item) {
    return (
      <div className="space-y-3 border-t border-line pt-5" role="status">
        <h2 className="text-xl font-semibold">
          {batch.length ? "Підбірку завершено" : "Сьогодні немає помилок до повторення"}
        </h2>
        {!batch.length && (
          <p className="text-sm text-muted">
            Тут з’являться завдання з помилками у вправах уроків, коли настане час повторення.
          </p>
        )}
        <Link href="/" className="btn btn-primary">
          До плану на сьогодні
        </Link>
      </div>
    );
  }

  function accept(attemptId: number, answer: Outcome) {
    start(async () => {
      setError("");
      const result = await submitMistakeReview(attemptId, answer.verdict);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setOutcome(undefined);
      setPosition(position + 1);
    });
  }

  return (
    <section className="space-y-4 border-t border-line pt-5" aria-label="Вправа для повторення">
      <div className="flex flex-wrap items-baseline justify-between gap-3 text-sm">
        <Link
          href={`/lesson/${item.lessonId}`}
          className="font-medium text-accent underline underline-offset-4"
        >
          Урок {item.lessonId.toUpperCase()}
        </Link>
        <span className="tabular-nums text-muted">
          Вправа {position + 1} / {batch.length}
        </span>
      </div>
      <h2 className="text-lg font-semibold">{item.grammar}</h2>
      {item.alternate && <p className="text-sm text-muted">Схожа вправа з цього уроку.</p>}
      <div className="card p-5">
        <ExerciseView
          exercise={item.exercise}
          key={item.attemptId}
          lexicon={lex}
          onChecked={setOutcome}
        />
      </div>
      {error && (
        <p className="text-sm text-bad" role="alert">
          {error}
        </p>
      )}
      {outcome && (
        <button
          className="btn btn-primary"
          type="button"
          disabled={pending}
          onClick={() => accept(item.attemptId, outcome)}
        >
          {pending
            ? "Зберігаємо…"
            : position + 1 === batch.length
              ? "Завершити підбірку"
              : "Зберегти й далі"}
        </button>
      )}
    </section>
  );
}
