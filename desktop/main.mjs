/*
 * Help English desktop shell (Electron main process).
 *
 * The course is a Next.js app. This process starts its standalone server in an
 * Electron utility process, shows the course in a window, keeps the learner's
 * database safe with daily copies, and offers backup, restore, folder sync,
 * reminders and an update check. Everything lives in the per-user data folder:
 * Application Support on macOS, %APPDATA% on Windows.
 *
 *   app/context.mjs    paths, shared state, settings file, log
 *   app/server.mjs     the Next.js server process
 *   app/window.mjs     the main window
 *   app/menu.mjs       the application menu
 *   app/backup.mjs     database copies, backup and restore
 *   app/sync.mjs       sync through a cloud folder
 *   app/reminders.mjs  daily notification and tray icon
 *   app/updates.mjs    GitHub release check
 *   app/ipc.mjs        preferences for the Settings page
 */
import { app, dialog, session, systemPreferences } from "electron";
import path from "node:path";
import { dailyBackup } from "./app/backup.mjs";
import { isMac, loadSettings, log, logPath, sameOrigin, state, today } from "./app/context.mjs";
import { registerIpc } from "./app/ipc.mjs";
import { buildMenu } from "./app/menu.mjs";
import { startReminderClock, updateTray } from "./app/reminders.mjs";
import { startServer } from "./app/server.mjs";
import { pullSync, pushSync, SYNC_INTERVAL_MS } from "./app/sync.mjs";
import { checkForUpdates } from "./app/updates.mjs";
import { createWindow, showWindow } from "./app/window.mjs";

// `--user-data-dir=<folder>` runs the app with a separate profile (used in tests).
const profileDirectory = app.commandLine.getSwitchValue("user-data-dir");
if (profileDirectory) app.setPath("userData", path.resolve(profileDirectory));

/** Clipboard for "copy prompt" and the microphone for the pronunciation check, only for the course. */
function grantCoursePermissions() {
  session.defaultSession.setPermissionRequestHandler((_contents, permission, callback, details) => {
    if (!sameOrigin(details.requestingUrl)) return callback(false);
    if (permission === "clipboard-sanitized-write") return callback(true);
    const audioOnly =
      permission === "media" && (details.mediaTypes ?? []).every((type) => type === "audio");
    if (!audioOnly) return callback(false);
    if (isMac) {
      systemPreferences
        .askForMediaAccess("microphone")
        .then(callback)
        .catch(() => callback(false));
    } else {
      callback(true);
    }
  });
  session.defaultSession.setPermissionCheckHandler(
    (_contents, permission, requestingOrigin) =>
      requestingOrigin === state.origin &&
      (permission === "clipboard-sanitized-write" || permission === "media"),
  );
}

async function start() {
  await loadSettings();
  log(`Starting ${app.getVersion()} on ${process.platform}-${process.arch}`);
  buildMenu();
  registerIpc();
  updateTray();
  startReminderClock();
  grantCoursePermissions();
  const shown = createWindow();
  await dailyBackup().catch((error) => log(`Daily backup failed: ${error.stack ?? error}`));
  await shown;
  await pullSync();
  await startServer();
  setInterval(() => void pushSync(), SYNC_INTERVAL_MS);
  await state.mainWindow.loadURL(state.origin);
  if (state.settings.lastUpdateCheck !== today()) void checkForUpdates(false);
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.setAboutPanelOptions?.({
    applicationName: "Help English",
    copyright: "Особистий курс англійської",
  });
  app.on("second-instance", showWindow);
  app.on("activate", showWindow);
  let syncedOnQuit = false;
  app.on("before-quit", (event) => {
    state.quitting = true;
    if (state.settings.syncFolder && !syncedOnQuit) {
      // Save the latest progress to the sync folder before the server stops.
      event.preventDefault();
      syncedOnQuit = true;
      void pushSync().finally(() => app.quit());
      return;
    }
    state.server?.kill();
  });
  app.on("window-all-closed", () => app.quit());
  app
    .whenReady()
    .then(start)
    .catch((error) => {
      log(`Start failed: ${error.stack ?? error}`);
      if (!state.quitting) {
        dialog.showErrorBox(
          "Не вдалося відкрити Help English",
          `${error.message}\n\nПодробиці: ${logPath()}`,
        );
      }
      app.quit();
    });
}
