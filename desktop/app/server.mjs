/*
 * The course server: the Next.js standalone build, run in an Electron utility
 * process (Electron's own Node, no extra runtime) on a fixed local port.
 */
import { app, dialog, utilityProcess } from "electron";
import net from "node:net";
import path from "node:path";
import { databasePath, dataDir, log, saveSettings, shellDir, state } from "./context.mjs";

const DEFAULT_PORT = 32190;
const START_TIMEOUT_MS = 40_000;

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
  const { settings } = state;
  const saved = Number(settings.port) || DEFAULT_PORT;
  const port = (await tryListen(saved)) ?? (await tryListen(0));
  if (!port) throw new Error("Не вдалося знайти вільний локальний порт.");
  if (port !== settings.port) {
    settings.port = port;
    saveSettings();
  }
  return port;
}

async function waitUntilReady(child) {
  const deadline = Date.now() + START_TIMEOUT_MS;
  let exited = false;
  child.once("exit", () => (exited = true));
  while (Date.now() < deadline) {
    if (exited) throw new Error("Локальний процес курсу завершився під час запуску.");
    try {
      const res = await fetch(`${state.origin}/`, { signal: AbortSignal.timeout(3000) });
      await res.body?.cancel();
      if (res.ok) return;
    } catch {
      // Not listening yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error("Курс не запустився вчасно.");
}

/** Starts the server and resolves once it answers; sets `state.origin`. */
export async function startServer() {
  const port = await choosePort();
  state.origin = `http://127.0.0.1:${port}`;
  const serverDir = app.isPackaged
    ? path.join(process.resourcesPath, "server")
    : path.join(shellDir, "..", ".next", "standalone");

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
  state.server = child;
  child.stdout?.on("data", (chunk) => log(chunk.toString()));
  child.stderr?.on("data", (chunk) => log(chunk.toString()));
  child.once("exit", (code) => {
    log(`Server exited (${code})`);
    if (state.server === child) state.server = undefined;
    if (!state.quitting && !state.restarting && state.mainWindow) {
      dialog.showErrorBox(
        "Help English",
        "Локальний процес курсу несподівано зупинився. Відкрий застосунок ще раз. Прогрес збережено.",
      );
      app.quit();
    }
  });
  await waitUntilReady(child);
  log(`Server ready at ${state.origin}`);
}

/** Stops the server; resolves when it exits (or after 5 s). */
export function stopServer() {
  const child = state.server;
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
