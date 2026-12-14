/*
 * Shared state of the desktop shell: where files live, the mutable runtime
 * state (server, window, settings) and the log. Every other module imports
 * from here, so this file imports nothing from the app.
 */
import { app } from "electron";
import { appendFileSync, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const isMac = process.platform === "darwin";

/** The desktop folder: main.mjs, preload.cjs, loading.html, icon.png, package.json. */
export const shellDir = path.join(import.meta.dirname, "..");

export const dataDir = () => app.getPath("userData");
export const databasePath = () => path.join(dataDir(), "app.db");
export const backupDir = () => path.join(dataDir(), "backups");
export const logPath = () => path.join(dataDir(), "logs", "app.log");
const settingsPath = () => path.join(dataDir(), "settings.json");

/** Runtime state shared between modules. */
export const state = {
  /** The Next.js server running in an Electron utility process. */
  server: undefined,
  /** `http://127.0.0.1:<port>` of that server. */
  origin: undefined,
  mainWindow: undefined,
  tray: undefined,
  /** The app is quitting: closing the window must not hide it in the tray. */
  quitting: false,
  /** The server is being restarted on purpose (restore from backup). */
  restarting: false,
  /** Contents of settings.json: port, window bounds, reminder, sync folder… */
  settings: {},
};

/** Appends a line to the log file; the file is cleared once it passes 1 MB. */
export function log(message) {
  try {
    const file = logPath();
    mkdirSync(path.dirname(file), { recursive: true });
    if (existsSync(file) && statSync(file).size > 1_000_000) writeFileSync(file, "");
    appendFileSync(file, `[${new Date().toISOString()}] ${message.trimEnd()}\n`);
  } catch {
    // Logging must never stop the app.
  }
}

export async function loadSettings() {
  try {
    state.settings = JSON.parse(await readFile(settingsPath(), "utf8"));
  } catch {
    state.settings = {};
  }
}

export function saveSettings() {
  try {
    mkdirSync(dataDir(), { recursive: true });
    writeFileSync(settingsPath(), JSON.stringify(state.settings, null, 2));
  } catch (error) {
    log(`Could not save settings: ${error.message}`);
  }
}

/** Local date and time for file names: `2026-12-14_18-05`. */
export function stamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}_${pad(date.getHours())}-${pad(date.getMinutes())}`;
}

/** Local date: `2026-12-14`. */
export const today = () => stamp().slice(0, 10);

/** True for URLs served by the course itself. */
export function sameOrigin(url) {
  try {
    return new URL(url).origin === state.origin;
  } catch {
    return false;
  }
}
