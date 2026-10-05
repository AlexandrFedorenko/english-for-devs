import { describe, expect, it } from "vitest";
import { streak } from "./dates";
import { deserialize, formatInterval, newCard, Rating, review, serialize, State } from "./srs";

describe("srs", () => {
  const now = new Date("2026-10-05T09:00:00Z");

  it("schedules a remembered card further than a forgotten one", () => {
    const good = review(newCard(now), Rating.Good, now);
    const again = review(newCard(now), Rating.Again, now);
    expect(good.due.getTime()).toBeGreaterThan(again.due.getTime());
    expect(again.state).toBe(State.Learning);
  });

  it("grows intervals with repeated success", () => {
    let card = review(newCard(now), Rating.Easy, now);
    const first = card.scheduled_days;
    card = review(card, Rating.Good, card.due);
    expect(card.state).toBe(State.Review);
    expect(card.scheduled_days).toBeGreaterThan(first);
  });

  it("survives a round trip through storage", () => {
    const card = review(newCard(now), Rating.Good, now);
    const back = deserialize(serialize(card));
    expect(back.due.getTime()).toBe(card.due.getTime());
    expect(back.stability).toBe(card.stability);
  });

  it("formats intervals in Ukrainian", () => {
    expect(formatInterval(60_000)).toBe("1 хв");
    expect(formatInterval(3 * 3600_000)).toBe("3 год");
    expect(formatInterval(4 * 86400_000)).toBe("4 дн");
  });
});

describe("streak", () => {
  const today = new Date(2026, 9, 5, 12);
  it("counts consecutive days ending today", () => {
    expect(streak(["2026-10-05", "2026-10-04", "2026-10-03", "2026-10-01"], today)).toBe(3);
  });
  it("is not broken until a full day is missed", () => {
    expect(streak(["2026-10-04", "2026-10-03"], today)).toBe(2);
    expect(streak(["2026-10-03"], today)).toBe(0);
  });
});
