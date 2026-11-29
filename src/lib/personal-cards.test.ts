import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getDb } from "./db";
import { exampleMatches } from "./personal-card-text";
import {
  getPersonalCards,
  PersonalCardFields,
  savePersonalCard,
  setPersonalCardArchived,
} from "./personal-cards";
import { getDeck, getReviewQueue, rateCard } from "./progress";
import { Rating, State } from "./srs";

vi.mock("server-only", () => ({}));

const now = new Date(2026, 0, 8, 12);
const draft = {
  en: "run into an issue",
  uk: "зіткнутися з проблемою",
  example: "We might run into an issue during the rollout.",
  exampleUk: "",
  note: "",
};

describe("personal cards", () => {
  beforeEach(() => {
    vi.stubEnv("DATABASE_PATH", ":memory:");
    getDb().exec("DELETE FROM personal_cards; DELETE FROM card_state; DELETE FROM review_log;");
  });

  afterAll(() => vi.unstubAllEnvs());

  it("locates whole targets, preserves example offsets and rejects ambiguous examples", () => {
    const text = "Open settings, then SET the limit.";
    const [match] = exampleMatches(text, "set");
    expect(text.slice(match.index, match.index + match.length)).toBe("SET");
    expect(exampleMatches("We’ll call back.", "we'll")).toHaveLength(1);
    expect(exampleMatches("They use C++.", "C++")).toHaveLength(1);
    expect(exampleMatches("Really really really", "really really")).toHaveLength(2);
    expect(PersonalCardFields.safeParse({ ...draft, example: "It is working now." }).success).toBe(
      false,
    );
  });

  it("reuses FSRS and archives a card without losing its due date", () => {
    expect(savePersonalCard(draft, undefined, now)).toBe("saved");
    const [item] = getReviewQueue(now);
    expect(item.card).toMatchObject({ en: draft.en, source: "personal" });
    expect(rateCard(item.id, Rating.Easy, now, item)).toBe(true);
    expect(rateCard(item.id, Rating.Easy, now, item)).toBe(false);
    const original = getDeck()[0];
    expect(original.state).toBe(State.Review);
    setPersonalCardArchived(item.id, true);
    expect(getDeck()).toEqual([]);
    expect(getReviewQueue(new Date(2027, 0, 8))).toEqual([]);
    setPersonalCardArchived(item.id, false);
    expect(getDeck()[0].due).toBe(original.due);
  });

  it("deduplicates text and preserves or resets the schedule depending on the edit", () => {
    expect(savePersonalCard(draft, undefined, now)).toBe("saved");
    expect(savePersonalCard({ ...draft, en: " RUN INTO AN ISSUE " }, undefined, now)).toBe(
      "duplicate",
    );
    const [item] = getReviewQueue(now);
    rateCard(item.id, Rating.Easy, now, item);
    const original = getDeck()[0];
    const [version] = getPersonalCards();
    expect(savePersonalCard({ ...draft, note: "From our deployment retro" }, version, now)).toBe(
      "saved",
    );
    expect(getDeck()[0].due).toBe(original.due);
    expect(savePersonalCard(draft, version, now)).toBe("changed");
    const [latest] = getPersonalCards();
    expect(savePersonalCard({ ...draft, uk: "натрапити на проблему" }, latest, now)).toBe("saved");
    expect(getDeck()[0]).toMatchObject({ id: item.id, state: State.New });
  });

  it("fills the ten-card limit with active cards even when earlier ones are archived", () => {
    for (let index = 0; index < 12; index++) {
      savePersonalCard({ ...draft, uk: `Сенс ${index}` }, undefined, now);
    }
    const oldest = getPersonalCards().at(-1)!;
    setPersonalCardArchived(oldest.id, true);
    const queue = getReviewQueue(now);
    expect(queue).toHaveLength(10);
    expect(queue.map((item) => item.id)).not.toContain(oldest.id);
    expect(queue.at(-1)?.card.uk).toBe("Сенс 10");
  });
});
