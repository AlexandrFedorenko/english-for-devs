/*
 * Daily reminder: a notification with today's plan at the chosen time, and a
 * tray / menu-bar icon that keeps the app running while reminders are on.
 */
import { app, Menu, nativeImage, Notification, Tray } from "electron";
import path from "node:path";
import { isMac, log, saveSettings, shellDir, stamp, state } from "./context.mjs";
import { showWindow } from "./window.mjs";

export const DEFAULT_REMINDER = { enabled: false, time: "19:00" };

/** Shows the tray icon while reminders are on and removes it otherwise. */
export function updateTray() {
  if (!state.settings.reminder?.enabled) {
    state.tray?.destroy();
    state.tray = undefined;
    return;
  }
  if (state.tray) return;
  const size = isMac ? 18 : 16;
  const icon = nativeImage
    .createFromPath(path.join(shellDir, "icon.png"))
    .resize({ width: size, height: size });
  const tray = new Tray(icon);
  tray.setToolTip("Help English");
  tray.setContextMenu(
    Menu.buildFromTemplate([
      { label: "Відкрити Help English", click: showWindow },
      { type: "separator" },
      { label: "Вийти", click: () => app.quit() },
    ]),
  );
  tray.on("click", showWindow);
  state.tray = tray;
}

/** Shows the reminder with today's cards, mistakes and next lesson from /api/today. */
export async function remind() {
  let body = "Час для англійської: кілька хвилин сьогодні.";
  try {
    const today = await (await fetch(`${state.origin}/api/today`)).json();
    const parts = [];
    if (today.cards) parts.push(`карток: ${today.cards}`);
    if (today.mistakes) parts.push(`помилок на повторення: ${today.mistakes}`);
    if (today.nextLesson) parts.push(`урок ${today.nextLesson}`);
    body = parts.length ? `Сьогодні: ${parts.join(", ")}.` : body;
    if (today.streak > 1) body += ` Не перервіть серію: ${today.streak} дн. поспіль!`;
  } catch (error) {
    log(`Reminder summary failed: ${error.message}`);
  }
  const notification = new Notification({ title: "Help English", body });
  notification.on("click", showWindow);
  notification.show();
}

/** Checks once a minute whether today's reminder is due. */
export function startReminderClock() {
  setInterval(() => {
    const { settings } = state;
    const reminder = settings.reminder;
    if (!reminder?.enabled) return;
    const now = stamp(new Date());
    const [day, time] = [now.slice(0, 10), now.slice(11).replace("-", ":")];
    if (time >= reminder.time && settings.lastReminder !== day) {
      settings.lastReminder = day;
      saveSettings();
      void remind();
    }
  }, 60_000);
}
