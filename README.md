# Help English

A personal, local-first English course for Ukrainian speakers from zero to C2, with an IT bias.
Runs as a desktop app on macOS and Windows 10/11, or as a web app.
One place for the daily 20–30 minutes: a rule, exercises with instant checking, flashcards
with spaced repetition, reading, a ready-made speaking prompt and listening links.

The interface and all explanations are in Ukrainian.

## What is inside

| Area                  | What it does                                                                                                                                                                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Lessons**           | Five steps: rule → exercises → words → reading → speaking & listening                                                                                                                                                                                   |
| **Exercises**         | Multiple choice, gap fill, sentence building, translation, dictation, free writing                                                                                                                                                                      |
| **Checking**          | Deterministic: accepted answers, contraction-aware normalisation, typo tolerance that never forgives a grammar ending, and authored explanations for predictable mistakes                                                                               |
| **Flashcards**        | Words from finished lessons, scheduled by FSRS (90% target retention, max 10 new cards a day)                                                                                                                                                           |
| **Word packs**        | Thematic vocabulary on top of lesson words (680 words in 34 packs: 200 for A1, 140 for A2, 160 for B1 and 180 for B2, including three AI packs — basics, agents and RAG, quality and release); a pack can be added to the flashcard deck                |
| **Phrasebook**        | 119 ready-made phrases in 11 packs by situation (stand-up, calls, code review, small talk, explaining AI to non-technical people, discussing agents and evals in the team); a pack can be added to the flashcard deck                                   |
| **Speaking practice** | 104 stand-alone role-play scenarios for ChatGPT voice mode (A1–C2: work, interviews, clients, travel, small talk, plus AI systems and agents) with useful phrases and a copy-ready prompt, plus six universal practice formats and a short how-to guide |
| **Tenses**            | One card per tense: forms, uses, markers, typical mistakes, contrast with Ukrainian, a short drill; plus "which of the two" tables                                                                                                                      |
| **Reference**         | Things to learn by heart: irregular verbs grouped by pattern, tense map, prepositions                                                                                                                                                                   |
| **Level tests**       | A final test per level with a pass mark and a list of lessons to repeat                                                                                                                                                                                 |
| **Checkpoints**       | A short test after every four lessons, built from those lessons' exercises; B2–C2 level tests add scored listening and reading and self-checked writing and speaking                                                                                    |
| **Placement test**    | Six questions per level from A0 to C2; suggests the lesson to start from                                                                                                                                                                                |
| **Pronunciation**     | Say a phrase aloud: Whisper base.en recognizes it offline and highlights unclear words; listen-and-repeat pauses in dialogues and texts                                                                                                                 |
| **Own answers**       | "Мій варіант теж правильний" accepts a correct alternative answer from then on                                                                                                                                                                          |
| **Desktop extras**    | Daily reminder with today's plan, tray icon, launch at login, sync through a cloud folder, DMG and Windows installer, update check                                                                                                                      |

Course map: all 133 lessons across A0–C2 are written (`src/content/levels.ts`): A0 (9), A1 (24),
A2 (26), B1 (27), B2 (26), C1 (12) and C2 (9), and every level ends with a final test. Every lesson
follows the book-based format: goals, an opening dialogue with a mistake to spot, the rule in one
sentence, traps for Ukrainian speakers, a summary with a bridge to the next lesson and a self-check.
See [docs/curriculum-plan.md](docs/curriculum-plan.md) for what each reference book contributed.

**Voice.** English is read aloud by an offline neural voice (Kokoro-82M on ONNX Runtime) with six
American and British voices to choose from in **Налаштування**; dialogues use two voices.
Clips are cached on disk. Without the model the app falls back to the best system voice.

**Writing feedback** compares your text with a sample and gives a ready-to-paste request for a
detailed ChatGPT review; every lesson also has a ChatGPT conversation prompt.

**Today** combines recall, the next course lesson, and one suggested practice. The suggestion
uses the least practiced skill over the last seven days. **Practice** works across A0–B2 and
includes reading, listening, writing, conversation, and timed retelling. Use the level and
material controls to revisit a topic. Mark each practice when finished to record it in SQLite.

**Mistake review** uses existing wrong answers from lesson exercises to build batches of up to
five. A correct answer schedules another review after 1, 3 and 7 days, with a similar exercise
from the lesson when available. An incorrect review restarts that sequence. Reviews are stored
in SQLite. Unfinished lessons retain their active step, exercise progress, and current writing
draft in the browser. Completing the lesson clears that browser session.

**Skill check** saves a suggested practice level separately for listening, reading, writing,
and speaking. Reading and listening use two comprehension questions. For writing and speaking,
rate your own work using the criteria on the page. **Weekly challenge** alternates a short
written and spoken task. It opens on Monday in the Kyiv time zone and keeps one result per week
in SQLite, with the latest eight visible in the history.

