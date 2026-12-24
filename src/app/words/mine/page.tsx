import { randomInt } from "node:crypto";
import Link from "next/link";
import { connection } from "next/server";
import { WordTrainer } from "@/components/words/WordTrainer";
import { pictureCredit } from "@/content/pictures";
import { getMyWords, newWordsLeftToday } from "@/lib/progress";
import { toTrainerWord } from "@/lib/word-trainer";

export const metadata = { title: "Мої слова · Тренажер слів · Help English" };

/**
 * The trainer over the learner's whole deck: lesson words, added packs and
 * their own cards. A card they add is the next word in "learn new".
 */
export default async function MyWordsPage() {
  await connection();
  const now = new Date();
  const { words: deck, learnIds } = getMyWords(now);
  const words = deck.map(toTrainerWord);
  const own = words.filter((w) => w.id.startsWith("personal:")).length;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link href="/words" className="eyebrow hover:text-accent">
          ← Слова
        </Link>
        <h1 className="mt-1 text-3xl font-semibold">Мої слова</h1>
        <p className="mt-2 text-muted">
          Усі слова з твоїх карток: з уроків, доданих наборів і твої власні ({own}). Слово, яке ти
          щойно додав, буде першим у «Вчити нові».
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/cards/personal?new=1" className="btn">
            Додати своє слово
          </Link>
        </div>
      </div>
      {words.length === 0 ? (
        <div className="card space-y-3 p-6">
          <p className="text-lg font-semibold">У картках ще немає слів</p>
          <p className="text-muted">
            Пройди урок, додай набір слів або своє слово — і вони з&apos;являться тут.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/cards/personal?new=1" className="btn btn-primary">
              Додати своє слово
            </Link>
            <Link href="/words" className="btn">
              До наборів слів
            </Link>
          </div>
        </div>
      ) : (
        <WordTrainer
          words={words}
          learnIds={learnIds}
          newLeft={newWordsLeftToday(now)}
          seed={randomInt(2 ** 31)}
          modes={["learn", "pick", "match", "recall", "sentence", "dictation"]}
        />
      )}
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
