import { describe, expect, it } from "vitest";
import { speakable } from "./text";

describe("speakable", () => {
  it("ends a lone word or phrase with a full stop, for a falling tone", () => {
    expect(speakable("car")).toBe("car.");
    expect(speakable(" check in ")).toBe("check in.");
  });

  it("keeps text that already ends a sentence", () => {
    for (const text of ["I drive a car.", "Are you ready?", "Look!", 'He said "yes."', "Wait…"]) {
      expect(speakable(text)).toBe(text);
    }
  });
});
