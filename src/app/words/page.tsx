import { connection } from "next/server";
import { AddPackButton } from "@/components/AddPackButton";
import { JumpNav } from "@/components/JumpNav";
import Link from "next/link";
import { SpeakButton } from "@/components/Speak";
import { PackStars } from "@/components/words/PackStars";
import { WordPicture } from "@/components/words/WordPicture";
import { lessons, wordPacks } from "@/content";
import { pictureCredit, pictureFor } from "@/content/pictures";
import { countMistakeWords, getDeckIds, getPackProgress } from "@/lib/progress";

export const metadata = { title: "Слова · Help English" };

/** Thematic word packs on top of lesson words; a pack can be added to the flashcards. */
export default async function WordsPage() {
  await connection();
  const deck = getDeckIds();
  const progress = getPackProgress();
  const mistakes = countMistakeWords();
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
        <p className="mt-2 max-w-2xl text-muted">
          У тренажері кожного набору слово вчиш у чотири кроки: картинка, звук, слово, речення.
          Потім закріплюєш в іграх. Зірки показують, наскільки міцно набір у пам&apos;яті.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/words/mine" className="btn btn-primary">
            Мої слова: тренажер усіх карток
          </Link>
          {mistakes > 0 && (
            <Link href="/words/mistakes" className="btn">
              Слова з помилками: {mistakes}
            </Link>
          )}
        </div>
      </div>

      <JumpNav
        label="Набори слів"
        rows={(["a1", "a2", "b1", "b2"] as const).map((level) => ({
          label: level.toUpperCase(),
          links: wordPacks
            .filter((p) => p.level === level)
            .map((p) => ({
              href: `#${p.id}`,
              title: p.title,
              count: progress.get(p.id)?.learned
                ? `${progress.get(p.id)!.learned}/${p.words.length}`
                : p.words.length,
            })),
        }))}
      />

      {wordPacks.map((pack) => {
        const added = pack.words.filter((c) => deck.has(c.id)).length;
        const stars = progress.get(pack.id);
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
                {stars && stars.learned > 0 && (
                  <p className="mt-1 flex items-center gap-2 text-sm text-muted">
                    <PackStars stars={stars.stars} />
                    вивчено {stars.learned} з {stars.total}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/words/${pack.id}`} className="btn btn-primary">
                  Тренажер
                </Link>
                <AddPackButton packId={pack.id} added={added} total={pack.words.length} />
              </div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {pack.words.map((c) => {
                const picture = pictureFor(c.en);
                return (
                  <li key={c.id} className="card space-y-1.5 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        {picture && (
                          <WordPicture src={picture} size={40} className="mt-1 shrink-0" />
                        )}
                        <div>
                          <span className="en text-xl font-semibold">{c.en}</span>
                          <div>{c.uk}</div>
                        </div>
                      </div>
                      <SpeakButton text={`${c.en}. ${c.example}`} />
                    </div>
                    <div className="border-l-2 border-line pl-3">
                      <div className="en">{c.example}</div>
                      <div className="text-sm text-muted">{c.exampleUk}</div>
                    </div>
                    {c.note && <p className="text-sm text-muted">{c.note}</p>}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      <p className="text-xs text-muted">
        <a
          href={pictureCredit.href}
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2"
        >
          {pictureCredit.text}
        </a>
      </p>
    </div>
  );
}
