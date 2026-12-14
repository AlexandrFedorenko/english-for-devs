import { CopyButton } from "@/components/CopyButton";
import { SpeakButton } from "@/components/Speak";
import {
  speakingCategories,
  speakingGuide,
  speakingLevels,
  speakingModes,
  speakingTopics,
} from "@/content";
import type { SpeakingTopic } from "@/content/types";

export const metadata = { title: "Розмова · Help English" };

/** Topics of one level grouped by category, in the fixed category order. */
function groupsOf(level: string) {
  return speakingCategories
    .map((category, i) => ({
      id: `${level}-c${i + 1}`,
      category,
      topics: speakingTopics.filter((t) => t.level === level && t.category === category),
    }))
    .filter((g) => g.topics.length > 0);
}

function Prompt({ text }: { text: string }) {
  return (
    <div className="space-y-3">
      <CopyButton text={text} label="Скопіювати промпт" />
      <details>
        <summary className="cursor-pointer text-sm text-accent underline underline-offset-4">
          Показати промпт
        </summary>
        <pre
          lang="en"
          role="region"
          aria-label="Текст промпту"
          tabIndex={0}
          className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap wrap-anywhere border-l-2 border-line pl-3 font-mono text-sm"
        >
          {text}
        </pre>
      </details>
    </div>
  );
}

function TopicCard({ topic }: { topic: SpeakingTopic }) {
  return (
    <li id={topic.id} className="card scroll-mt-6 space-y-4 p-5">
      <div>
        <h4 className="text-xl font-semibold">{topic.title}</h4>
        <p className="mt-1 text-muted">{topic.situation}</p>
      </div>

      <div>
        <div className="eyebrow">Що тренуємо</div>
        <ul className="mt-1 list-disc space-y-0.5 pl-5">
          {topic.goals.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </div>

      <div>
        <div className="eyebrow">Корисні фрази</div>
        <ul className="mt-1 divide-y divide-line">
          {topic.usefulPhrases.map((p) => (
            <li key={p.en} className="flex items-start justify-between gap-4 py-2">
              <div>
                <div className="en font-semibold">{p.en}</div>
                <div className="text-sm text-muted">{p.uk}</div>
              </div>
              <SpeakButton text={p.en} />
            </li>
          ))}
        </ul>
      </div>

      <Prompt text={topic.prompt} />

      {topic.followUps && (
        <div className="text-sm text-muted">
          <div className="eyebrow">Як ускладнити</div>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">
            {topic.followUps.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

/** Speaking scenarios and practice formats with ready ChatGPT voice-mode prompts. */
export default function SpeakingPage() {
  const byLevel = speakingLevels.map((level) => ({ level, groups: groupsOf(level) }));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">Розмовна практика</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Бібліотека з {speakingTopics.length} сценаріїв для голосової розмови з ChatGPT, не
          прив&apos;язаних до уроків: робота, співбесіди, клієнти, подорожі, small talk. Обери
          сценарій, скопіюй промпт, встав у ChatGPT і говори 10–15 хвилин — наприкінці отримаєш
          розбір помилок українською.
        </p>
      </div>

      <nav className="card space-y-3 p-4" aria-label="Розділи сторінки">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
          <span className="eyebrow w-8 shrink-0">Старт</span>
          <a href="#guide" className="text-accent underline underline-offset-4">
            Як займатися
          </a>
          <a href="#modes" className="text-accent underline underline-offset-4">
            Універсальні формати
          </a>
        </div>
        {byLevel.map(({ level, groups }) => (
          <div key={level} className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <a href={`#${level}`} className="eyebrow w-8 shrink-0 underline underline-offset-4">
              {level.toUpperCase()}
            </a>
            {groups.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="text-accent underline underline-offset-4">
                {g.category} · {g.topics.length}
              </a>
            ))}
          </div>
        ))}
      </nav>

      <section id="guide" className="scroll-mt-6 space-y-3 border-t border-line pt-6">
        <h2 className="text-2xl font-semibold">Як займатися</h2>
        <ol className="grid gap-3 sm:grid-cols-2">
          {speakingGuide.map((step, i) => (
            <li key={step.title} className="card space-y-1 p-4">
              <div className="eyebrow">Крок {i + 1}</div>
              <div className="font-semibold">{step.title}</div>
              <p className="text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="modes" className="scroll-mt-6 space-y-3 border-t border-line pt-6">
        <div className="max-w-xl">
          <h2 className="text-2xl font-semibold">Універсальні формати</h2>
          <p className="text-muted">
            Промпти без готового сценарію: рівень і тему ChatGPT запитає сам на початку розмови.
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {speakingModes.map((m) => (
            <li key={m.id} id={m.id} className="card scroll-mt-6 space-y-3 p-4">
              <div>
                <h3 className="text-lg font-semibold">{m.title}</h3>
                <p className="mt-1 text-sm text-muted">{m.description}</p>
              </div>
              <Prompt text={m.prompt} />
            </li>
          ))}
        </ul>
      </section>

      {byLevel.map(({ level, groups }) => (
        <section key={level} id={level} className="scroll-mt-6 space-y-6 border-t border-line pt-6">
          <div>
            <div className="eyebrow">
              рівень {level.toUpperCase()} · сценаріїв:{" "}
              {groups.reduce((n, g) => n + g.topics.length, 0)}
            </div>
            <h2 className="text-2xl font-semibold">Сценарії {level.toUpperCase()}</h2>
          </div>
          {groups.map((g) => (
            <div key={g.id} id={g.id} className="scroll-mt-6 space-y-3">
              <h3 className="text-xl font-semibold">{g.category}</h3>
              <ul className="space-y-3">
                {g.topics.map((t) => (
                  <TopicCard key={t.id} topic={t} />
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
