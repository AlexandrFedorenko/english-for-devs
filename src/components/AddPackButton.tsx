"use client";

import { useTransition } from "react";
import { learnPack } from "@/app/actions";

/** Adds a word or phrase pack to the flashcard deck. */
export function AddPackButton({
  packId,
  added,
  total,
}: {
  packId: string;
  added: number;
  total: number;
}) {
  const [pending, start] = useTransition();
  if (added === total) {
    return <span className="text-sm font-medium text-good">У картках</span>;
  }
  return (
    <button
      type="button"
      className="btn"
      disabled={pending}
      onClick={() => start(() => learnPack(packId))}
    >
      {pending ? "Додаю…" : added > 0 ? "Додати решту в картки" : "Вчити: додати в картки"}
    </button>
  );
}
