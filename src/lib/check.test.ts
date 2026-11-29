import { describe, expect, it } from "vitest";
import { checkText, isTypo, levenshtein, normalize, seededShuffle } from "./check";

const lexicon = new Set(["work", "works", "is", "are", "their", "there", "form", "from"]);

describe("normalize", () => {
  it("ignores case, punctuation and extra spaces", () => {
    expect(normalize("  Hello,   World! ")).toBe("hello world");
  });
  it("treats contractions and full forms as equal", () => {
    expect(normalize("I'm not sure")).toBe(normalize("I am not sure"));
    expect(normalize("It isn't ready")).toBe(normalize("It is not ready"));
    expect(normalize("They’re late")).toBe(normalize("They are late"));
    expect(normalize("I can't")).toBe(normalize("I cannot"));
  });
  it("keeps possessive 's on names", () => {
    expect(normalize("Olena's laptop")).toBe("olena's laptop");
  });
});

describe("normalize: 'd", () => {
  it('is "had" before a past participle and "would" before a base verb', () => {
    expect(normalize("If I'd known, I'd have called")).toBe("if i had known i would have called");
    expect(normalize("I'd already tested it")).toBe("i had already tested it");
    expect(normalize("You'd better check")).toBe("you had better check");
    expect(normalize("I'd need a day")).toBe("i would need a day");
    expect(normalize("I'd like to")).toBe("i would like to");
  });
  it('does not let "would" pass for a past perfect', () => {
    const r = checkText("would asked", { answers: ["had asked", "'d asked"] });
    expect(r.verdict).toBe("wrong");
  });
});

describe("levenshtein", () => {
  it("counts edits and treats a swap as one", () => {
    expect(levenshtein("kitten", "sitting")).toBe(3);
    expect(levenshtein("teh", "the")).toBe(1);
    expect(levenshtein("same", "same")).toBe(0);
  });
});

describe("isTypo", () => {
  it("forgives a slip in a long word", () => {
    expect(isTypo("developper", "developer", lexicon)).toBe(true);
    expect(isTypo("keybord", "keyboard", lexicon)).toBe(true);
  });
  it("never forgives a grammar ending", () => {
    expect(isTypo("work", "works", lexicon)).toBe(false);
    expect(isTypo("designer", "designers", lexicon)).toBe(false);
  });
  it("never forgives another real word", () => {
    expect(isTypo("there", "their", lexicon)).toBe(false);
  });
  it("is strict with short words", () => {
    expect(isTypo("ar", "are", lexicon)).toBe(false);
  });
});

describe("checkText", () => {
  const opts = {
    answers: ["I am a developer", "I'm a developer"],
    mistakes: [{ match: ["I am developer"], why: "article" }],
    lexicon,
  };
  it("accepts any listed answer regardless of case and punctuation", () => {
    expect(checkText("i'm a developer.", opts).verdict).toBe("correct");
    expect(checkText("I AM A DEVELOPER", opts).verdict).toBe("correct");
  });
  it("returns the targeted reason for a known mistake", () => {
    const r = checkText("I am developer", opts);
    expect(r.verdict).toBe("wrong");
    expect(r.why).toBe("article");
  });
  it("accepts a typo but flags it", () => {
    expect(checkText("I am a develper", opts).verdict).toBe("typo");
  });
  it("marks missing and wrong words in the diff", () => {
    const r = checkText("I is developer", opts);
    expect(r.verdict).toBe("wrong");
    expect(r.diff).toEqual([
      { word: "i", status: "ok" },
      { word: "is", status: "wrong" },
      { word: "am", status: "missing" },
      { word: "a", status: "missing" },
      { word: "developer", status: "ok" },
    ]);
  });
  it("does not accept a wrong verb form as a typo", () => {
    expect(checkText("She work", { answers: ["She works"], lexicon }).verdict).toBe("wrong");
  });
  it("treats a missing apostrophe as a typo", () => {
    expect(
      checkText("sorry i didnt catch that", { answers: ["Sorry, I didn't catch that."] }).verdict,
    ).toBe("typo");
    expect(checkText("Im a developer", opts).verdict).toBe("typo");
  });
  it("keeps apostrophe pairs strict when the mistake is authored", () => {
    const r = checkText("it's", { answers: ["its"], mistakes: [{ match: ["it's"], why: "x" }] });
    expect(r.verdict).toBe("wrong");
  });
  it("can be strict", () => {
    expect(checkText("develper", { answers: ["developer"], strict: true }).verdict).toBe("wrong");
  });
});

describe("seededShuffle", () => {
  it("is stable for the same seed and keeps all items", () => {
    const items = ["She", "is", "a", "project", "manager"];
    const a = seededShuffle(items, "x");
    expect(a).toEqual(seededShuffle(items, "x"));
    expect([...a].sort()).toEqual([...items].sort());
    expect(a).not.toEqual(items);
  });
});

describe("British spelling", () => {
  it("is accepted as equivalent to American", async () => {
    const { normalize } = await import("./check");
    expect(normalize("What colour is the logo?")).toBe(normalize("What color is the logo?"));
    expect(normalize("I realised it")).toBe(normalize("I realized it"));
    expect(normalize("an organisation")).toBe(normalize("an organization"));
    expect(normalize("We analysed the logs")).toBe(normalize("We analyzed the logs"));
    expect(normalize("She loves travelling")).toBe(normalize("She loves traveling"));
    expect(normalize("rise")).toBe("rise");
    expect(normalize("advertise")).toBe("advertise");
    expect(normalize("exercise")).toBe("exercise");
    expect(normalize("promise")).toBe("promise");
  });
});
