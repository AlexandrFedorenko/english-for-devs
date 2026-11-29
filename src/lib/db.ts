import "server-only";
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

/**
 * Single-user local storage. Learning content lives in the repo (src/content);
 * the database only holds personal progress, so it can be deleted or backed up
 * as one file.
 */

const MIGRATIONS: string[] = [
  `
  CREATE TABLE lesson_progress (
    lesson_id    TEXT PRIMARY KEY,
    completed_at TEXT NOT NULL,
    score        INTEGER NOT NULL
  );
  CREATE TABLE attempts (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    lesson_id   TEXT NOT NULL,
    exercise_id TEXT NOT NULL,
    verdict     TEXT NOT NULL,
    answer      TEXT NOT NULL,
    created_at  TEXT NOT NULL
  );
  CREATE INDEX attempts_lesson ON attempts (lesson_id, exercise_id);
  CREATE TABLE card_state (
    card_id    TEXT PRIMARY KEY,
    due        TEXT NOT NULL,
    state      INTEGER NOT NULL,
    fsrs       TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE INDEX card_due ON card_state (due);
  CREATE TABLE review_log (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    card_id     TEXT NOT NULL,
    rating      INTEGER NOT NULL,
    was_new     INTEGER NOT NULL,
    reviewed_at TEXT NOT NULL
  );
  CREATE TABLE test_results (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    level      TEXT NOT NULL,
    correct    INTEGER NOT NULL,
    total      INTEGER NOT NULL,
    weak       TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE TABLE activity (day TEXT PRIMARY KEY);
  `,
  `
  CREATE TABLE practice_log (
    day   TEXT NOT NULL,
    skill TEXT NOT NULL,
    PRIMARY KEY (day, skill)
  );
  `,
  `
  CREATE TABLE mistake_reviews (
    wrong_attempt_id INTEGER PRIMARY KEY REFERENCES attempts(id),
    correct_streak   INTEGER NOT NULL,
    due_day          TEXT
  );
  CREATE INDEX attempts_wrong ON attempts (lesson_id, exercise_id, id) WHERE verdict = 'wrong';
  `,
  `
  CREATE TABLE skill_assessments (
    skill TEXT PRIMARY KEY,
    assessed_level TEXT NOT NULL,
    rating TEXT NOT NULL,
    correct INTEGER
  );
  CREATE TABLE weekly_checks (
    week TEXT PRIMARY KEY,
    level TEXT NOT NULL,
    skill TEXT NOT NULL,
    title TEXT NOT NULL,
    rating TEXT NOT NULL,
    response TEXT NOT NULL
  );
  `,
  `
  CREATE TABLE personal_cards (
    id TEXT PRIMARY KEY REFERENCES card_state(card_id),
    en TEXT NOT NULL,
    uk TEXT NOT NULL,
    example TEXT NOT NULL,
    example_uk TEXT NOT NULL,
    note TEXT NOT NULL,
    en_key TEXT NOT NULL,
    uk_key TEXT NOT NULL,
    archived INTEGER NOT NULL DEFAULT 0,
    revision INTEGER NOT NULL DEFAULT 1,
    UNIQUE (en_key, uk_key)
  );
  `,
];

function open(): Database.Database {
  const file = process.env.DATABASE_PATH ?? path.join(process.cwd(), "data", "app.db");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new Database(file);
  db.pragma("journal_mode = WAL");
  db.transaction(() => {
    const current = db.pragma("user_version", { simple: true }) as number;
    for (let v = current; v < MIGRATIONS.length; v++) {
      db.exec(MIGRATIONS[v]);
      db.pragma(`user_version = ${v + 1}`);
    }
  }).immediate();
  return db;
}

// Reuse one connection across hot reloads in development.
const globalForDb = globalThis as unknown as { __db?: Database.Database };

export function getDb(): Database.Database {
  return (globalForDb.__db ??= open());
}
