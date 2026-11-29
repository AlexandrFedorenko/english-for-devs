"use client";

import { useState, useTransition } from "react";
import { quickSaveCard } from "@/app/actions";

/** "+" next to an example, a dialogue line or a phrase: saves it to the personal cards in one click. */
export function SaveCardButton({ en, uk }: { en: string; uk: string }) {
  const [status, setStatus] = useState<"idle" | "saved" | "duplicate" | "error">("idle");
  const [pending, start] = useTransition();
  const done = status === "saved" || status === "duplicate";
  const title =
    status === "saved"
      ? "Додано в картки"
      : status === "duplicate"
        ? "Уже є в картках"
        : status === "error"
          ? "Не вдалося зберегти. Спробуй ще раз"
          : "Додати в картки для повторення";

  return (
    <button
      type="button"
      className={`btn px-2.5 py-1.5 ${done ? "text-good" : ""}`}
      disabled={pending || done}
      aria-label={`${title}: ${en}`}
      title={title}
      onClick={() =>
        start(async () => {
          const result = await quickSaveCard({ en, uk });
          setStatus(result === "saved" || result === "duplicate" ? result : "error");
        })
      }
    >
      <span aria-hidden="true">{done ? "✓" : pending ? "…" : "+"}</span>
    </button>
  );
}
