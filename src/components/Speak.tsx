"use client";

/** Reads English text aloud with the browser's built-in speech synthesis. */
export function speak(text: string, rate = 0.9) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-GB";
  u.rate = rate;
  const voices = synth.getVoices().filter((v) => v.lang.startsWith("en"));
  const preferred =
    voices.find((v) => /Daniel|Samantha|Google UK English|Karen|Serena/.test(v.name)) ?? voices[0];
  if (preferred) u.voice = preferred;
  synth.speak(u);
}

export function SpeakButton({
  text,
  label = "Прослухати",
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
  return (
    <button
      type="button"
      onClick={() => speak(text, rate)}
      aria-label={label}
      title={label}
      className={`btn px-2.5 py-1.5 ${className}`}
    >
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
      {children}
    </button>
  );
}
