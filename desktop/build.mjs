import { chmod, copyFile, cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { packager } from "@electron/packager";

const root = fileURLToPath(new URL("..", import.meta.url));
const project = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
const electron = JSON.parse(
  await readFile(path.join(root, "node_modules", "electron", "package.json"), "utf8"),
);

if (process.platform !== "darwin") throw new Error("Run the desktop build on the target Mac.");
const staging = await mkdtemp(path.join(tmpdir(), "help-english-desktop-"));

try {
  const desktop = path.join(staging, "desktop");
  const server = path.join(staging, "server");
  const runtime = path.join(staging, "runtime");
  await mkdir(desktop);
  await mkdir(runtime);
  for (const name of ["main.mjs", "server.mjs"]) {
    await copyFile(path.join(root, "desktop", name), path.join(desktop, name));
  }
  await writeFile(
    path.join(desktop, "package.json"),
    JSON.stringify({ name: project.name, version: project.version, main: "main.mjs" }),
  );

  // Reuse the same Node executable that builds Next and loads its native SQLite module.
  await copyFile(process.execPath, path.join(runtime, "node"));
  await chmod(path.join(runtime, "node"), 0o755);
  await copyFile(
    path.resolve(process.execPath, "../../LICENSE"),
    path.join(runtime, "LICENSE"),
  ).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
  const standalone = path.join(root, ".next", "standalone");
  await cp(standalone, server, {
    recursive: true,
    dereference: true,
    filter: (file) =>
      !path.basename(file).startsWith(".env") && file !== path.join(standalone, "data"),
  });
  await cp(path.join(root, ".next", "static"), path.join(server, ".next", "static"), {
    recursive: true,
  });
  await cp(path.join(root, "public"), path.join(server, "public"), { recursive: true });

  const [bundle] = await packager({
    dir: desktop,
    name: "Help English",
    electronVersion: electron.version,
    arch: process.arch,
    platform: "darwin",
    out: path.join(root, "build", "desktop"),
    overwrite: true,
    prune: false,
    asar: false,
    osxSign: {
      identity: "-",
      identityValidation: false,
      preAutoEntitlements: false,
      // Clear inherited release-signing flags for the local ad-hoc bundle.
      optionsForFile: () => ({ hardenedRuntime: false, signatureFlags: "0x0" }),
    },
    icon: path.join(root, "desktop", "icon.icns"),
    appBundleId: "com.agendojo.helpenglish",
    appCategoryType: "public.app-category.education",
    extraResource: [server, runtime],
  });
  console.log(path.join(bundle, "Help English.app"));
} finally {
  await rm(staging, { recursive: true, force: true });
}
