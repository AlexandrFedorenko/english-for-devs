import { connection } from "next/server";
import { MistakeReview } from "@/components/MistakeReview";
import { lexicon } from "@/content";
import { getMistakeQueue } from "@/lib/progress";

export const metadata = { title: "Робота над помилками · Help English" };

/** Mistake review: wrong answers from lessons come back on a 1-3-7 day schedule. */
export default async function MistakesPage() {
  await connection();
  const items = getMistakeQueue();

  return (
    <div className="max-w-2xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Робота над помилками</h1>
        <p className="text-muted">
          Спочатку повтори вправу, у якій помилився. Після правильної відповіді вона або подібна
          вправа з уроку повернеться через 1, 3 і 7 днів. Помилка починає серію спочатку.
        </p>
      </header>
      <MistakeReview items={items} lexicon={items.length ? [...lexicon] : []} />
    </div>
  );
}
