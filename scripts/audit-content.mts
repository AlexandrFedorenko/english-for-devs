/**
 * Content audit: text-level checks the schema tests cannot express.
 *
 *   npm run -s content:audit                     # findings as JSON on stdout
 *   npm run -s content:audit -- --links         # also check every listening link
 *
 * Findings are leads for a human reviewer, not test failures: some of them
 * are deliberate (a Russian word quoted as a trap, a British spelling shown
 * as a variant).
 */
import { readFileSync } from "node:fs";
import * as content from "@/content";
import { pictureFor } from "@/content/pictures";

type Finding = { check: string; path: string; text: string; detail?: string };
const findings: Finding[] = [];
const add = (check: string, path: string, text: string, detail?: string) =>
  findings.push({ check, path, text: text.length > 160 ? text.slice(0, 157) + "…" : text, detail });

/* ------------------------------ collect ------------------------------ */

type Str = { path: string; key: string; text: string };
const strings: Str[] = [];
const seen = new WeakSet<object>();
function walk(value: unknown, path: string, key: string) {
  if (typeof value === "string") return void strings.push({ path, key, text: value });
  if (!value || typeof value !== "object" || seen.has(value)) return;
  seen.add(value);
  if (value instanceof Map) {
    for (const [k, v] of value) walk(v, `${path}/${String(k)}`, key);
    return;
  }
  if (Array.isArray(value)) return value.forEach((v, i) => walk(v, `${path}[${i}]`, key));
  const id = (value as { id?: unknown }).id;
  const here = typeof id === "string" ? `${path}{${id}}` : path;
  for (const [k, v] of Object.entries(value)) {
    if (k === "url" || k === "id" || k === "prompt" && isEnglish(String(v))) {
      if (k === "prompt") walk(v, `${here}.${k}`, k);
      continue;
    }
    walk(v, `${here}.${k}`, k);
  }
}
for (const [name, value] of Object.entries(content)) if (typeof value !== "function") walk(value, name, name);

function isEnglish(text: string) {
  const latin = (text.match(/[A-Za-z]/g) ?? []).length;
  const cyr = (text.match(/[Ѐ-ӿ]/g) ?? []).length;
  return latin > cyr;
}

/* -------------------------- text-level checks -------------------------- */

const RUSSIAN_LETTERS = /[ыэъёЫЭЪЁ]/;
const RUSSIAN_WORDS = new Set(
  ("что это только нужно сейчас тоже конечно спасибо пожалуйста привет вчера здесь где почему " +
    "хорошо работа работу работе можно надо очень который которая которые время делать сделать " +
    "если когда сказать или потом теперь всегда никогда сегодня").split(" "),
);
// Ukrainian forms that collide with the list above
for (const ok of ["або", "коли"]) RUSSIAN_WORDS.delete(ok);
const BRITISH = new Set(
  ("colour colours favourite favourites behaviour behaviours organise organised organising realise realised " +
    "centre centres metre theatre analyse analysed recognise recognised apologise apologised travelled " +
    "travelling cancelled cancelling licence defence offence catalogue dialogue programme grey " +
    "neighbour neighbours honour labour flavour humour rumour optimise optimised prioritise " +
    "summarise customise customised utilise authorise").split(" "),
);
const MIXED_WORD = /[A-Za-z][Ѐ-ӿ]|[Ѐ-ӿ][A-Za-z]/;

