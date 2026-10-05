"use client";

import { useTransition } from "react";
import { learnPhrasePack } from "@/app/actions";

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
      className="btn btn-primary"
      disabled={pending}
      onClick={() => start(() => learnPhrasePack(packId))}
    >
      {pending ? "Додаю…" : added > 0 ? "Додати решту в картки" : "Вчити: додати в картки"}
    </button>
  );
}
