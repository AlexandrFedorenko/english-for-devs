import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { cards, wordPacks } from "@/content";
import { toTrainerWord } from "@/lib/word-trainer";
import { WordTrainer, type TrainerMode } from "./WordTrainer";

vi.mock("@/app/actions", () => ({
  learnTrainerWord: vi.fn(async () => ({ ok: true, data: true })),
  recordTrainerAnswer: vi.fn(async () => ({ ok: true, data: undefined })),
}));

const pack = wordPacks[0];
const words = pack.words.map((w) => toTrainerWord(cards.get(w.id)!));

function render(mode: TrainerMode, list = words) {
  return renderToString(
    createElement(WordTrainer, {
      words: list,
      learnIds: list.slice(0, 3).map((w) => w.id),
      newLeft: 10,
      seed: 12345,
      modes: [mode],
    }),
  );
}

describe("word trainer (server render)", () => {
  it.each(["learn", "pick", "match", "recall", "sentence", "dictation"] as const)(
    "renders %s and is the same for the same seed",
    (mode) => {
      const html = render(mode);
      expect(html).toContain('aria-pressed="true"');
      expect(render(mode)).toBe(html);
    },
  );

  it("shows the English word and picture options in pick", () => {
    const html = render("pick");
    expect(words.some((w) => html.includes(`>${w.en}<`))).toBe(true);
  });

  it("hides games that need more words", () => {
    const html = render("pick", words.slice(0, 2));
    expect(html).not.toContain("Обери значення");
  });
});
