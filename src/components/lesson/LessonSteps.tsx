"use client";

/* Content steps of a lesson: words, reading, listening and speaking practice. */
import Link from "next/link";
import type { Lesson } from "@/content/types";
import { CopyButton } from "../CopyButton";
import { ExerciseView } from "../ExerciseView";
import { PronounceCheck } from "../PronounceCheck";
import { ReadAloud } from "../ReadAloud";
import { SpeakButton } from "../Speak";

/* -------------------------------- Words ------------------------------- */

export function Words({ lesson }: { lesson: Lesson }) {
  return (
    <section className="space-y-4">
      <p className="text-muted">
        Прочитай кожне слово вголос разом із прикладом. Після завершення уроку ці картки
        з&apos;являться в розділі «Картки» й повертатимуться за розкладом інтервального повторення.
      </p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {lesson.cards.map((c) => (
          <li key={c.id} className="card space-y-2 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span lang="en" className="en text-xl font-semibold">
                  {c.en}
                </span>
                {c.ipa && <span className="ml-2 font-mono text-sm text-muted">/{c.ipa}/</span>}
                <div>{c.uk}</div>
              </div>
              <SpeakButton text={c.en} label={`Прослухати слово або фразу: ${c.en}`} />
            </div>
            <div className="flex items-start justify-between gap-3 border-l-2 border-line pl-3">
              <div className="min-w-0">
                <div lang="en" className="en">
                  {c.example}
                </div>
                <div className="text-sm text-muted">{c.exampleUk}</div>
              </div>
              <SpeakButton text={c.example} label={`Прослухати приклад: ${c.example}`} />
            </div>
            {c.note && <p className="text-sm text-muted">{c.note}</p>}
            <PronounceCheck text={c.example} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------- Reading ------------------------------ */

export function Reading({
  lesson,
  lexicon,
  active,
}: {
  lesson: Lesson;
  lexicon: ReadonlySet<string>;
  active: boolean;
}) {
  const { reading } = lesson;
  return (
    <div className="space-y-6">
      <section aria-labelledby="lesson-reading" className="card space-y-4 p-4 sm:p-6">
        <h2 id="lesson-reading" className="eyebrow">
          Текст уроку
        </h2>
        {active && <ReadAloud text={reading.text} title={reading.title} />}
        {reading.glossary && (
          <dl className="flex flex-wrap gap-x-5 gap-y-1 border-t border-line pt-3 text-sm">
            {reading.glossary.map((g) => (
              <div key={g.en}>
                <dt lang="en" className="en inline font-semibold">
                  {g.en}
                </dt>
                <dd className="inline text-muted"> — {g.uk}</dd>
              </div>
            ))}
          </dl>
        )}
        {reading.translation && (
          <details className="border-t border-line pt-2">
            <summary className="min-h-11 cursor-pointer py-2 text-accent">
              Показати переклад
            </summary>
            <p className="whitespace-pre-line text-muted">{reading.translation}</p>
          </details>
        )}
      </section>
      <section aria-labelledby="reading-questions" className="space-y-3">
        <h2 id="reading-questions" className="text-xl">
          Перевір розуміння
        </h2>
        <p className="text-sm text-muted">
          {lesson.level === "a0" || lesson.level === "a1"
            ? "Прочитай текст або прослухай його. Скажи, про кого чи про що він, і відповідай на запитання."
            : "Сформулюй головну думку англійською, потім відповідай на запитання й знайди підтвердження в тексті."}
        </p>
        {reading.questions.map((q) => (
          <div key={q.id} className="card p-4 sm:p-6">
            <ExerciseView exercise={q} lexicon={lexicon} />
          </div>
        ))}
      </section>
    </div>
  );
}

/* ------------------------- Listening & conversation ------------------- */

/** Text for listening practice: the extra text (new to the learner), else the dialogue, else the reading. */
function listeningSource(lesson: Lesson): { title: string; text: string; task?: string } {
  if (lesson.reading.extra) return lesson.reading.extra;
  if (lesson.dialogue)
    return { title: lesson.dialogue.title, text: lesson.dialogue.lines.map((l) => l.en).join(" ") };
  return { title: lesson.reading.title, text: lesson.reading.text };
}

export function Practice({ lesson }: { lesson: Lesson }) {
  const source = listeningSource(lesson);
  return (
    <div className="space-y-8">
      <section className="card space-y-4 p-4 sm:p-6" aria-labelledby="lesson-listening">
        <div>
          <div className="eyebrow">Аудіювання · 5–10 хв</div>
          <h2 id="lesson-listening" className="text-xl">
            Слухай без тексту
          </h2>
        </div>
        <ol className="list-decimal space-y-1 pl-5 text-sm">
          <li>Прослухай запис двічі, не дивлячись у текст.</li>
          <li>Скажи вголос, про що він: хто, що, де, коли — кількома реченнями англійською.</li>
          <li>Відкрий текст і перевір, що пропустив.</li>
          <li>Увімкни «Пауза, щоб повторити» й повтори кожне речення за диктором.</li>
        </ol>
        <div className="flex flex-wrap gap-2">
          <SpeakButton text={source.text} rate={1}>
            Прослухати
          </SpeakButton>
          <SpeakButton text={source.text} rate={0.7}>
            Повільніше
          </SpeakButton>
        </div>
        {source.task && <p className="text-sm text-muted">Завдання: {source.task}</p>}
        <details className="border-t border-line pt-2">
          <summary className="min-h-11 cursor-pointer py-2 text-accent">Показати текст</summary>
          <ReadAloud text={source.text} title={source.title} />
        </details>
      </section>

      <LessonConversation speaking={lesson.speaking} />

      {lesson.listening.length > 0 && (
        <details className="border-t border-line pt-2">
          <summary className="min-h-11 cursor-pointer py-2 text-sm text-muted">
            Додатково в інтернеті (необов&apos;язково)
          </summary>
          <ul className="divide-y divide-line">
            {lesson.listening.map((item) => (
              <li key={item.url} className="space-y-1 py-3">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-accent underline underline-offset-4"
                >
                  {item.title}
                </a>
                <p className="text-sm text-muted">{item.note}</p>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

export function LessonConversation({
  speaking,
  completed = false,
}: {
  speaking: Lesson["speaking"];
  completed?: boolean;
}) {
  const prompt =
    speaking.prompt.trim() +
    "\n\n" +
    "Keep the conversation on this topic. Ask one question at a time and wait for my answer. " +
    "In your final feedback, write out one useful phrase from our conversation with its Ukrainian translation " +
    "and a short English example so I can save it as a flashcard.";

  return (
    <section aria-labelledby="lesson-conversation" className="card hud space-y-4 p-4 sm:p-6">
      <div className="space-y-1">
        <p className="eyebrow">Розмова з ChatGPT · близько 10 хв</p>
        <h2 id="lesson-conversation" className="text-xl">
          {speaking.topic}
        </h2>
        <p className="text-muted">
          Скопіюй промпт і надішли його в новому чаті. Відповідай англійською голосом або текстом.
        </p>
      </div>

      <div className="flex flex-wrap items-start gap-2">
        <CopyButton text={prompt} label="Скопіювати промпт" primary={!completed} />
        <a href="https://chatgpt.com/" target="_blank" rel="noreferrer" className="btn">
          Відкрити ChatGPT
          <span className="sr-only"> у новій вкладці</span>
        </a>
      </div>
      <details className="border-t border-line pt-2">
        <summary className="min-h-11 cursor-pointer py-2 font-medium text-accent">
          Показати промпт
        </summary>
        <pre
          lang="en"
          role="region"
          aria-label="Текст промпту"
          tabIndex={0}
          className="max-h-72 overflow-auto whitespace-pre-wrap wrap-anywhere rounded-md bg-bg p-3 font-mono text-sm"
        >
          {prompt}
        </pre>
      </details>

      {!completed && (
        <details className="border-t border-line pt-2">
          <summary className="min-h-11 cursor-pointer py-2 font-medium text-accent">
            Фрази для розмови
          </summary>
          <ul className="divide-y divide-line">
            {speaking.phrases.map((phrase) => (
              <li key={phrase.en} className="flex items-center justify-between gap-3 py-2">
                <div className="min-w-0">
                  <p lang="en" className="font-semibold">
                    {phrase.en}
                  </p>
                  <p className="text-sm text-muted">{phrase.uk}</p>
                </div>
                <SpeakButton text={phrase.en} />
              </li>
            ))}
          </ul>
        </details>
      )}

      <p className="border-t border-line pt-3 text-sm text-muted">
        Після розмови повтори виправлене речення вголос і{" "}
        <Link
          href="/cards/personal?new=1"
          className="font-medium text-accent underline underline-offset-4"
        >
          збережи корисну фразу в картках
        </Link>
        .
      </p>
    </section>
  );
}
