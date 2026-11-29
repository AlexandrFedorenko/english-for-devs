import { describe, expect, it } from "vitest";
import { emptyLessonSession, readLessonSession } from "./lesson-session";

describe("unfinished lesson", () => {
  const signature = "working-lesson";
  const empty = emptyLessonSession(signature);

  it("restores the current step, completed work and the active draft", () => {
    const saved = { ...empty, step: 1, position: 2, firstTry: [false, true], draft: "Hello!" };
    expect(readLessonSession(JSON.stringify(saved), signature, 3)).toEqual(saved);
  });

  it("restores a completed retry without changing the first-try result", () => {
    const saved = { ...empty, step: 2, position: 4, firstTry: [false, true, true] };
    expect(readLessonSession(JSON.stringify(saved), signature, 3)).toEqual(saved);
  });

  it("ignores obsolete, malformed or internally inconsistent data", () => {
    for (const raw of [
      "{",
      JSON.stringify({ ...empty, signature: "old-lesson" }),
      JSON.stringify({ ...empty, step: 8 }),
      JSON.stringify({ ...empty, position: 3, firstTry: [true] }),
      JSON.stringify({ ...empty, position: 4, firstTry: [true, true, true] }),
    ]) {
      expect(readLessonSession(raw, signature, 3)).toEqual(empty);
    }
  });
});
