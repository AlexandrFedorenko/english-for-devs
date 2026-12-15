<div align="center">

<img src="desktop/icon.png" alt="Help English" width="96" height="96" />

# Help English

**A local-first English course for Ukrainian speakers, from zero to C2, with an IT bias.**
Desktop app for macOS and Windows, or a web app you run yourself.

[![CI](https://github.com/AlexandrFedorenko/english-for-devs/actions/workflows/ci.yml/badge.svg)](https://github.com/AlexandrFedorenko/english-for-devs/actions/workflows/ci.yml)
[![Desktop builds](https://github.com/AlexandrFedorenko/english-for-devs/actions/workflows/desktop.yml/badge.svg)](https://github.com/AlexandrFedorenko/english-for-devs/actions/workflows/desktop.yml)
[![Latest release](https://img.shields.io/github/v/release/AlexandrFedorenko/english-for-devs?display_name=tag&sort=semver)](https://github.com/AlexandrFedorenko/english-for-devs/releases/latest)

![macOS](https://img.shields.io/badge/macOS-Apple_Silicon-000000?logo=apple&logoColor=white)
![Windows](https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4?logo=windows&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-45-47848F?logo=electron&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-built--in-003B57?logo=sqlite&logoColor=white)
![Node](https://img.shields.io/badge/Node-%E2%89%A522.13-5FA04E?logo=nodedotjs&logoColor=white)

</div>

---

One place for the daily 20–30 minutes: a rule, exercises with instant checking, flashcards with
spaced repetition, reading, listening with an offline neural voice, a pronunciation check and a
ready-made speaking prompt. The interface and all explanations are in Ukrainian. Everything runs
on your computer: no accounts, no servers, no tracking.

## Contents

- [Features](#features)
- [Download](#download)
- [Run from source](#run-from-source)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Design decisions](#design-decisions)
- [Continuous integration and releases](#continuous-integration-and-releases)
- [Your data](#your-data)
- [Adding a lesson](#adding-a-lesson)
- [Method and sources](#method-and-sources)
- [Credits](#credits)

## Features

| Area               | What it does                                                                                                                                    |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **Course**         | 133 lessons A0–C2 (A0 9, A1 24, A2 26, B1 27, B2 26, C1 12, C2 9); every level ends with a final test                                           |
| **Lessons**        | Goals → dialogue with a mistake to spot → rule → exercises → words → reading → speaking and listening → summary and self-check                  |
| **Exercises**      | Multiple choice, gap fill, sentence building, translation, dictation, free writing                                                              |
| **Checking**       | Deterministic and local: accepted answers, contraction-aware normalisation, typo tolerance that never forgives a grammar ending, authored hints |
| **Flashcards**     | FSRS scheduling (90% target retention, up to 10 new cards a day); lesson words, word packs, phrases and your own cards in one queue             |
| **Word packs**     | 680 words in 34 thematic packs (A1–B2, including three AI packs)                                                                                |
| **Word trainer**   | Learn a word in four steps (picture, sound, typed word, typed sentence), then five games and a list of missed words; 0–3 stars per pack         |
| **Phrasebook**     | 119 phrases in 11 packs by situation: stand-up, calls, code review, small talk, explaining AI                                                   |
| **Speaking**       | 104 role-play scenarios A1–C2 with a copy-ready prompt for ChatGPT voice mode                                                                   |
| **Mistake review** | Wrong answers come back after 1, 3 and 7 days, with a similar exercise when available                                                           |
| **Tests**          | Placement test, a checkpoint after every four lessons, level tests; B2–C2 add listening, reading, writing and speaking                          |
| **Homework**       | Weekly writing or speaking challenge, ready checkpoints and reviews due today                                                                   |
| **Voice**          | Offline neural voice (Kokoro-82M, six US and UK voices) with an on-disk cache; falls back to the system voice                                   |
| **Pronunciation**  | Say a phrase aloud: Whisper base.en recognises it offline and highlights unclear words                                                          |
| **Reference**      | Tense guide with contrasts, irregular verbs, prepositions                                                                                       |
| **Desktop extras** | Daily reminder with today's plan, tray icon, launch at login, sync through a cloud folder, backup and restore, update check                     |

## Download

Ready builds are attached to every [release](https://github.com/AlexandrFedorenko/english-for-devs/releases/latest).

| Platform                  | File                                                        |
| ------------------------- | ----------------------------------------------------------- |
| macOS 12+ (Apple Silicon) | `Help-English-macOS-arm64.dmg` (or the `.zip`)              |
| Windows 10/11 (x64)       | `Help-English-Setup-<version>.exe` (or the portable `.zip`) |

The apps are not signed with a paid developer certificate, so the system asks once:

- **macOS:** open the `.dmg`, drag Help English to Applications, then right-click the app →
  **Open**. On macOS 15+ use **System Settings → Privacy & Security → Open Anyway**.
- **Windows:** SmartScreen may show a warning: **More info → Run anyway**. The installer is per
  user and adds Start menu and desktop shortcuts.

## Run from source

Requirements: **Node.js 22.13+** (the app uses the SQLite module built into Node) and npm.

```bash
npm install
npm run voice:fetch   # optional: offline voice and speech models, about 170 MB
npm run dev           # http://localhost:3000
```

Without the models the app still works: it reads aloud with the system voice, and the
pronunciation check needs the Whisper model.

**Docker** (web version, progress in `./data`):

```bash
docker compose up --build   # http://localhost:3000
```

**Desktop app** from source (results in `build/desktop/`):

```bash
npm run desktop:build       # macOS app for this Mac: .dmg and .zip
npm run desktop:build:win   # Windows: Setup .exe and .zip (on macOS or Windows)
npm run desktop:build:all   # both, from a Mac
```

## Scripts

| Command                               | Purpose                                                  |
| ------------------------------------- | -------------------------------------------------------- |
| `npm run dev` / `build` / `start`     | Next.js development server, production build and server  |
| `npm run check`                       | Lint, typecheck and tests: run before every commit       |
| `npm run lint`                        | ESLint                                                   |
| `npm run typecheck`                   | Route types and `tsc --noEmit`                           |
| `npm test`                            | Unit tests and content validation (Vitest)               |
| `npm run format`                      | Prettier                                                 |
| `npm run voice:fetch`                 | Download the offline voice and speech-recognition models |
| `npm run pictures:fetch`              | Download and check the word pictures (Fluent Emoji 3D)   |
| `npm run desktop:build[:win \| :all]` | Desktop apps                                             |

## Project structure

```text
src/
  app/                  Next.js routes, server actions (actions.ts) and API routes
    api/speech/         neural voice: text → WAV
    api/models/         serves the Whisper model to the browser
    api/today/          today's plan for the desktop reminder
  components/           React components
    exercise/           answer inputs, free writing, feedback
    lesson/             lesson content steps: words, reading, practice
  content/              the course as typed data, validated by Zod
    types.ts            schemas: Lesson, Exercise, Card, LevelTest…
    levels.ts           course map A0–C2
    lessons/<level>/    lessons, one unit per file
    tests/              level tests and exams
    speaking/           speaking scenarios per level
    pictures/           word → picture map and the SVG check
    index.ts            registry and derived lookups
  lib/
    check.ts            answer checking (pure, unit-tested)
    srs.ts              FSRS scheduling
    word-trainer.ts     word trainer: guided typing, game rounds, pack stars (pure)
    db.ts               SQLite connection and migrations
    progress/           personal progress: lessons, cards, mistakes, tests, stats
    tts/                offline neural voice: phonemes, ONNX inference, disk cache
desktop/
  main.mjs              Electron entry point
  app/                  server process, window, menu, backup, sync, reminders, updates
  build.mjs             packaging: .app/.dmg, Windows installer and .zip
scripts/                model download, ONNX Runtime Web copy
docs/                   curriculum plan and book cross-check
.github/workflows/      CI and desktop builds
```

## Design decisions

- **Content is code.** Lessons are TypeScript objects validated by Zod, so a broken lesson fails
  `npm test` instead of failing in front of the learner. Tests also check that every exercise
  accepts its own answers and rejects its own listed mistakes.
- **Progress is data.** Only personal state lives in SQLite. Content and progress never mix, so
  the course can be updated without touching progress. Ids of published lessons and cards never
  change.
- **Local and deterministic.** Everything with a known answer is checked locally and instantly.
  Free writing is compared with a sample; a detailed review is one copy-paste away in ChatGPT.
- **Pictures only where they help.** Concrete words get a 3D picture from Microsoft's Fluent
  Emoji (a 256×256 PNG, shipped with the app). A word the learner adds gets one too when an emoji
  has its name: it is fetched once from the pinned Fluent repository and kept on disk. Abstract
  words keep the translation only, because a vague picture teaches the wrong
  meaning. Word games never change the FSRS schedule: only flashcards and the first time a word
  is learned are graded.
- **One codebase, two shells.** The desktop app runs the same Next.js standalone server inside
  Electron's own Node (no extra runtime) on a fixed local port.

## Continuous integration and releases

| Workflow                                       | When                          | What                                           |
| ---------------------------------------------- | ----------------------------- | ---------------------------------------------- |
| [`ci.yml`](.github/workflows/ci.yml)           | push to `main`, pull requests | lint, typecheck, tests, production build       |
| [`desktop.yml`](.github/workflows/desktop.yml) | tag `v*`, or run manually     | macOS (Apple Silicon) and Windows (x64) builds |

To publish a release:

```bash
npm version patch            # or minor / major: updates package.json and creates the tag
git push --follow-tags
```

The desktop workflow checks that the tag matches `package.json`, builds both apps, and attaches
the `.dmg`, `.exe` and `.zip` files to a GitHub release. Installed apps check the latest release
of the repository once a day and offer the download page.

## Your data

| Where            | Path                                                                 |
| ---------------- | -------------------------------------------------------------------- |
| Desktop, macOS   | `~/Library/Application Support/Help English`                         |
| Desktop, Windows | `%APPDATA%\Help English`                                             |
| Web / Docker     | `data/app.db` (set `DATABASE_PATH` to change it, see `.env.example`) |

The desktop folder holds the SQLite database, daily automatic copies (the last 14 in `backups/`),
the voice cache, window settings and a log. **Файл → Зберегти резервну копію** and
**Файл → Відновити з копії** move progress between computers; **Папка синхронізації** keeps two
computers in step through iCloud Drive, Dropbox, Google Drive or OneDrive.

Unfinished lessons keep their step, answers and writing draft in the browser until the lesson
is completed.

## Adding a lesson

1. Add the lesson to a file in `src/content/lessons/<level>/`; use the id planned in
   `src/content/levels.ts` (for example `a1-01`).
2. Register the file in `src/content/index.ts` if it is new.
3. Run `npm test`: the content tests point at anything inconsistent.

For gap and translation exercises, list predictable wrong answers in `mistakes` with a short
reason: that is what makes feedback specific instead of just "wrong".

## Method and sources

The **Як вчитися** page links each technique to the exercises that use it and to its source,
including Paul Nation's [Four Strands](https://doi.org/10.2167/illt039.0), research on
[retrieval practice](https://doi.org/10.1126/science.1152408) and
[spaced practice](https://doi.org/10.1111/lang.12479),
[dual coding](https://doi.org/10.1037/h0084295) (a word with a picture), and the
[CEFR self-assessment grid](https://europass.europa.eu/en/common-european-framework-reference-language-skills).

- Grammar order follows the CEFR progression of mainstream coursebooks and the British Council
  level syllabus; vocabulary is biased towards everyday IT work (Oxford 3000 targets per level).
- Explanations contrast English with Ukrainian where learners predictably transfer the wrong
  pattern (missing _to be_, articles, word order in questions, _свій_).
- Flashcards test production (Ukrainian → English) inside a sentence, one target per card.
- All texts, dialogues and exercises are original. Reference books shaped the structure and
  order of topics only; see [docs/curriculum-plan.md](docs/curriculum-plan.md) and
  [docs/book-check.md](docs/book-check.md).

## Credits

Word pictures are [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (3D style),
© Microsoft Corporation, licensed under MIT; see
[public/pictures/LICENSE.txt](public/pictures/LICENSE.txt).
