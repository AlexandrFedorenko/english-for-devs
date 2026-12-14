import Link from "next/link";
import { Drill } from "@/components/Drill";
import { Rich } from "@/components/Rich";
import { SpeakButton } from "@/components/Speak";
import { lessons, lexicon, tenseContrasts, tenses } from "@/content";

export const metadata = { title: "Часи · Help English" };

/** Tense guide: one card per tense and „which of the two“ contrasts. */
export default function TensesPage() {
  const lex = [...lexicon];

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-semibold">Часи англійської</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Українською часів три, англійською — здається, що дванадцять. Насправді це ті самі три
          часи, помножені на погляд на дію: факт (Simple), процес (Continuous), результат (Perfect).
          Тут зібрано дев&apos;ять форм, яких досить до рівня B1, у тому порядку, в якому їх дає
          курс.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Усі часи на одній сторінці</h2>
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-accent-soft">
                <th className="px-3 py-2">Час</th>
                <th className="px-3 py-2">Суть</th>
                <th className="px-3 py-2">Формула</th>
                <th className="px-3 py-2">Рівень</th>
              </tr>
            </thead>
            <tbody>
              {tenses.map((t) => (
                <tr key={t.id} className="border-t border-line align-top">
                  <td className="px-3 py-2">
                    <a
                      href={`#${t.id}`}
                      className="font-semibold text-accent underline underline-offset-4"
                    >
                      {t.name}
                    </a>
                  </td>
                  <td className="px-3 py-2">{t.idea}</td>
                  <td className="en px-3 py-2 text-base">{t.forms.plus}</td>
                  <td className="px-3 py-2 font-mono text-xs text-muted">
                    {t.level.toUpperCase()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Як обрати між двома часами</h2>
          <p className="text-muted">
            Більшість помилок — це вибір не тієї форми з пари. Для кожної пари досить одного
            запитання до себе.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {tenseContrasts.map((c) => (
            <div key={c.id} className="card overflow-hidden">
              <div className="border-b border-line bg-accent-soft px-4 py-2">
                <div className="font-semibold">{c.title}</div>
                <div className="text-sm">{c.question}</div>
              </div>
              <table className="w-full text-left text-sm">
                <tbody>
                  {c.rows.map((row) => (
                    <tr key={row[0]} className="border-t border-line align-top first:border-t-0">
                      <td className="px-4 py-2">{row[0]}</td>
                      <td className="px-2 py-2 font-semibold">{row[1]}</td>
                      <td className="en px-4 py-2 text-base">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </section>

      {tenses.map((t) => (
        <section key={t.id} id={t.id} className="scroll-mt-6 space-y-5 border-t border-line pt-8">
          <div>
            <div className="eyebrow">
              {t.nameUk} · рівень {t.level.toUpperCase()}
            </div>
            <h2 className="en text-3xl font-semibold">{t.name}</h2>
            <p className="mt-1 text-lg">{t.idea}</p>
          </div>

          <div className="card overflow-hidden">
            {(
              [
                ["+", t.forms.plus],
                ["−", t.forms.minus],
                ["?", t.forms.question],
              ] as const
            ).map(([sign, form]) => (
              <div
                key={sign}
                className="flex gap-4 border-t border-line px-4 py-2.5 first:border-t-0"
              >
                <span className="w-4 shrink-0 font-mono font-semibold text-accent">{sign}</span>
                <span className="en text-lg">{form}</span>
              </div>
            ))}
          </div>

          <div>
            <h3 className="mb-2 font-semibold">Коли вживати</h3>
            <ul className="space-y-3">
              {t.uses.map((u) => (
                <li
                  key={u.en}
                  className="flex items-start justify-between gap-3 border-l-2 border-line pl-4"
                >
                  <div>
                    <div className="text-sm font-medium">{u.text}</div>
                    <div className="en text-lg">{u.en}</div>
                    <div className="text-sm text-muted">{u.uk}</div>
                  </div>
                  <SpeakButton text={u.en} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-2 font-semibold">Слова-маркери</h3>
            <ul className="flex flex-wrap gap-2">
              {t.markers.map((m) => (
                <li key={m} className="en rounded-sm border border-line bg-surface px-3 py-1">
                  {m}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-2 font-semibold">Типові помилки</h3>
            <ul className="space-y-2">
              {t.mistakes.map((m) => (
                <li key={m.wrong} className="card px-4 py-3">
                  <div className="en text-lg">
                    <s className="text-bad decoration-bad">{m.wrong}</s>
                    <span className="mx-2 text-muted">→</span>
                    <strong>{m.right}</strong>
                  </div>
                  <div className="text-sm text-muted">{m.why}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border-l-4 border-accent bg-accent-soft px-4 py-3">
            <div className="eyebrow mb-1 text-ink">Порівняно з українською</div>
            <Rich text={t.note} />
          </div>

          <div>
            <h3 className="mb-2 font-semibold">Уроки</h3>
            <ul className="flex flex-wrap gap-2 text-sm">
              {t.lessons.map((id) =>
                lessons.has(id) ? (
                  <li key={id}>
                    <Link href={`/lesson/${id}`} className="btn">
                      {id.toUpperCase()} · <span className="en">{lessons.get(id)!.title}</span>
                    </Link>
                  </li>
                ) : (
                  <li
                    key={id}
                    className="rounded-lg border border-dashed border-line px-4 py-2 text-muted"
                  >
                    {id.toUpperCase()} · у розробці
                  </li>
                ),
              )}
            </ul>
          </div>

          <details className="group">
            <summary className="btn w-fit list-none">
              <span className="group-open:hidden">
                Перевірити себе · {t.drill.length} запитання
              </span>
              <span className="hidden group-open:inline">Згорнути тренування</span>
            </summary>
            <div className="mt-4">
              <Drill exercises={t.drill} lexicon={lex} />
            </div>
          </details>
        </section>
      ))}
    </div>
  );
}
