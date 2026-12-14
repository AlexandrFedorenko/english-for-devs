import Link from "next/link";
import { connection } from "next/server";
import { CardReview } from "@/components/CardReview";
import { getDeck, getReviewQueue } from "@/lib/progress";
import { formatInterval, State } from "@/lib/srs";

export const metadata = { title: "Картки · Help English" };

const STATE_LABEL: Record<number, string> = {
  [State.New]: "нова",
  [State.Learning]: "вивчається",
  [State.Review]: "у повторенні",
  [State.Relearning]: "вивчається знову",
};

/** Flashcard review (FSRS) and an overview of the learner's deck. */
export default async function CardsPage({ searchParams }: PageProps<"/cards">) {
  await connection();
  const queue = getReviewQueue();
  if ((await searchParams).mode === "quick") {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <header className="space-y-2">
          <h1 className="text-3xl">Коротке повторення</h1>
          <p className="text-muted">До п’яти карток із твоєї черги.</p>
        </header>
        <CardReview key="quick" initialQueue={queue.slice(0, 5)} quick />
      </div>
    );
  }
  const deck = getDeck();
  // Server component: reading the clock once per request is intended.
  const now = new Date().getTime();

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-semibold">Картки</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Спершу згадай слово сам, і лише тоді відкривай відповідь. Розклад будує алгоритм FSRS: що
          впевненіше ти згадуєш слово, то рідше воно повертається.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/cards/personal?new=1" className="btn">
            Додати свою картку
          </Link>
          <Link href="/cards/personal" className="btn">
            Мої картки
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-2xl">
        <CardReview key="full" initialQueue={queue} />
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Уся колода · {deck.length}</h2>
        {deck.length === 0 ? (
          <p className="text-muted">Колода порожня. Додай свою картку або заверши перший урок.</p>
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-accent-soft">
                  <th className="px-3 py-2">Слово</th>
                  <th className="px-3 py-2">Переклад</th>
                  <th className="px-3 py-2">Звідки</th>
                  <th className="px-3 py-2">Стан</th>
                  <th className="px-3 py-2">Наступний показ</th>
                </tr>
              </thead>
              <tbody>
                {deck.map((d) => {
                  const c = d.card;
                  const ms = new Date(d.due).getTime() - now;
                  return (
                    <tr key={d.id} className="border-t border-line">
                      <td className="en px-3 py-2 text-base font-semibold">{c.en}</td>
                      <td className="px-3 py-2">{c.uk}</td>
                      <td className="px-3 py-2 font-mono text-xs text-muted">
                        {c.source === "personal"
                          ? "власна"
                          : c.source.startsWith("ph-")
                            ? "фрази"
                            : c.source.startsWith("w-")
                              ? "слова"
                              : c.source.toUpperCase()}
                      </td>
                      <td className="px-3 py-2 text-muted">{STATE_LABEL[d.state]}</td>
                      <td className="px-3 py-2 text-muted">
                        {d.state === State.New
                          ? "у черзі"
                          : ms <= 0
                            ? "зараз"
                            : `через ${formatInterval(ms)}`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
