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
];

function open(): Database.Database {
  const file = process.env.DATABASE_PATH ?? path.join(process.cwd(), "data", "app.db");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new Database(file);
  db.pragma("journal_mode = WAL");
  const current = db.pragma("user_version", { simple: true }) as number;
  for (let v = current; v < MIGRATIONS.length; v++) {
    db.transaction(() => {
      db.exec(MIGRATIONS[v]);
      db.pragma(`user_version = ${v + 1}`);
    })();
  }
  return db;
}

// Reuse one connection across hot reloads in development.
const globalForDb = globalThis as unknown as { __db?: Database.Database };
export const db = (globalForDb.__db ??= open());
