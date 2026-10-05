"use client";

import { useMemo, useState } from "react";
import type { Exercise } from "@/content/types";
import { ExerciseView } from "./ExerciseView";

/** A short self-check: all exercises on one screen, with a running score. */
export function Drill({ exercises, lexicon }: { exercises: Exercise[]; lexicon: string[] }) {
  const lex = useMemo(() => new Set(lexicon), [lexicon]);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [round, setRound] = useState(0);
  const answered = Object.keys(results).length;
  const right = Object.values(results).filter(Boolean).length;

  return (
    <div className="space-y-4">
      {exercises.map((ex) => (
        <div key={`${ex.id}-${round}`} className="card p-5">
          <ExerciseView
            exercise={ex}
            lexicon={lex}
            onChecked={(o) => setResults((r) => ({ ...r, [ex.id]: o.verdict !== "wrong" }))}
          />
        </div>
      ))}
      {answered === exercises.length && (
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-semibold">
            Результат: {right} з {exercises.length}
          </span>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setResults({});
              setRound((n) => n + 1);
            }}
          >
            Ще раз
          </button>
        </div>
      )}
    </div>
  );
}