**Personal cards** add your own English words or phrases to the shared FSRS queue. Add a
Ukrainian recall cue and optionally a sentence with one occurrence of the target. The queue
hides the target in that sentence until you reveal the answer. Archiving pauses reviews and
keeps the schedule. Editing the example or note keeps the schedule, while changing the word
or recall cue resets it.

## Run

Requires Node 22.13+ (the app uses the SQLite built into Node). After cloning, download the
voice model once (about 90 MB; optional, the app works without it):

```bash
npm install
npm run voice:fetch
```

### Desktop app (macOS and Windows)

| Command                     | Result in `build/desktop/`                                 |
| --------------------------- | ---------------------------------------------------------- |
| `npm run desktop:build`     | macOS app, `Help-English-macOS-<arch>.dmg` and `.zip`      |
| `npm run desktop:build:win` | Windows app, `Help-English-Setup-<version>.exe` and `.zip` |
| `npm run desktop:build:all` | both                                                       |

Both are built from a Mac: the server runs on Electron's own Node, and the only native module
(ONNX Runtime for the voice) ships prebuilt binaries for each platform.

- **macOS:** open the `.dmg` and drag Help English to Applications. The app is signed ad hoc, so
  on another Mac open it the first time with right-click → Open.
- **Windows:** run `Help-English-Setup-<version>.exe`; it installs for the current user and adds
  Start menu and desktop shortcuts. The portable `.zip` also works. The app is not signed, so SmartScreen may ask once:
  More info → Run anyway.

Closing the window quits the app completely. Progress is saved after every action in the
per-user data folder (`~/Library/Application Support/Help English` or
`%APPDATA%\Help English`): the SQLite database, a daily automatic copy (last 14 kept in
`backups/`), the voice cache, window size and a log file. **Файл → Зберегти резервну копію** and
**Файл → Відновити з копії** move progress between computers.

### Web app

```bash
npm run dev            # http://localhost:3000
```

Or with Docker:

```bash
docker compose up --build   # http://localhost:3000
```

Progress is stored in one SQLite file, `data/app.db` (git-ignored). Copy it to back up; delete it to start over.

## Scripts

| Command                            | Purpose                           |
| ---------------------------------- | --------------------------------- |
| `npm run dev` / `build` / `start`  | Next.js                           |
| `npm run check`                    | lint + typecheck + tests          |
| `npm run test`                     | unit tests and content validation |
| `npm run format`                   | Prettier                          |
| `npm run voice:fetch`              | download the neural voice model   |
| `npm run desktop:build[:win/:all]` | desktop apps                      |

## Architecture

```
src/
  content/            learning material as typed data (versioned in git)
    types.ts          Zod schemas: Lesson, Exercise, Card, LevelTest…
    levels.ts         full course map A0–C2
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
    tts/              offline neural voice: phonemes, ONNX inference, disk cache
  app/                routes, server actions, /api/speech
desktop/              Electron shell (main.mjs) and packaging (build.mjs)
scripts/              voice model download
docs/                 curriculum plan
  components/         lesson player, exercise views, card review, test runner
```

Design decisions:

- **Content is code.** Lessons are TypeScript objects validated by Zod, so a broken lesson fails
  `npm test` instead of failing in front of the learner. Tests also assert that every exercise
  accepts its own answers and rejects its own listed mistakes.
- **Progress is data.** Only personal state lives in SQLite; the two never mix, so content can be
  updated with `git pull` without touching progress.
- **Local and deterministic.** Everything with a known answer is checked locally and instantly.
  Free writing is compared with a sample; a detailed review is one copy-paste away in ChatGPT.

## Adding a lesson

1. Copy an existing file in `src/content/lessons/`, keep the id from `levels.ts` (e.g. `a1-01`).
2. Register it in `src/content/index.ts`.
3. Run `npm test` — the content tests will point at anything inconsistent.

For gap and translation exercises, list predictable wrong answers in `mistakes` with a short
reason: that is what makes feedback specific instead of just "wrong".

## Method

The **Як вчитися** page links nine techniques to exercises and sources, including Paul Nation's
[Four Strands](https://doi.org/10.2167/illt039.0), research on
[retrieval](https://doi.org/10.1126/science.1152408) and
[spaced practice](https://doi.org/10.1111/lang.12479), and the
[CEFR self-assessment grid](https://europass.europa.eu/en/common-european-framework-reference-language-skills).
The dashboard counts days practiced by skill. Use a fresh task without a sample to check what
you can do independently. In-app listening uses the offline neural voice and links to recordings
for additional practice. Written drafts stay on the page during practice.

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

### Updates

Once the project has a GitHub repository, set `"helpEnglish": { "releases": "owner/repo" }` in
`package.json` and attach the DMG and Setup files to a GitHub release with a version tag
(`v0.2.0`). The app checks the latest release once a day and offers the download page.
