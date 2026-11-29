import { describe, expect, it } from "vitest";
import { readingLines } from "./lesson-reading";

describe("lesson read-aloud segmentation", () => {
  it("keeps dialogue turns in order, including lines without final punctuation", () => {
    const lines = readingLines("Marta: Hi! Are you ready?\n\nAlex: Yes, I am.\nThanks,\nAlex");
    expect(lines.map((line) => line.map(({ text }) => text))).toEqual([
      ["Marta: Hi!", "Are you ready?"],
      ["Alex: Yes, I am."],
      ["Thanks,"],
      ["Alex"],
    ]);
    expect(lines.flat().map(({ index }) => index)).toEqual([0, 1, 2, 3, 4]);
  });

  it("keeps English honorifics and time abbreviations in their sentence", () => {
    const lines = readingLines("Meet Dr. Smith. The call is at 4 p.m. He joins online.");
    expect(lines.flat().map(({ text }) => text)).toEqual([
      "Meet Dr. Smith.",
      "The call is at 4 p.m.",
      "He joins online.",
    ]);
  });
});
