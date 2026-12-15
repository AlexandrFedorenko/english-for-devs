import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { cards, lessons, wordPacks } from "@/content";
import { checkPng } from "./fluent";
import { fluentKeyFor, pictureFor, pictureForAny, pictureKey, pictureMap } from ".";

const dir = join(process.cwd(), "public", "pictures");

describe("word pictures", () => {
  it("have a downloaded PNG for every emoji", () => {
    for (const [en, emoji] of Object.entries(pictureMap)) {
      const file = join(dir, `${pictureKey(emoji)}.png`);
      expect(existsSync(file), `${en} ${emoji}: run npm run pictures:fetch`).toBe(true);
      expect(() => checkPng(readFileSync(file)), en).not.toThrow();
    }
  });

  it("ship no file that no word uses", () => {
    const used = new Set(Object.values(pictureMap).map((e) => `${pictureKey(e)}.png`));
    const files = readdirSync(dir).filter((f) => f !== "LICENSE.txt");
    expect(files.filter((f) => !used.has(f))).toEqual([]);
    expect(existsSync(join(dir, "LICENSE.txt"))).toBe(true);
  });

  it("are keyed by words that exist, in lowercase", () => {
    const words = new Set([...cards.values()].map((c) => c.en.toLowerCase()));
    for (const key of Object.keys(pictureMap)) {
      expect(key, key).toBe(key.toLowerCase());
      expect(words.has(key), `no card for "${key}"`).toBe(true);
    }
  });

  it("never show one picture for two words of the same pack or lesson", () => {
    const groups = [
      ...wordPacks.map((p) => [p.id, p.words] as const),
      ...[...lessons].map(([id, l]) => [id, l.cards] as const),
    ];
    for (const [id, list] of groups) {
      const seen = new Map<string, string>();
      for (const card of list) {
        const picture = pictureFor(card.en);
        if (!picture) continue;
        expect(seen.get(picture), `${id}: ${card.en} and ${seen.get(picture)}`).toBeUndefined();
        seen.set(picture, card.en);
      }
    }
  });

  it("are attached to deck cards", () => {
    const withPicture = [...cards.values()].filter((c) => c.picture);
    expect(withPicture.length).toBeGreaterThan(300);
    for (const c of withPicture) expect(c.picture).toBe(pictureFor(c.en));
  });

  it("find a picture for a learner's own word by its emoji name", () => {
    expect(fluentKeyFor("bread")).toBe("1f35e");
    expect(fluentKeyFor("an umbrella")).toBe(fluentKeyFor("umbrella"));
    expect(fluentKeyFor("refactoring")).toBeUndefined();
    expect(pictureForAny("pizza")).toMatch(/^\/api\/picture\/[0-9a-f-]+$/);
    // Course words keep the course's own, hand-picked picture.
    expect(pictureForAny("go")).toBe(pictureFor("go"));
  });

  it("accept only real PNG files", () => {
    expect(() => checkPng(new TextEncoder().encode("<svg onload=alert(1)>"))).toThrow();
    expect(() => checkPng(new Uint8Array(300 * 1024))).toThrow();
  });
});
