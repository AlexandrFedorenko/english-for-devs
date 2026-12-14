"use client";

import { useState, useSyncExternalStore } from "react";
import { voices } from "@/lib/tts/voices";
import { getVoiceChoice, setVoiceChoice, speak, type VoiceChoice } from "./Speak";

const sample = "Hi! I'm your English voice. Let's practise a little every day.";
const subscribe = () => () => {};

/** Voice picker: the offline neural voices or the system voice, with a sample. */
export function VoiceSettings({ neuralInstalled }: { neuralInstalled: boolean }) {
  const saved = useSyncExternalStore(subscribe, getVoiceChoice, () => null);
  const [choice, setChoice] = useState<VoiceChoice | null>(null);
  const current = choice ?? saved;

  function pick(next: VoiceChoice) {
    setVoiceChoice(next);
    setChoice(next);
    speak(sample, 0.9, undefined, next === "system" ? undefined : next);
  }

  const options: { id: VoiceChoice; title: string; label: string }[] = [
    ...(neuralInstalled ? voices.map((v) => ({ id: v.id, title: v.name, label: v.label })) : []),
    { id: "system", title: "Системний", label: "Голос операційної системи" },
  ];

  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 font-semibold">Голос озвучення</legend>
      {!neuralInstalled && (
        <p className="text-sm text-warn">
          Нейромережевий голос не встановлено, тому використовується системний.
        </p>
      )}
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => (
          <label
            key={option.id}
            className={`card flex min-h-11 cursor-pointer items-center gap-3 p-3 ${
              current === option.id ? "border-accent" : ""
            }`}
          >
            <input
              type="radio"
              name="voice"
              className="size-4 accent-accent"
              checked={current === option.id}
              onChange={() => pick(option.id)}
            />
            <span>
              <span lang="en" className="font-medium">
                {option.title}
              </span>
              <span className="block text-sm text-muted">{option.label}</span>
            </span>
          </label>
        ))}
      </div>
      <p className="text-sm text-muted">
        Обери голос, і він одразу прозвучить. Курс побудований на американській вимові, тож за
        замовчуванням стоїть Heart. Голос працює без інтернету; щойно озвучені речення зберігаються
        й наступного разу звучать миттєво.
      </p>
    </fieldset>
  );
}
