"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { gradeCard } from "@/app/actions";
import type { DeckCard } from "@/content";
import { checkText } from "@/lib/check";
import { exampleMatches } from "@/lib/personal-card-text";
import type { ReviewItem } from "@/lib/progress";
import { speak, SpeakButton } from "./Speak";
import { WordPicture } from "./words/WordPicture";

const GRADES = [
  { grade: 1, label: "Не згадав", cls: "hover:border-bad" },
  { grade: 2, label: "Важко", cls: "hover:border-warn" },
  { grade: 3, label: "Згадав", cls: "hover:border-good" },
  { grade: 4, label: "Легко", cls: "hover:border-good" },
] as const;

/** Hides the target word inside its example sentence. */
function cloze(card: DeckCard): string {
  if (card.source === "personal") {
    const match = exampleMatches(card.example, card.en)[0];
    if (match) {
      return `${card.example.slice(0, match.index)}_____${card.example.slice(match.index + match.length)}`;
    }
  }
  const i = card.example.toLowerCase().indexOf(card.en.toLowerCase());
  if (i < 0) return card.example;
  return `${card.example.slice(0, i)}_____${card.example.slice(i + card.en.length)}`;
}

/** Flashcard session: recall, reveal the answer, rate it with an FSRS grade. */
export function CardReview({
  initialQueue,
  quick = false,
}: {
  initialQueue: ReviewItem[];
  quick?: boolean;
}) {
  const [queue, setQueue] = useState(initialQueue);
  const [sessionSize] = useState(initialQueue.length);
  const [revealed, setRevealed] = useState(false);
  const [typed, setTyped] = useState("");
  const [reviewed, setReviewed] = useState(0);
  const [error, setError] = useState(false);
  const [pending, start] = useTransition();

  const item = queue[0];
  const card = item?.card;

  useEffect(() => {
    if (revealed && card) speak(card.en);
  }, [revealed, card]);

  if (!item || !card) {
    if (quick) {
      return (
        <section aria-label="Підсумок повторення" className="card space-y-3 p-6">
          <h2 className="text-xl">Коротке повторення завершено</h2>
          <p role="status" className="text-muted">
            {reviewed > 0 ? `Повторено карток: ${reviewed}.` : "Зараз немає карток до повторення."}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/" className="btn btn-primary">
              До плану на сьогодні
            </Link>
            <Link
              href="/cards"
              className="px-2 py-2 text-sm text-accent underline underline-offset-4"
            >
              До всіх карток
            </Link>
          </div>
        </section>
      );
    }
    return (
      <div className="card space-y-3 p-8 text-center">
        <div className="eyebrow">На сьогодні все</div>
        <p className="text-2xl font-semibold">
          {reviewed > 0 ? `Повторено карток: ${reviewed}` : "Немає карток до повторення"}
        </p>
        <p className="text-muted">
          Щодня в черзі з&apos;являється до 10 нових карток з уроків, наборів або твоїх власних
          записів.
        </p>
        <Link href="/" className="btn">
          На головну
        </Link>
      </div>
    );
  }

  const verdict = typed.trim() ? checkText(typed, { answers: [card.en] }).verdict : null;

  const rate = (grade: number) =>
    start(async () => {
      setError(false);
      try {
        const next = await gradeCard(card.id, grade, item.reps, item.revision);
        if (quick) {
          // Keep the initial selection, and leave reappearing cards for the full queue.
          const remaining = new Set(queue.slice(next.applied ? 1 : 0).map(({ card }) => card.id));
          setQueue(next.queue.filter(({ card }) => remaining.has(card.id)));
        } else {
          setQueue(next.queue);
        }
        setRevealed(false);
        setTyped("");
        if (next.applied) setReviewed((n) => n + 1);
      } catch {
        setError(true);
      }
    });

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-sm text-muted">
        <span>
          {quick ? `Повторено: ${reviewed} з ${sessionSize}` : `Залишилось: ${queue.length}`}
        </span>
        {item.isNew && <span className="font-medium text-accent">нова картка</span>}
      </div>

      <div className="card space-y-5 p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="eyebrow">Як це англійською?</div>
            <p className="mt-1 text-2xl font-semibold">{card.uk}</p>
          </div>
          {card.picture && <WordPicture src={card.picture} size={72} eager className="shrink-0" />}
        </div>
        {/* A phrase card has no separate example: the phrase itself is recalled. */}
        {card.example !== card.en && (
          <div className="border-l-2 border-line pl-4">
            <p className="en text-xl">{revealed ? card.example : cloze(card)}</p>
            {card.exampleUk && <p className="text-sm text-muted">{card.exampleUk}</p>}
          </div>
        )}

        {!revealed ? (
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              setRevealed(true);
            }}
          >
            <input
              autoFocus
              key={card.id}
              className="input"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder="Впиши відповідь або згадай подумки"
              aria-label="Слово англійською"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
            />
            <button className="btn btn-primary">Показати відповідь</button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="en text-3xl font-semibold">{card.en}</span>
              {card.ipa && <span className="font-mono text-muted">/{card.ipa}/</span>}
              <SpeakButton
                text={card.example === card.en ? card.en : `${card.en}. ${card.example}`}
              />
            </div>
            {verdict && (
              <p className={verdict === "wrong" ? "text-bad" : "text-good"}>
                {verdict === "correct" && "Ти написав правильно."}
                {verdict === "typo" && `Майже: перевір правопис. Ти написав «${typed}».`}
                {verdict === "wrong" && `Ти написав «${typed}».`}
              </p>
            )}
            {card.note && <p className="text-sm text-muted">{card.note}</p>}
            {error && (
              <p role="alert" className="text-sm text-bad">
                Не вдалося зберегти відповідь. Спробуй ще раз.
              </p>
            )}
            <div>
              <p className="mb-2 text-sm text-muted">
                Оціни чесно, наскільки легко згадалося. Від цього залежить, коли картка повернеться.
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {GRADES.map((g) => (
                  <button
                    key={g.grade}
                    type="button"
                    disabled={pending}
                    onClick={() => rate(g.grade)}
                    className={`btn flex-col gap-0 py-3 ${g.cls}`}
                  >
                    <span>{g.label}</span>
                    <span className="text-xs font-normal text-muted">
                      через {item.intervals[g.grade]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
