import { describe, expect, it } from "vitest";
import { compareSpeech } from "./pronunciation";

describe("compareSpeech", () => {
  it("marks every word heard for a perfect match, ignoring case and punctuation", () => {
    const r = compareSpeech("I'm fixing the login bug.", "i am fixing the login bug");
    expect(r.score).toBe(100);
  });
  it("treats hyphens and small numbers like Whisper writes them", () => {
    expect(
      compareSpeech("I'm fixing the login bug at ten.", "I'm fixing the log-in bug at 10.").score,
    ).toBe(100);
  });
  it("marks missing and misheard words", () => {
    const r = compareSpeech("I think it works", "I sink it works");
    expect(r.marks.map((m) => m.heard)).toEqual([true, false, true, true]);
    expect(r.score).toBe(75);
  });
});
