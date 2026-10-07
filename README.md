# Help English

A personal, local-first English course for Ukrainian speakers (A0 → B2) with an IT bias.
One place for the daily 20–30 minutes: a rule, exercises with instant checking, flashcards
with spaced repetition, reading, a ready-made speaking prompt and listening links.

The interface and all explanations are in Ukrainian.

## What is inside

| Area                    | What it does                                                                                                                                                                                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Lessons**             | Five steps: rule → exercises → words → reading → speaking & listening                                                                                                                                                                                        |
| **Exercises**           | Multiple choice, gap fill, sentence building, translation, dictation, free writing                                                                                                                                                                           |
| **Checking**            | Deterministic: accepted answers, contraction-aware normalisation, typo tolerance that never forgives a grammar ending, and authored explanations for predictable mistakes                                                                                    |
| **AI tutor (optional)** | OpenRouter reviews free writing and explains a mistake in more detail                                                                                                                                                                                        |
| **Flashcards**          | Words from finished lessons, scheduled by FSRS (90% target retention, max 10 new cards a day)                                                                                                                                                                |
| **Word packs**          | Thematic vocabulary on top of lesson words (680 words in 34 packs: 200 for A1, 140 for A2, 160 for B1 and 180 for B2, including three AI packs — basics, agents and RAG, quality and release); a pack can be added to the flashcard deck                     |
| **Phrasebook**          | 119 ready-made phrases in 11 packs by situation (stand-up, calls, code review, small talk, explaining AI to non-technical people, discussing agents and evals in the team); a pack can be added to the flashcard deck                                        |
| **Speaking practice**   | 84 stand-alone role-play scenarios for ChatGPT voice mode (A1–B2: work, interviews, clients, travel, small talk, plus 16 on AI systems and agents) with useful phrases and a copy-ready prompt, plus six universal practice formats and a short how-to guide |
| **Tenses**              | One card per tense: forms, uses, markers, typical mistakes, contrast with Ukrainian, a short drill; plus "which of the two" tables                                                                                                                           |
| **Reference**           | Things to learn by heart: irregular verbs grouped by pattern, tense map, prepositions                                                                                                                                                                        |
| **Level tests**         | A final test per level with a pass mark and a list of lessons to repeat                                                                                                                                                                                      |

Course map: 109 lessons across A0, A1, A2, B1 and B2 (`src/content/levels.ts`).
All 109 lessons are written, and each level ends with a final test: A0 (8 lessons), A1 (24), A2 (26), B1 (27), B2 (24).

## Run

Requires Node 22+.

```bash
npm install
cp .env.example .env   # optional: add an OpenRouter key for AI review
npm run dev            # http://localhost:3000
```

Or with Docker:

```bash
docker compose up --build   # http://localhost:3000
```

Progress is stored in one SQLite file, `data/app.db` (git-ignored). Copy it to back up; delete it to start over.

## Scripts

| Command                           | Purpose                           |
| --------------------------------- | --------------------------------- |
| `npm run dev` / `build` / `start` | Next.js                           |
| `npm run check`                   | lint + typecheck + tests          |
| `npm run test`                    | unit tests and content validation |
| `npm run format`                  | Prettier                          |

## Architecture

```
src/
  content/            learning material as typed data (versioned in git)
    types.ts          Zod schemas: Lesson, Exercise, Card, LevelTest…
    levels.ts         full course map A0–B2
    lessons/<level>/  one file per lesson
    tests/            final test per level
    tenses.ts         tense guide and contrasts
    words.ts          thematic word packs
    phrases.ts        phrasebook packs
    speaking.ts       speaking modes and guide; scenarios in speaking/<level>.ts
    reference.ts      "learn by heart" tables
    index.ts          registry + derived lookups
  lib/
    check.ts          answer checking (pure, unit-tested)
    srs.ts            FSRS scheduling wrapper
    db.ts             SQLite connection + migrations
    progress.ts       all reads/writes of personal progress
    ai.ts             OpenRouter client (optional)
  app/                routes and server actions
  components/         lesson player, exercise views, card review, test runner
```

Design decisions:

- **Content is code.** Lessons are TypeScript objects validated by Zod, so a broken lesson fails
  `npm test` instead of failing in front of the learner. Tests also assert that every exercise
  accepts its own answers and rejects its own listed mistakes.
- **Progress is data.** Only personal state lives in SQLite; the two never mix, so content can be
  updated with `git pull` without touching progress.
- **Rules first, AI second.** Everything with a known answer is checked locally and instantly.
  The model is used only where rules cannot judge (free writing) and is never required.

## Adding a lesson

1. Copy an existing file in `src/content/lessons/`, keep the id from `levels.ts` (e.g. `a1-01`).
2. Register it in `src/content/index.ts`.
3. Run `npm test` — the content tests will point at anything inconsistent.

For gap and translation exercises, list predictable wrong answers in `mistakes` with a short
reason: that is what makes feedback specific instead of just "wrong".

## Method

The syllabus was cross-checked against the contents of English File 4th edition
(Elementary to Intermediate), the CEFR grammar lists at test-english.com and the
British Council LearnEnglish level pages. Lesson design follows what Busuu documents
about its own method: one communicative goal per lesson, language taught in chunks,
controlled practice (gap fill, multiple choice, dictation, reordering) before free
practice (writing with feedback), and vocabulary review driven by how well each item
is remembered.

Vocabulary target: the Oxford 3000 puts about 900 words at A1, 800 at A2 and 700 at B1.
Lessons alone give roughly 12 words each, so thematic word packs are added on top of them;
a content test guarantees that no word is repeated between lessons and packs.

- Grammar order follows the CEFR progression used by mainstream coursebooks
  (English File, Essential Grammar in Use / English Grammar in Use) and the British Council
  level syllabus; vocabulary is biased towards everyday IT work.
- Explanations contrast English with Ukrainian where learners predictably transfer the wrong
  pattern (missing _to be_, articles, word order in questions, _свій_).
- Flashcards test production (Ukrainian → English) inside a sentence, one target per card.
- Wrong exercises come back once at the end of the set.
- Listening links point to graded material with transcripts (British Council LearnEnglish, ELLLO).
