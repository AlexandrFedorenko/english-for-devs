"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { readingLines } from "@/lib/lesson-reading";
import { prefetchSpeech, speak, SpeakerIcon, speechUnavailable } from "./Speak";

export function ReadAloud({ text, title }: { text: string; title: string }) {
  const [slow, setSlow] = useState(false);
  const [playing, setPlaying] = useState<number | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const cancel = useRef<(() => void) | undefined>(undefined);
  const lines = useMemo(() => readingLines(text), [text]);
  const sentences = lines.flat();

  useEffect(() => () => cancel.current?.(), []);

  function play(from: number, through: number) {
    cancel.current?.();
    setUnavailable(false);

    function playSentence(index: number) {
      setPlaying(index);
      if (index < through) prefetchSpeech(sentences[index + 1].text, slow ? 0.7 : 1);
      cancel.current = speak(sentences[index].text, slow ? 0.7 : 1, (result) => {
        if (result === "ended" && index < through) {
          playSentence(index + 1);
        } else {
          setPlaying(null);
          setUnavailable(result === "unavailable");
        }
      });
    }

    playSentence(from);
  }

  return (
    <div className="space-y-3">
      <h3 lang="en" className="en text-2xl">
        {title}
      </h3>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="btn"
          disabled={!sentences.length}
          onClick={() => play(0, sentences.length - 1)}
        >
          <SpeakerIcon />
          Прослухати текст
        </button>
        <button
          type="button"
          className="btn"
          disabled={playing === null}
          onClick={() => cancel.current?.()}
        >
          Зупинити
        </button>
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 px-2 text-sm">
          <input
            type="checkbox"
            className="size-4 accent-accent"
            checked={slow}
            onChange={(event) => {
              cancel.current?.();
              setSlow(event.target.checked);
            }}
          />
          Повільний темп
        </label>
      </div>
      <p className="text-sm text-muted">
        Натисни на речення, щоб почути його окремо, і повтори вголос.
      </p>
      <div aria-live="polite">
        {unavailable && <p className="text-sm text-warn">{speechUnavailable}</p>}
      </div>
      <div className="space-y-2">
        {lines.map((line) => (
          <p className="text-lg leading-relaxed" key={line[0].index}>
            {line.map(({ text: sentence, index }) => (
              <Fragment key={index}>
                <button
                  type="button"
                  aria-current={playing === index ? "true" : undefined}
                  onClick={() => play(index, index)}
                  className={`inline min-h-11 cursor-pointer rounded-sm px-1 text-start hover:bg-accent-soft ${
                    playing === index
                      ? "bg-accent-soft text-accent underline underline-offset-4"
                      : "text-ink"
                  }`}
                >
                  <span className="sr-only">Прослухати </span>
                  <span lang="en">{sentence}</span>
                </button>{" "}
              </Fragment>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}
