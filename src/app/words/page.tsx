import { connection } from "next/server";
import { AddPackButton } from "@/components/AddPackButton";
import { SpeakButton } from "@/components/Speak";
import { lessons, wordPacks } from "@/content";
import { getDeckIds } from "@/lib/progress";

export const metadata = { title: "Слова · Help English" };

/** Thematic word packs on top of lesson words; a pack can be added to the flashcards. */
export default async function WordsPage() {
  await connection();
  const deck = getDeckIds();
  const inPacks = wordPacks.reduce((n, p) => n + p.words.length, 0);
  const inLessons = [...lessons.values()].reduce((n, l) => n + l.cards.length, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">Слова за темами</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Уроки дають близько дванадцяти слів кожен — цього замало для рівня. Тут зібрано
          найуживаніші слова за темами: {inPacks} у наборах на додачу до {inLessons} слів з уроків.
          Жодне слово не повторюється. Додавай по одному набору: нові картки надходять у повторення
          порціями, не більше десяти на день.
        </p>
      </div>

      <nav className="card space-y-3 p-4" aria-label="Набори слів">
        {(["a1", "a2", "b1", "b2"] as const).map((level) => (
          <div key={level} className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <span className="eyebrow w-8 shrink-0">{level.toUpperCase()}</span>
            {wordPacks
              .filter((p) => p.level === level)
              .map((p) => (
                <a
                  key={p.id}
                  href={`#${p.id}`}
                  className="text-accent underline underline-offset-4"
                >
                  {p.title}
                </a>
              ))}
          </div>
        ))}
      </nav>

      {wordPacks.map((pack) => {
        const added = pack.words.filter((c) => deck.has(c.id)).length;
        return (
          <section
            key={pack.id}
            id={pack.id}
            className="scroll-mt-6 space-y-3 border-t border-line pt-6"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="max-w-xl">
                <div className="eyebrow">
                  рівень {pack.level.toUpperCase()} · {pack.words.length} слів
                </div>
                <h2 className="text-2xl font-semibold">{pack.title}</h2>
                <p className="text-muted">{pack.description}</p>
              </div>
              <AddPackButton packId={pack.id} added={added} total={pack.words.length} />
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {pack.words.map((c) => (
                <li key={c.id} className="card space-y-1.5 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="en text-xl font-semibold">{c.en}</span>
                      <div>{c.uk}</div>
                    </div>
                    <SpeakButton text={`${c.en}. ${c.example}`} />
                  </div>
                  <div className="border-l-2 border-line pl-3">
                    <div className="en">{c.example}</div>
                    <div className="text-sm text-muted">{c.exampleUk}</div>
                  </div>
                  {c.note && <p className="text-sm text-muted">{c.note}</p>}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
