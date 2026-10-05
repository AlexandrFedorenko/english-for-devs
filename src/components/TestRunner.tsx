"use client";

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { submitTest } from "@/app/actions";
import type { LevelTest } from "@/content/types";
import { ExerciseView, type Outcome } from "./ExerciseView";
import { Rich } from "./Rich";

interface Answer extends Outcome {
  index: number;
}

export function TestRunner({
  test,
  lexicon,
  topics,
}: {
  test: LevelTest;
  lexicon: string[];
  /** Lesson id -> title, to name weak spots in the result. */
  topics: Record<string, string>;
}) {
  const lex = useMemo(() => new Set(lexicon), [lexicon]);
  const [pos, setPos] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [, start] = useTransition();
  const total = test.questions.length;

  if (pos < total) {
    const q = test.questions[pos];
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
            <div className="h-full bg-accent" style={{ width: `${(pos / total) * 100}%` }} />
          </div>
          <span className="text-sm tabular-nums text-muted">
            {pos + 1} / {total}
          </span>
        </div>
        <div className="card p-6">
          <ExerciseView
            key={q.id}
            exercise={q}
            lexicon={lex}
            quiet
            onChecked={(o) => {
              const next = [...answers, { ...o, index: pos }];
              setAnswers(next);
              // Short pause so the learner sees the answer was accepted.
              setTimeout(() => setPos(pos + 1), 350);
              if (next.length === total) {
                const wrong = next.filter((a) => a.verdict === "wrong");
                const weak = [...new Set(wrong.map((a) => test.questions[a.index].topic))];
                start(() => submitTest(test.level, total - wrong.length, total, weak));
              }
            }}
          />
        </div>
        <p className="text-sm text-muted">
          У тесті пояснення показуються наприкінці. Відповідай без підказок — так результат буде
          чесним.
        </p>
      </div>
    );
  }

  const wrong = answers.filter((a) => a.verdict === "wrong");
  const percent = Math.round(((total - wrong.length) / total) * 100);
  const passed = percent >= test.passPercent;
  const weak = [...new Set(wrong.map((a) => test.questions[a.index].topic))];

  return (
    <div className="space-y-6">
      <div
        className={`card space-y-2 border-l-4 p-6 ${passed ? "border-l-good" : "border-l-warn"}`}
      >
        <div className="eyebrow">Результат</div>
        <p className="text-4xl font-semibold tabular-nums">{percent}%</p>
        <p>
          {total - wrong.length} з {total} правильно. Прохідний бал — {test.passPercent}%.
        </p>
        <p className="font-medium">
          {passed
            ? "Рівень закріплено. Можна рухатися далі."
            : "Поки зарано рухатися далі: повтори теми нижче й пройди тест ще раз за кілька днів."}
        </p>
      </div>

      {weak.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Що повторити</h3>
          <ul className="space-y-1">
            {weak.map((id) => (
              <li key={id}>
                <Link href={`/lesson/${id}`} className="text-accent underline underline-offset-4">
                  {topics[id] ?? id}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {wrong.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Розбір помилок</h3>
          {wrong.map((a) => {
            const q = test.questions[a.index];
            const expected = q.type === "choice" ? q.options[q.answer] : q.answers[0];
            return (
              <div key={q.id} className="card space-y-1 p-4">
                <p className="en text-lg">{q.type === "translate" ? q.promptUk : q.prompt}</p>
                <p className="en">
                  <s className="text-bad">{a.answer}</s> → <strong>{expected}</strong>
                </p>
                <p className="text-sm text-muted">
                  <Rich text={q.explain} />
                </p>
              </div>
            );
          })}
        </div>
      )}

      <div className="flex gap-3">
        <Link href="/course" className="btn btn-primary">
          До курсу
        </Link>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setAnswers([]);
            setPos(0);
          }}
        >
          Пройти ще раз
        </button>
      </div>
    </div>
  );
}
