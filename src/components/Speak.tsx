"use client";

import { useState } from "react";
import { defaultVoice, isVoiceId, type VoiceId } from "@/lib/tts/voices";

type SpeechResult = "ended" | "stopped" | "unavailable";
let stopCurrent: (() => void) | undefined;

/* ------------------------------ Preferences ----------------------------- */

export const voiceStorageKey = "help-english:voice";
/** "system" uses the operating system's voices instead of the neural model. */
export type VoiceChoice = VoiceId | "system";

export function getVoiceChoice(): VoiceChoice {
  try {
    const saved = localStorage.getItem(voiceStorageKey);
    if (saved === "system" || isVoiceId(saved)) return saved;
  } catch {
    // Storage unavailable: use the default.
  }
  return defaultVoice;
}

export function setVoiceChoice(choice: VoiceChoice) {
  try {
    localStorage.setItem(voiceStorageKey, choice);
  } catch {
    // The choice then lasts for this page only.
  }
  neuralBroken = false;
}

/* ----------------------------- Neural voice ----------------------------- */

/** Set after the server reports no voice model, so later clips go straight to the system voice. */
let neuralBroken = false;
const clips = new Map<string, Promise<string>>();

/** Kokoro has two useful tempos: normal and slow for repeating after it. */
const neuralSpeed = (rate: number) => (rate < 0.85 ? 0.75 : 1);

function clipUrl(text: string, voice: VoiceId, rate: number): Promise<string> {
  const query = new URLSearchParams({ text, voice, speed: String(neuralSpeed(rate)) });
  const key = query.toString();
  let clip = clips.get(key);
  if (!clip) {
    clip = fetch(`/api/speech?${key}`).then(async (res) => {
      if (res.status === 503) neuralBroken = true;
      if (!res.ok) throw new Error(`speech ${res.status}`);
      return URL.createObjectURL(await res.blob());
    });
    clip.catch(() => clips.delete(key));
    clips.set(key, clip);
    if (clips.size > 300) {
      const [oldest, url] = clips.entries().next().value!;
      clips.delete(oldest);
      void url.then(URL.revokeObjectURL, () => undefined);
    }
  }
  return clip;
}

/** Prepares a clip in advance, e.g. the next sentence of a text being read. */
export function prefetchSpeech(text: string, rate = 0.9, voice?: VoiceId) {
  const choice = voice ?? getVoiceChoice();
  if (typeof window === "undefined" || choice === "system" || neuralBroken) return;
  clipUrl(text, choice, rate).catch(() => undefined);
}

/* ------------------------------ System voice ---------------------------- */

const QUALITY = /premium|enhanced|natural|neural|siri/i;

function systemVoice(synth: SpeechSynthesis) {
  const voices = synth.getVoices().filter((v) => /^en(?:-|_|$)/i.test(v.lang));
  return (
    voices.find((v) => /en[-_]US/i.test(v.lang) && QUALITY.test(v.name)) ??
    voices.find((v) => QUALITY.test(v.name)) ??
    voices.find((v) => /en[-_]US/i.test(v.lang) && v.localService) ??
    voices.find((v) => v.localService) ??
    voices[0]
  );
}

function speakWithSystem(text: string, rate: number, finish: (result: SpeechResult) => void) {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    finish("unavailable");
    return () => undefined;
  }
  const synth = window.speechSynthesis;
  const u = new SpeechSynthesisUtterance(text);
  const preferred = systemVoice(synth);
  u.lang = preferred?.lang ?? "en-US";
  u.rate = rate;
  if (preferred) u.voice = preferred;
  u.onend = () => finish("ended");
  u.onerror = (event) =>
    finish(event.error === "canceled" || event.error === "interrupted" ? "stopped" : "unavailable");
  try {
    synth.speak(u);
  } catch {
    finish("unavailable");
  }
  return () => synth.cancel();
}

/* --------------------------------- speak -------------------------------- */

/**
 * Reads English text aloud: the offline neural voice when it is installed,
 * otherwise the system voice. Returns a function that stops playback.
 */
export function speak(
  text: string,
  rate = 0.9,
  onFinish?: (result: SpeechResult) => void,
  voice?: VoiceId,
) {
  if (typeof window === "undefined") {
    onFinish?.("unavailable");
    return;
  }
  stopCurrent?.();
  let cancelPlayback: () => void = () => undefined;
  let done = false;

  function finish(result: SpeechResult) {
    if (done) return;
    done = true;
    if (stopCurrent === stop) stopCurrent = undefined;
    onFinish?.(result);
  }

  function stop() {
    if (done) return;
    // Detach first because some browsers deliver the cancellation event synchronously.
    stopCurrent = undefined;
    cancelPlayback();
    finish("stopped");
  }
  stopCurrent = stop;

  const choice = voice ?? getVoiceChoice();
  if (choice === "system" || neuralBroken) {
    cancelPlayback = speakWithSystem(text, rate, finish);
    return stop;
  }

  const audio = new Audio();
  cancelPlayback = () => audio.pause();
  clipUrl(text, choice, rate)
    .then((url) => {
      if (done) return;
      audio.src = url;
      audio.onended = () => finish("ended");
      audio.onerror = () => finish("unavailable");
      return audio.play();
    })
    .catch(() => {
      // Model missing or failed: the system voice still lets the learner listen.
      if (!done) cancelPlayback = speakWithSystem(text, rate, finish);
    });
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

/** Time to repeat a phrase aloud after hearing it: about half a second per word, at least 1.5 s. */
export function repeatPause(text: string): number {
  return Math.max(1500, text.trim().split(/\s+/).length * 550);
}
