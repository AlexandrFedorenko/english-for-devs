import { app, BrowserWindow, dialog, shell, session } from "electron";
import { fork } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const port = 32190;
const origin = `http://127.0.0.1:${port}`;
const profileDirectory = app.commandLine.getSwitchValue("user-data-dir");
if (profileDirectory) app.setPath("userData", path.resolve(profileDirectory));

let server;
let mainWindow;
let quitting = false;

function startServer(databasePath, importPath) {
  const serverDir = path.join(process.resourcesPath, "server");
  const env = {
    ...process.env,
    PORT: String(port),
    HOSTNAME: "127.0.0.1",
    NODE_ENV: "production",
    DATABASE_PATH: databasePath,
    NEXT_TELEMETRY_DISABLED: "1",
  };
  delete env.NODE_OPTIONS;

  server = fork(path.join(import.meta.dirname, "server.mjs"), [serverDir, importPath ?? ""], {
    execPath: path.join(process.resourcesPath, "runtime", "node"),
    execArgv: [],
    env,
    cwd: serverDir,
    stdio: ["ignore", "pipe", "pipe", "ipc"],
  });
  const child = server;
  let output = "";

  return new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error("Локальний процес не запустився вчасно.")),
      30000,
    );
    function finish(error) {
      clearTimeout(timer);
      if (error) reject(error);
      else resolve();
    }

    child.once("error", finish);
    child.once("exit", (code, signal) => {
      finish(new Error(output.trim() || `Локальний процес завершився (${signal ?? code}).`));
      if (!quitting && mainWindow) {
        dialog.showErrorBox(
          "Help English",
          "Локальний процес завершив роботу. Відкрий застосунок ще раз.",
        );
        app.quit();
      }
    });
    child.stderr.on("data", (chunk) => {
      output = (output + chunk.toString()).slice(-3000);
    });
    let startup = "";
    child.stdout.on("data", (chunk) => {
      startup = (startup + chunk.toString()).slice(-1000);
      if (startup.includes("Ready in")) finish();
    });
  });
}

function openExternal(url) {
  try {
    if (new URL(url).protocol === "https:") void shell.openExternal(url).catch(console.error);
  } catch {
    // Ignore malformed navigation targets.
  }
}

async function start() {
  const databasePath = path.join(app.getPath("userData"), "app.db");
  const importPath = existsSync(databasePath) ? undefined : process.env.HELP_ENGLISH_IMPORT_DB;
  await startServer(databasePath, importPath);
  const health = await fetch(origin, { signal: AbortSignal.timeout(15000) });
  if (!health.ok) throw new Error(`Курс повернув помилку (${health.status}).`);
  await health.body?.cancel();

  session.defaultSession.setPermissionRequestHandler((_contents, permission, callback, details) =>
    callback(
      permission === "clipboard-sanitized-write" &&
        new URL(details.requestingUrl).origin === origin,
    ),
  );
  session.defaultSession.setPermissionCheckHandler(
    (_contents, permission, requestingOrigin) =>
      permission === "clipboard-sanitized-write" && requestingOrigin === origin,
  );
  mainWindow = new BrowserWindow({
    width: 1150,
    height: 850,
    minWidth: 375,
    minHeight: 560,
    show: false,
    backgroundColor: "#0b0e14",
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false },
  });
  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (new URL(url).origin === origin) return;
    event.preventDefault();
    openExternal(url);
  });
  mainWindow.webContents.on("will-redirect", (event, url) => {
    if (new URL(url).origin !== origin) event.preventDefault();
  });
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    openExternal(url);
    return { action: "deny" };
  });
  mainWindow.once("ready-to-show", () => mainWindow.show());
  await mainWindow.loadURL(origin);
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.show();
    mainWindow.focus();
  });
  app.on("before-quit", () => {
    quitting = true;
    server?.kill();
  });
  app.on("window-all-closed", () => app.quit());
  app
    .whenReady()
    .then(start)
    .catch((error) => {
      console.error(error);
      if (!quitting) dialog.showErrorBox("Не вдалося відкрити Help English", error.message);
      app.quit();
    });
}
