import { connection } from "next/server";
import { DesktopSettings } from "@/components/DesktopSettings";
import { VoiceSettings } from "@/components/VoiceSettings";
import { speechAvailable } from "@/lib/tts/engine";

export const metadata = { title: "Налаштування · Help English" };

/** Settings: voice, theme and, in the desktop app, reminders and sync. */
export default async function SettingsPage() {
  await connection();
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold">Налаштування</h1>
      <section className="card space-y-4 p-6">
        <VoiceSettings neuralInstalled={speechAvailable()} />
      </section>
      <DesktopSettings />
      <section className="card space-y-2 p-6">
        <h2 className="font-semibold">Прогрес і резервні копії</h2>
        <p>
          Прогрес зберігається автоматично після кожної дії. Застосунок для комп&apos;ютера щодня
          робить копію бази й тримає останні 14.
        </p>
        <p>
          Щоб перенести прогрес на інший комп&apos;ютер, обери в меню{" "}
          <strong>Файл → Зберегти резервну копію</strong>, а там —{" "}
          <strong>Файл → Відновити з копії</strong>.
        </p>
      </section>
    </div>
  );
}
