"use client";

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { submitTest } from "@/app/actions";
import type { ChoiceExercise, Exam, LevelTest, TestQuestion } from "@/content/types";
import { CopyButton } from "./CopyButton";
import { ExerciseView, type Outcome } from "./ExerciseView";
import { writingReviewPrompt } from "./exercise/Write";
import { Rich } from "./Rich";
import { SpeakButton } from "./Speak";

type Section = "grammar" | "listening" | "reading";

interface Item {
  question: TestQuestion | ChoiceExercise;
  section: Section;
  /** Lesson to repeat on a mistake; empty for exam questions. */
  topic: string;
}

interface Answer extends Outcome {
  index: number;
}

const SECTION_TITLE: Record<Section, string> = {
  grammar: "Граматика й лексика",
  listening: "Аудіювання",
  reading: "Читання",
};

function itemsOf(test: LevelTest): Item[] {
  const grammar = test.questions.map((q) => ({
    question: q,
    section: "grammar" as const,
    topic: q.topic,
  }));
  if (!test.exam) return grammar;
  return [
    ...grammar,
    ...test.exam.listening.questions.map((q) => ({
      question: q,
      section: "listening" as const,
      topic: "",
    })),
    ...test.exam.reading.questions.map((q) => ({
      question: q,
      section: "reading" as const,
      topic: "",
    })),
  ];
}

/** Runs a level test or checkpoint and shows the score and lessons to repeat. */
export function TestRunner({
  test,
  lexicon,
  topics,
  resultKey,
  backHref = "/course",
}: {
  test: LevelTest;
  lexicon: string[];
  /** Lesson id -> title, to name weak spots in the result. */
  topics: Record<string, string>;
  /** Stored with the result; a level id or a checkpoint id. */
  resultKey?: string;
  backHref?: string;
}) {
  const lex = useMemo(() => new Set(lexicon), [lexicon]);
  const items = useMemo(() => itemsOf(test), [test]);
  const [pos, setPos] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [, start] = useTransition();
  const total = items.length;

  if (pos < total) {
    const item = items[pos];
    const firstOfSection = pos === 0 || items[pos - 1].section !== item.section;
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-sm bg-line">
            <div className="h-full bg-accent" style={{ width: `${(pos / total) * 100}%` }} />
          </div>
          <span className="text-sm tabular-nums text-muted">
            {pos + 1} / {total}
          </span>
        </div>
        {test.exam && <div className="eyebrow">{SECTION_TITLE[item.section]}</div>}
        {item.section === "listening" && test.exam && (
          <ListeningPrompt exam={test.exam} first={firstOfSection} />
        )}
        {item.section === "reading" && test.exam && (
          <div className="card space-y-2 p-4 sm:p-6">
            <h3 lang="en" className="en text-xl">
              {test.exam.reading.title}
            </h3>
            <p lang="en" className="en whitespace-pre-line leading-relaxed">
              {test.exam.reading.text}
            </p>
          </div>
        )}
        <div className="card p-6">
          <ExerciseView
            key={`${pos}-${item.question.id}`}
            exercise={item.question}
            lexicon={lex}
            quiet
            onChecked={(o) => {
              const next = [...answers, { ...o, index: pos }];
              setAnswers(next);
              // Short pause so the learner sees the answer was accepted.
              setTimeout(() => setPos(pos + 1), 350);
              if (next.length === total) {
                const wrong = next.filter((a) => a.verdict === "wrong");
                const weak = [...new Set(wrong.map((a) => items[a.index].topic).filter(Boolean))];
                start(() => submitTest(resultKey ?? test.level, total - wrong.length, total, weak));
              }
            }}
          />
        </div>
        <p className="text-sm text-muted">
          Пояснення показуються наприкінці. Відповідай без підказок — так результат буде чесним.
        </p>
      </div>
    );
  }

  const wrong = answers.filter((a) => a.verdict === "wrong");
  const percent = Math.round(((total - wrong.length) / total) * 100);
  const passed = percent >= test.passPercent;
  const weak = [...new Set(wrong.map((a) => items[a.index].topic).filter(Boolean))];
  const bySection = (["grammar", "listening", "reading"] as const)
    .map((section) => {
      const all = answers.filter((a) => items[a.index].section === section);
      return { section, all: all.length, right: all.filter((a) => a.verdict !== "wrong").length };
    })
    .filter((s) => s.all > 0);

  return (
    <div className="space-y-6">
      <div
        className={`card space-y-2 border-l-4 p-6 ${passed ? "border-l-good" : "border-l-warn"}`}
      >
        <div className="eyebrow">Результат</div>
        <p className="text-4xl font-semibold tabular-nums">{percent}%</p>
        <p>
          {total - wrong.length} з {total} правильно. Прохідний бал — {test.passPercent}%.
        </p>
        {bySection.length > 1 && (
          <ul className="text-sm text-muted">
            {bySection.map((s) => (
              <li key={s.section}>
                {SECTION_TITLE[s.section]}: {s.right} з {s.all}
              </li>
            ))}
          </ul>
        )}
        <p className="font-medium">
          {passed
            ? "Чудово, матеріал закріплено. Можна рухатися далі."
            : "Поки зарано рухатися далі: повтори теми нижче й пройди тест ще раз за кілька днів."}
        </p>
      </div>

      {test.exam && <OutputParts exam={test.exam} level={test.level} />}

      {weak.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Що повторити</h3>
          <ul className="space-y-1">
            {weak.map((id) => (
              <li key={id}>
                <Link href={`/lesson/${id}`} className="text-accent underline underline-offset-4">
                  {topics[id] ?? id}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {wrong.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Розбір помилок</h3>
          {wrong.map((a) => {
            const q = items[a.index].question;
            const expected = q.type === "choice" ? q.options[q.answer] : q.answers[0];
            return (
              <div key={`${a.index}-${q.id}`} className="card space-y-1 p-4">
                <p className="en text-lg">{q.type === "translate" ? q.promptUk : q.prompt}</p>
                <p className="en">
                  <s className="text-bad">{a.answer}</s> → <strong>{expected}</strong>
                </p>
                <p className="text-sm text-muted">
                  <Rich text={q.explain} />
                </p>
              </div>
            );
          })}
        </div>
      )}

      {test.exam && (
        <details className="card p-4">
          <summary className="min-h-11 cursor-pointer py-2 text-accent">Текст аудіювання</summary>
          <p lang="en" className="en whitespace-pre-line">
            {test.exam.listening.text}
          </p>
        </details>
      )}

      <div className="flex gap-3">
        <Link href={backHref} className="btn btn-primary">
          До курсу
        </Link>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setAnswers([]);
            setPos(0);
          }}
        >
          Пройти ще раз
        </button>
      </div>
    </div>
  );
}

