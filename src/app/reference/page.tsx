import { JumpNav } from "@/components/JumpNav";
import { Blocks } from "@/components/Rich";
import { reference } from "@/content";

export const metadata = { title: "Правила · Help English" };

const LEVEL_ORDER = ["a0", "a1", "a2", "b1", "b2", "c1", "c2"];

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

      <JumpNav
        label="Зміст довідника"
        rows={LEVEL_ORDER.filter((level) => reference.some((s) => s.level === level)).map(
          (level) => ({
            label: level.toUpperCase(),
            links: reference
              .filter((s) => s.level === level)
              .map((s) => ({ href: `#${s.id}`, title: s.title })),
          }),
        )}
      />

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
