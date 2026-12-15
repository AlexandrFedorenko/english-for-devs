import { randomInt } from "node:crypto";
import Link from "next/link";
import { connection } from "next/server";
import { WordTrainer } from "@/components/words/WordTrainer";
import { getMistakeWords } from "@/lib/progress";
import { toTrainerWord } from "@/lib/word-trainer";

export const metadata = { title: "Слова з помилками · Help English" };

/** Games with the words the learner got wrong; two right answers in a row clear a word. */
export default async function WordMistakesPage() {
  await connection();
  const words = getMistakeWords().map(toTrainerWord);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link href="/words" className="eyebrow hover:text-accent">
          ← Слова
        </Link>
        <h1 className="mt-1 text-3xl font-semibold">Слова з помилками</h1>
        <p className="mt-2 text-muted">
          Сюди потрапляють слова, на яких ти помилився в іграх. Дві правильні відповіді поспіль
          прибирають слово зі списку.
        </p>
      </div>
      {words.length === 0 ? (
        <div className="card space-y-3 p-6">
          <p className="text-lg font-semibold">Помилок немає</p>
          <p className="text-muted">Пограй у тренажері будь-якого набору слів.</p>
          <Link href="/words" className="btn">
            До наборів слів
          </Link>
        </div>
      ) : (
        <WordTrainer
          words={words}
          learnIds={[]}
          newLeft={0}
          seed={randomInt(2 ** 31)}
          modes={["recall", "pick", "match", "sentence", "dictation"]}
        />
      )}
    </div>
  );
}
