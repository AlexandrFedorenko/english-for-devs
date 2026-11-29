import {
  app,
  BrowserWindow,
  dialog,
  Menu,
  screen,
  session,
  shell,
  systemPreferences,
  utilityProcess,
} from "electron";
import { appendFileSync, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { copyFile, readdir, readFile, rename, rm } from "node:fs/promises";
import net from "node:net";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

/*
 * Help English desktop shell.
 *
 * The course is a Next.js app. This process starts its standalone server in an
 * Electron utility process (Electron's own Node, no extra runtime), shows the
 * course in a window, keeps the learner's database safe with daily copies, and
 * offers backup and restore from the menu. Everything lives in the per-user
 * data folder: Application Support on macOS, %APPDATA% on Windows.
 */

const DEFAULT_PORT = 32190;
const KEEP_BACKUPS = 14;

const profileDirectory = app.commandLine.getSwitchValue("user-data-dir");
if (profileDirectory) app.setPath("userData", path.resolve(profileDirectory));

const isMac = process.platform === "darwin";
const dataDir = () => app.getPath("userData");
const databasePath = () => path.join(dataDir(), "app.db");
const backupDir = () => path.join(dataDir(), "backups");
const logPath = () => path.join(dataDir(), "logs", "app.log");
const settingsPath = () => path.join(dataDir(), "settings.json");

let server;
let origin;
let mainWindow;
let quitting = false;
let restarting = false;
let settings = {};

/* ------------------------------- Logging ------------------------------- */

function log(message) {
  try {
    const file = logPath();
    mkdirSync(path.dirname(file), { recursive: true });
    if (existsSync(file) && statSync(file).size > 1_000_000) writeFileSync(file, "");
    appendFileSync(file, `[${new Date().toISOString()}] ${message.trimEnd()}\n`);
  } catch {
    // Logging must never stop the app.
  }
}

/* ------------------------------ Settings ------------------------------- */

async function loadSettings() {
  try {
    settings = JSON.parse(await readFile(settingsPath(), "utf8"));
  } catch {
    settings = {};
  }
}

function saveSettings() {
  try {
    mkdirSync(dataDir(), { recursive: true });
    writeFileSync(settingsPath(), JSON.stringify(settings, null, 2));
  } catch (error) {
    log(`Could not save settings: ${error.message}`);
  }
}

/* -------------------------------- Port --------------------------------- */

function tryListen(port) {
  return new Promise((resolve) => {
    const probe = net.createServer();
    probe.once("error", () => resolve(null));
    probe.listen(port, "127.0.0.1", () => {
      const { port: bound } = probe.address();
      probe.close(() => resolve(bound));
    });
  });
}

/**
 * The page origin includes the port, and the browser keeps the theme and
 * unfinished lesson drafts per origin. So the same port is reused on every
 * launch, and a new one is chosen (and remembered) only if it is taken.
 */
async function choosePort() {
  const saved = Number(settings.port) || DEFAULT_PORT;
  const port = (await tryListen(saved)) ?? (await tryListen(0));
  if (!port) throw new Error("Не вдалося знайти вільний локальний порт.");
  if (port !== settings.port) {
    settings.port = port;
    saveSettings();
  }
  return port;
}

/* ------------------------------- Backups ------------------------------- */

function stamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}_${pad(date.getHours())}-${pad(date.getMinutes())}`;
}

/** Consistent copy, safe while the server has the database open. */
function copyDatabase(target) {
  const db = new DatabaseSync(databasePath());
  try {
    db.exec(`VACUUM INTO '${target.replaceAll("'", "''")}'`);
  } finally {
    db.close();
  }
}

