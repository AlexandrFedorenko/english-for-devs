import { connection } from "next/server";
import { AddPackButton } from "@/components/AddPackButton";
import { SpeakButton } from "@/components/Speak";
import { phrasePacks } from "@/content";
import { getDeckIds } from "@/lib/progress";

export const metadata = { title: "Фрази · Help English" };

/** Phrasebook packs by situation; a pack can be added to the flashcards. */
export default async function PhrasesPage() {
  await connection();
  const deck = getDeckIds();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">Фрази для роботи й розмови</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Готові фрази вчать цілими, як одне слово: так їх можна сказати на дзвінку вже зараз, не
          чекаючи, поки граматика дійде до них у курсі. Прослухай, повтори вголос і додай набір у
          картки — фрази повертатимуться за тим самим розкладом, що й слова.
        </p>
      </div>

      <nav className="card p-4" aria-label="Набори фраз">
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {phrasePacks.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`} className="text-accent underline underline-offset-4">
                {p.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {phrasePacks.map((pack) => {
        const added = pack.phrases.filter((p) => deck.has(p.id)).length;
        return (
          <section
            key={pack.id}
            id={pack.id}
            className="scroll-mt-6 space-y-3 border-t border-line pt-6"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="max-w-xl">
                <h2 className="text-2xl font-semibold">{pack.title}</h2>
                <p className="text-muted">{pack.situation}</p>
              </div>
              <AddPackButton packId={pack.id} added={added} total={pack.phrases.length} />
            </div>
            <ul className="card divide-y divide-line">
              {pack.phrases.map((p) => (
                <li key={p.id} className="flex items-start justify-between gap-4 px-4 py-3">
                  <div>
                    <div className="en text-lg font-semibold">{p.en}</div>
                    <div>{p.uk}</div>
                    {p.note && <div className="mt-1 text-sm text-muted">{p.note}</div>}
                  </div>
                  <SpeakButton text={p.en} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
