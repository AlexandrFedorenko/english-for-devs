"use client";

import { useEffect, useRef, useState } from "react";
import type { Dialogue, Lesson } from "@/content/types";
import { voiceForSpeaker } from "@/lib/tts/voices";
import { PronounceToggle } from "./PronounceCheck";
import { Rich } from "./Rich";
import {
  getVoiceChoice,
  prefetchSpeech,
  repeatPause,
  speak,
  SpeakButton,
  SpeakerIcon,
} from "./Speak";

/* -------------------------------- Goals ------------------------------- */

export function Goals({ lesson, review = false }: { lesson: Lesson; review?: boolean }) {
  const goals = lesson.goals ?? [lesson.goal];
  const [checked, setChecked] = useState<boolean[]>(() => goals.map(() => false));
  return (
    <section className="card space-y-3 p-4 sm:p-6" aria-labelledby={`goals-${review}`}>
      <h2 id={`goals-${review}`} className="eyebrow">
        {review ? "Перевір, чого досягнуто" : "Після уроку ти зможеш"}
      </h2>
      {review && (
        <p className="text-sm text-muted">
          Познач те, що вже вдається без підказки. Решту повтори завтра: відкрий урок і пройди
          вправи ще раз.
        </p>
      )}
      <ul className="space-y-2">
        {goals.map((goal, i) => (
          <li key={goal}>
            {review ? (
              <label className="flex min-h-11 cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1 size-4 accent-accent"
                  checked={checked[i]}
                  onChange={(e) =>
                    setChecked(checked.map((v, k) => (k === i ? e.target.checked : v)))
                  }
                />
                <span>
                  <Rich text={goal} />
                </span>
              </label>
            ) : (
              <span className="flex items-start gap-3">
                <span aria-hidden="true" className="text-accent">
                  ◻
                </span>
                <span>
                  <Rich text={goal} />
                </span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------- Dialogue ----------------------------- */

export function DialogueView({ dialogue }: { dialogue: Dialogue }) {
  const [playing, setPlaying] = useState<number | null>(null);
  const [translation, setTranslation] = useState(false);
  /** Listen-and-repeat: a pause after each line to say it aloud. */
  const [shadow, setShadow] = useState(false);
  const pauseTimer = useRef<number | undefined>(undefined);
  const stop = useRef<(() => void) | undefined>(undefined);
  const speakers = [...new Set(dialogue.lines.map((line) => line.speaker))];

  useEffect(
    () => () => {
      stop.current?.();
      window.clearTimeout(pauseTimer.current);
    },
    [],
  );

  function voiceFor(speaker: string) {
    const choice = getVoiceChoice();
    if (choice === "system") return undefined;
    return voiceForSpeaker(choice, speaker, speakers.indexOf(speaker));
  }

  function play(from: number, through: number) {
    stop.current?.();
    const step = (index: number) => {
      setPlaying(index);
      const next = dialogue.lines[index + 1];
      if (next && index < through) prefetchSpeech(next.en, 0.95, voiceFor(next.speaker));
      const line = dialogue.lines[index];
      stop.current = speak(
        line.en,
        0.95,
        (result) => {
          if (result === "ended" && index < through) {
            if (!shadow) return step(index + 1);
            pauseTimer.current = window.setTimeout(() => step(index + 1), repeatPause(line.en));
            stop.current = () => {
              window.clearTimeout(pauseTimer.current);
              setPlaying(null);
            };
          } else setPlaying(null);
        },
        voiceFor(line.speaker),
      );
    };
    step(from);
  }

  return (
    <section className="card space-y-4 p-4 sm:p-6" aria-labelledby="lesson-dialogue">
      <div>
        <h2 id="lesson-dialogue" className="eyebrow">
          Діалог
        </h2>
        <h3 lang="en" className="en text-2xl">
          {dialogue.title}
        </h3>
        <p className="mt-1 text-muted">{dialogue.setting}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => play(0, dialogue.lines.length - 1)}
        >
          <SpeakerIcon />
          Прослухати діалог
        </button>
        <button
          type="button"
          className="btn"
          disabled={playing === null}
          onClick={() => stop.current?.()}
        >
          Зупинити
        </button>
        <button type="button" className="btn" onClick={() => setTranslation(!translation)}>
          {translation ? "Сховати переклад" : "Показати переклад"}
        </button>
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 px-2 text-sm">
          <input
            type="checkbox"
            className="size-4 accent-accent"
            checked={shadow}
            onChange={(event) => {
              stop.current?.();
              setShadow(event.target.checked);
            }}
          />
          Пауза, щоб повторити
        </label>
      </div>
      <ol className="space-y-2">
        {dialogue.lines.map((line, i) => (
          <li
            key={i}
            className={`grid grid-cols-[5.5rem_1fr_auto] items-start gap-3 rounded-md px-2 py-1 ${
              playing === i ? "bg-accent-soft" : ""
            }`}
          >
            <span className="pt-0.5 font-mono text-xs tracking-wide text-muted uppercase">
              {line.speaker}
            </span>
            <span>
              <span lang="en" data-uk={line.uk} className="en block text-lg">
                {line.en}
              </span>
              {translation && <span className="block text-sm text-muted">{line.uk}</span>}
            </span>
            <span className="flex gap-1">
              <SpeakButton text={line.en} label={`Прослухати репліку: ${line.en}`} />
              <PronounceToggle text={line.en} />
            </span>
          </li>
        ))}
      </ol>
      <details className="border-t border-line pt-2">
        <summary className="min-h-11 cursor-pointer py-2 font-semibold text-accent">
          Де заминка? Спершу знайди помилку сам
        </summary>
        <p>
          <Rich text={dialogue.snag} />
        </p>
      </details>
    </section>
  );
}

/* ------------------------------- Summary ------------------------------ */

function SelfCheckItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="card space-y-2 p-4">
      <p className="font-medium">
        <Rich text={q} />
      </p>
      {open ? (
        <p className="border-l-2 border-accent pl-3">
          <Rich text={a} />
        </p>
      ) : (
        <button type="button" className="btn" onClick={() => setOpen(true)}>
          Я відповів уголос — показати відповідь
        </button>
      )}
    </li>
  );
}

export function LessonSummary({ lesson }: { lesson: Lesson }) {
  return (
    <div className="space-y-6">
      {lesson.summary && (
        <section className="card space-y-3 p-4 sm:p-6" aria-labelledby="lesson-summary">
          <h2 id="lesson-summary" className="eyebrow">
            Коротко про головне
          </h2>
          <ul className="list-disc space-y-1 pl-5">
            {lesson.summary.points.map((point) => (
              <li key={point}>
                <Rich text={point} />
              </li>
            ))}
          </ul>
          {lesson.summary.bridge && (
            <p className="border-t border-line pt-3 text-muted">
              <Rich text={lesson.summary.bridge} />
            </p>
          )}
        </section>
      )}

      <section className="space-y-3" aria-labelledby="lesson-self-check">
        <h2 id="lesson-self-check" className="text-xl">
          Перевір себе
        </h2>
        <p className="text-sm text-muted">
          Не дивись у правило. Відповідай уголос, потім відкрий відповідь. Так знання закріплюються
          найкраще.
        </p>
        {lesson.selfCheck ? (
          <ol className="space-y-3">
            {lesson.selfCheck.map((item) => (
              <SelfCheckItem key={item.q} q={item.q} a={item.a} />
            ))}
          </ol>
        ) : (
          <div className="card space-y-2 p-4">
            <p>Скажи вголос, не дивлячись у правило:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>одним реченням українською, про що це правило ({lesson.grammar});</li>
              <li>три власні речення англійською на цю тему;</li>
              <li>яку помилку з вправ ти зробив і як правильно.</li>
            </ul>
          </div>
        )}
      </section>

      <Goals lesson={lesson} review />
    </div>
  );
}
