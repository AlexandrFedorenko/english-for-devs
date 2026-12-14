/*
 * Update check: once a day the app asks GitHub for the latest release of the
 * repository named in its package.json ("releases": "owner/repo") and offers
 * the download page when there is a newer version.
 */
import { app, dialog, shell } from "electron";
import { readFileSync } from "node:fs";
import path from "node:path";
import { log, saveSettings, shellDir, state, today } from "./context.mjs";

function releasesRepo() {
  try {
    const pkg = JSON.parse(readFileSync(path.join(shellDir, "package.json"), "utf8"));
    return typeof pkg.releases === "string" && /^[\w.-]+\/[\w.-]+$/.test(pkg.releases)
      ? pkg.releases
      : null;
  } catch {
    return null;
  }
}

/** True if version `a` is newer than `b` (both `major.minor.patch`). */
export function isNewer(a, b) {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) if ((pa[i] ?? 0) !== (pb[i] ?? 0)) return (pa[i] ?? 0) > (pb[i] ?? 0);
  return false;
}

/** `manual`: started from the menu, so every outcome is shown to the learner. */
export async function checkForUpdates(manual) {
  const { mainWindow, settings } = state;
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
    settings.lastUpdateCheck = today();
    saveSettings();
    if (latest && isNewer(latest, app.getVersion())) {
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