/** Throws a learner-facing message if the file is not a Help English progress file. */
function validateProgressFile(file) {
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

/** One automatic copy per day, the last KEEP_BACKUPS kept. */
async function dailyBackup() {
  if (!existsSync(databasePath())) return;
  mkdirSync(backupDir(), { recursive: true });
  const today = stamp().slice(0, 10);
  const files = (await readdir(backupDir())).filter((f) => /^auto-.*\.db$/.test(f)).sort();
  if (!files.some((f) => f.startsWith(`auto-${today}`))) {
    copyDatabase(path.join(backupDir(), `auto-${today}.db`));
    files.push(`auto-${today}.db`);
  }
  for (const old of files.slice(0, Math.max(0, files.length - KEEP_BACKUPS))) {
    await rm(path.join(backupDir(), old), { force: true });
  }
}

async function saveBackup() {
  const { canceled, filePath } = await dialog.showSaveDialog(mainWindow, {
    title: "Зберегти резервну копію прогресу",
    defaultPath: path.join(app.getPath("documents"), `help-english-${stamp().slice(0, 10)}.db`),
    filters: [{ name: "Прогрес Help English", extensions: ["db"] }],
  });
  if (canceled || !filePath) return;
  try {
    await rm(filePath, { force: true });
    copyDatabase(filePath);
    await dialog.showMessageBox(mainWindow, {
      type: "info",
      message: "Резервну копію збережено",
      detail: `${filePath}\n\nЩоб перенести прогрес на інший комп'ютер, відкрий цей файл там через меню «Файл → Відновити з копії».`,
    });
  } catch (error) {
    log(`Backup failed: ${error.stack ?? error}`);
    dialog.showErrorBox("Не вдалося зберегти копію", error.message);
  }
}

async function restoreBackup() {
  const { canceled, filePaths } = await dialog.showOpenDialog(mainWindow, {
    title: "Відновити прогрес із копії",
    defaultPath: existsSync(backupDir()) ? backupDir() : app.getPath("documents"),
    filters: [{ name: "Прогрес Help English", extensions: ["db"] }],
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

  restarting = true;
  try {
    await stopServer();
    const db = databasePath();
    if (existsSync(db)) {
      mkdirSync(backupDir(), { recursive: true });
      copyDatabase(path.join(backupDir(), `before-restore-${stamp()}.db`));
    }
    const incoming = `${db}.incoming`;
    await copyFile(file, incoming);
    await Promise.all(["", "-wal", "-shm"].map((suffix) => rm(db + suffix, { force: true })));
    await rename(incoming, db);
    await startServer();
    await mainWindow.loadURL(origin);
  } catch (error) {
    log(`Restore failed: ${error.stack ?? error}`);
    dialog.showErrorBox("Не вдалося відновити", error.message);
    app.quit();
  } finally {
    restarting = false;
  }
}

/* -------------------------------- Server ------------------------------- */

async function waitUntilReady(child) {
  const deadline = Date.now() + 40_000;
  let exited = false;
  child.once("exit", () => (exited = true));
  while (Date.now() < deadline) {
    if (exited) throw new Error("Локальний процес курсу завершився під час запуску.");
    try {
      const res = await fetch(`${origin}/`, { signal: AbortSignal.timeout(3000) });
      await res.body?.cancel();
      if (res.ok) return;
    } catch {
      // Not listening yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error("Курс не запустився вчасно.");
}

async function startServer() {
  const port = await choosePort();
  origin = `http://127.0.0.1:${port}`;
  const serverDir = app.isPackaged
    ? path.join(process.resourcesPath, "server")
    : path.join(import.meta.dirname, "..", ".next", "standalone");

  const child = utilityProcess.fork(path.join(serverDir, "server.js"), [], {
    cwd: serverDir,
    serviceName: "Help English server",
    stdio: "pipe",
    execArgv: ["--disable-warning=ExperimentalWarning"],
    env: {
      ...process.env,
      PORT: String(port),
      HOSTNAME: "127.0.0.1",
      NODE_ENV: "production",
      DATABASE_PATH: databasePath(),
      TTS_CACHE_DIR: path.join(dataDir(), "voice-cache"),
      NEXT_TELEMETRY_DISABLED: "1",
    },
  });
  server = child;
  child.stdout?.on("data", (chunk) => log(chunk.toString()));
  child.stderr?.on("data", (chunk) => log(chunk.toString()));
  child.once("exit", (code) => {
    log(`Server exited (${code})`);
    if (server === child) server = undefined;
    if (!quitting && !restarting && mainWindow) {
      dialog.showErrorBox(
        "Help English",
        "Локальний процес курсу несподівано зупинився. Відкрий застосунок ще раз. Прогрес збережено.",
      );
      app.quit();
    }
  });
  await waitUntilReady(child);
  log(`Server ready at ${origin}`);
}

function stopServer() {
  const child = server;
  if (!child) return Promise.resolve();
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, 5000);
    child.once("exit", () => {
      clearTimeout(timer);
      resolve();
    });
    child.kill();
  });
}

/* -------------------------------- Window ------------------------------- */

function savedBounds() {
  const bounds = settings.window;
  if (!bounds?.width || !bounds?.height) return { width: 1150, height: 850 };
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
  if (!mainWindow || mainWindow.isDestroyed()) return;
  settings.window = {
    ...(mainWindow.isMaximized() || mainWindow.isFullScreen()
      ? (settings.window ?? {})
      : mainWindow.getBounds()),
    maximized: mainWindow.isMaximized(),
  };
  saveSettings();
}

function openExternal(url) {
  try {
    if (new URL(url).protocol === "https:") void shell.openExternal(url).catch(console.error);
  } catch {
    // Ignore malformed navigation targets.
  }
}

function sameOrigin(url) {
  try {
    return new URL(url).origin === origin;
  } catch {
    return false;
  }
}

function createWindow() {
  const bounds = savedBounds();
  mainWindow = new BrowserWindow({
    ...bounds,
    minWidth: 375,
    minHeight: 560,
    title: "Help English",
    backgroundColor: "#0b0e14",
    icon: isMac ? undefined : path.join(import.meta.dirname, "icon.png"),
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false },
  });
  if (settings.window?.maximized) mainWindow.maximize();
  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (sameOrigin(url) || url.startsWith("file:")) return;
    event.preventDefault();
    openExternal(url);
  });
  mainWindow.webContents.on("will-redirect", (event, url) => {
    if (!sameOrigin(url)) event.preventDefault();
  });
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    openExternal(url);
    return { action: "deny" };
  });
  mainWindow.on("close", rememberBounds);
  return mainWindow.loadFile(path.join(import.meta.dirname, "loading.html"));
}