const dict = new Set(
  readFileSync("/usr/share/dict/words", "utf8")
    .split("\n")
    .map((w) => w.toLowerCase()),
);
const unknown = new Map<string, { count: number; path: string }>();
function known(word: string) {
  const w = word.toLowerCase();
  if (dict.has(w)) return true;
  const stems = [
    w.replace(/'s$/, ""), w.replace(/s$/, ""), w.replace(/es$/, ""), w.replace(/ies$/, "y"),
    w.replace(/ed$/, ""), w.replace(/ed$/, "e"), w.replace(/d$/, ""), w.replace(/ing$/, ""),
    w.replace(/ing$/, "e"), w.replace(/(.)\1ing$/, "$1"), w.replace(/(.)\1ed$/, "$1"),
    w.replace(/ied$/, "y"), w.replace(/er$/, ""), w.replace(/est$/, ""), w.replace(/ly$/, ""),
    w.replace(/n't$/, ""), w.replace(/'(re|ve|ll|d|m)$/, ""),
  ];
  return stems.some((s) => s.length > 1 && dict.has(s));
}

const apostrophes = new Map<string, number>();
for (const { path, key, text } of strings) {
  if (/ {2,}/.test(text.replace(/\n +/g, "\n"))) add("double space", path, text);
  if (/[^_\s—–] [,.;:!?](?![.\w])/.test(text)) add("space before punctuation", path, text);
  if (text !== text.trim() && key !== "text") add("leading or trailing space", path, JSON.stringify(text));
  if (/\b(\w+) \1\b/i.test(text) && !/\b(that that|had had|bye bye|very very|no no|so so)\b/i.test(text))
    add("doubled word", path, text, text.match(/\b(\w+) \1\b/i)?.[0]);
  for (const word of text.split(/[^A-Za-zЀ-ӿ'ʼ’]+/)) {
    if (word && MIXED_WORD.test(word)) add("Latin and Cyrillic in one word", path, text, word);
  }

  if (!isEnglish(text)) {
    if (RUSSIAN_LETTERS.test(text)) add("Russian letter", path, text, text.match(RUSSIAN_LETTERS)?.[0]);
    for (const w of text.toLowerCase().split(/[^Ѐ-ӿ]+/))
      if (RUSSIAN_WORDS.has(w)) add("Russian word", path, text, w);
    for (const m of text.matchAll(/[Ѐ-ӿ](['ʼ’])[Ѐ-ӿ]/g))
      apostrophes.set(m[1], (apostrophes.get(m[1]) ?? 0) + 1);
  } else {
    for (const raw of text.split(/[^A-Za-z']+/)) {
      const word = raw.replace(/^'+|'+$/g, "");
      if (!word) continue;
      if (BRITISH.has(word.toLowerCase())) add("British spelling", path, text, word);
      if (word.length > 2 && /^[a-z]+(?:'[a-z]+)?$/.test(word) && !known(word)) {
        const u = unknown.get(word) ?? { count: 0, path };
        u.count++;
        unknown.set(word, u);
      }
    }
  }
}

/* ---------------------------- card checks ---------------------------- */

const norm = (en: string) =>
  en.toLowerCase().replace(/^(a|an|the|to) /, "").replace(/[.!?]$/, "").trim();
const byEn = new Map<string, { id: string; uk: string }[]>();
let withIpa = 0;
let wordCards = 0;
let withPicture = 0;
for (const card of content.cards.values()) {
  if (card.en.trim().toLowerCase() === card.uk.trim().toLowerCase())
    add("card not translated", card.id, `${card.en} = ${card.uk}`);
  const list = byEn.get(norm(card.en)) ?? [];
  list.push({ id: card.id, uk: card.uk });
  byEn.set(norm(card.en), list);
  if (card.ipa) withIpa++;
  if (!card.source.startsWith("ph-") && !/\s/.test(card.en.trim())) {
    wordCards++;
    if (pictureFor(card.en)) withPicture++;
  }
  const endEn = /[.!?…"”')]$/.test(card.example.trim());
  const endUk = /[.!?…"”»)]$/.test(card.exampleUk.trim());
  if (endEn !== endUk) add("example punctuation differs", card.id, `${card.example} | ${card.exampleUk}`);
  if (card.example.trim() === card.exampleUk.trim()) add("example not translated", card.id, card.example);
}
for (const [en, list] of byEn) {
  if (list.length < 2) continue;
  const uks = new Set(list.map((c) => c.uk.toLowerCase().trim()));
  add(
    uks.size > 1 ? "same word, different translations" : "same word in several places",
    list.map((c) => c.id).join(", "),
    en,
    [...uks].join(" | "),
  );
}

/* -------------------------- exercise checks -------------------------- */

function eachChoice(value: unknown, path: string) {
  if (!value || typeof value !== "object") return;
  if (Array.isArray(value)) return value.forEach((v, i) => eachChoice(v, `${path}[${i}]`));
  if (value instanceof Map) {
    for (const [k, v] of value) eachChoice(v, `${path}/${String(k)}`);
    return;
  }
  const v = value as { type?: string; options?: string[]; id?: string };
  if (v.type === "choice" && Array.isArray(v.options)) {
    const norm = v.options.map((o) => o.trim().toLowerCase());
    if (new Set(norm).size !== norm.length) add("repeated choice option", `${path}{${v.id}}`, v.options.join(" / "));
  }
  for (const [k, child] of Object.entries(value)) eachChoice(child, `${path}.${k}`);
}
for (const [name, value] of Object.entries(content)) if (typeof value !== "function") eachChoice(value, name);

/* ------------------------------ links ------------------------------ */

const urls = new Map<string, string[]>();
for (const lesson of content.lessons.values())
  for (const l of lesson.listening) urls.set(l.url, [...(urls.get(l.url) ?? []), lesson.id]);

async function checkLinks() {
  const list = [...urls.keys()];
  let i = 0;
  async function worker() {
    while (i < list.length) {
      const url = list[i++];
      let status = "";
      for (const method of ["HEAD", "GET"]) {
        try {
          const res = await fetch(url, {
            method,
            redirect: "follow",
            signal: AbortSignal.timeout(15000),
            headers: { "user-agent": "Mozilla/5.0 (link check)" },
          });
          status = String(res.status);
          if (res.ok) break;
        } catch (e) {
          status = (e as Error).name;
        }
      }
      if (!/^2/.test(status)) add("listening link fails", urls.get(url)!.join(", "), url, status);
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));
}
if (process.argv.includes("--links")) await checkLinks();

/* ------------------------------ output ------------------------------ */

const counts: Record<string, number> = {};
for (const f of findings) counts[f.check] = (counts[f.check] ?? 0) + 1;
console.log(
  JSON.stringify(
    {
      stats: {
        strings: strings.length,
        cards: content.cards.size,
        cardsWithIpa: withIpa,
        singleWordCards: wordCards,
        singleWordCardsWithPicture: withPicture,
        listeningLinks: urls.size,
        ukrainianApostrophes: Object.fromEntries(apostrophes),
      },
      counts,
      unknownWords: [...unknown]
        .sort((a, b) => b[1].count - a[1].count)
        .map(([w, u]) => `${w} ×${u.count} (${u.path})`),
      findings,
    },
    null,
    1,
  ),
);
