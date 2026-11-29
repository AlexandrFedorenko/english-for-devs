import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getDb } from "./db";
import { getMistakeQueue, recordAttempt, recordMistakeReview } from "./progress";

vi.mock("server-only", () => ({}));

const day = (offset: number) => new Date(2026, 0, 1 + offset, 12);

function wrong(exercise = "e1") {
  recordAttempt("a0-01", exercise, "wrong", "incorrect answer");
  return Number(getDb().prepare("SELECT MAX(id) FROM attempts").pluck().get());
}

describe("mistake review", () => {
  beforeEach(() => {
    vi.stubEnv("DATABASE_PATH", ":memory:");
    getDb().exec("DELETE FROM mistake_reviews; DELETE FROM attempts; DELETE FROM activity;");
  });

  afterAll(() => vi.unstubAllEnvs());

  it("uses existing mistakes even after a lesson retry succeeds, with one entry per exercise", () => {
    const superseded = wrong();
    const newest = wrong();
    wrong("e12");
    wrong("deleted-exercise");
    recordAttempt("a0-01", "e1", "correct", "am");
    recordMistakeReview(superseded, true, day(0));
    expect(getMistakeQueue(day(0))).toMatchObject([
      { attemptId: newest, exercise: { id: "e1" }, alternate: false },
    ]);
  });

  it("rotates similar exercises and schedules on the 1, 3 and 7 day intervals", () => {
    const id = wrong();
    recordMistakeReview(id, true, day(0));
    recordMistakeReview(id, true, day(0));
    expect(getMistakeQueue(day(0))).toEqual([]);
    expect(getMistakeQueue(day(1))).toMatchObject([{ exercise: { id: "e2" }, alternate: true }]);
    recordMistakeReview(id, true, day(1));
    expect(getMistakeQueue(day(3))).toEqual([]);
    expect(getMistakeQueue(day(4))).toMatchObject([{ exercise: { id: "e3" } }]);
    recordMistakeReview(id, true, day(4));
    expect(getMistakeQueue(day(10))).toEqual([]);
    expect(getMistakeQueue(day(11))).toHaveLength(1);
    recordMistakeReview(id, true, day(11));
    expect(getMistakeQueue(day(30))).toEqual([]);
  });

  it("returns a wrong review to the original item and reopens it for new mistakes", () => {
    const id = wrong();
    recordMistakeReview(id, true, day(0));
    recordMistakeReview(id, false, day(1));
    expect(getMistakeQueue(day(1))).toEqual([]);
    expect(getMistakeQueue(day(2))).toMatchObject([{ exercise: { id: "e1" }, alternate: false }]);
    const newest = wrong();
    expect(getMistakeQueue(day(1))).toMatchObject([{ attemptId: newest }]);
  });
});
