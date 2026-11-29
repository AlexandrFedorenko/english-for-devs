/**
 * Deterministic answer checking.
 *
 * Pipeline (same idea Duolingo/Busuu use for typed answers):
 *   1. normalise both sides (case, punctuation, quotes, contractions);
 *   2. exact match against the list of accepted answers  -> "correct";
 *   3. match against authored predictable mistakes        -> "wrong" + targeted reason;
 *   4. word-level typo tolerance                           -> "typo" (accepted, flagged);
 *   5. otherwise "wrong" with a word diff and the general rule.
 *
 * A typo is only forgiven when the mistyped word is NOT itself a valid form
 * (e.g. "work" instead of "works" is a grammar error, not a typo).
 */

export type Verdict = "correct" | "typo" | "wrong";

export interface DiffToken {
  word: string;
  status: "ok" | "wrong" | "missing";
}

export interface CheckResult {
  verdict: Verdict;
  /** Canonical correct answer shown to the learner. */
  expected: string;
  /** Targeted reason when a known mistake was recognised. */
  why?: string;
  /** Word-level comparison against the closest accepted answer. */
  diff?: DiffToken[];
}

const CONTRACTIONS: [RegExp, string][] = [
  [/\bcan't\b/g, "can not"],
  [/\bcannot\b/g, "can not"],
  [/\bwon't\b/g, "will not"],
  [/\bshan't\b/g, "shall not"],
  [/\bi'm\b/g, "i am"],
  [/\blet's\b/g, "let us"],
  [/\b(he|she|it|that|what|where|who|how|there|here|when)'s\b/g, "$1 is"],
  // "amn't" and "willn't" are not English, so they must not collapse into valid forms.
  [/(?<!am|will)n't\b/g, " not"],
  [/'re\b/g, " are"],
  [/'ve\b/g, " have"],
  [/'ll\b/g, " will"],
];

/** Words that may stand between an auxiliary and the main verb. */
const MID_ADVERBS = new Set(["not", "never", "already", "just", "also", "really", "probably"]);

/** Past participles that differ from the base form: after them 'd can only be "had". */
const PARTICIPLES = new Set(
  (
    "been had known seen done gone made taken written given told said found left lost broken " +
    "forgotten chosen spoken got gotten thought brought bought built sent spent kept meant met " +
    "paid sold heard felt held understood begun shown fallen eaten driven grown caught taught " +
    "woken worn won slept stood sat"
  ).split(" "),
);

/**
 * "'d" is "had" before a past participle (and in "'d better"), otherwise "would".
 * Forms identical to the base verb (put, read, run) stay ambiguous and resolve to "would",
 * so lessons list "had" explicitly for those.
 */
function expandD(s: string): string {
  return s.replace(/'d\b((?:\s+\w+){0,3})/g, (_all, tail: string) => {
    const next = tail
      .trim()
      .split(/\s+/)
      .find((w) => w && !MID_ADVERBS.has(w));
    const had =
      next !== undefined &&
      (next === "better" || PARTICIPLES.has(next) || /\w{2,}(?<!e)ed$/.test(next));
    return (had ? " had" : " would") + tail;
  });
}

/** Lowercase, unify quotes, expand contractions, drop punctuation. */
/**
 * British spellings accepted as equivalent to the American forms the course uses.
 * Covers the -our, -ise, -yse, -ll-, -re and -ence patterns plus common one-offs.
 */
const BRITISH: Record<string, string> = Object.fromEntries(
  [
    "colour color",
    "colours colors",
    "favour favor",
    "favourite favorite",
    "favourites favorites",
    "humour humor",
    "neighbour neighbor",
    "neighbours neighbors",
    "behaviour behavior",
    "rumour rumor",
    "rumours rumors",
    "labour labor",
    "honour honor",
    "programme program",
    "programmes programs",
    "travelling traveling",
    "travelled traveled",
    "cancelled canceled",
    "cancelling canceling",
    "levelled leveled",
    "labelled labeled",
    "modelling modeling",
    "licence license",
    "licences licenses",
    "metre meter",
    "metres meters",
    "centre center",
    "centres centers",
    "theatre theater",
    "defence defense",
    "catalogue catalog",
    "judgement judgment",
    "grey gray",
    "sceptical skeptical",
    "sceptic skeptic",
    "enrol enroll",
    "fulfil fulfill",
    "mum mom",
  ].map((pair) => pair.split(" ") as [string, string]),
);

const IZE_STEMS = new Set(
  (
    "real organ reorgan apolog summar priorit emphas special critic recogn optim minim maxim util " +
    "standard stabil final normal custom author categor visual memor personal initial serial " +
    "synchron character modern capital digit central local global sanit token random emphas " +
    "symbol vapor general special fantas social familiar legal penal harmon itemis"
  ).split(" "),
);

function americanize(s: string): string {
  return s.replace(/[a-z]+/g, (word) => {
    if (BRITISH[word]) return BRITISH[word];
    // realise → realize, organisation → organization: only stems known to take -ize.
    const ise = word.match(/^([a-z]{3,})is(e|es|ed|ing|ation|ations|er|ers)$/);
    if (ise && IZE_STEMS.has(ise[1])) return `${ise[1]}iz${ise[2]}`;
    const yse = word.match(/^(anal|paral|catal)ys(e|es|ed|ing)$/);
    if (yse) return `${yse[1]}yz${yse[2]}`;
    return word;
  });
}

export function normalize(input: string): string {
  let s = input
    .toLowerCase()
    .replace(/[‘’ʼ`]/g, "'")
    .replace(/[“”]/g, '"')
    .trim();
  for (const [re, to] of CONTRACTIONS) s = s.replace(re, to);
  return americanize(expandD(s))
    .replace(/[.,!?;:"()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Lowercase letters and digits only: ignores apostrophes and punctuation. */
function bare(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prevPrev: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      // transposition ("teh" -> "the") counts as one edit
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        cur[j] = Math.min(cur[j], prevPrev[j - 2] + 1);
      }
    }
    prevPrev = prev;
    prev = cur;
  }
  return prev[b.length];
}

/** Endings whose presence/absence is grammar, never a typo. */
const GRAMMAR_ENDINGS = ["s", "es", "ed", "d", "ing", "n't"];

function differsOnlyByGrammarEnding(a: string, b: string): boolean {
  const [short, long] = a.length <= b.length ? [a, b] : [b, a];
  return long.startsWith(short) && GRAMMAR_ENDINGS.includes(long.slice(short.length));
}

/**
 * Is `typed` an acceptable misspelling of `target`?
 * `lexicon` holds real word forms: typing another real word is never a typo.
 */
export function isTypo(typed: string, target: string, lexicon: ReadonlySet<string>): boolean {
  if (typed === target) return false;
  if (target.length < 5) return false;
  if (lexicon.has(typed)) return false;
  if (differsOnlyByGrammarEnding(typed, target)) return false;
  const limit = target.length >= 9 ? 2 : 1;
  return levenshtein(typed, target) <= limit;
}

function diffWords(typed: string[], target: string[]): DiffToken[] {
  // LCS-based alignment so one missing word doesn't mark the rest as wrong.
  const n = typed.length;
  const m = target.length;
  const lcs = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i][j] =
        typed[i] === target[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }
  const out: DiffToken[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (typed[i] === target[j]) {
      out.push({ word: typed[i], status: "ok" });
      i++;
      j++;
    } else if (lcs[i + 1][j] >= lcs[i][j + 1]) {
      out.push({ word: typed[i++], status: "wrong" });
    } else {
      out.push({ word: target[j++], status: "missing" });
    }
  }
  while (i < n) out.push({ word: typed[i++], status: "wrong" });
  while (j < m) out.push({ word: target[j++], status: "missing" });
  return out;
}

export interface CheckOptions {
  answers: string[];
  mistakes?: { match: string[]; why: string }[];
  lexicon?: ReadonlySet<string>;
  /** Disable typo tolerance (e.g. spelling-focused tasks). */
  strict?: boolean;
}

export function checkText(input: string, opts: CheckOptions): CheckResult {
  const expected = opts.answers[0];
  const typed = normalize(input);
  const accepted = opts.answers.map(normalize);

  if (accepted.includes(typed)) return { verdict: "correct", expected };

  for (const m of opts.mistakes ?? []) {
    if (m.match.map(normalize).includes(typed)) {
      return { verdict: "wrong", expected, why: m.why };
    }
  }

  // A missing apostrophe ("didnt", "Im") is a spelling slip, not a grammar error.
  // Authored mistakes were checked above, so pairs like its / it's stay strict.
  if (!opts.strict && opts.answers.some((ans) => bare(ans) === bare(input))) {
    return { verdict: "typo", expected };
  }

  const typedWords = typed.split(" ").filter(Boolean);
  const lexicon = opts.lexicon ?? new Set<string>();

  if (!opts.strict && typedWords.length) {
    for (const target of accepted) {
      const targetWords = target.split(" ");
      if (targetWords.length !== typedWords.length) continue;
      let typos = 0;
      const ok = targetWords.every((w, k) => {
        if (w === typedWords[k]) return true;
        if (isTypo(typedWords[k], w, lexicon)) {
          typos++;
          return true;
        }
        return false;
      });
      if (ok && typos <= Math.max(1, Math.floor(targetWords.length / 4))) {
        return { verdict: "typo", expected };
      }
    }
  }

  // Diff against the closest accepted answer.
  let best = accepted[0];
  let bestDist = Infinity;
  for (const a of accepted) {
    const d = levenshtein(typed, a);
    if (d < bestDist) {
      bestDist = d;
      best = a;
    }
  }
  return {
    verdict: "wrong",
    expected,
    diff: typedWords.length ? diffWords(typedWords, best.split(" ")) : undefined,
  };
}

/** Deterministic shuffle so server and client render the same tile order. */
export function seededShuffle<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rand = () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  // Never show the tiles already in the right order.
  if (out.length > 1 && out.every((x, i) => x === items[i])) out.reverse();
  return out;
}