function ListeningPrompt({ exam, first }: { exam: Exam; first: boolean }) {
  return (
    <div className="card space-y-3 p-4 sm:p-6">
      <p className="text-sm text-muted">
        {first
          ? "Прослухай запис двічі, не дивлячись у текст, потім відповідай. Текст з'явиться в результатах."
          : "Можна прослухати запис ще раз."}
      </p>
      <div className="flex flex-wrap gap-2">
        <SpeakButton text={exam.listening.text} rate={1}>
          Прослухати
        </SpeakButton>
        <SpeakButton text={exam.listening.text} rate={0.7}>
          Повільніше
        </SpeakButton>
      </div>
    </div>
  );
}

/** Writing and speaking: self-checked against criteria, not scored. */
function OutputParts({ exam, level }: { exam: Exam; level: string }) {
  const [text, setText] = useState("");
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const words = text.trim().split(/\s+/).filter(Boolean).length;

  const checklist = (items: string[], prefix: string) => (
    <ul className="space-y-1">
      {items.map((item) => {
        const key = `${prefix}:${item}`;
        return (
          <li key={key}>
            <label className="flex min-h-11 cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 size-4 accent-accent"
                checked={Boolean(checked[key])}
                onChange={(e) => setChecked({ ...checked, [key]: e.target.checked })}
              />
              <span>{item}</span>
            </label>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Письмо й говоріння — самоперевірка</h3>
      <p className="text-sm text-muted">
        Ці частини не входять у відсоток: як в іспиті з усною частиною, їх оцінюють за критеріями.
        Виконай завдання й чесно познач, що вдалося.
      </p>
      <section className="card space-y-3 p-4 sm:p-6">
        <div className="eyebrow">Письмо</div>
        <p>{exam.writing.task}</p>
        <textarea
          className="input min-h-40"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={4000}
          placeholder="Write in English…"
          aria-label="Твій текст англійською"
          spellCheck={false}
        />
        <p className={`text-sm ${words >= exam.writing.minWords ? "text-good" : "text-muted"}`}>
          {words} / {exam.writing.minWords} слів
        </p>
        {checklist(exam.writing.checks, "w")}
        {text.trim() && (
          <CopyButton
            text={writingReviewPrompt(exam.writing.task, text, {
              level,
              grammar: "exam-style writing task",
            })}
            label="Скопіювати запит для ChatGPT"
          />
        )}
      </section>
      <section className="card space-y-3 p-4 sm:p-6">
        <div className="eyebrow">Говоріння</div>
        <p>{exam.speaking.task}</p>
        <p className="text-sm text-muted">
          Говори близько двох хвилин. Запиши себе на диктофон телефону, прослухай і перевір за
          критеріями.
        </p>
        {checklist(exam.speaking.checks, "s")}
      </section>
    </div>
  );
}