function buildMenu() {
  const file = {
    label: "Файл",
    submenu: [
      { label: "Зберегти резервну копію…", accelerator: "CmdOrCtrl+S", click: saveBackup },
      { label: "Відновити з копії…", click: restoreBackup },
      { type: "separator" },
      { label: "Відкрити папку з даними", click: () => shell.openPath(dataDir()) },
      { label: "Відкрити журнал роботи", click: () => shell.openPath(logPath()) },
      ...(isMac ? [] : [{ type: "separator" }, { role: "quit", label: "Вийти" }]),
    ],
  };
  const template = [
    ...(isMac
      ? [
          {
            label: app.name,
            submenu: [
              { role: "about", label: "Про Help English" },
              { type: "separator" },
              { role: "hide", label: "Сховати" },
              { role: "hideOthers", label: "Сховати інші" },
              { type: "separator" },
              { role: "quit", label: "Вийти" },
            ],
          },
        ]
      : []),
    file,
    {
      label: "Редагування",
      submenu: [
        { role: "undo", label: "Скасувати" },
        { role: "redo", label: "Повторити" },
        { type: "separator" },
        { role: "cut", label: "Вирізати" },
        { role: "copy", label: "Копіювати" },
        { role: "paste", label: "Вставити" },
        { role: "selectAll", label: "Виділити все" },
      ],
    },
    {
      label: "Вигляд",
      submenu: [
        { role: "reload", label: "Оновити" },
        { type: "separator" },
        { role: "resetZoom", label: "Звичайний розмір" },
        { role: "zoomIn", label: "Збільшити" },
        { role: "zoomOut", label: "Зменшити" },
        { type: "separator" },
        { role: "togglefullscreen", label: "На весь екран" },
      ],
    },
    { role: "windowMenu", label: "Вікно" },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

/* -------------------------------- Start -------------------------------- */

async function start() {
  await loadSettings();
  log(`Starting ${app.getVersion()} on ${process.platform}-${process.arch}`);
  buildMenu();
  // Clipboard for "copy prompt" and the microphone for the pronunciation check, only for the course.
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
      requestingOrigin === origin &&
      (permission === "clipboard-sanitized-write" || permission === "media"),
  );
  const shown = createWindow();
  await dailyBackup().catch((error) => log(`Daily backup failed: ${error.stack ?? error}`));
  await startServer();
  await shown;
  await mainWindow.loadURL(origin);
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.setAboutPanelOptions?.({
    applicationName: "Help English",
    copyright: "Особистий курс англійської",
  });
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
      log(`Start failed: ${error.stack ?? error}`);
      if (!quitting) {
        dialog.showErrorBox(
          "Не вдалося відкрити Help English",
          `${error.message}\n\nПодробиці: ${logPath()}`,
        );
      }
      app.quit();
    });
}
