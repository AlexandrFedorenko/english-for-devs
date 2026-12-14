"use client";

import { useEffect, useState } from "react";

/** Timer for timed retelling: the same story told again in shorter rounds. */
export function RetellTimer({ rounds }: { rounds: number[] }) {
  const [round, setRound] = useState(0);
  const [remaining, setRemaining] = useState(rounds[0]);
  const [deadline, setDeadline] = useState<number | null>(null);
  const done = round === rounds.length;

  useEffect(() => {
    if (deadline === null) return;
    const timer = window.setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds === 0) setDeadline(null);
    }, 200);
    return () => window.clearInterval(timer);
  }, [deadline]);

  function nextRound() {
    setRound(round + 1);
    setRemaining(rounds[round + 1] ?? 0);
  }

  function reset() {
    setDeadline(null);
    setRound(0);
    setRemaining(rounds[0]);
  }

  return (
    <div className="space-y-3 border-y border-line py-4">
      <div role="status" className="font-medium">
        {done ? "Три перекази завершено" : `Переказ ${round + 1} з ${rounds.length}`}
        {!done && remaining === 0 && " · Час вийшов"}
      </div>
      {!done && (
        <div role="timer" className="text-4xl font-semibold tabular-nums">
          {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {!done && deadline === null && remaining > 0 && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setDeadline(Date.now() + remaining * 1000)}
          >
            Почати переказ
          </button>
        )}
        {!done && remaining === 0 && (
          <button type="button" className="btn btn-primary" onClick={nextRound}>
            {round + 1 === rounds.length ? "Завершити таймер" : "Наступний переказ"}
          </button>
        )}
        <button type="button" className="btn" onClick={reset}>
          Скинути таймер
        </button>
      </div>
    </div>
  );
}
