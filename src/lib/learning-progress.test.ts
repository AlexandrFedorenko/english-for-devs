import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getWeeklyTask } from "@/content/weekly";
import { getDb } from "./db";
import { weekKey } from "./dates";
import {
  getSkillAssessments,
  getWeeklyChecks,
  hasWeeklyCheck,
  saveSkillAssessment,
  saveWeeklyCheck,
} from "./learning-progress";

vi.mock("server-only", () => ({}));

describe("skill recommendations and weekly results", () => {
  beforeEach(() => {
    vi.stubEnv("DATABASE_PATH", ":memory:");
    getDb().exec(
      "DELETE FROM skill_assessments; DELETE FROM weekly_checks; DELETE FROM practice_log;",
    );
  });

  afterAll(() => vi.unstubAllEnvs());

  it("keeps independent recommendations for each skill and updates a repeated check", () => {
    saveSkillAssessment({
      skill: "reading",
      assessedLevel: "b1",
      rating: "independent",
      correct: 2,
    });
    saveSkillAssessment({
      skill: "speaking",
      assessedLevel: "b1",
      rating: "supported",
      correct: null,
    });
    expect(getSkillAssessments().get("reading")?.recommendation).toBe("b1");
    expect(getSkillAssessments().get("speaking")?.recommendation).toBe("a2");
    saveSkillAssessment({
      skill: "speaking",
      assessedLevel: "a0",
      rating: "not-yet",
      correct: null,
    });
    expect(getSkillAssessments().get("speaking")?.recommendation).toBe("a0");
    expect(getSkillAssessments().size).toBe(2);
  });

  it("starts a new week at Monday midnight in Kyiv in summer and winter", () => {
    expect(weekKey(new Date("2026-11-22T21:59:00Z"))).toBe("2026-11-16");
    expect(weekKey(new Date("2026-11-22T22:00:00Z"))).toBe("2026-11-23");
    expect(weekKey(new Date("2026-07-05T21:00:00Z"))).toBe("2026-07-06");
  });

  it("saves one challenge per week and rejects a form from a different week", () => {
    const now = new Date("2026-11-23T12:00:00Z");
    const week = weekKey(now);
    const task = getWeeklyTask(week, "b1");
    expect(hasWeeklyCheck(week)).toBe(false);
    expect(saveWeeklyCheck("2026-11-16", "a0", "supported", "Old form", now)).toBe(false);
    expect(saveWeeklyCheck(week, "b1", "independent", "First result", now)).toBe(true);
    expect(saveWeeklyCheck(week, "b2", "supported", "Duplicate", now)).toBe(true);
    expect(hasWeeklyCheck(week)).toBe(true);
    expect(getWeeklyChecks()).toEqual([
      {
        week,
        level: "b1",
        title: task.title,
        skill: task.skill,
        rating: "independent",
        response: "First result",
      },
    ]);
    expect(getDb().prepare("SELECT skill FROM practice_log").pluck().all()).toEqual([task.skill]);
    expect(getWeeklyTask("2026-11-30", "b1").skill).not.toBe(task.skill);
  });
});

describe("placement start lesson", () => {
  it("makes the next lesson start from the suggested lesson", async () => {
    const { getNextLessonId, setSetting } = await import("./progress");
    setSetting("start_lesson", "b1-01");
    expect(getNextLessonId(new Map())).toBe("b1-01");
    setSetting("start_lesson", null);
    expect(getNextLessonId(new Map())).toBe("a0-00");
  });
});
