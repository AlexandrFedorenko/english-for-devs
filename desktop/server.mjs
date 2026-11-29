import fs from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

const loadModule = createRequire(import.meta.url);

const [serverDir, importPath] = process.argv.slice(2);
const databasePath = process.env.DATABASE_PATH;

async function importProgress() {
  const Database = loadModule(path.join(serverDir, "node_modules", "better-sqlite3"));
  const source = new Database(path.resolve(importPath), { readonly: true, fileMustExist: true });
  const staging = await fs.mkdtemp(path.join(path.dirname(databasePath), "import-"));
  try {
    const expected = source
      .prepare(
        "SELECT name FROM sqlite_master WHERE type = 'table' AND name IN ('lesson_progress', 'card_state')",
      )
      .all();
    if (expected.length !== 2) throw new Error("Цей файл не є базою прогресу Help English.");

    // SQLite's backup API includes committed rows still present in the source WAL.
    const copyPath = path.join(staging, "app.db");
    await source.backup(copyPath);
    await fs.link(copyPath, databasePath);
  } finally {
    source.close();
    await fs.rm(staging, { recursive: true, force: true });
  }
}

async function main() {
  await fs.mkdir(path.dirname(databasePath), { recursive: true });
  if (importPath) await importProgress();
  loadModule(path.join(serverDir, "server.js"));
}

// Stop the listener if the owning Electron process exits unexpectedly.
process.on("disconnect", () => process.exit(process.exitCode ?? 0));
main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
  process.disconnect?.();
});
