"use client";

import { useMemo, useState, useTransition } from "react";
import { startFromLesson } from "@/app/actions";
import type { PlacementSection } from "@/content/placement";
import { ExerciseView } from "./ExerciseView";

interface Props {
  sections: PlacementSection[];
  pass: number;
  /** Lesson ids in course order, to find the earliest weak lesson. */
  order: string[];
  lexicon: string[];
  titles: Record<string, string>;
}

/** Runs the placement test level by level and suggests where to start. */
export function PlacementRunner({ sections, pass, order, lexicon, titles }: Props) {
  const lex = useMemo(() => new Set(lexicon), [lexicon]);
  const [section, setSection] = useState(0);
  const [pos, setPos] = useState(0);
  const [wrongTopics, setWrongTopics] = useState<string[]>([]);
  const [rightInSection, setRightInSection] = useState(0);
  const [result, setResult] = useState<{ level: number; lesson?: string } | null>(null);
  const [pending, start] = useTransition();

  if (result) {
    const reached = sections[result.level];
    const all = result.level >= sections.length;
    const lesson = result.lesson;
    return (
      <div className="space-y-6">
        <div className="card space-y-3 border-l-4 border-l-good p-6">
          <div className="eyebrow">Результат</div>
          {all ? (
            <p className="text-2xl font-semibold">Ти впевнено пройшов усі рівні до C2.</p>
          ) : (
            <p className="text-2xl font-semibold">
              Твій рівень зараз —{" "}
              {result.level === 0 ? "початковий" : sections[result.level - 1].code}
              {", "}
              {result.level === 0 ? "почни з A0" : `далі — ${reached.code}`}.
            </p>
          )}
          {lesson && (
            <p>
              Рекомендуємо почати з уроку <strong>{titles[lesson] ?? lesson.toUpperCase()}</strong>:
              це перша тема, у якій були помилки. Попередні уроки не позначаються як пройдені — до
              них завжди можна повернутися з програми курсу.
            </p>
          )}
          {all && (
            <p>
              Рухайся вибірково: відкривай уроки C1–C2, які цікаві, і проходь тести рівня, щоб
              знайти слабкі місця.
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          {lesson && (
            <button
              type="button"
              className="btn btn-primary"
              disabled={pending}
              onClick={() => start(() => startFromLesson(lesson))}
            >
              Почати з цього уроку
            </button>
          )}
          <button
            type="button"
            className="btn"
            disabled={pending}
            onClick={() => start(() => startFromLesson(null))}
          >
            Почати з самого початку
          </button>
        </div>
      </div>
    );
  }

  const current = sections[section];
  const q = current.questions[pos];
  const totalAsked = sections.slice(0, section).reduce((n, s) => n + s.questions.length, 0) + pos;

  function finishSection(right: number, wrong: string[]) {
    if (right >= pass && section + 1 < sections.length) {
      setSection(section + 1);
      setPos(0);
      setRightInSection(0);
      setWrongTopics([]);
      return;
    }
    if (right >= pass) {
      setResult({ level: sections.length });
      return;
    }
    const firstOfLevel = order.find((id) => id.startsWith(`${current.level}-`));
    // A beginner starts at the very beginning; others at their first weak topic.
    const lesson =
      section === 0 ? firstOfLevel : (order.find((id) => wrong.includes(id)) ?? firstOfLevel);
    setResult({ level: section, lesson });
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <span className="eyebrow">Рівень {current.code}</span>
        <div className="h-1.5 flex-1 overflow-hidden rounded-sm bg-line">
          <div
            className="h-full bg-accent"
            style={{ width: `${(pos / current.questions.length) * 100}%` }}
          />
        </div>
        <span className="text-sm tabular-nums text-muted">
          {pos + 1} / {current.questions.length}
        </span>
      </div>
      <div className="card p-6">
        <ExerciseView
          key={`${section}-${pos}-${q.id}`}
          exercise={q}
          lexicon={lex}
          quiet
          onChecked={(o) => {
            const ok = o.verdict !== "wrong";
            const right = rightInSection + (ok ? 1 : 0);
            const wrong = ok ? wrongTopics : [...wrongTopics, q.topic];
            setRightInSection(right);
            setWrongTopics(wrong);
            setTimeout(() => {
              if (pos + 1 < current.questions.length) setPos(pos + 1);
              else finishSection(right, wrong);
            }, 350);
          }}
        />
      </div>
      <p className="text-sm text-muted">
        Відповідай чесно й без підказок. Не знаєш — так і напиши або обери навмання: тест сам
        зупиниться на твоєму рівні. Пройдено запитань: {totalAsked}.
      </p>
    </div>
  );
}
