import { describe, expect, it } from "vitest";
import {
  emptyLessonSession,
  findLessonResume,
  lessonSessionKey,
  readLessonSession,
} from "./lesson-session";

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

  it("resumes older saved work and prefers the most recently opened unfinished lesson", () => {
    const candidates = ["a0-01", "a0-02"].map((id) => ({ id, title: id, signature, total: 3 }));
    const data = new Map([[lessonSessionKey("a0-01"), JSON.stringify({ ...empty, step: 3 })]]);
    const storage = { getItem: (key: string) => data.get(key) ?? null };
    expect(findLessonResume(candidates, storage)).toMatchObject({ id: "a0-01", step: 3 });

    data.set(lessonSessionKey("a0-02"), JSON.stringify({ ...empty, updatedAt: 100 }));
    expect(findLessonResume(candidates, storage)).toMatchObject({ id: "a0-02", step: 0 });
    data.set(
      lessonSessionKey("a0-02"),
      JSON.stringify({ ...empty, signature: "obsolete", updatedAt: 200 }),
    );
    expect(findLessonResume(candidates, storage)).toMatchObject({ id: "a0-01", step: 3 });
    expect(findLessonResume(candidates.slice(1), storage)).toBeUndefined();
  });
});
