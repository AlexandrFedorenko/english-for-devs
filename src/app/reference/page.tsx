import { Blocks } from "@/components/Rich";
import { reference } from "@/content";

export const metadata = { title: "Правила · Help English" };

/** „Learn by heart“ tables: irregular verbs, tense map, prepositions. */
export default function ReferencePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">Правила: що треба знати напам&apos;ять</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Таблиці й правила, до яких повертаються постійно. Розділ росте разом із курсом. Усе про
          часи зібрано окремо, у розділі «Часи».
        </p>
      </div>

      <nav className="card p-4" aria-label="Зміст довідника">
        <ul className="grid gap-1 sm:grid-cols-2">
          {reference.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-accent underline underline-offset-4">
                {s.title}
              </a>
              <span className="ml-2 font-mono text-xs text-muted">{s.level.toUpperCase()}</span>
            </li>
          ))}
        </ul>
      </nav>

      {reference.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-6 space-y-3 border-t border-line pt-6">
          <div>
            <div className="eyebrow">з рівня {s.level.toUpperCase()}</div>
            <h2 className="text-2xl font-semibold">{s.title}</h2>
            <p className="text-muted">{s.summary}</p>
          </div>
          <Blocks blocks={s.blocks} />
        </section>
      ))}
    </div>
  );
}
