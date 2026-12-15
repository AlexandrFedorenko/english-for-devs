import { describe, expect, it } from "vitest";
import {
  buildLearnSteps,
  buildMatchRound,
  isGradingStep,
  roundStars,
  withRetry,
  RETRY_GAP,
  buildPickRound,
  clozeParts,
  clozeWords,
  guideDone,
  isMiss,
  learnGrade,
  packStars,
  revealNext,
  seededRandom,
  shuffle,
  startGuide,
  toTrainerWord,
  typableCount,
  typeKey,
  typeText,
  type TrainerWord,
} from "./word-trainer";

function word(n: number, extra: Partial<TrainerWord> = {}): TrainerWord {
  return {
    id: `w-test-${n}`,
    en: `word${n}`,
    uk: `слово${n}`,
    example: `I use word${n} every day.`,
    exampleUk: `Я вживаю слово${n} щодня.`,
    picture: `/pictures/${n}.svg`,
    ...extra,
  };
}

describe("seeded randomness", () => {
  it("repeats the same order for the same seed and differs for another", () => {
    const items = Array.from({ length: 20 }, (_, i) => i);
    const a = shuffle(items, seededRandom(42));
    expect(shuffle(items, seededRandom(42))).toEqual(a);
    expect(shuffle(items, seededRandom(43))).not.toEqual(a);
    expect([...a].sort((x, y) => x - y)).toEqual(items);
  });

  it("stays within [0, 1)", () => {
    const random = seededRandom(7);
    for (let i = 0; i < 1000; i++) {
      const x = random();
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThan(1);
    }
  });
});

describe("guided typing", () => {
  it("fills spaces and punctuation by itself and ignores case", () => {
    let state = startGuide("Don't stop.");
    state = typeText(state, "DONTSTOP").state;
    expect(guideDone(state)).toBe(true);
    expect(state.errors).toBe(0);
  });

  it("never moves on a wrong key and counts it", () => {
    let state = startGuide("cat");
    const wrong = typeKey(state, "x");
    expect(wrong.result).toBe("wrong");
    expect(wrong.state.pos).toBe(0);
    expect(wrong.state.wrongHere).toBe(1);
    state = typeText(wrong.state, "cat").state;
    expect(guideDone(state)).toBe(true);
    expect(state.errors).toBe(1);
    expect(state.wrongHere).toBe(0);
  });

  it("ignores spaces and punctuation the learner types", () => {
    const { state, wrong } = typeText(startGuide("set up"), "set up");
    expect(wrong).toBe(0);
    expect(guideDone(state)).toBe(true);
  });

  it("accepts letters without accents and notices a Cyrillic layout", () => {
    expect(guideDone(typeText(startGuide("café"), "cafe").state)).toBe(true);
    const result = typeText(startGuide("cat"), "с");
    expect(result.cyrillic).toBe(true);
    expect(result.wrong).toBe(1);
  });

  it("starts after leading punctuation and finishes a text with no letters", () => {
    expect(startGuide("“Hi”").pos).toBe(1);
    expect(guideDone(startGuide("..."))).toBe(true);
  });

  it("reveals the next letter as a mistake", () => {
    const state = revealNext(startGuide("ab"));
    expect(state.pos).toBe(1);
    expect(state.errors).toBe(1);
    expect(typeKey(typeText(startGuide("a"), "a").state, "b").result).toBe("done");
  });

  it("counts letters and digits only", () => {
    expect(typableCount("It's 5 p.m.")).toBe(6);
  });
});

describe("grading", () => {
  it("maps learn mistakes to FSRS grades", () => {
    expect(learnGrade(0)).toBe(3);
    expect(learnGrade(2)).toBe(2);
    expect(learnGrade(3)).toBe(1);
  });

  it("allows no slip in a word and a few in a long sentence", () => {
    expect(isMiss("deploy", 0)).toBe(false);
    expect(isMiss("deploy", 1)).toBe(true);
    expect(isMiss("We deploy on Fridays.", 1)).toBe(false);
    const long = "We usually deploy the new version to production on Friday mornings.";
    expect(isMiss(long, Math.floor(typableCount(long) / 12))).toBe(false);
    expect(isMiss(long, Math.floor(typableCount(long) / 12) + 1)).toBe(true);
  });
});

describe("cloze", () => {
  it("finds the word as a whole word, any case", () => {
    expect(clozeParts("Deploy it, then redeploy.", "deploy")).toEqual({
      before: "",
      word: "Deploy",
      after: " it, then redeploy.",
    });
    expect(clozeParts("We redeploy daily.", "deploy")).toBeUndefined();
    expect(clozeParts("Please set up the repo.", "set up")?.word).toBe("set up");
    expect(clozeParts("Is it (a+b)?", "a+b")?.word).toBe("a+b");
  });

  it("keeps only words whose sentence contains them", () => {
    const words = [word(1), word(2, { example: "Nothing here." }), word(3, { example: "word3" })];
    words[2].en = "word3";
    expect(clozeWords(words).map((w) => w.id)).toEqual(["w-test-1"]);
  });
});

