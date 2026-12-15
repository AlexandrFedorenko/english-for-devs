/**
 * Pure logic of the word trainer: guided typing, rounds of the word games,
 * grading and pack stars. No React and no database, so it is unit-tested.
 *
 * The method follows easy-vocabulary.com: see the picture, hear the word, type
 * the word, then type one sentence with it. A wrong key adds nothing, so the
 * learner always ends with the right spelling; mistakes are only counted.
 */

/** What the trainer needs to know about a word. */
export interface TrainerWord {
  id: string;
  en: string;
  uk: string;
  ipa?: string;
  example: string;
  exampleUk: string;
  note?: string;
  picture?: string;
}

/* ------------------------------- Randomness ------------------------------ */

/**
 * Small seeded generator (mulberry32). The server picks the seed, so the
 * first render on the server and in the browser shows the same order.
 */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/* ----------------------------- Guided typing ----------------------------- */

/** Letters and digits are typed; spaces and punctuation fill in by themselves. */
export function isTypable(ch: string): boolean {
  return /[\p{L}\p{N}]/u.test(ch);
}

/** Ukrainian keyboard layout left on: the most common reason nothing gets typed. */
export function isCyrillic(ch: string): boolean {
  return /[Ѐ-ӿ]/.test(ch);
}

export interface GuideState {
  readonly target: string;
  /** Index of the next character to type; everything before it is shown as typed. */
  readonly pos: number;
  readonly errors: number;
  /** Wrong keys on the current letter: after a few the letter is shown. */
  readonly wrongHere: number;
}

export type KeyResult = "ok" | "wrong" | "ignored" | "done";

function skipAuto(target: string, pos: number): number {
  let p = pos;
  while (p < target.length && !isTypable(target[p])) p++;
  return p;
}

export function startGuide(target: string): GuideState {
  return { target, pos: skipAuto(target, 0), errors: 0, wrongHere: 0 };
}

export function guideDone(state: GuideState): boolean {
  return state.pos >= state.target.length;
}

/** Same letter, ignoring case and accents ("café" can be typed as "cafe"). */
function sameLetter(a: string, b: string): boolean {
  const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  return fold(a) === fold(b);
}

/** Applies one typed character. A wrong key never moves the cursor. */
export function typeKey(state: GuideState, ch: string): { state: GuideState; result: KeyResult } {
  if (guideDone(state)) return { state, result: "done" };
  if (!isTypable(ch)) return { state, result: "ignored" };
  if (sameLetter(ch, state.target[state.pos])) {
    const pos = skipAuto(state.target, state.pos + 1);
    return { state: { ...state, pos, wrongHere: 0 }, result: "ok" };
  }
  return {
    state: { ...state, errors: state.errors + 1, wrongHere: state.wrongHere + 1 },
    result: "wrong",
  };
}

/** Types a whole chunk (several characters can arrive at once on phones). */
export function typeText(state: GuideState, text: string) {
  let next = state;
  let wrong = 0;
  let cyrillic = false;
  for (const ch of text) {
    if (isCyrillic(ch)) cyrillic = true;
    const step = typeKey(next, ch);
    next = step.state;
    if (step.result === "wrong") wrong++;
  }
  return { state: next, wrong, cyrillic };
}

/** Shows the next letter; it counts as a mistake. */
export function revealNext(state: GuideState): GuideState {
  if (guideDone(state)) return state;
  return {
    ...state,
    pos: skipAuto(state.target, state.pos + 1),
    errors: state.errors + 1,
    wrongHere: 0,
  };
}

/** Number of letters the learner has to type. */
export function typableCount(text: string): number {
  return [...text].filter(isTypable).length;
}

/* -------------------------------- Grading -------------------------------- */

/** FSRS grade for a word learned in the trainer: 3 Good, 2 Hard, 1 Again. */
export function learnGrade(errors: number): 1 | 2 | 3 {
  if (errors === 0) return 3;
  if (errors <= 2) return 2;
  return 1;
}

