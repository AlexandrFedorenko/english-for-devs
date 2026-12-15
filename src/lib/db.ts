import "server-only";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync, type SQLInputValue, type StatementSync } from "node:sqlite";

/**
 * Single-user local storage. Learning content lives in the repo (src/content);
 * the database only holds personal progress, so it can be deleted or backed up
 * as one file.
 *
 * Uses the SQLite built into Node (and into Electron's Node), so the desktop app
 * ships no native module and builds for macOS and Windows from one machine.
 */

type Params = SQLInputValue[];

export class Statement {
  #pluck = false;
  constructor(private readonly statement: StatementSync) {}

  /** Return the first column instead of a row object. */
  pluck(): Statement {
    const copy = new Statement(this.statement);
    copy.#pluck = true;
    return copy;
  }

  run(...params: Params) {
    return this.statement.run(...params);
  }

  get(...params: Params): unknown {
    const row = this.statement.get(...params);
    return this.#pluck && row ? Object.values(row)[0] : row;
  }

  all(...params: Params): unknown[] {
    const rows = this.statement.all(...params);
    return this.#pluck ? rows.map((row) => Object.values(row)[0]) : rows;
  }

  iterate(...params: Params): Iterable<unknown> {
    return this.statement.iterate(...params);
  }
}

type Transaction<A extends unknown[], R> = ((...args: A) => R) & { immediate: (...args: A) => R };

export class Db {
  readonly #db: DatabaseSync;
  #depth = 0;

  constructor(file: string) {
    this.#db = new DatabaseSync(file, { timeout: 5000 });
  }

  prepare(sql: string): Statement {
    return new Statement(this.#db.prepare(sql));
  }

  exec(sql: string): void {
    this.#db.exec(sql);
  }

  pragma(source: string, options?: { simple?: boolean }): unknown {
    const rows = this.#db.prepare(`PRAGMA ${source}`).all();
    return options?.simple ? (rows[0] ? Object.values(rows[0])[0] : undefined) : rows;
  }

  /** Same contract as better-sqlite3: nested calls become savepoints. */
  transaction<A extends unknown[], R>(fn: (...args: A) => R): Transaction<A, R> {
    const run = (begin: string, args: A): R => {
      const nested = this.#depth > 0;
      const savepoint = `sp${this.#depth}`;
      this.exec(nested ? `SAVEPOINT ${savepoint}` : begin);
      this.#depth++;
      try {
        const result = fn(...args);
        this.exec(nested ? `RELEASE ${savepoint}` : "COMMIT");
        return result;
      } catch (error) {
        this.exec(nested ? `ROLLBACK TO ${savepoint}; RELEASE ${savepoint}` : "ROLLBACK");
        throw error;
      } finally {
        this.#depth--;
      }
    };
    return Object.assign((...args: A) => run("BEGIN", args), {
      immediate: (...args: A) => run("BEGIN IMMEDIATE", args),
    });
  }

  /** Consistent copy of the whole database, safe while the app is running. */
  backup(target: string): void {
    this.exec(`VACUUM INTO '${target.replaceAll("'", "''")}'`);
  }

  close(): void {
    this.#db.close();
  }
}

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
  `
  CREATE TABLE app_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
  `,
  `
  CREATE TABLE accepted_answers (
    lesson_id   TEXT NOT NULL,
    exercise_id TEXT NOT NULL,
    answer      TEXT NOT NULL,
    created_at  TEXT NOT NULL,
    PRIMARY KEY (lesson_id, exercise_id, answer)
  );
  `,
  `
  CREATE TABLE word_mistakes (
    card_id     TEXT PRIMARY KEY,
    misses      INTEGER NOT NULL,
    streak      INTEGER NOT NULL DEFAULT 0,
    last_missed TEXT NOT NULL
  );
  `,
];

export function databasePath(): string {
  return process.env.DATABASE_PATH ?? path.join(process.cwd(), "data", "app.db");
}

/** Folder next to the database for the app's own files (voice clips, pictures). */
export function dataPath(...parts: string[]): string {
  return path.join(path.dirname(databasePath()), ...parts);
}

function open(): Db {
  const file = databasePath();
  if (file !== ":memory:") fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new Db(file);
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
const globalForDb = globalThis as unknown as { __db?: Db };

export function getDb(): Db {
  return (globalForDb.__db ??= open());
}
