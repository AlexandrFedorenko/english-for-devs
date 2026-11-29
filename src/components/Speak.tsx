"use client";

import { useState } from "react";

type SpeechResult = "ended" | "stopped" | "unavailable";
let stopCurrent: (() => void) | undefined;

/** Reads English text aloud with the browser's built-in speech synthesis. */
export function speak(text: string, rate = 0.9, onFinish?: (result: SpeechResult) => void) {
  if (
    typeof window === "undefined" ||
    !window.speechSynthesis ||
    !window.SpeechSynthesisUtterance
  ) {
    onFinish?.("unavailable");
    return;
  }
  stopCurrent?.();
  const synth = window.speechSynthesis;
  const u = new SpeechSynthesisUtterance(text);
  const voices = synth.getVoices().filter((v) => /^en(?:-|$)/i.test(v.lang));
  const preferred =
    voices.find((v) => v.lang === "en-GB" && v.localService) ??
    voices.find((v) => v.localService) ??
    voices.find((v) => v.lang === "en-GB") ??
    voices[0];
  u.lang = preferred?.lang ?? "en-GB";
  u.rate = rate;
  if (preferred) u.voice = preferred;

  function finish(result: SpeechResult) {
    if (stopCurrent !== stop) return;
    stopCurrent = undefined;
    onFinish?.(result);
  }

  function stop() {
    if (stopCurrent !== stop) return;
    // Detach first because some browsers deliver the cancellation event synchronously.
    stopCurrent = undefined;
    synth.cancel();
    onFinish?.("stopped");
  }

  stopCurrent = stop;
  u.onend = () => finish("ended");
  u.onerror = (event) =>
    finish(event.error === "canceled" || event.error === "interrupted" ? "stopped" : "unavailable");
  try {
    synth.speak(u);
  } catch {
    finish("unavailable");
  }
  return stop;
}

export const speechUnavailable =
  "Не вдалося відтворити озвучення. Перевір, чи доступний англійський голос у налаштуваннях системи.";

export function SpeakButton({
  text,
  label,
  rate,
  className = "",
  children,
}: {
  text: string;
  label?: string;
  rate?: number;
  className?: string;
  children?: React.ReactNode;
}) {
  const [unavailable, setUnavailable] = useState(false);
  return (
    <span className="inline-flex max-w-full shrink-0 flex-col items-start gap-1">
      <button
        type="button"
        onClick={() => {
          setUnavailable(false);
          speak(text, rate, (result) => {
            if (result === "unavailable") setUnavailable(true);
          });
        }}
        aria-label={label ?? (children ? undefined : "Прослухати")}
        title={label ?? "Прослухати"}
        className={`btn px-2.5 py-1.5 ${className}`}
      >
        <SpeakerIcon />
        {children}
      </button>
      {unavailable && (
        <span role="status" className="max-w-32 text-xs text-muted">
          Озвучення недоступне.
        </span>
      )}
    </span>
  );
}

export function SpeakerIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}
