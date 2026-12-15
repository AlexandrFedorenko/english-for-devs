import Link from "next/link";
import { notFound } from "next/navigation";
import { archivePersonalCardForm, savePersonalCardForm } from "@/app/actions";
import { PersonalCardFields } from "@/components/PersonalCardFields";
import { ResultForm } from "@/components/ResultForm";
import { getPersonalCard, getPersonalCards } from "@/lib/personal-cards";

export const metadata = { title: "Мої картки · Help English" };

/** The learner's own cards: add, edit and archive. */
export default async function PersonalCardsPage({ searchParams }: PageProps<"/cards/personal">) {
  const query = await searchParams;
  const editId = typeof query.edit === "string" ? query.edit : undefined;
  const editing = editId ? getPersonalCard(editId) : undefined;
  if (editId && !editing) notFound();

  if (query.new === "1" || editing) {
    return (
      <div className="max-w-xl space-y-6">
        <Link href="/cards/personal" className="text-sm text-accent underline underline-offset-4">
          ← Мої картки
        </Link>
        <h1 className="text-3xl font-semibold">
          {editing ? "Редагувати картку" : "Додати свою картку"}
        </h1>
        {editing && (
          <p className="text-sm text-muted">
            Якщо змінити слово, фразу чи підказку, картка повернеться в чергу нових.
          </p>
        )}
        <ResultForm
          action={savePersonalCardForm.bind(
            null,
            editing ? { id: editing.id, revision: editing.revision } : null,
          )}
          label="Зберегти картку"
          key={editing?.id ?? "create"}
        >
          <PersonalCardFields initial={editing} />
        </ResultForm>
      </div>
    );
  }

  const cards = getPersonalCards();
  const active = cards.filter((card) => !card.archived);
  const archived = cards.filter((card) => card.archived);

  return (
    <div className="max-w-2xl space-y-6">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">Мої картки</h1>
        <p className="text-muted">
          Зберігай слова й фрази з роботи, читання чи розмов. Вони потрапляють до спільної черги
          FSRS. Під час уроку просто виділи слово чи фразу: з’явиться панель «Перекласти ·
          Прослухати · Додати в словник».
        </p>
        <div className="flex flex-wrap gap-2">
          <Link href="/cards/personal?new=1" className="btn btn-primary">
            Додати свою картку
          </Link>
          <Link href="/words/mine" className="btn">
            Вчити в тренажері
          </Link>
          <Link href="/cards" className="btn">
            До повторення
          </Link>
        </div>
      </header>
      {query.saved === "1" && (
        <p role="status" className="font-medium text-good">
          Картку збережено. Вона вже чекає в{" "}
          <Link href="/words/mine" className="underline underline-offset-4">
            тренажері «Мої слова»
          </Link>
          .
        </p>
      )}
      {active.length === 0 ? (
        <p className="border-t border-line pt-4 text-muted">Активних особистих карток ще немає.</p>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {active.map((card) => (
            <li className="flex flex-wrap items-center justify-between gap-3 py-4" key={card.id}>
              <div className="min-w-0 max-w-full wrap-anywhere">
                <p lang="en" className="en text-lg font-semibold">
                  {card.en}
                </p>
                <p className="text-sm text-muted">{card.uk}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/cards/personal?edit=${encodeURIComponent(card.id)}`} className="btn">
                  Редагувати<span className="sr-only"> {card.en}</span>
                </Link>
                <form action={archivePersonalCardForm.bind(null, card.id, true)}>
                  <button type="submit" className="btn">
                    До архіву<span className="sr-only"> {card.en}</span>
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
      {archived.length > 0 && (
        <details className="space-y-3">
          <summary className="cursor-pointer font-semibold">Архів · {archived.length}</summary>
          <ul className="divide-y divide-line border-y border-line">
            {archived.map((card) => (
              <li className="flex flex-wrap items-center justify-between gap-3 py-3" key={card.id}>
                <div className="min-w-0 max-w-full wrap-anywhere">
                  <p lang="en" className="en text-lg font-semibold">
                    {card.en}
                  </p>
                  <p className="text-sm text-muted">{card.uk}</p>
                </div>
                <form action={archivePersonalCardForm.bind(null, card.id, false)}>
                  <button type="submit" className="btn">
                    Відновити<span className="sr-only"> {card.en}</span>
                  </button>
                </form>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
