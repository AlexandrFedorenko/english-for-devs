/**
 * Text → phonemes for the Kokoro voice model.
 *
 * Ported from kokoro-js (Apache-2.0, https://github.com/hexgrad/kokoro), trimmed to
 * English: normalisation of numbers, money and abbreviations, eSpeak NG
 * phonemisation via `phonemizer`, and Kokoro's post-processing of the phonemes.
 */
import { phonemize as espeak } from "phonemizer";

function splitNum(match: string): string {
  if (match.includes(".")) return match;
  if (match.includes(":")) {
    const [h, m] = match.split(":").map(Number);
    if (m === 0) return `${h} o'clock`;
    if (m < 10) return `${h} oh ${m}`;
    return `${h} ${m}`;
  }
  const year = parseInt(match.slice(0, 4), 10);
  if (year < 1100 || year % 1000 < 10) return match;
  const left = match.slice(0, 2);
  const right = parseInt(match.slice(2, 4), 10);
  const suffix = match.endsWith("s") ? "s" : "";
  if (year % 1000 >= 100 && year % 1000 <= 999) {
    if (right === 0) return `${left} hundred${suffix}`;
    if (right < 10) return `${left} oh ${right}${suffix}`;
  }
  return `${left} ${right}${suffix}`;
}

function flipMoney(match: string): string {
  const bill = match[0] === "$" ? "dollar" : "pound";
  if (isNaN(Number(match.slice(1)))) return `${match.slice(1)} ${bill}s`;
  if (!match.includes(".")) {
    const plural = match.slice(1) === "1" ? "" : "s";
    return `${match.slice(1)} ${bill}${plural}`;
  }
  const [whole, fraction] = match.slice(1).split(".");
  const coins = parseInt(fraction.padEnd(2, "0"), 10);
  const coin =
    match[0] === "$" ? (coins === 1 ? "cent" : "cents") : coins === 1 ? "penny" : "pence";
  return `${whole} ${bill}${whole === "1" ? "" : "s"} and ${coins} ${coin}`;
}

function pointNum(match: string): string {
  const [a, b] = match.split(".");
  return `${a} point ${b.split("").join(" ")}`;
}

function normalize(text: string): string {
  return text
    .replace(/[‘’]/g, "'")
    .replace(/«/g, "“")
    .replace(/»/g, "”")
    .replace(/[“”]/g, '"')
    .replace(/\(/g, "«")
    .replace(/\)/g, "»")
    .replace(/[^\S \n]/g, " ")
    .replace(/ {2,}/g, " ")
    .replace(/(?<=\n) +(?=\n)/g, "")
    .replace(/\bD[Rr]\.(?= [A-Z])/g, "Doctor")
    .replace(/\b(?:Mr\.|MR\.(?= [A-Z]))/g, "Mister")
    .replace(/\b(?:Ms\.|MS\.(?= [A-Z]))/g, "Miss")
    .replace(/\b(?:Mrs\.|MRS\.(?= [A-Z]))/g, "Mrs")
    .replace(/\betc\.(?! [A-Z])/gi, "etc")
    .replace(/\b(y)eah?\b/gi, "$1e'a")
    .replace(/\d*\.\d+|\b\d{4}s?\b|(?<!:)\b(?:[1-9]|1[0-2]):[0-5]\d\b(?!:)/g, splitNum)
    .replace(/(?<=\d),(?=\d)/g, "")
    .replace(
      /[$£]\d+(?:\.\d+)?(?: hundred| thousand| (?:[bm]|tr)illion)*\b|[$£]\d+\.\d\d?\b/gi,
      flipMoney,
    )
    .replace(/\d*\.\d+/g, pointNum)
    .replace(/(?<=\d)-(?=\d)/g, " to ")
    .replace(/(?<=\d)S/g, " S")
    .replace(/(?<=[BCDFGHJ-NP-TV-Z])'?s\b/g, "'S")
    .replace(/(?<=X')S\b/g, "s")
    .replace(/(?:[A-Za-z]\.){2,} [a-z]/g, (m) => m.replace(/\./g, "-"))
    .replace(/(?<=[A-Z])\.(?=[A-Z])/gi, "-")
    .trim();
}

/**
 * A word or a heading said on its own gets a full stop. Without one Kokoro
 * reads it as an unfinished phrase: the pitch hangs up and the last sound is
 * dragged out or clipped. With it the word ends with the falling tone of a
 * dictionary recording.
 */
export function speakable(text: string): string {
  const trimmed = text.trim();
  return /[.!?…;:]["'”’»)]*$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

const PUNCTUATION = ';:,.!?¡¿—…"«»“”(){}[]';
const PUNCTUATION_RUN = new RegExp(
  `(\\s*[${PUNCTUATION.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}]+\\s*)+`,
  "g",
);

/** `british` selects the en-GB phoneme set used by the bf_/bm_ voices. */
export async function phonemize(text: string, british: boolean): Promise<string> {
  const normalized = normalize(text);
  const parts: { punct: boolean; text: string }[] = [];
  let last = 0;
  for (const match of normalized.matchAll(PUNCTUATION_RUN)) {
    if (last < match.index) parts.push({ punct: false, text: normalized.slice(last, match.index) });
    if (match[0].length) parts.push({ punct: true, text: match[0] });
    last = match.index + match[0].length;
  }
  if (last < normalized.length) parts.push({ punct: false, text: normalized.slice(last) });

  const language = british ? "en" : "en-us";
  const phonemes = (
    await Promise.all(
      parts.map(async (part) =>
        part.punct ? part.text : (await espeak(part.text, language)).join(" "),
      ),
    )
  ).join("");

  let result = phonemes
    .replace(/ʲ/g, "j")
    .replace(/r/g, "ɹ")
    .replace(/x/g, "k")
    .replace(/ɬ/g, "l")
    .replace(/(?<=[a-zɹː])(?=hˈʌndɹɪd)/g, " ")
    .replace(/ z(?=[;:,.!?¡¿—…"«»“” ]|$)/g, "z");
  if (!british) result = result.replace(/(?<=nˈaɪn)ti(?!ː)/g, "di");
  return result.trim();
}
