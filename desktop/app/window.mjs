/*
 * The main window: remembered size and position, links that leave the course
 * open in the system browser, and closing to the tray when reminders are on.
 */
import { app, BrowserWindow, screen, shell } from "electron";
import path from "node:path";
import { isMac, sameOrigin, saveSettings, shellDir, state } from "./context.mjs";

const DEFAULT_SIZE = { width: 1150, height: 850 };

/** Saved bounds if they are still on a connected display, else only the size. */
function savedBounds() {
  const bounds = state.settings.window;
  if (!bounds?.width || !bounds?.height) return DEFAULT_SIZE;
  const visible = screen.getAllDisplays().some(({ workArea: a }) => {
    return (
      bounds.x < a.x + a.width - 100 &&
      bounds.x + bounds.width > a.x + 100 &&
      bounds.y >= a.y - 20 &&
      bounds.y < a.y + a.height - 100
    );
  });
  return visible ? bounds : { width: bounds.width, height: bounds.height };
}

function rememberBounds() {
  const { mainWindow, settings } = state;
  if (!mainWindow || mainWindow.isDestroyed()) return;
  settings.window = {
    ...(mainWindow.isMaximized() || mainWindow.isFullScreen()
      ? (settings.window ?? {})
      : mainWindow.getBounds()),
    maximized: mainWindow.isMaximized(),
  };
  saveSettings();
}

/** Opens https links in the system browser; anything else is ignored. */
function openExternal(url) {
  try {
    if (new URL(url).protocol === "https:") void shell.openExternal(url).catch(console.error);
  } catch {
    // Ignore malformed navigation targets.
  }
}

/** Creates the window and shows the loading screen; resolves once it is shown. */
export function createWindow() {
  const window = new BrowserWindow({
    ...savedBounds(),
    minWidth: 375,
    minHeight: 560,
    title: "Help English",
    backgroundColor: "#0b0e14",
    icon: isMac ? undefined : path.join(shellDir, "icon.png"),
    webPreferences: {
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(shellDir, "preload.cjs"),
    },
  });
  state.mainWindow = window;
  if (state.settings.window?.maximized) window.maximize();
  window.webContents.on("will-navigate", (event, url) => {
    if (sameOrigin(url) || url.startsWith("file:")) return;
    event.preventDefault();
    openExternal(url);
  });
  window.webContents.on("will-redirect", (event, url) => {
    if (!sameOrigin(url)) event.preventDefault();
  });
  window.webContents.setWindowOpenHandler(({ url }) => {
    openExternal(url);
    return { action: "deny" };
  });
  window.on("close", (event) => {
    rememberBounds();
    // With reminders on, closing the window keeps the app in the tray / menu bar.
    if (state.settings.reminder?.enabled && !state.quitting) {
      event.preventDefault();
      window.hide();
      if (isMac) app.dock?.hide();
    }
  });
  return window.loadFile(path.join(shellDir, "loading.html"));
}

/** Brings the window back from the tray, the dock or a minimized state. */
export function showWindow() {
  const { mainWindow } = state;
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (isMac) app.dock?.show();
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
}
