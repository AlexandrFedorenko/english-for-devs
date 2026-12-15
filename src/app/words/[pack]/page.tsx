import { randomInt } from "node:crypto";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { PackStars } from "@/components/words/PackStars";
import { WordTrainer } from "@/components/words/WordTrainer";
import { cards, lessons, wordPacks } from "@/content";
import { pictureCredit } from "@/content/pictures";
import { getLearnBatch, getPackProgress, newWordsLeftToday } from "@/lib/progress";
import { toTrainerWord } from "@/lib/word-trainer";

/** A word pack, or the words of one lesson: the trainer works the same for both. */
function findSource(id: string) {
  const pack = wordPacks.find((p) => p.id === id);
  if (pack) return { pack, title: pack.title, ids: pack.words.map((w) => w.id) };
  const lesson = lessons.get(id);
  if (lesson && lesson.cards.length > 0) {
    return { pack: undefined, lesson, title: lesson.title, ids: lesson.cards.map((c) => c.id) };
  }
  return undefined;
}

export async function generateMetadata({ params }: PageProps<"/words/[pack]">) {
  const source = findSource((await params).pack);
  return { title: source ? `${source.title} · Тренажер слів · Help English` : "Help English" };
}

/** Word trainer for one pack or lesson: learn new words, then play short games with them. */
export default async function WordPackPage({ params }: PageProps<"/words/[pack]">) {
  const source = findSource((await params).pack);
  if (!source) notFound();
  await connection();

  const { pack, ids } = source;
  const now = new Date();
  const words = ids.map((id) => toTrainerWord(cards.get(id)!));
  const progress = pack ? getPackProgress().get(pack.id) : undefined;
  const learnIds = getLearnBatch(ids, now);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        {pack ? (
          <Link href={`/words#${pack.id}`} className="eyebrow hover:text-accent">
            ← Слова
          </Link>
        ) : (
          <Link href={`/lesson/${source.lesson.id}`} className="eyebrow hover:text-accent">
            ← Урок {source.lesson.id.toUpperCase()}
          </Link>
        )}
        <h1 className={`mt-1 text-3xl font-semibold ${pack ? "" : "en"}`}>{source.title}</h1>
        {pack && progress ? (
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
            <PackStars stars={progress.stars} />
            <span>
              Вивчено {progress.learned} з {progress.total} · рівень {pack.level.toUpperCase()}
            </span>
          </div>
        ) : (
          <p className="mt-2 text-muted">Слова уроку: {ids.length}</p>
        )}
        <p className="mt-2 text-muted">
          Спершу вчи нові слова: картинка, звук, слово, речення. Потім закріплюй в іграх. Ігри не
          змінюють розклад карток, а слова з помилками збираються в окремий список.
        </p>
      </div>
      <WordTrainer
        words={words}
        learnIds={learnIds}
        newLeft={newWordsLeftToday(now)}
        seed={randomInt(2 ** 31)}
        modes={["learn", "pick", "match", "recall", "sentence", "dictation"]}
      />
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