describe("rounds", () => {
  const words = Array.from({ length: 12 }, (_, i) => word(i));

  it("builds ten pick questions with four distinct options including the answer", () => {
    const round = buildPickRound(words, seededRandom(1));
    expect(round).toHaveLength(10);
    expect(new Set(round.map((q) => q.word.id)).size).toBe(10);
    for (const q of round) {
      expect(q.options).toHaveLength(4);
      expect(q.options.map((o) => o.id)).toContain(q.word.id);
      expect(new Set(q.options.map((o) => o.picture)).size).toBe(4);
    }
  });

  it("never offers a distractor with the same meaning or picture", () => {
    const twins = [
      word(1),
      word(2, { uk: "слово1" }),
      word(3, { picture: "/pictures/1.svg" }),
      word(4),
      word(5),
    ];
    for (const q of buildPickRound(twins, seededRandom(3))) {
      const others = q.options.filter((o) => o.id !== q.word.id);
      expect(others.every((o) => o.uk !== q.word.uk && o.picture !== q.word.picture)).toBe(true);
    }
    expect(buildPickRound([word(1)], seededRandom(1))).toEqual([]);
  });

  it("builds unambiguous pairs", () => {
    const twins = [...words, word(99, { uk: "слово1" })];
    const round = buildMatchRound(twins, seededRandom(5));
    expect(round.left).toHaveLength(5);
    expect(new Set(round.left.map((w) => w.uk)).size).toBe(5);
    expect([...round.right].sort((a, b) => a.id.localeCompare(b.id))).toEqual(
      [...round.left].sort((a, b) => a.id.localeCompare(b.id)),
    );
  });

  it("is the same on the server and in the browser for one seed", () => {
    expect(buildPickRound(words, seededRandom(9))).toEqual(buildPickRound(words, seededRandom(9)));
  });
});

describe("pack stars", () => {
  const review = (stability: number) => ({ state: 2, stability });

  it("gives stars as the pack grows strong", () => {
    expect(packStars([undefined, review(30)])).toEqual({ stars: 0, learned: 1, total: 2 });
    expect(packStars([{ state: 0, stability: 0 }]).learned).toBe(0);
    expect(packStars([{ state: 1, stability: 1 }, review(30)]).stars).toBe(1);
    expect(packStars([review(5), review(30)]).stars).toBe(2);
    expect(packStars([review(21), review(30)]).stars).toBe(3);
    expect(packStars([]).stars).toBe(0);
  });
});

describe("toTrainerWord", () => {
  it("keeps only the fields the trainer needs", () => {
    const card = { ...word(1), source: "w-test", secret: "x" } as TrainerWord;
    const out = toTrainerWord(card);
    expect(Object.keys(out).sort()).toEqual(
      ["en", "example", "exampleUk", "id", "picture", "uk"].sort(),
    );
  });
});

describe("pick round with some pictures missing", () => {
  it("gives picture options to a pictured word when the pack has enough", () => {
    const mixed = Array.from({ length: 12 }, (_, i) =>
      word(i, i % 2 ? { picture: undefined } : {}),
    );
    for (const q of buildPickRound(mixed, seededRandom(4))) {
      if (q.word.picture) expect(q.options.every((o) => o.picture)).toBe(true);
      expect(q.options).toHaveLength(4);
    }
  });
});

describe("learn round", () => {
  const words = [1, 2, 3].map((n) => word(n));
  const steps = buildLearnSteps(words, seededRandom(1));
  const ids = (kind: string) => steps.filter((s) => s.kind === kind).map((s) => s.wordId);

  it("takes every word through see, cloze, recall and listen", () => {
    for (const kind of ["see", "cloze", "recall", "listen"]) {
      expect([...ids(kind)].sort(), kind).toEqual(words.map((w) => w.id).sort());
    }
    for (const w of words) {
      const order = steps.filter((s) => s.wordId === w.id).map((s) => s.kind);
      expect(order).toEqual(["see", "cloze", "recall", "listen"]);
    }
  });

  it("recalls a word only after the next word has been shown", () => {
    const recall1 = steps.findIndex((s) => s.kind === "recall" && s.wordId === words[0].id);
    const see2 = steps.findIndex((s) => s.kind === "see" && s.wordId === words[1].id);
    expect(recall1).toBeGreaterThan(see2);
  });

  it("skips the cloze when the sentence does not contain the word", () => {
    const odd = word(9, { example: "Something else entirely." });
    expect(buildLearnSteps([odd]).map((s) => s.kind)).toEqual(["see", "recall", "listen"]);
  });

  it("brings a missed recall back once, a few steps later", () => {
    const i = steps.findIndex((s) => s.kind === "recall");
    const after = withRetry(steps, i);
    expect(after).toHaveLength(steps.length + 1);
    expect(after[i + 1 + RETRY_GAP]).toEqual({ ...steps[i], retry: true });
    // A retry that is missed again does not come back a third time.
    expect(withRetry(after, i + 1 + RETRY_GAP)).toHaveLength(after.length);
    // Copying steps are never repeated.
    expect(withRetry(steps, 0)).toHaveLength(steps.length);
    // Near the end the retry goes last.
    expect(withRetry(steps, steps.length - 1).at(-1)?.retry).toBe(true);
  });

  it("grades each word once, at its first recall", () => {
    const graded = steps.filter((_, i) => isGradingStep(steps, i));
    expect(graded.map((s) => s.kind)).toEqual(["recall", "recall", "recall"]);
    const i = steps.findIndex((s) => s.kind === "recall");
    const retried = withRetry(steps, i);
    expect(isGradingStep(retried, i + 1 + RETRY_GAP)).toBe(false);
  });

  it("gives stars by misses", () => {
    expect([0, 1, 2, 3, 9].map(roundStars)).toEqual([3, 2, 2, 1, 1]);
  });
});
