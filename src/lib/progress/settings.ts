/** Key-value settings of the learner, stored in the app_settings table. */
import "server-only";
import { getDb } from "../db";

export function getSetting(key: string): string | undefined {
  const row = getDb().prepare("SELECT value FROM app_settings WHERE key = ?").get(key) as
    { value: string } | undefined;
  return row?.value;
}

export function setSetting(key: string, value: string | null) {
  if (value === null) getDb().prepare("DELETE FROM app_settings WHERE key = ?").run(key);
  else
    getDb()
      .prepare(
        "INSERT INTO app_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
      )
      .run(key, value);
}
