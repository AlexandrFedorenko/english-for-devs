import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import { wordPacks } from "@/content";
import { getDb } from "./db";
import { getPersonalCards, savePersonalCard, setPersonalCardArchived } from "./personal-cards";
import {
  addPack,
  getMyWords,
  countMistakeWords,
  getLearnBatch,
  getMistakeWords,
  getPackProgress,
  isWordCard,
  learnWord,
  newWordsLeftToday,
  recordWordResult,
} from "./progress";
import { NEW_CARDS_PER_DAY, State } from "./srs";

vi.mock("server-only", () => ({}));

const now = new Date(2026, 0, 8, 12);
const pack = wordPacks[0];
const ids = pack.words.map((w) => w.id);

function stateOf(id: string): number | undefined {
  return getDb().prepare("SELECT state FROM card_state WHERE card_id = ?").pluck().get(id) as
    number | undefined;
}

describe("word trainer progress", () => {
  beforeEach(() => {
    vi.stubEnv("DATABASE_PATH", ":memory:");
    getDb().exec(
      "DELETE FROM personal_cards; DELETE FROM card_state; DELETE FROM review_log; DELETE FROM word_mistakes;",
    );
  });

  afterAll(() => vi.unstubAllEnvs());

  it("accepts lesson and pack words only", () => {
    expect(isWordCard(ids[0])).toBe(true);
    expect(isWordCard("nope")).toBe(false);
    expect(() => learnWord("nope", 0, now)).toThrow();
    expect(() => recordWordResult("nope", true, now)).toThrow();
  });

  it("learns a word into the deck with its first grade, once", () => {
    expect(getLearnBatch(ids, now)).toEqual(ids.slice(0, Math.min(10, NEW_CARDS_PER_DAY)));
    expect(learnWord(ids[0], 0, now)).toBe(true);
    expect(stateOf(ids[0])).not.toBe(State.New);
    expect(newWordsLeftToday(now)).toBe(NEW_CARDS_PER_DAY - 1);
    // Learning it again keeps its schedule.
    expect(learnWord(ids[0], 5, now)).toBe(false);
    expect(newWordsLeftToday(now)).toBe(NEW_CARDS_PER_DAY - 1);
    expect(getLearnBatch(ids, now)).not.toContain(ids[0]);
    expect(getPackProgress().get(pack.id)).toEqual({
      stars: 0,
      learned: 1,
      total: ids.length,
    });
  });

  it("stops at the daily limit of new cards", () => {
    for (const id of ids.slice(0, NEW_CARDS_PER_DAY)) learnWord(id, 0, now);
    expect(newWordsLeftToday(now)).toBe(0);
    expect(getLearnBatch(ids, now)).toEqual([]);
    const extra = ids[NEW_CARDS_PER_DAY];
    expect(learnWord(extra, 0, now)).toBe(false);
    expect(stateOf(extra)).toBe(State.New);
    const tomorrow = new Date(now.getTime() + 24 * 3600_000);
    expect(getLearnBatch(ids, tomorrow)).toContain(extra);
  });

  it("keeps a missed word until it is right twice in a row", () => {
    recordWordResult(ids[0], false, now);
    recordWordResult(ids[0], false, now);
    recordWordResult(ids[1], false, now);
    expect(countMistakeWords()).toBe(2);
    expect(getMistakeWords().map((c) => c.id)).toEqual([ids[0], ids[1]]);

    recordWordResult(ids[0], true, now);
    recordWordResult(ids[0], false, now);
    recordWordResult(ids[0], true, now);
    expect(countMistakeWords()).toBe(2);
    recordWordResult(ids[0], true, now);
    expect(getMistakeWords().map((c) => c.id)).toEqual([ids[1]]);

    // A right answer for a word with no mistake changes nothing.
    recordWordResult(ids[2], true, now);
    expect(countMistakeWords()).toBe(1);
  });

  it("games never touch the flashcard schedule", () => {
    recordWordResult(ids[0], false, now);
    recordWordResult(ids[0], true, now);
    expect(stateOf(ids[0])).toBeUndefined();
  });

  describe("my words", () => {
    const own = (en: string) => {
      savePersonalCard(
        { en, uk: `${en} uk`, example: `I like ${en} a lot.`, exampleUk: "", note: "" },
        undefined,
        now,
      );
      return getPersonalCards().find((c) => c.en === en)!.id;
    };

    it("puts a word the learner just added first in line to learn", () => {
      addPack(pack.id);
      const first = own("rollback");
      const second = own("hotfix");
      const { words, learnIds } = getMyWords(now);
      expect(learnIds.slice(0, 2)).toEqual([second, first]);
      // Pack words follow in pack order.
      expect(learnIds[2]).toBe(ids[0]);
      expect(learnIds).toHaveLength(Math.min(10, NEW_CARDS_PER_DAY));
      const added = words.find((w) => w.id === second);
      expect(added).toMatchObject({ en: "hotfix", source: "personal" });
      for (const id of learnIds) expect(words.some((w) => w.id === id)).toBe(true);
    });

    it("learns and records the learner's own words like course words", () => {
      const id = own("hotfix");
      expect(isWordCard(id)).toBe(true);
      expect(learnWord(id, 0, now)).toBe(true);
      expect(stateOf(id)).not.toBe(State.New);
      recordWordResult(id, false, now);
      expect(getMistakeWords().map((c) => c.en)).toEqual(["hotfix"]);
      // Studied words stay in the games, not in "learn new".
      const mine = getMyWords(now);
      expect(mine.learnIds).not.toContain(id);
      expect(mine.words.map((w) => w.id)).toContain(id);
    });

    it("leaves out archived cards and phrasebook entries", () => {
      const id = own("hotfix");
      setPersonalCardArchived(id, true);
      expect(isWordCard(id)).toBe(false);
      expect(getMyWords(now).words).toEqual([]);
      expect(isWordCard("personal:00000000-0000-0000-0000-000000000000")).toBe(false);
    });
  });
});