/**
 * Whether a game answer counts as a mistake. One wrong key in a word is a
 * mistake; a long sentence is allowed a few slips.
 */
export function isMiss(target: string, errors: number): boolean {
  const letters = typableCount(target);
  const allowed = target.trim().includes(" ") ? Math.max(1, Math.floor(letters / 12)) : 0;
  return errors > allowed;
}

/* -------------------------------- Cloze ---------------------------------- */

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Splits an example sentence around its target word, or undefined if it is not there. */
export function clozeParts(
  example: string,
  en: string,
): { before: string; word: string; after: string } | undefined {
  const re = new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(en.trim())}(?![\\p{L}\\p{N}])`, "iu");
  const match = re.exec(example);
  if (!match) return undefined;
  return {
    before: example.slice(0, match.index),
    word: match[0],
    after: example.slice(match.index + match[0].length),
  };
}

/* ------------------------------ Learn session ---------------------------- */

/**
 * New words are learned in small rounds. Each word goes through four steps,
 * from the easiest to the hardest, and the steps of different words are
 * interleaved, so a word comes back after a pause (retrieval practice works
 * when the answer is no longer on the screen):
 *
 *   see     picture, translation and the word in pale letters to copy;
 *   cloze   the word's sentence with a gap: type the word without its letters;
 *   recall  later, after another word: picture and translation, type from memory;
 *   listen  at the end of the round: only the sound, type what you hear.
 *
 * A miss in recall or listen brings that step back once more a little later.
 * The word gets its first FSRS grade after its first recall: by then the
 * learner has copied it, used it, and pulled it out of memory once.
 */
export const LEARN_ROUND_SIZE = 5;

export type LearnStepKind = "see" | "cloze" | "recall" | "listen";

export interface LearnStep {
  kind: LearnStepKind;
  wordId: string;
  /** A repeat after a miss: not graded again. */
  retry?: boolean;
}

/** Steps of one learn round, in order. */
export function buildLearnSteps(
  words: readonly TrainerWord[],
  random: () => number = Math.random,
): LearnStep[] {
  const steps: LearnStep[] = [];
  words.forEach((w, i) => {
    steps.push({ kind: "see", wordId: w.id });
    if (clozeParts(w.example, w.en) && w.example !== w.en) {
      steps.push({ kind: "cloze", wordId: w.id });
    }
    // The previous word is recalled once a new one has pushed it off the screen.
    if (i > 0) steps.push({ kind: "recall", wordId: words[i - 1].id });
  });
  if (words.length > 0) steps.push({ kind: "recall", wordId: words[words.length - 1].id });
  // Listening comes last, in a new order, so the order of the round gives nothing away.
  for (const w of shuffle(words, random)) steps.push({ kind: "listen", wordId: w.id });
  return steps;
}

/** Where a missed step comes back: a few steps later, so it is not answered from short memory. */
export const RETRY_GAP = 3;

/** The steps left after a miss on `steps[index]`, with one retry put in. */
export function withRetry(steps: readonly LearnStep[], index: number): LearnStep[] {
  const step = steps[index];
  if (!step || step.retry || (step.kind !== "recall" && step.kind !== "listen")) return [...steps];
  const at = Math.min(steps.length, index + 1 + RETRY_GAP);
  return [...steps.slice(0, at), { ...step, retry: true }, ...steps.slice(at)];
}

/** Whether `steps[index]` is the step after which the word is saved with its grade. */
export function isGradingStep(steps: readonly LearnStep[], index: number): boolean {
  const step = steps[index];
  if (!step || step.retry) return false;
  if (step.kind === "recall") return true;
  // A word with no recall step (not made by buildLearnSteps, but be safe) is graded at its last step.
  const own = steps.filter((s) => s.wordId === step.wordId && !s.retry);
  return !own.some((s) => s.kind === "recall") && own.at(-1) === step;
}

/** Stars for a finished round: 3 with no misses, 2 with at most two, 1 otherwise. */
export function roundStars(misses: number): 1 | 2 | 3 {
  if (misses === 0) return 3;
  if (misses <= 2) return 2;
  return 1;
}

/* --------------------------------- Rounds -------------------------------- */

export const ROUND_SIZE = 10;

export interface PickQuestion {
  word: TrainerWord;
  options: TrainerWord[];
}

/** "Pick the picture": each question shows one word and four meanings to choose from. */
export function buildPickRound(
  words: readonly TrainerWord[],
  random: () => number,
  size = ROUND_SIZE,
  optionCount = 4,
): PickQuestion[] {
  if (words.length < 2) return [];
  return shuffle(words, random)
    .slice(0, size)
    .map((word) => {
      // Distractors must look different from the answer: no shared picture or translation.
      const candidates = shuffle(
        words.filter(
          (w) =>
            w.id !== word.id &&
            w.uk !== word.uk &&
            (!w.picture || !word.picture || w.picture !== word.picture),
        ),
        random,
      );
      // A word with a picture gets picture options whenever the pack has enough,
      // so the question can be answered by pictures alone.
      const pictured = candidates.filter(
        (w, i) => w.picture && candidates.findIndex((c) => c.picture === w.picture) === i,
      );
      const others = (
        word.picture && pictured.length >= optionCount - 1 ? pictured : candidates
      ).slice(0, optionCount - 1);
      return { word, options: shuffle([word, ...others], random) };
    });
}

export interface MatchRound {
  left: TrainerWord[];
  right: TrainerWord[];
}

/** "Match the pairs": a few English words and their meanings in two shuffled columns. */
export function buildMatchRound(
  words: readonly TrainerWord[],
  random: () => number,
  pairs = 5,
): MatchRound {
  const picked: TrainerWord[] = [];
  for (const w of shuffle(words, random)) {
    // Two cards with the same meaning would make the pairs ambiguous.
    if (picked.some((p) => p.uk === w.uk || (p.picture && p.picture === w.picture))) continue;
    picked.push(w);
    if (picked.length === pairs) break;
  }
  return { left: shuffle(picked, random), right: shuffle(picked, random) };
}

/** Words that have a sentence containing them, for "Finish the sentence". */
export function clozeWords(words: readonly TrainerWord[]): TrainerWord[] {
  return words.filter((w) => w.example !== w.en && clozeParts(w.example, w.en));
}

/* --------------------------------- Stars --------------------------------- */

/** FSRS state numbers (ts-fsrs): 0 New, 1 Learning, 2 Review, 3 Relearning. */
export interface WordProgress {
  state: number;
  stability: number;
}

/** A word is "strong" once FSRS expects to keep it for three weeks. */
export const STRONG_STABILITY_DAYS = 21;

/**
 * Stars of a pack, like the chapters on easy-vocabulary.com:
 * 1 every word learned once, 2 every word in long-term review, 3 every word strong.
 */
export function packStars(progress: readonly (WordProgress | undefined)[]): {
  stars: 0 | 1 | 2 | 3;
  learned: number;
  total: number;
} {
  const total = progress.length;
  const learned = progress.filter((p) => p && p.state !== 0).length;
  const review = progress.filter((p) => p && p.state === 2).length;
  const strong = progress.filter(
    (p) => p && p.state === 2 && p.stability >= STRONG_STABILITY_DAYS,
  ).length;
  if (total === 0 || learned < total) return { stars: 0, learned, total };
  if (review < total) return { stars: 1, learned, total };
  if (strong < total) return { stars: 2, learned, total };
  return { stars: 3, learned, total };
}

/** Only the fields the trainer needs, so a page sends no more than that to the browser. */
export function toTrainerWord(card: TrainerWord): TrainerWord {
  const { id, en, uk, ipa, example, exampleUk, note, picture } = card;
  return {
    id,
    en,
    uk,
    example,
    exampleUk,
    ...(ipa && { ipa }),
    ...(note && { note }),
    ...(picture && { picture }),
  };
}
