"use client";

import { useEffect, useState } from "react";

/** Bridge from desktop/preload.cjs; absent in the browser version. */
export interface DesktopPreferences {
  reminder: { enabled: boolean; time: string };
  openAtLogin: boolean;
  syncFolder: string | null;
  lastSync: string | null;
}
interface DesktopBridge {
  getPreferences(): Promise<DesktopPreferences | null>;
  setPreferences(
    changes: Partial<DesktopPreferences> & { testReminder?: boolean; syncNow?: boolean },
  ): Promise<DesktopPreferences | null>;
  chooseSyncFolder(): Promise<DesktopPreferences | null>;
}

export function desktopBridge(): DesktopBridge | undefined {
  return typeof window === "undefined"
    ? undefined
    : (window as unknown as { helpEnglishDesktop?: DesktopBridge }).helpEnglishDesktop;
}

export function useDesktopPreferences() {
  const [prefs, setPrefs] = useState<DesktopPreferences | null>(null);
  useEffect(() => {
    void desktopBridge()?.getPreferences().then(setPrefs);
  }, []);
  return [prefs, setPrefs] as const;
}

export function DesktopSettings() {
  const [prefs, setPrefs] = useDesktopPreferences();
  const bridge = desktopBridge();
  if (!bridge || !prefs) return null;

  const update = async (changes: Parameters<DesktopBridge["setPreferences"]>[0]) =>
    setPrefs(await bridge.setPreferences(changes));

  return (
    <>
      <section className="card space-y-4 p-6">
        <h2 className="font-semibold">Синхронізація між комп&apos;ютерами</h2>
        <p className="text-sm text-muted">
          Обери папку, яку вже синхронізує хмара: iCloud Drive, Dropbox, Google Drive чи OneDrive.
          Застосунок кладе туди копію прогресу кожні 15 хвилин і під час виходу, а на іншому
          комп&apos;ютері з тією самою папкою під час запуску запропонує завантажити новіший
          прогрес. Перед заміною поточний прогрес зберігається в резервній копії.
        </p>
        {prefs.syncFolder ? (
          <>
            <p>
              Папка: <span className="font-mono text-sm">{prefs.syncFolder}</span>
            </p>
            <p className="text-sm text-muted">
              {prefs.lastSync
                ? `Остання синхронізація: ${new Date(prefs.lastSync).toLocaleString("uk-UA")}`
                : "Ще не синхронізовано."}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => update({ syncNow: true })}
              >
                Синхронізувати зараз
              </button>
              <button
                type="button"
                className="btn"
                onClick={async () => setPrefs(await bridge.chooseSyncFolder())}
              >
                Змінити папку
              </button>
              <button type="button" className="btn" onClick={() => update({ syncFolder: null })}>
                Вимкнути
              </button>
            </div>
          </>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={async () => setPrefs(await bridge.chooseSyncFolder())}
          >
            Обрати папку синхронізації
          </button>
        )}
      </section>
      <section className="card space-y-4 p-6">
        <h2 className="font-semibold">Нагадування</h2>
        <label className="flex min-h-11 cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            className="size-4 accent-accent"
            checked={prefs.reminder.enabled}
            onChange={(e) => update({ reminder: { ...prefs.reminder, enabled: e.target.checked } })}
          />
          Щодня нагадувати про заняття
        </label>
        <label className="flex flex-wrap items-center gap-3">
          <span>Час нагадування</span>
          <input
            type="time"
            className="input w-32"
            value={prefs.reminder.time}
            disabled={!prefs.reminder.enabled}
            onChange={(e) => update({ reminder: { ...prefs.reminder, time: e.target.value } })}
          />
        </label>
        <p className="text-sm text-muted">
          Сповіщення покаже, скільки карток і помилок чекає та який урок наступний. Поки нагадування
          увімкнені, закриття вікна ховає застосунок у трей (на Mac — у рядок меню), щоб він міг
          нагадати. Повністю вийти — через меню іконки «Вийти».
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn" onClick={() => update({ testReminder: true })}>
            Показати нагадування зараз
          </button>
        </div>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 border-t border-line pt-4">
          <input
            type="checkbox"
            className="size-4 accent-accent"
            checked={prefs.openAtLogin}
            onChange={(e) => update({ openAtLogin: e.target.checked })}
          />
          Запускати Help English під час входу в систему
        </label>
      </section>
    </>
  );
}
