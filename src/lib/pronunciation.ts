import { normalize } from "./check";

export interface WordMark {
  word: string;
  heard: boolean;
}

const NUMBERS =
  "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(
    " ",
  );

/** Whisper writes digits and joins or hyphenates words differently: compare in one form. */
const words = (text: string) =>
  normalize(text.replace(/-/g, ""))
    .split(" ")
    .filter(Boolean)
    .map((w) => (/^\d+$/.test(w) && Number(w) <= 20 ? NUMBERS[Number(w)] : w));

/**
 * Marks which words of the target phrase appear, in order, in what the
 * recognizer heard (longest common subsequence over normalized words).
 */
export function compareSpeech(target: string, heard: string): { marks: WordMark[]; score: number } {
  const a = words(target);
  const b = words(heard);
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const marks: WordMark[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length) {
    if (j < b.length && a[i] === b[j]) {
      marks.push({ word: a[i], heard: true });
      i++;
      j++;
    } else if (j < b.length && dp[i][j + 1] >= dp[i + 1][j]) {
      j++;
    } else {
      marks.push({ word: a[i], heard: false });
      i++;
    }
  }
  const heardCount = marks.filter((m) => m.heard).length;
  return { marks, score: a.length ? Math.round((heardCount / a.length) * 100) : 0 };
}
