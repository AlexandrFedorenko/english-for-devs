/*
 * Builds the desktop app: the Next.js standalone server inside an Electron shell.
 *
 *   node desktop/build.mjs                 macOS app for this Mac
 *   node desktop/build.mjs --win           Windows 10/11 (x64) app
 *   node desktop/build.mjs --mac --win     both (from a Mac)
 *   node desktop/build.mjs --skip-next     reuse the existing .next build
 *
 * The server runs on Electron's own Node and uses its built-in SQLite; the only
 * native module (ONNX Runtime for the voice) ships prebuilt binaries for every
 * platform. macOS builds need a Mac (ditto, hdiutil, codesign); the Windows
 * build works on macOS and on Windows.
 * Results go to build/desktop/: the app folders, .zip files and installers.
 */
import { execFile, spawnSync } from "node:child_process";
import { copyFile, cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { packager } from "@electron/packager";

const run = promisify(execFile);
const root = fileURLToPath(new URL("..", import.meta.url));
const out = path.join(root, "build", "desktop");
const project = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
const electron = JSON.parse(
  await readFile(path.join(root, "node_modules", "electron", "package.json"), "utf8"),
);
const APP_ID = "com.agendojo.helpenglish";
/** Files of the Electron shell that go into the app (see desktop/main.mjs). */
const SHELL_FILES = ["main.mjs", "preload.cjs", "loading.html", "icon.png", "app"];

const args = process.argv.slice(2);
const option = (name) => args.find((a) => a === `--${name}` || a.startsWith(`--${name}=`));
const macArg = option("mac");
const winArg = option("win");
const targets = [];
if (macArg || !winArg)
  targets.push({ platform: "darwin", arch: macArg?.split("=")[1] ?? process.arch });
if (winArg) targets.push({ platform: "win32", arch: winArg.split("=")[1] ?? "x64" });
if (targets.some((t) => t.platform === "darwin") && process.platform !== "darwin") {
  throw new Error("The macOS app can only be built on a Mac.");
}

if (!option("skip-next")) {
  // The desktop flavour of the Next.js build (see next.config.ts).
  const { status } = spawnSync("npm", ["run", "build", "--", "--webpack"], {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
    env: { ...process.env, HELP_ENGLISH_DESKTOP_BUILD: "1" },
  });
  if (status !== 0) process.exit(status ?? 1);
}

const standalone = path.join(root, ".next", "standalone");
if (!existsSync(path.join(standalone, "server.js"))) {
  throw new Error("No Next.js standalone build: run without --skip-next.");
}

/** A drag-to-Applications disk image, made with the system hdiutil. */
async function makeDmg(bundle, label) {
  const dmg = path.join(out, `Help-English-${label}.dmg`);
  const stage = await mkdtemp(path.join(tmpdir(), "help-english-dmg-"));
  try {
    await run("ditto", [
      path.join(bundle, "Help English.app"),
      path.join(stage, "Help English.app"),
    ]);
    await run("ln", ["-s", "/Applications", path.join(stage, "Applications")]);
    await rm(dmg, { force: true });
    await run("hdiutil", [
      "create",
      "-volname",
      "Help English",
      "-srcfolder",
      stage,
      "-ov",
      "-format",
      "UDZO",
      dmg,
    ]);
  } finally {
    await rm(stage, { recursive: true, force: true });
  }
  return dmg;
}

/** A Windows installer (NSIS, per user, Start menu and desktop shortcuts) built by electron-builder. */
async function makeWindowsSetup(bundle) {
  const config = path.join(staging, "electron-builder.json");
  await writeFile(
    config,
    JSON.stringify({
      appId: APP_ID,
      productName: "Help English",
      directories: { output: path.join(staging, "setup") },
      publish: null,
      win: {
        target: [{ target: "nsis", arch: ["x64"] }],
        icon: path.join(root, "desktop", "icon.ico"),
      },
      nsis: {
        oneClick: false,
        perMachine: false,
        allowToChangeInstallationDirectory: true,
        createDesktopShortcut: true,
        createStartMenuShortcut: true,
        shortcutName: "Help English",
        artifactName: "Help-English-Setup-${version}.exe",
      },
    }),
  );
  await run(
    process.execPath,
    [
      path.join(root, "node_modules", "electron-builder", "cli.js"),
      ...["--win", "nsis", "--x64", "--prepackaged", bundle, "--config", config],
      ...["--publish", "never"],
    ],
    { cwd: root, maxBuffer: 64 * 1024 * 1024 },
  );
  const name = `Help-English-Setup-${project.version}.exe`;
  await copyFile(path.join(staging, "setup", name), path.join(out, name));
  return path.join(out, name);
}

const staging = await mkdtemp(path.join(tmpdir(), "help-english-desktop-"));
try {
  const desktop = path.join(staging, "desktop");
  const server = path.join(staging, "server");
  await mkdir(desktop);
  for (const name of SHELL_FILES) {
    await cp(path.join(root, "desktop", name), path.join(desktop, name), { recursive: true });
  }
  await writeFile(
    path.join(desktop, "package.json"),
    JSON.stringify({
      name: project.name,
      productName: "Help English",
      version: project.version,
      main: "main.mjs",
      // "owner/repo" on GitHub; the app checks its latest release for updates.
      // CI passes the repository it builds from in HELP_ENGLISH_RELEASES.
      releases: project.helpEnglish?.releases ?? process.env.HELP_ENGLISH_RELEASES ?? null,
    }),
  );

  await cp(standalone, server, {
    recursive: true,
    dereference: true,
    filter: (file) =>
      !path.basename(file).startsWith(".env") &&
      file !== path.join(standalone, "data") &&
      // Image optimisation is off, so the platform-specific sharp binaries are not needed.
      !/node_modules[\\/](sharp|@img)([\\/]|$)/.test(path.relative(standalone, file)) &&
      // The speech runtime binaries are added per target below.
      !/node_modules[\\/]onnxruntime-node[\\/]bin([\\/]|$)/.test(path.relative(standalone, file)),
  });
  await cp(path.join(root, ".next", "static"), path.join(server, ".next", "static"), {
    recursive: true,
  });
  await cp(path.join(root, "public"), path.join(server, "public"), { recursive: true });
  // Offline models: the neural voice (Kokoro) and speech recognition (Whisper).
  for (const [dir, check, name] of [
    ["kokoro", "model.onnx", "neural voice"],
    ["whisper-base.en", "onnx/encoder_model_quantized.onnx", "pronunciation check"],
  ]) {
    const model = path.join(root, "models", dir);
    if (existsSync(path.join(model, check))) {
      await cp(model, path.join(server, "models", dir), { recursive: true });
    } else {
      console.warn(`No ${name} model: run \`npm run voice:fetch\`.`);
    }
  }

  for (const target of targets) {
    const isMac = target.platform === "darwin";
    // Only this platform's ONNX Runtime goes into the app.
    const ortBin = ["onnxruntime-node", "bin", "napi-v6", target.platform, target.arch];
    const ortTarget = path.join(server, "node_modules", ...ortBin);
    await rm(path.join(server, "node_modules", "onnxruntime-node", "bin"), {
      recursive: true,
      force: true,
    });
    if (existsSync(path.join(root, "node_modules", ...ortBin))) {
      await cp(path.join(root, "node_modules", ...ortBin), ortTarget, { recursive: true });
    } else {
      console.warn(`No ONNX Runtime for ${target.platform}-${target.arch}: system voice only.`);
    }
    const [bundle] = await packager({
      dir: desktop,
      name: "Help English",
      appVersion: project.version,
      electronVersion: electron.version,
      platform: target.platform,
      arch: target.arch,
      out,
      overwrite: true,
      prune: false,
      asar: false,
      icon: path.join(root, "desktop", isMac ? "icon.icns" : "icon.ico"),
      extraResource: [server],
      ...(isMac
        ? {
            appBundleId: APP_ID,
            appCategoryType: "public.app-category.education",
            extendInfo: {
              NSMicrophoneUsageDescription:
                "Help English використовує мікрофон, щоб перевірити вашу вимову. Запис обробляється лише на цьому комп'ютері.",
            },
            osxSign: {
              identity: "-",
              identityValidation: false,
              preAutoEntitlements: false,
              // Clear inherited release-signing flags for the local ad-hoc bundle.
              optionsForFile: () => ({ hardenedRuntime: false, signatureFlags: "0x0" }),
            },
          }
        : {
            win32metadata: {
              CompanyName: "Help English",
              FileDescription: "Help English",
              ProductName: "Help English",
              InternalName: "Help English",
            },
          }),
    });

    const label = isMac ? `macOS-${target.arch}` : `Windows-${target.arch}`;
    const zip = path.join(out, `Help-English-${label}.zip`);
    await rm(zip, { force: true });
    if (isMac) {
      // ditto keeps the code signature and symlinks inside the .app.
      await run("ditto", ["-c", "-k", "--keepParent", path.join(bundle, "Help English.app"), zip]);
    } else if (process.platform === "win32") {
      // bsdtar, built into Windows 10+, writes .zip files with -a.
      const tar = path.join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe");
      await run(tar, ["-a", "-cf", zip, path.basename(bundle)], { cwd: out });
    } else {
      await run("zip", ["-qry", zip, path.basename(bundle)], { cwd: out });
    }
    console.log(`${label}: ${isMac ? path.join(bundle, "Help English.app") : bundle}`);
    console.log(`  zip: ${zip}`);
    console.log(
      `  installer: ${isMac ? await makeDmg(bundle, label) : await makeWindowsSetup(bundle)}`,
    );
  }
} finally {
  await rm(staging, { recursive: true, force: true });
}
