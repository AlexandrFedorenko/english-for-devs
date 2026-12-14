/*
 * Sync through a folder the user already syncs (iCloud Drive, Dropbox, Google
 * Drive, OneDrive): the app writes a consistent copy of its database there, and
 * on another computer offers to load a newer copy at start-up. No servers.
 */
import { dialog } from "electron";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { rename, rm } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import os from "node:os";
import path from "node:path";
import { copyDatabase, replaceDatabase, validateProgressFile } from "./backup.mjs";
import { databasePath, log, saveSettings, state } from "./context.mjs";

const SYNC_SUBDIR = "Help English";
export const SYNC_INTERVAL_MS = 15 * 60_000;

function deviceId() {
  state.settings.deviceId ??= randomUUID();
  return state.settings.deviceId;
}

const syncPaths = (folder) => ({
  db: path.join(folder, SYNC_SUBDIR, "progress.db"),
  meta: path.join(folder, SYNC_SUBDIR, "progress.json"),
});

function readSyncMeta(folder) {
  try {
    return JSON.parse(readFileSync(syncPaths(folder).meta, "utf8"));
  } catch {
    return null;
  }
}

/** Last local change: the database or its write-ahead log. */
function localChangedAt() {
  return Math.max(
    ...["", "-wal"].map((suffix) => {
      try {
        return statSync(databasePath() + suffix).mtimeMs;
      } catch {
        return 0;
      }
    }),
  );
}

/** Writes the local progress to the sync folder if it changed since the last sync. */
export async function pushSync(force = false) {
  const { settings } = state;
  const folder = settings.syncFolder;
  if (!folder || !existsSync(databasePath())) return;
  if (!force && settings.lastSync && localChangedAt() <= Date.parse(settings.lastSync)) return;
  // Never overwrite a newer copy from another computer that this one has not seen yet.
  const remote = readSyncMeta(folder);
  if (
    remote &&
    remote.deviceId !== deviceId() &&
    (!settings.lastSync || Date.parse(remote.updatedAt) > Date.parse(settings.lastSync))
  ) {
    log("Sync push skipped: the sync folder has newer progress from another computer");
    return;
  }
  try {
    const { db, meta } = syncPaths(folder);
    mkdirSync(path.dirname(db), { recursive: true });
    const temp = `${db}.${deviceId()}.tmp`;
    await rm(temp, { force: true });
    copyDatabase(temp);
    await rename(temp, db);
    const now = new Date().toISOString();
    writeFileSync(
      meta,
      JSON.stringify({ updatedAt: now, deviceId: deviceId(), deviceName: os.hostname() }, null, 2),
    );
    settings.lastSync = now;
    saveSettings();
    log(`Synced to ${folder}`);
  } catch (error) {
    log(`Sync push failed: ${error.stack ?? error}`);
  }
}

/** Before the server starts: offer a newer copy written by another computer. */
export async function pullSync() {
  const { settings } = state;
  const folder = settings.syncFolder;
  if (!folder) return;
  const meta = readSyncMeta(folder);
  const remote = syncPaths(folder).db;
  if (!meta || meta.deviceId === deviceId() || !existsSync(remote)) return;
  if (settings.lastSync && Date.parse(meta.updatedAt) <= Date.parse(settings.lastSync)) return;
  const when = new Date(meta.updatedAt).toLocaleString("uk-UA");
  // HELP_ENGLISH_SYNC_ANSWER=load|keep answers the dialog in automated tests.
  const scripted = process.env.HELP_ENGLISH_SYNC_ANSWER;
  const { response } = scripted
    ? { response: scripted === "load" ? 0 : 1 }
    : await dialog.showMessageBox({
        type: "question",
        buttons: ["Завантажити", "Залишити поточний"],
        defaultId: 1,
        cancelId: 1,
        message: "Знайдено новіший прогрес з іншого комп'ютера",
        detail: `Комп'ютер «${meta.deviceName ?? "інший"}», ${when}. Поточний прогрес спершу буде збережено в папці резервних копій.`,
      });
  if (response !== 0) {
    settings.lastSync = meta.updatedAt;
    saveSettings();
    return;
  }
  try {
    validateProgressFile(remote);
    await replaceDatabase(remote, "before-sync");
    settings.lastSync = new Date().toISOString();
    saveSettings();
    log(`Loaded progress from ${meta.deviceName}`);
  } catch (error) {
    log(`Sync pull failed: ${error.stack ?? error}`);
    dialog.showErrorBox("Не вдалося завантажити прогрес", error.message);
  }
}

/** File → Sync folder: choose the folder and write the first copy there. */
export async function chooseSyncFolder() {
  const { mainWindow, settings } = state;
  const { canceled, filePaths } = await dialog.showOpenDialog(mainWindow, {
    title: "Папка для синхронізації (iCloud Drive, Dropbox, Google Drive…)",
    properties: ["openDirectory", "createDirectory"],
  });
  if (canceled || !filePaths[0]) return;
  settings.syncFolder = filePaths[0];
  delete settings.lastSync;
  saveSettings();
  const meta = readSyncMeta(filePaths[0]);
  if (meta && meta.deviceId !== deviceId()) {
    await dialog.showMessageBox(mainWindow, {
      message: "У цій папці вже є прогрес з іншого комп'ютера",
      detail:
        "Перезапусти Help English, щоб завантажити його, або натисни «Синхронізувати зараз», щоб замінити його прогресом з цього комп'ютера.",
    });
  } else {
    await pushSync(true);
  }
}
