"use client";

import { useState } from "react";

/** Copies text (usually a ChatGPT prompt) to the clipboard. */
export function CopyButton({
  text,
  label,
  primary = false,
}: {
  text: string;
  label: string;
  primary?: boolean;
}) {
  const [status, setStatus] = useState<"copied" | "manual" | null>(null);
  return (
    <div className="max-w-full">
      <button
        type="button"
        className={primary ? "btn btn-primary" : "btn"}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setStatus("copied");
          } catch {
            setStatus("manual");
          }
        }}
      >
        {label}
      </button>
      <span role="status" className="block text-sm text-muted">
        {status === "copied" && "Скопійовано."}
        {status === "manual" && "Не вдалося скопіювати. Скопіюй текст із поля нижче."}
      </span>
      {status === "manual" && (
        <textarea
          aria-label="Промпт для ручного копіювання"
          lang="en"
          className="input mt-2 block text-sm"
          rows={5}
          value={text}
          readOnly
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
    </div>
  );
}
