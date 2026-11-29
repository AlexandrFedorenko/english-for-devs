import type { ReactNode } from "react";
import type { Block } from "@/content/types";
import { SaveCardButton } from "./SaveCardButton";
import { SpeakButton } from "./Speak";

/** Minimal inline markup used in lesson texts: **bold** and ~~wrong form~~. */
export function Rich({ text }: { text: string }): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|~~[^~]+~~)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("~~")) {
      return (
        <s key={i} className="text-bad decoration-bad">
          {part.slice(2, -2)}
        </s>
      );
    }
    return part;
  });
}

export function Blocks({
  blocks,
  audioExamples = false,
}: {
  blocks: Block[];
  audioExamples?: boolean;
}) {
  return (
    <div className="space-y-4">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h":
            return (
              <h3 key={i} className="pt-3 text-lg font-semibold">
                {b.text}
              </h3>
            );
          case "p":
            return (
              <p key={i}>
                <Rich text={b.text} />
              </p>
            );
          case "tip":
          case "warn":
            return (
              <div
                key={i}
                className={`rounded-lg border-l-4 px-4 py-3 ${
                  b.type === "tip" ? "border-accent bg-accent-soft" : "border-warn bg-warn-soft"
                }`}
              >
                <div className="eyebrow mb-1 text-ink">{b.type === "tip" ? "Порада" : "Увага"}</div>
                <Rich text={b.text} />
              </div>
            );
          case "rule":
            return (
              <div key={i} className="rounded-lg border border-accent px-4 py-3">
                <div className="eyebrow mb-1 text-accent">Запам&apos;ятай просте правило</div>
                <p className="text-lg font-medium">
                  <Rich text={b.text} />
                </p>
              </div>
            );
          case "trap":
            return (
              <div key={i} className="rounded-lg border-l-4 border-bad bg-bad-soft px-4 py-3">
                <div className="eyebrow mb-1 text-ink">Пастка для україномовних</div>
                <Rich text={b.text} />
              </div>
            );
          case "variant":
            return (
              <div key={i} className="rounded-lg border-l-4 border-line bg-surface px-4 py-3">
                <div className="eyebrow mb-1 text-ink">Американська й британська</div>
                <Rich text={b.text} />
              </div>
            );
          case "falseFriend":
            return (
              <div key={i} className="rounded-lg border-l-4 border-warn bg-warn-soft px-4 py-3">
                <div className="eyebrow mb-2 text-ink">Хибні друзі перекладача</div>
                <ul className="space-y-1">
                  {b.items.map((item) => (
                    <li key={item.en}>
                      <strong lang="en" className="en">
                        {item.en}
                      </strong>{" "}
                      — {item.means}, а не «{item.not}»
                    </li>
                  ))}
                </ul>
              </div>
            );
          case "examples":
            return (
              <ul key={i} className="space-y-2 border-l-2 border-line pl-4">
                {b.items.map((ex) => (
                  <li key={ex.en} className="flex items-start gap-3">
                    <div className="min-w-0 flex-1">
                      <div lang="en" data-uk={ex.uk} className="en text-lg">
                        {ex.en}
                      </div>
                      <div className="text-sm text-muted">{ex.uk}</div>
                    </div>
                    <span className="flex gap-1">
                      {audioExamples && (
                        <SpeakButton text={ex.en} label={`Прослухати приклад: ${ex.en}`} />
                      )}
                      <SaveCardButton en={ex.en} uk={ex.uk} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-lg border border-line">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-accent-soft">
                      {b.head.map((h, k) => (
                        <th key={k} className="px-3 py-2 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, r) => (
                      <tr key={r} className="border-t border-line align-top">
                        {row.map((cell, c) => (
                          <td key={c} className="px-3 py-2">
                            <Rich text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
