import {
  app,
  BrowserWindow,
  dialog,
  ipcMain,
  Menu,
  nativeImage,
  Notification,
  screen,
  session,
  shell,
  systemPreferences,
  Tray,
  utilityProcess,
} from "electron";
import {
  appendFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { copyFile, readdir, readFile, rename, rm } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import net from "node:net";
import os from "node:os";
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
let tray;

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
    webPreferences: {
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(import.meta.dirname, "preload.cjs"),
    },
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
  mainWindow.on("close", (event) => {
    rememberBounds();
    // With reminders on, closing the window keeps the app in the tray / menu bar.
    if (settings.reminder?.enabled && !quitting) {
      event.preventDefault();
      mainWindow.hide();
      if (isMac) app.dock?.hide();
    }
  });
  return mainWindow.loadFile(path.join(import.meta.dirname, "loading.html"));
}

function buildMenu() {
  const file = {
    label: "Файл",
    submenu: [
      { label: "Зберегти резервну копію…", accelerator: "CmdOrCtrl+S", click: saveBackup },
      { label: "Відновити з копії…", click: restoreBackup },
      { label: "Папка синхронізації…", click: chooseSyncFolder },
      { type: "separator" },
      { label: "Відкрити папку з даними", click: () => shell.openPath(dataDir()) },
      { label: "Відкрити журнал роботи", click: () => shell.openPath(logPath()) },
      ...(isMac ? [] : [{ label: "Перевірити оновлення…", click: () => checkForUpdates(true) }]),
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
              { label: "Перевірити оновлення…", click: () => checkForUpdates(true) },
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

/* -------------------------------- Sync --------------------------------- */

/*
 * Sync through a folder the user already syncs (iCloud Drive, Dropbox, Google
 * Drive, OneDrive): the app writes a consistent copy of its database there, and
 * on another computer offers to load a newer copy at start-up. No servers.
 */
const SYNC_SUBDIR = "Help English";

function deviceId() {
  settings.deviceId ??= randomUUID();
  return settings.deviceId;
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

async function pushSync(force = false) {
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
async function pullSync() {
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
    const db = databasePath();
    if (existsSync(db)) {
      mkdirSync(backupDir(), { recursive: true });
      copyDatabase(path.join(backupDir(), `before-sync-${stamp()}.db`));
    }
    const incoming = `${db}.incoming`;
    await copyFile(remote, incoming);
    await Promise.all(["", "-wal", "-shm"].map((suffix) => rm(db + suffix, { force: true })));
    await rename(incoming, db);
    settings.lastSync = new Date().toISOString();
    saveSettings();
    log(`Loaded progress from ${meta.deviceName}`);
  } catch (error) {
    log(`Sync pull failed: ${error.stack ?? error}`);
    dialog.showErrorBox("Не вдалося завантажити прогрес", error.message);
  }
}

async function chooseSyncFolder() {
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

/* ------------------------------- Updates ------------------------------- */

/** GitHub "owner/repo" from the app's package.json, set in the project's package.json. */
function releasesRepo() {
  try {
    const pkg = JSON.parse(readFileSync(path.join(import.meta.dirname, "package.json"), "utf8"));
    return typeof pkg.releases === "string" && /^[\w.-]+\/[\w.-]+$/.test(pkg.releases)
      ? pkg.releases
      : null;
  } catch {
    return null;
  }
}

const newer = (a, b) => {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) if ((pa[i] ?? 0) !== (pb[i] ?? 0)) return (pa[i] ?? 0) > (pb[i] ?? 0);
  return false;
};

async function checkForUpdates(manual) {
  const repo = releasesRepo();
  if (!repo) {
    if (manual) {
      await dialog.showMessageBox(mainWindow, {
        message: "Оновлення ще не налаштовані",
        detail: "Нові версії з'являтимуться тут, щойно для застосунку з'явиться сторінка релізів.",
      });
    }
    return;
  }
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "help-english-desktop" },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const release = await res.json();
    const latest = String(release.tag_name ?? "").replace(/^v/, "");
    settings.lastUpdateCheck = stamp().slice(0, 10);
    saveSettings();
    if (latest && newer(latest, app.getVersion())) {
      const { response } = await dialog.showMessageBox(mainWindow, {
        type: "info",
        buttons: ["Завантажити", "Пізніше"],
        defaultId: 0,
        cancelId: 1,
        message: `Доступна нова версія Help English ${latest}`,
        detail: `У вас версія ${app.getVersion()}. Прогрес збережеться: він зберігається окремо від застосунку.`,
      });
      if (response === 0) void shell.openExternal(release.html_url);
    } else if (manual) {
      await dialog.showMessageBox(mainWindow, { message: "У вас остання версія Help English." });
    }
  } catch (error) {
    log(`Update check failed: ${error.message}`);
    if (manual) dialog.showErrorBox("Не вдалося перевірити оновлення", error.message);
  }
}

/* ------------------------- Reminders and tray -------------------------- */

const DEFAULT_REMINDER = { enabled: false, time: "19:00" };

function showWindow() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (isMac) app.dock?.show();
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
}

function updateTray() {
  const wanted = Boolean(settings.reminder?.enabled);
  if (!wanted) {
    tray?.destroy();
    tray = undefined;
    return;
  }
  if (tray) return;
  const icon = nativeImage
    .createFromPath(path.join(import.meta.dirname, "icon.png"))
    .resize({ width: isMac ? 18 : 16, height: isMac ? 18 : 16 });
  tray = new Tray(icon);
  tray.setToolTip("Help English");
  tray.setContextMenu(
    Menu.buildFromTemplate([
      { label: "Відкрити Help English", click: showWindow },
      { type: "separator" },
      { label: "Вийти", click: () => app.quit() },
    ]),
  );
  tray.on("click", showWindow);
}

async function remind() {
  let body = "Час для англійської: кілька хвилин сьогодні.";
  try {
    const today = await (await fetch(`${origin}/api/today`)).json();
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
function startReminderClock() {
  setInterval(() => {
    const reminder = settings.reminder;
    if (!reminder?.enabled) return;
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const hhmm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const today = stamp(now).slice(0, 10);
    if (hhmm >= reminder.time && settings.lastReminder !== today) {
      settings.lastReminder = today;
      saveSettings();
      void remind();
    }
  }, 60_000);
}

function preferences() {
  return {
    reminder: { ...DEFAULT_REMINDER, ...settings.reminder },
    openAtLogin: app.getLoginItemSettings().openAtLogin,
    syncFolder: settings.syncFolder ?? null,
    lastSync: settings.lastSync ?? null,
  };
}

function registerIpc() {
  ipcMain.handle("preferences:get", (event) => {
    if (!sameOrigin(event.senderFrame?.url ?? "")) return null;
    return preferences();
  });
  ipcMain.handle("preferences:set", async (event, changes) => {
    if (!sameOrigin(event.senderFrame?.url ?? "")) return null;
    if (changes?.reminder) {
      const time = /^([01]\d|2[0-3]):[0-5]\d$/.test(changes.reminder.time ?? "")
        ? changes.reminder.time
        : DEFAULT_REMINDER.time;
      settings.reminder = { enabled: Boolean(changes.reminder.enabled), time };
      // A changed time today should still fire today.
      if (settings.lastReminder === stamp().slice(0, 10)) delete settings.lastReminder;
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
    return preferences();
  });
  ipcMain.handle("sync:choose", async (event) => {
    if (!sameOrigin(event.senderFrame?.url ?? "")) return null;
    await chooseSyncFolder();
    return preferences();
  });
}

/* -------------------------------- Start -------------------------------- */

async function start() {
  await loadSettings();
  log(`Starting ${app.getVersion()} on ${process.platform}-${process.arch}`);
  buildMenu();
  registerIpc();
  updateTray();
  startReminderClock();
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
  await shown;
  await pullSync();
  await startServer();
  setInterval(() => void pushSync(), 15 * 60_000);
  await mainWindow.loadURL(origin);
  if (settings.lastUpdateCheck !== stamp().slice(0, 10)) void checkForUpdates(false);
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
    quitting = true;
    if (settings.syncFolder && !syncedOnQuit) {
      // Save the latest progress to the sync folder before the server stops.
      event.preventDefault();
      syncedOnQuit = true;
      void pushSync().finally(() => app.quit());
      return;
    }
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
