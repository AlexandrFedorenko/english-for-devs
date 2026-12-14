/*
 * Desktop preferences for the course's Settings page, exposed through
 * preload.cjs. Only pages of the course itself may call these handlers.
 */
import { app, ipcMain } from "electron";
import { sameOrigin, saveSettings, state, today } from "./context.mjs";
import { DEFAULT_REMINDER, remind, updateTray } from "./reminders.mjs";
import { chooseSyncFolder, pushSync } from "./sync.mjs";

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

function preferences() {
  const { settings } = state;
  return {
    reminder: { ...DEFAULT_REMINDER, ...settings.reminder },
    openAtLogin: app.getLoginItemSettings().openAtLogin,
    syncFolder: settings.syncFolder ?? null,
    lastSync: settings.lastSync ?? null,
  };
}

async function applyChanges(changes) {
  const { settings } = state;
  if (changes?.reminder) {
    const time = TIME.test(changes.reminder.time ?? "")
      ? changes.reminder.time
      : DEFAULT_REMINDER.time;
    settings.reminder = { enabled: Boolean(changes.reminder.enabled), time };
    // A changed time today should still fire today.
    if (settings.lastReminder === today()) delete settings.lastReminder;
    saveSettings();
    updateTray();
  }
  if (typeof changes?.openAtLogin === "boolean") {
    app.setLoginItemSettings({ openAtLogin: changes.openAtLogin });
  }
  if (changes?.testReminder) void remind();
  if (changes?.syncFolder === null) {
    delete settings.syncFolder;
    delete settings.lastSync;
    saveSettings();
  }
  if (changes?.syncNow) await pushSync(true);
}

/** Registers a handler that answers only pages served by the course. */
function handle(channel, handler) {
  ipcMain.handle(channel, (event, ...args) =>
    sameOrigin(event.senderFrame?.url ?? "") ? handler(...args) : null,
  );
}

export function registerIpc() {
  handle("preferences:get", () => preferences());
  handle("preferences:set", async (changes) => {
    await applyChanges(changes);
    return preferences();
  });
  handle("sync:choose", async () => {
    await chooseSyncFolder();
    return preferences();
  });
}
