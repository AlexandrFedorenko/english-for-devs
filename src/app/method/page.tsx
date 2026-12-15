import Link from "next/link";

export const metadata = { title: "Як вчитися · Help English" };

const nation = {
  label: "Paul Nation · The Four Strands",
  href: "https://doi.org/10.2167/illt039.0",
};

const cefr = {
  label: "CEFR · Таблиця самооцінки",
  href: "https://europass.europa.eu/en/common-european-framework-reference-language-skills",
};

const methods = [
  {
    title: "Активне пригадування та інтервальне повторення",
    instruction:
      "Спочатку вимов або запиши відповідь з пам’яті, потім відкрий картку. Оцінюй, наскільки легко ти згадав фразу. Повтори її пізніше, коли вона знову з’явиться в черзі FSRS.",
    href: "/cards",
    action: "Повторити картки",
    sources: [
      {
        label: "Karpicke і Roediger · Активне пригадування",
        href: "https://doi.org/10.1126/science.1152408",
      },
      { label: "Kim і Webb · Інтервальна практика", href: "https://doi.org/10.1111/lang.12479" },
    ],
  },
  {
    title: "Нове слово в чотири кроки: картинка, звук, слово, речення",
    instruction:
      "Подивись на картинку і переклад, послухай слово, надрукуй його за блідими літерами, а потім надрукуй коротке речення з ним. Неправильна клавіша нічого не додає, тож у пам’яті лишається правильне написання. Потім закріпи слова в коротких іграх: обери значення, знайди пари, згадай слово, встав його в речення, напиши диктант.",
    href: "/words",
    action: "Відкрити тренажер слів",
    sources: [
      {
        label: "Paivio · Подвійне кодування (слово й образ)",
        href: "https://doi.org/10.1037/h0084295",
      },
      nation,
    ],
  },
  {
    title: "Читання за рівнем",
    instruction:
      "Прочитай короткий текст заради змісту. Після першого проходу поясни головну думку одним реченням. Перевір розуміння запитаннями, а для довшої практики обирай адаптовану книжку, яку можеш читати без постійних зупинок.",
    href: "/practice?skill=reading",
    action: "Відкрити читання",
    sources: [nation],
  },
  {
    title: "Аудіювання з транскриптом",
    instruction:
      "Перший раз слухай заради загального змісту. Другий раз лови деталі: хто, що, коли або чому. Потім відкрий транскрипт і звір почуте. Чергуй синтезоване озвучення вправ із записами живої мови.",
    href: "/practice?skill=listening",
    action: "Відкрити аудіювання",
    sources: [nation],
  },
  {
    title: "Граматика й фрази в контексті",
    instruction:
      "Візьми одну конструкцію з уроку. Знайди її в прикладі, зроби кілька вправ і склади власне речення для реальної ситуації. Запам’ятовуй сталі сполучення цілими фразами, наприклад «run into an issue».",
    href: "/course",
    action: "Відкрити курс",
    sources: [nation],
  },
  {
    title: "Розмова з конкретною метою",
    instruction:
      "Постав собі завдання, наприклад пояснити блокер на стендапі або домовитися про новий термін. Попроси уточнити незрозуміле. Після розмови виправ одну-дві фрази й використай їх у наступному діалозі.",
    href: "/practice?skill=speaking",
    action: "Відкрити говоріння",
    sources: [
      { label: "Mackey · Розмовна взаємодія", href: "https://doi.org/10.1017/S0272263199004027" },
    ],
  },
  {
    title: "Письмо, зворотний зв’язок і правка",
    instruction:
      "Напиши чернетку самостійно. Звір зміст і структуру зі зразком, а потім обери одну помилку для виправлення. Перепиши проблемне речення й наступного разу спробуй ужити ту саму конструкцію без підказки.",
    href: "/practice?skill=writing",
    action: "Відкрити письмо",
    sources: [
      {
        label: "Bitchener і Knoch · Письмовий зворотний зв’язок",
        href: "https://doi.org/10.1093/applin/amp016",
      },
    ],
  },
  {
    title: "Вимова короткими фрагментами",
    instruction:
      "Обери один звук або наголос. Послухай короткий фрагмент, повтори його за голосом і запиши себе. Порівняй саме обраний звук чи наголос і потім промов свою фразу з ним.",
    href: "/practice?skill=listening",
    action: "Знайти фрагмент для повторення",
    sources: [
      {
        label: "Saito і Lyster · Вимова та зворотний зв’язок",
        href: "https://www.kazuyasaito.net/LL2012.pdf",
      },
    ],
  },
  {
    title: "Три перекази для плавності",
    instruction:
      "Тричі перекажи той самий знайомий зміст. Кожен раунд трохи коротший за попередній. Зберігай головні думки й спрощуй формулювання. У практиці є скорочені версії вправи 4/3/2 для різних рівнів.",
    href: "/practice?skill=fluency",
    action: "Відкрити таймер переказу",
    sources: [
      {
        label: "De Jong і Perfetti · Повторення усного завдання",
        href: "https://doi.org/10.1111/j.1467-9922.2010.00620.x",
      },
    ],
  },
  {
    title: "Самооцінка за діями CEFR",
    instruction:
      "Раз на тиждень виконай нове завдання без зразка й зафіксуй результат. Оцінюй читання, слухання, письмо, усний переказ і діалог окремо. Наприклад, чи можеш зрозуміти домовленість на дзвінку й письмово підсумувати наступні кроки?",
    href: "/weekly",
    action: "Відкрити завдання тижня",
    sources: [cefr],
  },
];

/** „Як вчитися“: the learning techniques behind the course and their sources. */
export default function MethodPage() {
  return (
    <article className="max-w-3xl space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Як вчитися</h1>
        <p className="text-muted">
          Поєднуй чотири види роботи протягом тижня: розумій тексти й аудіо, говори й пиши, вивчай
          форму мови та тренуй плавність на знайомому матеріалі. План спирається на підхід
          <a href={nation.href} className="ml-1 text-accent underline underline-offset-4">
            The Four Strands
          </a>
          .
        </p>
      </header>
      <section className="space-y-3 border-y border-line py-5">
        <h2 className="text-xl font-semibold">Як розподілити час</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>10 хвилин.</strong> 3 хвилини на картки й 7 на одну практику.
          </li>
          <li>
            <strong>25 хвилин.</strong> 5 хвилин на картки, 10 на блок уроку й 10 на практику.
            Повний урок можна розділити між заняттями.
          </li>
          <li>
            <strong>На тиждень.</strong> Чергуй аудіювання, читання, письмо, говоріння та переказ.
            Наприкінці тижня виконай одне нове завдання зі своїх робочих або побутових ситуацій.
          </li>
        </ul>
        <Link href="/" className="btn btn-primary">
          Перейти до плану
        </Link>
      </section>
      <section>
        <h2 className="text-2xl font-semibold">Методики та вправи</h2>
        <ul className="mt-2 divide-y divide-line">
          {methods.map(({ title, instruction, href, action, sources }) => (
            <li key={title} className="space-y-2 py-5">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p>{instruction}</p>
              <Link href={href} className="font-medium text-accent underline underline-offset-4">
                {action}
              </Link>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                {sources.map((source) => (
                  <li key={source.href}>
                    <a
                      href={source.href}
                      className="underline underline-offset-4 hover:text-accent"
                    >
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
