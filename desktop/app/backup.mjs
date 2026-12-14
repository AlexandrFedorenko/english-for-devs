/*
 * The learner's database: consistent copies, daily automatic backups, and
 * manual backup and restore from the File menu.
 */
import { app, dialog } from "electron";
import { existsSync, mkdirSync } from "node:fs";
import { copyFile, readdir, rename, rm } from "node:fs/promises";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { backupDir, databasePath, log, stamp, state, today } from "./context.mjs";
import { startServer, stopServer } from "./server.mjs";

const KEEP_BACKUPS = 14;
const FILE_FILTER = [{ name: "Прогрес Help English", extensions: ["db"] }];

/** Consistent copy, safe while the server has the database open. */
export function copyDatabase(target) {
  const db = new DatabaseSync(databasePath());
  try {
    db.exec(`VACUUM INTO '${target.replaceAll("'", "''")}'`);
  } finally {
    db.close();
  }
}

/** Throws a learner-facing message if the file is not a Help English progress file. */
export function validateProgressFile(file) {
  let db;
  try {
    db = new DatabaseSync(file, { readOnly: true });
    const tables = db
      .prepare(
        "SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'table' AND name IN ('lesson_progress', 'card_state')",
      )
      .get();
    const integrity = db.prepare("PRAGMA quick_check").get();
    if (tables.n !== 2 || Object.values(integrity)[0] !== "ok") throw new Error("invalid");
  } catch {
    throw new Error("Цей файл не є резервною копією Help English або пошкоджений.");
  } finally {
    db?.close();
  }
}

/**
 * Replaces the database with `source`. The current progress is first copied to
 * the backups folder as `<reason>-<stamp>.db`. The server must not be running.
 */
export async function replaceDatabase(source, reason) {
  const db = databasePath();
  if (existsSync(db)) {
    mkdirSync(backupDir(), { recursive: true });
    copyDatabase(path.join(backupDir(), `${reason}-${stamp()}.db`));
  }
  const incoming = `${db}.incoming`;
  await copyFile(source, incoming);
  await Promise.all(["", "-wal", "-shm"].map((suffix) => rm(db + suffix, { force: true })));
  await rename(incoming, db);
}

/** One automatic copy per day, the last KEEP_BACKUPS kept. */
export async function dailyBackup() {
  if (!existsSync(databasePath())) return;
  mkdirSync(backupDir(), { recursive: true });
  const day = today();
  const files = (await readdir(backupDir())).filter((f) => /^auto-.*\.db$/.test(f)).sort();
  if (!files.some((f) => f.startsWith(`auto-${day}`))) {
    copyDatabase(path.join(backupDir(), `auto-${day}.db`));
    files.push(`auto-${day}.db`);
  }
  for (const old of files.slice(0, Math.max(0, files.length - KEEP_BACKUPS))) {
    await rm(path.join(backupDir(), old), { force: true });
  }
}

/** File → Save backup. */
export async function saveBackup() {
  const { canceled, filePath } = await dialog.showSaveDialog(state.mainWindow, {
    title: "Зберегти резервну копію прогресу",
    defaultPath: path.join(app.getPath("documents"), `help-english-${today()}.db`),
    filters: FILE_FILTER,
  });
  if (canceled || !filePath) return;
  try {
    await rm(filePath, { force: true });
    copyDatabase(filePath);
    await dialog.showMessageBox(state.mainWindow, {
      type: "info",
      message: "Резервну копію збережено",
      detail: `${filePath}\n\nЩоб перенести прогрес на інший комп'ютер, відкрий цей файл там через меню «Файл → Відновити з копії».`,
    });
  } catch (error) {
    log(`Backup failed: ${error.stack ?? error}`);
    dialog.showErrorBox("Не вдалося зберегти копію", error.message);
  }
}

/** File → Restore from backup: stops the server, swaps the database, starts it again. */
export async function restoreBackup() {
  const { mainWindow } = state;
  const { canceled, filePaths } = await dialog.showOpenDialog(mainWindow, {
    title: "Відновити прогрес із копії",
    defaultPath: existsSync(backupDir()) ? backupDir() : app.getPath("documents"),
    filters: FILE_FILTER,
    properties: ["openFile"],
  });
  const file = filePaths?.[0];
  if (canceled || !file) return;
  try {
    validateProgressFile(file);
  } catch (error) {
    dialog.showErrorBox("Не вдалося відновити", error.message);
    return;
  }
  const { response } = await dialog.showMessageBox(mainWindow, {
    type: "question",
    buttons: ["Відновити", "Скасувати"],
    defaultId: 0,
    cancelId: 1,
    message: "Замінити поточний прогрес цією копією?",
    detail:
      "Поточний прогрес спершу буде збережено в папці резервних копій, тож його можна повернути.",
  });
  if (response !== 0) return;

  state.restarting = true;
  try {
    await stopServer();
    await replaceDatabase(file, "before-restore");
    await startServer();
    await mainWindow.loadURL(state.origin);
  } catch (error) {
    log(`Restore failed: ${error.stack ?? error}`);
    dialog.showErrorBox("Не вдалося відновити", error.message);
    app.quit();
  } finally {
    state.restarting = false;
  }
}
