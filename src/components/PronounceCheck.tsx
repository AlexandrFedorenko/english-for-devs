"use client";

import { useEffect, useRef, useState } from "react";
import { compareSpeech, type WordMark } from "@/lib/pronunciation";

/*
 * "Перевір вимову": records the learner saying a phrase and transcribes it
 * offline with Whisper (base.en) through transformers.js in the browser. The
 * model is served by /api/models and cached by the browser after first use.
 */

type Recognizer = (audio: Float32Array) => Promise<{ text: string } | { text: string }[]>;
let recognizer: Promise<Recognizer> | undefined;

function loadRecognizer(): Promise<Recognizer> {
  recognizer ??= (async () => {
    const { pipeline, env } = await import("@huggingface/transformers");
    env.allowRemoteModels = false;
    env.allowLocalModels = true;
    env.localModelPath = "/api/models/";
    env.useBrowserCache = true;
    if (env.backends.onnx.wasm) {
      env.backends.onnx.wasm.wasmPaths = "/ort/";
      env.backends.onnx.wasm.numThreads = 1;
    }
    const asr = await pipeline("automatic-speech-recognition", "whisper-base.en", {
      dtype: "q8",
      device: "wasm",
    });
    return asr as unknown as Recognizer;
  })().catch((error) => {
    recognizer = undefined;
    throw error;
  });
  return recognizer;
}

/** Development hook: transcribe any audio URL, used to test the recognizer without a microphone. */
if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  (window as unknown as { __transcribe?: (url: string) => Promise<string> }).__transcribe = async (
    url,
  ) => {
    const samples = await toSamples(await (await fetch(url)).blob());
    const output = await (await loadRecognizer())(samples);
    return (Array.isArray(output) ? output[0]?.text : output.text) ?? "";
  };
}

/** Decodes a recording to 16 kHz mono samples, as Whisper expects. */
async function toSamples(blob: Blob): Promise<Float32Array> {
  const context = new AudioContext({ sampleRate: 16000 });
  try {
    const audio = await context.decodeAudioData(await blob.arrayBuffer());
    return audio.getChannelData(0);
  } finally {
    void context.close();
  }
}

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "recording" }
  | { kind: "thinking" }
  | { kind: "result"; heard: string; marks: WordMark[]; score: number }
  | { kind: "error"; message: string };

const MAX_SECONDS = 10;

export function PronounceCheck({ text }: { text: string }) {
  const [state, setState] = useState<State>({ kind: "idle" });
  const recorder = useRef<MediaRecorder | null>(null);
  const stopTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(stopTimer.current);
      recorder.current?.stream.getTracks().forEach((t) => t.stop());
    },
    [],
  );

  async function start() {
    try {
      setState({ kind: "loading" });
      const asrPromise = loadRecognizer();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      await asrPromise;
      const chunks: Blob[] = [];
      const rec = new MediaRecorder(stream);
      recorder.current = rec;
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        setState({ kind: "thinking" });
        try {
          const samples = await toSamples(new Blob(chunks, { type: rec.mimeType }));
          const asr = await loadRecognizer();
          const output = await asr(samples);
          const raw = (Array.isArray(output) ? output[0]?.text : output.text) ?? "";
          // Whisper marks silence and noise as [BLANK_AUDIO], (music) and similar.
          const heard = raw
            .replace(/\[[^\]]*\]|\([^)]*\)/g, " ")
            .replace(/\s+/g, " ")
            .trim();
          if (!heard) {
            setState({
              kind: "error",
              message:
                "Нічого не почуто. Говори трохи голосніше або перевір, який мікрофон обрано в системі.",
            });
            return;
          }
          setState({ kind: "result", heard, ...compareSpeech(text, heard) });
        } catch (error) {
          console.error(error);
          setState({ kind: "error", message: "Не вдалося розпізнати запис. Спробуй ще раз." });
        }
      };
      rec.start();
      setState({ kind: "recording" });
      stopTimer.current = window.setTimeout(
        () => rec.state === "recording" && rec.stop(),
        MAX_SECONDS * 1000,
      );
    } catch (error) {
      console.error(error);
      const denied = error instanceof DOMException && error.name === "NotAllowedError";
      setState({
        kind: "error",
        message: denied
          ? "Немає доступу до мікрофона. Дозволь його в налаштуваннях системи й спробуй ще раз."
          : "Не вдалося запустити розпізнавання мовлення.",
      });
    }
  }

  function stop() {
    window.clearTimeout(stopTimer.current);
    if (recorder.current?.state === "recording") recorder.current.stop();
  }

  return (
    <div className="space-y-2">
      {state.kind === "recording" ? (
        <button type="button" className="btn btn-primary" onClick={stop}>
          ● Говори… Натисни, щоб зупинити
        </button>
      ) : (
        <button
          type="button"
          className="btn"
          disabled={state.kind === "loading" || state.kind === "thinking"}
          onClick={start}
          title="Скажи фразу вголос — застосунок перевірить, що він почув"
        >
          🎙{" "}
          {state.kind === "loading"
            ? "Готуємо розпізнавання…"
            : state.kind === "thinking"
              ? "Слухаю запис…"
              : state.kind === "result"
                ? "Ще раз"
                : "Перевір вимову"}
        </button>
      )}
      {state.kind === "loading" && (
        <p className="text-xs text-muted">Першого разу модель завантажується кілька секунд.</p>
      )}
      {state.kind === "error" && <p className="text-sm text-bad">{state.message}</p>}
      {state.kind === "result" && (
        <div className="space-y-1 text-sm" role="status">
          <p>
            <span className="text-muted">Почуто: </span>
            <span lang="en" className="en">
              {state.heard || "—"}
            </span>
          </p>
          <p lang="en" className="en text-base">
            {state.marks.map((m, i) => (
              <span
                key={i}
                className={m.heard ? "text-good" : "rounded bg-bad-soft px-0.5 text-bad underline"}
              >
                {m.word}{" "}
              </span>
            ))}
          </p>
          <p className={state.score >= 85 ? "text-good" : "text-muted"}>
            {state.score >= 85
              ? `Чудово: розпізнано ${state.score}% слів.`
              : `Розпізнано ${state.score}% слів. Підкреслені слова прозвучали нечітко — прослухай їх і повтори.`}
          </p>
        </div>
      )}
    </div>
  );
}

/** A small microphone button that opens the pronunciation check for one phrase. */
export function PronounceToggle({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="inline-flex flex-col items-start gap-2">
      <button
        type="button"
        className="btn px-2.5 py-1.5"
        aria-expanded={open}
        aria-label={`Перевір вимову: ${text}`}
        title="Перевір вимову"
        onClick={() => setOpen(!open)}
      >
        🎙
      </button>
      {open && <PronounceCheck text={text} />}
    </span>
  );
}
