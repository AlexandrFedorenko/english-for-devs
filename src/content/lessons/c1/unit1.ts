import type { Lesson } from "../../types";
import {
  bc,
  build,
  cardsFor,
  choice,
  ex,
  gap,
  h,
  m,
  p,
  q,
  rule,
  table,
  tip,
  translate,
  trap,
  tutorPrompt,
  write,
} from "../kit";

const say = (speaker: string, en: string, uk: string) => ({ speaker, en, uk });

/* --------------------------------- c1-01 ------------------------------- */

const c101 = cardsFor("c1-01");

const c1_01: Lesson = {
  id: "c1-01",
  level: "c1",
  title: "The implementation of the change",
  goal: "Можу перетворювати дії на іменники, щоб писати стисло й формально, і вчасно зупинитися, коли текст стає важким.",
  goals: [
    "перетворювати дієслово на іменник: **implement → implementation**;",
    "переписувати розмовне речення у формальне через номіналізацію;",
    "розпізнавати «іменникові ланцюги» й розплутувати їх;",
    "обирати стиль під читача: дизайн-документ чи повідомлення в чаті.",
  ],
  minutes: 35,
  grammar: "Номіналізація: дія стає іменником; коли це допомагає, а коли заважає",
  vocabulary: "Дизайн-документи",
  dialogue: {
    title: "Design doc review",
    setting: "Марк читає чернетку дизайн-документа Олени. Текст правильний, але звучить як чат.",
    lines: [
      say(
        "Mark",
        "The content is good, but the tone is too chatty for a design doc.",
        "Зміст добрий, але тон надто розмовний для дизайн-документа.",
      ),
      say(
        "Olena",
        'Which part? "We decided we\'d move the data because it kept breaking."',
        "Яка частина? «Ми вирішили перенести дані, бо вони постійно ламалися».",
      ),
      say(
        "Mark",
        'Try: "The decision to migrate the data was driven by repeated failures."',
        "Спробуй: «Рішення про міграцію даних було зумовлене повторюваними збоями».",
      ),
      say(
        "Olena",
        "Shorter and more formal. But won't it sound robotic?",
        "Коротше й формальніше. Але чи не звучатиме це по-роботськи?",
      ),
      say(
        "Mark",
        "Only if every sentence is like that. Mix both.",
        "Лише якщо так звучить кожне речення. Поєднуй обидва стилі.",
      ),
    ],
    snag: "Помилки граматики тут немає — проблема в **регістрі**. Розмовне ~~We decided we'd move the data because it kept breaking~~ у дизайн-документі звучить як переписка. Номіналізація робить думку стислою: **The decision to migrate the data was driven by repeated failures.** Але якщо так написати весь текст, його стане важко читати.",
  },
  theory: [
    h("Що таке номіналізація"),
    p(
      "Номіналізація — це коли дія чи якість стає **іменником**: decide → **decision**, fail → **failure**, available → **availability**. Такий текст стисліший і звучить об'єктивніше: на перший план виходить сама дія, а не той, хто її виконав. Тому номіналізації багато в дизайн-документах, RFC, звітах і наукових статтях.",
    ),
    table(
      ["Розмовно (дієслово)", "Формально (іменник)"],
      [
        ["We tested it carefully.", "Careful testing was carried out."],
        [
          "Users complained a lot after we changed the UI.",
          "The UI change led to a high number of complaints.",
        ],
        ["If we cache it, the page will load faster.", "Caching would improve page load time."],
        ["The service is available 99.9% of the time.", "The service has 99.9% availability."],
      ],
    ),
    h("Як номіналізувати"),
    ex(
      ["We **analysed** the logs → **An analysis** of the logs showed…", "Аналіз логів показав…"],
      [
        "The team **responded** quickly → The team's quick **response**…",
        "Швидка реакція команди…",
      ],
      [
        "We **failed to** notify users → **The failure to** notify users…",
        "Те, що ми не сповістили користувачів…",
      ],
    ),
    tip(
      "Номіналізація тягне за собою «легкі» дієслова: **carry out** an analysis, **make** a decision, **lead to** an improvement, **result in** a delay, **be driven by**, **be due to**.",
    ),
    h("Коли зупинитися"),
    p(
      "Ланцюжок іменників важко читати: ~~the user account permission configuration update process~~. Розплутай його прийменниками чи поверни дієслово: **the process of updating permissions for user accounts** або просто **how we update account permissions**.",
    ),
    trap(
      "Українська офіційна мова теж любить віддієслівні іменники («здійснення реалізації заходів»). Не переносьте канцелярит: в англійській номіналізація має робити текст **коротшим**, а не довшим.",
    ),
    rule(
      "Номіналізація = дія як іменник (decide → decision). Вона робить текст стислим і формальним, але **один-два іменники на речення** — межа; далі повертай дієслова.",
    ),
  ],
  exercises: [
    choice(
      "c1-01-e1",
      "Іменник від implement:",
      ["implementing", "implementation", "implement"],
      1,
      "Implement → implementation.",
    ),
    choice(
      "c1-01-e2",
      "Найформальніша версія «We fixed it quickly»:",
      ["We fixed it really fast.", "The issue was resolved promptly.", "Fixed it quick!"],
      1,
      "Resolved promptly — формально; іменник issue стає підметом.",
    ),
    choice(
      "c1-01-e3",
      "Яке речення найлегше читати?",
      [
        "The database connection pool size configuration change caused errors.",
        "Changing the size of the database connection pool caused errors.",
        "The causation of errors was by the change of the configuration.",
      ],
      1,
      "Ланцюжок із п'яти іменників розплутано дієсловом changing.",
    ),
    gap(
      "c1-01-e4",
      "The ___ to postpone the release was made on Friday. (decide)",
      ["decision"],
      "Decide → decision.",
      [m("Потрібен іменник: decision.", "decide", "deciding")],
      "decide",
    ),
    gap(
      "c1-01-e5",
      "The outage ___ in a loss of data. (стало причиною)",
      ["resulted"],
      "result in — призвести до.",
      [m("Стале сполучення: result in.", "caused", "led")],
    ),
    gap(
      "c1-01-e6",
      "A detailed ___ of the logs was carried out. (analyse)",
      ["analysis"],
      "Analyse → analysis (амер. analyze).",
      [m("Іменник від analyse — analysis.", "analyse", "analyze", "analysing")],
      "analyse",
    ),
    gap(
      "c1-01-e7",
      "The migration was ___ by repeated failures. (зумовлена)",
      ["driven"],
      "be driven by — бути зумовленим.",
      [m("Стала фраза: be driven by.", "caused", "made")],
    ),
    build(
      "c1-01-e8",
      "Кешування покращило б час завантаження сторінки.",
      "Caching would improve page load time",
      ["cache", "improvement"],
      "Дія caching стає підметом.",
    ),
    translate(
      "c1-01-e9",
      "Сервіс має доступність 99,9%.",
      ["The service has 99.9% availability", "The service has an availability of 99.9%"],
      "Available → availability.",
      [m("Тут іменник: availability.", "The service is 99.9% available")],
    ),
    translate(
      "c1-01-e10",
      "Зміна інтерфейсу призвела до великої кількості скарг.",
      [
        "The UI change led to a high number of complaints",
        "The UI change led to a large number of complaints",
        "The change to the UI led to a high number of complaints",
      ],
      "lead to + іменник: led to complaints.",
    ),
    write(
      "c1-01-e11",
      "Перепиши формально для дизайн-документа (2–3 речення): «We moved to Postgres because MySQL kept crashing and we couldn't scale. It took two months and users didn't notice.»",
      25,
      "The migration to Postgres was driven by repeated MySQL failures and scalability limitations. The process took two months and caused no noticeable disruption for users.",
      "Перевір: дії стали іменниками (migration, failures, limitations, disruption), але речення не перетворилися на ланцюги іменників.",
    ),
  ],
  cards: [
    c101(
      "implementation",
      "implementation",
      "реалізація, впровадження",
      "The implementation took three sprints.",
      "Реалізація зайняла три спринти.",
      undefined,
      "ˌɪmplɪmenˈteɪʃən",
    ),
    c101(
      "result-in",
      "result in",
      "призводити до",
      "Small config mistakes can result in data loss.",
      "Дрібні помилки в конфігу можуть призвести до втрати даних.",
      "result in + наслідок; result from + причина.",
    ),
    c101(
      "driven-by",
      "driven by",
      "зумовлений, спричинений",
      "The redesign was driven by user feedback.",
      "Редизайн був зумовлений відгуками користувачів.",
    ),
    c101(
      "trade-off-analysis",
      "in plain terms",
      "простими словами",
      "In plain terms, we moved the data to a faster database.",
      "Простими словами, ми перенесли дані в швидшу базу.",
    ),
    c101(
      "disruption",
      "disruption",
      "збій, перебої",
      "The update caused minimal disruption.",
      "Оновлення спричинило мінімальні перебої.",
      undefined,
      "dɪsˈrʌpʃən",
    ),
    c101(
      "rationale",
      "rationale",
      "обґрунтування",
      "The doc explains the rationale behind the choice.",
      "У документі пояснено обґрунтування вибору.",
      undefined,
      "ˌræʃəˈnæl",
    ),
    c101(
      "promptly",
      "promptly",
      "оперативно, негайно",
      "The issue was resolved promptly.",
      "Проблему вирішили оперативно.",
      undefined,
      "ˈprɑːmptli",
    ),
    c101(
      "limitation",
      "limitation",
      "обмеження",
      "The main limitation is memory.",
      "Головне обмеження — пам'ять.",
      undefined,
      "ˌlɪmɪˈteɪʃən",
    ),
  ],
  reading: {
    title: "Design doc: moving to event-driven processing",
    text: "Summary. This document proposes the replacement of synchronous order processing with an event-driven architecture. The change is driven by the growing number of timeouts during peak hours and by the difficulty of scaling the current service.\n\nBackground. Order volume has tripled since January. The current implementation processes each order within a single request, which results in long response times and occasional failures under load.\n\nProposal. Orders will be placed in a queue and processed asynchronously by independent workers. The introduction of a queue allows the processing capacity to be increased without changes to the API.\n\nRisks. The main limitation is the added operational complexity. Careful monitoring and a gradual rollout are recommended.",
    translation:
      "Короткий зміст. У цьому документі пропонується замінити синхронну обробку замовлень на подієву архітектуру. Зміна зумовлена зростанням кількості таймаутів у години пік і складністю масштабування поточного сервісу.\n\nКонтекст. З січня обсяг замовлень потроївся. Поточна реалізація обробляє кожне замовлення в межах одного запиту, що призводить до довгого часу відповіді й періодичних збоїв під навантаженням.\n\nПропозиція. Замовлення потраплятимуть у чергу й оброблятимуться асинхронно незалежними воркерами. Запровадження черги дає змогу збільшувати потужність обробки без змін в API.\n\nРизики. Головне обмеження — додаткова операційна складність. Рекомендовано ретельний моніторинг і поступове розгортання.",
    glossary: [
      { en: "event-driven", uk: "подієвий (керований подіями)" },
      { en: "peak hours", uk: "години пік" },
      { en: "rollout", uk: "розгортання" },
    ],
    extra: {
      title: "The same idea in Slack",
      text: "Hey team! Orders keep timing out at lunchtime, and the service can't keep up. I think we should put orders in a queue and let workers handle them in the background. That way we can add more workers when it gets busy, and the API stays the same. It's a bit more to look after, so let's roll it out slowly and watch the dashboards.",
      task: "Порівняй з дизайн-документом: знайди 5 пар «дієслово в чаті — іменник у документі» (time out → timeouts тощо).",
    },
    questions: [
      q(
        "c1-01-r1",
        "What is the main reason for the change?",
        ["New API requirements", "Timeouts and scaling problems", "A request from the CEO"],
        1,
        "The change is driven by the growing number of timeouts… and the difficulty of scaling.",
      ),
      q(
        "c1-01-r2",
        "What is the main risk?",
        ["Higher costs", "Added operational complexity", "Changes to the API"],
        1,
        "The main limitation is the added operational complexity.",
      ),
    ],
  },
  speaking: {
    topic: "Захистити технічне рішення формально й розмовно",
    prompt: tutorPrompt({
      level: "c1",
      topic:
        "presenting a technical decision first formally (as in a design doc review) and then casually (as in a team chat)",
      focus:
        "nominalisation (decision, implementation, failure, availability) with light verbs (carry out, lead to, result in, be driven by), and switching register",
      steps: [
        "Ask me to describe a technical change my team made or plans to make, in casual spoken English.",
        "Then ask me to present the same change formally, as if to an architecture review board, using nominalisations.",
        "Point out any noun chains that are hard to follow and ask me to rephrase them.",
        "Finish by asking me two challenging questions about the risks, which I should answer formally.",
      ],
      watch:
        "noun chains of four or more nouns, missing articles before nominalisations (the implementation of), wrong light verbs (make an analysis instead of carry out), a register that is too casual for a review",
      start:
        "Tell me about a technical change your team made recently — just say it the way you would to a friend.",
    }),
    phrases: [
      { en: "The decision was driven by…", uk: "Рішення було зумовлене…" },
      {
        en: "This resulted in a significant reduction in…",
        uk: "Це призвело до значного скорочення…",
      },
      { en: "We carried out a detailed analysis of…", uk: "Ми провели детальний аналіз…" },
      { en: "The main limitation of this approach is…", uk: "Головне обмеження цього підходу —…" },
      { en: "In plain terms, we just…", uk: "Простими словами, ми просто…" },
    ],
  },
  listening: [
    bc(
      "grammar/c1/avoiding-repetition-text",
      "Avoiding repetition in a text",
      "граматика C1",
      "Як формальний текст уникає повторів — номіналізація тут теж допомагає.",
    ),
    bc(
      "reading/b2/why-bridges-collapse",
      "Why bridges collapse",
      "читання B2",
      "Технічний текст: знайди номіналізації (failure, collapse, design) і перепиши два речення розмовно.",
    ),
  ],
};

/* --------------------------------- c1-02 ------------------------------- */

const c102 = cardsFor("c1-02");

const c1_02: Lesson = {
  id: "c1-02",
  level: "c1",
  title: "The results suggest that…",
  goal: "Можу писати обережно й безособово, як у дослідженні чи RFC: не перебільшувати, розрізняти факти й тлумачення, посилатися на джерела.",
  goals: [
    "пом'якшувати висновки: **suggest, indicate, appear to, may, likely**;",
    "вживати безособові конструкції: **It is widely assumed that…**;",
    "посилатися на джерела: **According to…, As X points out…**;",
    "не писати **prove** там, де є лише свідчення.",
  ],
  minutes: 35,
  grammar: "Академічний стиль: обережні твердження, безособові конструкції, посилання на джерела",
  vocabulary: "RFC, дослідження, бенчмарки",
  dialogue: {
    title: "Benchmark results",
    setting: "Олена й Том пишуть висновок до бенчмарку. Олена формулює надто категорично.",
    lines: [
      say(
        "Olena",
        'Conclusion: "The new cache proves that our app is twice as fast."',
        "Висновок: «Новий кеш доводить, що наш застосунок удвічі швидший».",
      ),
      say(
        "Tom",
        "We ran it on one machine for an hour. That doesn't prove anything.",
        "Ми запускали його на одній машині годину. Це нічого не доводить.",
      ),
      say(
        "Olena",
        'So: "The results suggest that the new cache may roughly halve response times."',
        "Тоді: «Результати свідчать, що новий кеш може приблизно вдвічі скоротити час відповіді».",
      ),
      say(
        "Tom",
        'Better. And add: "Further testing under production load is needed."',
        "Краще. І додай: «Потрібне подальше тестування під продакшен-навантаженням».",
      ),
      say("Olena", "Honest and still convincing.", "Чесно й водночас переконливо."),
    ],
    snag: "Олена написала ~~The new cache proves that…~~. Один короткий тест не **доводить**, а лише **вказує**. В академічному й технічному письмі висновок формулюють обережно: **The results suggest that… may…**",
  },
  theory: [
    h("Обережність — ознака професіоналізму"),
    p(
      "В англомовних дослідженнях, RFC і постмортемах автор розділяє **факти** («ми виміряли») і **тлумачення** («це, ймовірно, означає»). Категоричне **This proves** викликає недовіру; обережне **This suggests** — довіру. Це називають hedging.",
    ),
    table(
      ["Категорично", "Обережно"],
      [
        ["This proves that…", "This suggests / indicates that…"],
        ["X causes Y.", "X appears to contribute to Y."],
        ["It will fail.", "It is likely to fail."],
        ["Everyone agrees that…", "It is widely accepted that…"],
        ["This is the best solution.", "This seems to be the most suitable option."],
      ],
    ),
    h("Безособові конструкції"),
    ex(
      ["**It is assumed that** the load will grow.", "Припускається, що навантаження зростатиме."],
      [
        "**It has been suggested that** the cache is the bottleneck.",
        "Висловлювалося припущення, що вузьке місце — кеш.",
      ],
      [
        "**There is evidence that** retries make outages worse.",
        "Є свідчення, що повторні спроби погіршують збої.",
      ],
    ),
    h("Посилання на джерела"),
    ex(
      [
        "**According to** the vendor, latency is under 10 ms.",
        "За словами постачальника, затримка менше 10 мс.",
      ],
      ["**As** Smith (2023) **points out**, …", "Як зазначає Сміт (2023), …"],
      ["Recent studies **have shown** that…", "Нещодавні дослідження показали, що…"],
    ),
    tip(
      "Обережність не означає розмитість. Поєднуй: **конкретні цифри** + **обережний висновок**: Latency dropped from 220 to 110 ms, which **suggests** the cache is effective.",
    ),
    trap(
      "Українське «доводить» часто вживають широко, а англійське **prove** — сильне слово: математичний чи беззаперечний доказ. Для результатів тестів і метрик — **show, indicate, suggest**.",
    ),
    rule(
      "Факти — прямо (We measured…), висновки — обережно (**suggest, indicate, appear to, may, likely**). Безособово: **It is assumed / There is evidence that…**",
    ),
  ],
  exercises: [
    choice(
      "c1-02-e1",
      "Найобережніше формулювання:",
      [
        "The cache makes it faster.",
        "The results suggest the cache may improve speed.",
        "The cache proves it is faster.",
      ],
      1,
      "suggest + may — подвійне пом'якшення.",
    ),
    choice(
      "c1-02-e2",
      "«Висловлювалося припущення, що…»",
      ["It has been suggested that…", "Somebody said that…", "It suggests that…"],
      0,
      "Безособовий пасив: It has been suggested that…",
    ),
    choice(
      "c1-02-e3",
      "Як послатися на документацію?",
      ["The docs prove that…", "According to the documentation, …", "As I think the docs say, …"],
      1,
      "According to + джерело.",
    ),
    gap(
      "c1-02-e4",
      "The data ___ that users prefer the new layout. (вказують)",
      ["indicate", "indicates", "suggest", "suggests"],
      "indicate / suggest — обережні дієслова; data часто вживають з множиною.",
      [m("Prove — надто сильно для даних тесту.", "prove", "proves")],
    ),
    gap(
      "c1-02-e5",
      "The outage ___ to have been caused by a retry storm. (здається)",
      ["appears", "seems"],
      "appear / seem to have been — обережне припущення про минуле.",
      [m("Тут потрібне обережне дієслово: appears / seems.", "is", "was")],
    ),
    gap(
      "c1-02-e6",
      "It is ___ accepted that small batches reduce risk. (широко)",
      ["widely", "generally"],
      "It is widely accepted that…",
      [m("Стала фраза: widely / generally accepted.", "wide", "very")],
    ),
    gap(
      "c1-02-e7",
      "The new version is ___ to be more stable. (ймовірно)",
      ["likely"],
      "be likely to — ймовірно.",
      [m("be likely to: is likely to be.", "probably", "maybe")],
    ),
    build(
      "c1-02-e8",
      "Є свідчення, що повторні запити погіршують збої.",
      "There is evidence that retries make outages worse",
      ["proof", "proves"],
      "There is evidence that…",
    ),
    translate(
      "c1-02-e9",
      "Результати свідчать, що кеш ефективний.",
      [
        "The results suggest that the cache is effective",
        "The results suggest the cache is effective",
        "The results indicate that the cache is effective",
      ],
      "suggest / indicate — обережний висновок.",
      [
        m(
          "Prove — надто категорично для результатів тесту.",
          "The results prove that the cache is effective",
        ),
      ],
    ),
    translate(
      "c1-02-e10",
      "Потрібне подальше тестування.",
      ["Further testing is needed", "Further testing is required", "More testing is needed"],
      "Further testing is needed — стандартна фраза висновку.",
    ),
    write(
      "c1-02-e11",
      "Напиши висновок до бенчмарку (3–4 речення): нова база відповідала на 40% швидше в тесті на одному сервері протягом дня.",
      35,
      "In our tests, the new database responded about 40% faster than the current one. These results suggest that migrating could significantly improve response times. However, the test was run on a single server for one day, so the findings may not reflect production conditions. Further testing under realistic load is needed before a final decision is made.",
      "Факт — прямо, висновок — обережно, обмеження — чесно, наступний крок — конкретно.",
    ),
  ],
  cards: [
    c102(
      "suggest-that",
      "suggest that",
      "свідчити, вказувати на те, що",
      "The data suggest that users prefer dark mode.",
      "Дані свідчать, що користувачі віддають перевагу темній темі.",
      "У науці data часто з множиною: the data suggest.",
    ),
    c102(
      "preliminary",
      "preliminary",
      "попередній",
      "Preliminary results look promising.",
      "Попередні результати виглядають багатообіцяюче.",
      undefined,
      "prɪˈlɪmɪneri",
    ),
    c102(
      "likely",
      "likely to",
      "ймовірно (щось станеться)",
      "The issue is likely to happen again.",
      "Проблема, ймовірно, повториться.",
    ),
    c102(
      "widely-accepted",
      "widely accepted",
      "загальновизнаний",
      "It is widely accepted that tests save time.",
      "Загальновизнано, що тести економлять час.",
    ),
    c102(
      "findings",
      "findings",
      "результати, висновки (дослідження)",
      "Our findings are based on a small sample.",
      "Наші висновки базуються на малій вибірці.",
      undefined,
      "ˈfaɪndɪŋz",
    ),
    c102(
      "tentative",
      "tentative",
      "попередній, обережний",
      "These are tentative conclusions.",
      "Це попередні висновки.",
      undefined,
      "ˈtentətɪv",
    ),
    c102(
      "sample",
      "sample",
      "вибірка",
      "The sample was too small to draw conclusions.",
      "Вибірка була замала для висновків.",
      undefined,
      "ˈsæmpəl",
    ),
    c102(
      "corroborate",
      "corroborate",
      "підтверджувати (іншими даними)",
      "Other teams' data corroborate our findings.",
      "Дані інших команд підтверджують наші висновки.",
      undefined,
      "kəˈrɑːbəreɪt",
    ),
  ],
  reading: {
    title: "RFC: reducing cold-start latency",
    text: "Motivation. Several users have reported slow first responses after periods of inactivity. Our measurements indicate that cold starts add between 800 and 1,500 ms to the first request. It is likely that this affects conversion on the checkout page, although we have not yet been able to confirm this directly.\n\nPrior work. According to the provider's documentation, keeping a minimum number of instances warm eliminates most cold starts. Similar results have been reported by other teams, but their workloads appear to differ from ours.\n\nProposal. We propose keeping two instances warm during business hours. Preliminary tests suggest that this may reduce first-response latency by up to 80%, at an estimated additional cost of $40 per month.\n\nOpen questions. It remains unclear whether the effect will hold during traffic spikes.",
    translation:
      "Мотивація. Кілька користувачів повідомили про повільні перші відповіді після періодів неактивності. Наші вимірювання вказують, що холодні старти додають від 800 до 1500 мс до першого запиту. Імовірно, це впливає на конверсію на сторінці оплати, хоча ми ще не змогли підтвердити це напряму.\n\nПопередні роботи. Згідно з документацією провайдера, підтримка мінімальної кількості «теплих» інстансів усуває більшість холодних стартів. Схожі результати повідомляли інші команди, але їхні навантаження, схоже, відрізняються від наших.\n\nПропозиція. Пропонуємо тримати два інстанси «теплими» в робочі години. Попередні тести свідчать, що це може скоротити затримку першої відповіді до 80% за орієнтовної додаткової вартості $40 на місяць.\n\nВідкриті питання. Залишається незрозумілим, чи збережеться ефект під час сплесків трафіку.",
    glossary: [
      { en: "cold start", uk: "холодний старт" },
      { en: "preliminary", uk: "попередній" },
      { en: "it remains unclear whether", uk: "залишається незрозумілим, чи" },
    ],
    extra: {
      title: "A press release",
      text: "Our revolutionary new engine makes every app instantly faster. Tests prove that users love it, and experts agree it is the best solution on the market. Switch today and never worry about performance again!",
      task: "Перепиши цей рекламний текст як обережний технічний опис: заміни prove, the best, never на обережні формулювання.",
    },
    questions: [
      q(
        "c1-02-r1",
        "How sure are the authors that cold starts affect conversion?",
        [
          "Completely sure",
          "They think it is likely but have not confirmed it",
          "They are sure it does not",
        ],
        1,
        "It is likely… although we have not yet been able to confirm this.",
      ),
      q(
        "c1-02-r2",
        "What remains unclear?",
        [
          "The monthly cost",
          "Whether the effect holds during traffic spikes",
          "How many users complained",
        ],
        1,
        "It remains unclear whether the effect will hold during traffic spikes.",
      ),
    ],
  },
  speaking: {
    topic: "Обговорити результати експерименту обережно",
    prompt: tutorPrompt({
      level: "c1",
      topic:
        "discussing the results of a technical experiment or A/B test like a careful researcher",
      focus:
        "hedging (suggest, indicate, appear to, may, likely, it is unclear whether), impersonal structures (it is assumed that, there is evidence that), citing sources",
      steps: [
        "Ask me to describe an experiment, benchmark or A/B test from my work, with its numbers.",
        "Challenge my conclusions like a sceptical reviewer: ask about sample size, duration and other explanations.",
        "Whenever I overclaim (prove, always, definitely, the best), ask me to rephrase more carefully.",
        "Finish by asking me to give a three-sentence conclusion: the fact, the cautious interpretation, the limitation.",
      ],
      watch:
        "overclaiming words (prove, always, never, definitely), vague hedging without numbers, wrong forms after likely (is likely improve), missing 'that' in long impersonal sentences",
      start:
        "Tell me about a test or experiment you ran recently. What did you measure, and what did you find?",
    }),
    phrases: [
      { en: "The results suggest that…", uk: "Результати свідчать, що…" },
      { en: "It appears to be related to…", uk: "Схоже, це пов'язано з…" },
      { en: "There is some evidence that…", uk: "Є певні свідчення, що…" },
      { en: "It remains unclear whether…", uk: "Залишається незрозумілим, чи…" },
      {
        en: "Further testing is needed before we can conclude that…",
        uk: "Потрібне подальше тестування, перш ніж робити висновок, що…",
      },
    ],
  },
  listening: [
    {
      title: "Can we build AI without losing control over it?",
      url: "https://www.ted.com/talks/sam_harris_can_we_build_ai_without_losing_control_over_it",
      source: "TED · Sam Harris",
      note: "Слухай, як спікер розрізняє факти й припущення. Запиши три обережні та три категоричні твердження.",
    },
    bc(
      "grammar/c1/advanced-passives-review",
      "Advanced passives",
      "граматика C1",
      "Безособові конструкції: it is said that, is thought to have — з вправами.",
    ),
  ],
};

/* --------------------------------- c1-03 ------------------------------- */

const c103 = cardsFor("c1-03");

const c1_03: Lesson = {
  id: "c1-03",
  level: "c1",
  title: "In short, the thread is about…",
  goal: "Можу стисло й нейтрально переказати довге обговорення чи статтю своїми словами, не спотворивши позицій.",
  goals: [
    "перефразувати: змінити слова й будову, зберігши зміст;",
    "вживати точні reporting verbs: **argue, claim, point out, acknowledge, dismiss**;",
    "писати TL;DR: головне в першому реченні;",
    "відрізняти переказ від власної думки.",
  ],
  minutes: 35,
  grammar: "Переказ і резюме: перефразування, reporting verbs, стиснення тексту",
  vocabulary: "Підсумок обговорення, TL;DR",
  dialogue: {
    title: "Summarise the thread",
    setting:
      "Марк просить Олену коротко переказати тред на 80 повідомлень. Перша версія — це переказ усього підряд.",
    lines: [
      say(
        "Mark",
        "Can you summarise the thread about the logging tool?",
        "Можеш коротко переказати тред про інструмент логування?",
      ),
      say(
        "Olena",
        "Sure. First Tom said that he thinks we need a new tool, then Priya said that she doesn't agree, then…",
        "Звісно. Спершу Том сказав, що вважає, що нам потрібен новий інструмент, потім Прія сказала, що не згодна, потім…",
      ),
      say(
        "Mark",
        "Start with the bottom line. What's still undecided?",
        "Почни з головного. Що досі не вирішено?",
      ),
      say(
        "Olena",
        'OK: "The team agrees the current tool is too slow, but disagrees on whether to replace it or tune it."',
        "Добре: «Команда згодна, що поточний інструмент надто повільний, але не дійшла згоди, замінити його чи налаштувати».",
      ),
      say(
        "Mark",
        "Perfect. Then one line per position.",
        "Ідеально. Далі — по рядку на кожну позицію.",
      ),
    ],
    snag: "Олена почала переказувати в хронологічному порядку з повторюваним ~~said that… said that…~~. Резюме англійською починається з **висновку** (bottom line), а позиції передаються точними дієсловами: Tom **argues**, Priya **objects**.",
  },
  theory: [
    h("Резюме ≠ переказ підряд"),
    p(
      "Добре резюме відповідає на запитання «що з цього головне?». Структура: **1)** одне речення з головним (рішення, суперечка, відкрите питання), **2)** позиції сторін, **3)** наступні кроки. Хронологію й дрібні деталі опускаємо.",
    ),
    h("Точні reporting verbs"),
    table(
      ["Дієслово", "Значення", "Приклад"],
      [
        ["argue", "обстоювати думку", "Tom argues that we need a new tool."],
        ["claim", "стверджувати (без доказів)", "The vendor claims it is 10x faster."],
        ["point out", "звернути увагу на факт", "Priya points out that licences are expensive."],
        ["acknowledge", "визнати", "Tom acknowledges the migration will take time."],
        ["dismiss", "відкинути", "Mark dismisses the idea as too risky."],
        ["suggest / propose", "запропонувати", "Anna suggests tuning the current setup."],
        ["question", "поставити під сумнів", "Dan questions the benchmark results."],
      ],
    ),
    h("Перефразування"),
    ex(
      ['**Original:** "Honestly, the current tool is painfully slow."', "Оригінал"],
      ["**Paraphrase:** She finds the current tool too slow.", "Інші слова, той самий зміст"],
      ["**Summary:** Performance is the main complaint.", "Стиснуто до суті"],
    ),
    tip(
      "Корисні рамки: **The main point is that…**, **In short, …**, **Opinions are divided on…**, **The consensus is that…**, **It was agreed that…**, **The open question is whether…**",
    ),
    trap(
      "Українською переказ часто тримається на «сказав, що… сказав, що…». Англійською повторюване **said that** робить текст монотонним і нічого не каже про **ставлення** мовця. Обирай дієслово, що передає тон: claims (скептично), points out (нейтрально, факт), acknowledges (поступка).",
    ),
    rule(
      "Резюме: **головне першим** → позиції сторін точними дієсловами (argue, claim, point out, acknowledge) → наступні кроки. Своїми словами, без власної оцінки.",
    ),
  ],
  exercises: [
    choice(
      "c1-03-e1",
      "Як почати TL;DR треду?",
      [
        "First, Tom wrote a message on Monday…",
        "The team agrees the tool is slow but disagrees on how to fix it.",
        "This thread is very long and interesting.",
      ],
      1,
      "Головне — в першому реченні.",
    ),
    choice(
      "c1-03-e2",
      "Постачальник каже без доказів, що інструмент у 10 разів швидший. Дієслово:",
      ["proves", "claims", "acknowledges"],
      1,
      "claim — стверджувати без доказів, з відтінком сумніву.",
    ),
    choice(
      "c1-03-e3",
      "Том погоджується, що міграція займе час, хоча й підтримує її. Дієслово:",
      ["dismisses", "acknowledges", "questions"],
      1,
      "acknowledge — визнати (поступка).",
    ),
    gap(
      "c1-03-e4",
      "Priya ___ out that the licences are expensive.",
      ["points", "pointed"],
      "point out — звернути увагу.",
      [m("Стала фраза: point out.", "says", "shows")],
    ),
    gap(
      "c1-03-e5",
      "Opinions are ___ on whether to replace the tool.",
      ["divided", "split"],
      "Opinions are divided — думки розділилися.",
      [m("Стала фраза: opinions are divided.", "different", "separated")],
    ),
    gap(
      "c1-03-e6",
      "Mark ___ the idea as too risky. (відкинув)",
      ["dismissed", "dismisses"],
      "dismiss — відкинути.",
      [m("Відкинути ідею — dismiss.", "refused", "denied")],
    ),
    gap(
      "c1-03-e7",
      "The open question is ___ the new tool will scale.",
      ["whether", "if"],
      "The open question is whether…",
      [m("Після question is — whether / if.", "that", "what")],
    ),
    build(
      "c1-03-e8",
      "Коротко: головна скарга — продуктивність.",
      "In short the main complaint is performance",
      ["shortly", "complain"],
      "In short — коротко кажучи.",
    ),
    translate(
      "c1-03-e9",
      "Було погоджено, що ми протестуємо обидва варіанти.",
      [
        "It was agreed that we would test both options",
        "It was agreed that we will test both options",
        "We agreed to test both options",
      ],
      "It was agreed that… — безособово, для протоколів.",
    ),
    translate(
      "c1-03-e10",
      "Ден ставить під сумнів результати бенчмарку.",
      ["Dan questions the benchmark results", "Dan questions the results of the benchmark"],
      "question як дієслово — поставити під сумнів.",
    ),
    write(
      "c1-03-e11",
      "Напиши TL;DR (4–5 речень) уявного треду: команда сперечається, чи переходити з REST на GraphQL. Двоє «за» (гнучкість для фронтенду), двоє «проти» (складність кешування), рішення ще немає.",
      45,
      "TL;DR: The team has not yet decided whether to move from REST to GraphQL. Olena and Dan argue that GraphQL would give the frontend more flexibility and reduce the number of endpoints. Tom and Priya question whether the benefits justify the effort and point out that caching becomes much harder. Everyone acknowledges that the current API has grown messy. Next step: Tom will prepare a small prototype by Friday.",
      "Перевір: перше речення — суть, у кожної сторони своє точне дієслово, наприкінці — наступний крок.",
    ),
  ],
  cards: [
    c103(
      "gist",
      "gist",
      "суть",
      "I got the gist of the thread.",
      "Я зрозумів суть треду.",
      undefined,
      "dʒɪst",
    ),
    c103(
      "paraphrase",
      "paraphrase",
      "перефразувати",
      "Paraphrase the quote in your own words.",
      "Перефразуй цитату своїми словами.",
      undefined,
      "ˈpærəfreɪz",
    ),
    c103(
      "acknowledge",
      "acknowledge",
      "визнавати",
      "She acknowledges the plan has risks.",
      "Вона визнає, що план має ризики.",
      undefined,
      "əkˈnɑːlɪdʒ",
    ),
    c103(
      "dismiss",
      "dismiss",
      "відкидати (ідею)",
      "He dismissed the proposal as too expensive.",
      "Він відкинув пропозицію як надто дорогу.",
    ),
    c103(
      "contend",
      "contend",
      "стверджувати, обстоювати",
      "Critics contend that the tool is overrated.",
      "Критики стверджують, що інструмент переоцінений.",
      undefined,
      "kənˈtend",
    ),
    c103(
      "reiterate",
      "reiterate",
      "повторити (думку) ще раз",
      "She reiterated that the deadline was fixed.",
      "Вона ще раз наголосила, що дедлайн фіксований.",
      undefined,
      "riˈɪtəreɪt",
    ),
    c103(
      "bottom-line",
      "bottom line",
      "головне, суть",
      "The bottom line is that we need more time.",
      "Суть у тому, що нам потрібно більше часу.",
    ),
    c103(
      "in-short",
      "in short",
      "коротко кажучи",
      "In short, the release is delayed.",
      "Коротко кажучи, реліз затримується.",
    ),
  ],
  reading: {
    title: "Thread summary: on-call rotation",
    text: "TL;DR: The team agrees that the current on-call rotation is unfair, but has not yet agreed on a replacement.\n\nDan argues that weekly shifts are too long and proposes splitting them into two half-weeks. Priya points out that shorter shifts mean more handovers, which in her view increases the risk of missed alerts. Tom acknowledges this risk but claims that tiredness is a bigger problem than handovers. Anna questions whether the problem is the schedule at all, suggesting that the real issue is the number of noisy alerts.\n\nIt was agreed that Anna will review alert rules first. The rotation will be discussed again in two weeks.",
    translation:
      "Коротко: команда погоджується, що поточний графік чергувань несправедливий, але ще не домовилася про заміну.\n\nДен обстоює думку, що тижневі зміни задовгі, і пропонує розбити їх на два півтижні. Прія звертає увагу, що коротші зміни означають більше передач, що, на її думку, підвищує ризик пропущених алертів. Том визнає цей ризик, але стверджує, що втома — більша проблема, ніж передачі. Анна ставить під сумнів, чи проблема взагалі в графіку, припускаючи, що справжня причина — кількість «шумних» алертів.\n\nБуло погоджено, що Анна спершу перегляне правила алертів. Графік обговорять знову за два тижні.",
    glossary: [
      { en: "on-call rotation", uk: "графік чергувань" },
      { en: "handover", uk: "передача (зміни, справ)" },
      { en: "noisy alerts", uk: "«шумні» (зайві) алерти" },
    ],
    extra: {
      title: "A blog post to summarise",
      text: "Remote work is often described as a productivity booster, and for focused tasks that may well be true. But teams I have worked with also report weaker relationships, slower onboarding and fewer spontaneous ideas. None of this means offices are better. It means that remote teams need to plan for the things offices provide by accident: casual conversations, quick questions and a sense of belonging.",
      task: "Напиши резюме цього посту одним реченням (до 30 слів), а потім перефразуй головну думку автора з дієсловом argues.",
    },
    questions: [
      q(
        "c1-03-r1",
        "What does the team agree on?",
        ["The new schedule", "That the current rotation is unfair", "That alerts are fine"],
        1,
        "The team agrees that the current on-call rotation is unfair.",
      ),
      q(
        "c1-03-r2",
        "What does Anna think the real issue is?",
        ["Long shifts", "Handovers", "Noisy alerts"],
        2,
        "…suggesting that the real issue is the number of noisy alerts.",
      ),
      q(
        "c1-03-r3",
        "What is the next step?",
        ["Splitting shifts", "Anna will review alert rules", "Hiring more people"],
        1,
        "It was agreed that Anna will review alert rules first.",
      ),
    ],
  },
  speaking: {
    topic: "Переказати дискусію нейтрально",
    prompt: tutorPrompt({
      level: "c1",
      topic: "summarising a discussion, article or meeting neutrally and concisely",
      focus:
        "paraphrasing, reporting verbs (argue, claim, point out, acknowledge, dismiss, question), summary frames (in short, the bottom line is, opinions are divided on)",
      steps: [
        "Read me a short opinionated paragraph (about 100 words) on a tech topic, as if it were a colleague's message.",
        "Ask me to summarise it in two sentences in my own words, without copying phrases.",
        "Then role-play a short meeting with two opposing views and ask me to summarise both positions neutrally.",
        "Each time, tell me if I distorted any position or added my own opinion.",
      ],
      watch:
        "repeated 'said that', copying the original wording, adding my own opinion, burying the main point at the end, wrong patterns (argue to, point that)",
      start:
        "Here's a message from a colleague. Listen, then summarise it in two sentences: \"I'm not against microservices, but…\"",
    }),
    phrases: [
      { en: "In short, …", uk: "Коротко кажучи, …" },
      { en: "The bottom line is that…", uk: "Суть у тому, що…" },
      { en: "Opinions are divided on whether…", uk: "Думки розділилися щодо того, чи…" },
      {
        en: "She points out that…, while he argues that…",
        uk: "Вона звертає увагу, що…, тоді як він обстоює думку, що…",
      },
      { en: "It was agreed that…", uk: "Було погоджено, що…" },
    ],
  },
  listening: [
    bc(
      "grammar/c1/patterns-reporting-verbs",
      "Patterns with reporting verbs",
      "граматика C1",
      "Моделі після argue, claim, accuse, deny тощо — з вправами.",
    ),
    {
      title: "Txtng is killing language. JK!!!",
      url: "https://www.ted.com/talks/john_mcwhorter_txtng_is_killing_language_jk",
      source: "TED · John McWhorter",
      note: "Після перегляду перекажи головну думку спікера трьома реченнями з дієсловами argues, points out, acknowledges.",
    },
  ],
};

/* --------------------------------- c1-04 ------------------------------- */

const c104 = cardsFor("c1-04");

const c1_04: Lesson = {
  id: "c1-04",
  level: "c1",
  title: "Latency rose sharply",
  goal: "Можу точно описати графік чи дашборд: тенденції, швидкість змін, піки, приблизні значення й порівняння.",
  goals: [
    "описувати тенденції: **rise, fall, peak, level off, fluctuate**;",
    "передавати швидкість: **sharply, steadily, slightly, dramatically**;",
    "правильно вживати прийменники: **rose by 20% / to 300 ms / from… to…**;",
    "говорити приблизно: **roughly, just under, nearly doubled**.",
  ],
  minutes: 30,
  grammar: "Цифри й графіки: зростання, спад, плато, приблизність",
  vocabulary: "Метрики, дашборди, звіти",
  dialogue: {
    title: "Weekly metrics",
    setting: "На щотижневому огляді Олена описує графік затримки. Вона плутає прийменники by і to.",
    lines: [
      say("Mark", "What happened to latency this week?", "Що сталося із затримкою цього тижня?"),
      say(
        "Olena",
        "It rose sharply on Tuesday — it increased to 40%, from 200 to 280 ms.",
        "Вона різко зросла у вівторок — на 40%, з 200 до 280 мс.",
      ),
      say(
        "Mark",
        "Increased by 40%, you mean — to 280 ms. Then?",
        "Ти маєш на увазі зросла на 40% — до 280 мс. А далі?",
      ),
      say(
        "Olena",
        "Right, by 40%. It peaked at 310 on Wednesday and then levelled off.",
        "Так, на 40%. У середу досягла піку 310 і потім вирівнялася.",
      ),
      say("Mark", "And error rates?", "А частка помилок?"),
      say(
        "Olena",
        "They fluctuated slightly but stayed just under one percent.",
        "Трохи коливалася, але трималася трохи нижче одного відсотка.",
      ),
    ],
    snag: "Олена сказала ~~increased to 40%~~, маючи на увазі різницю. **by** — на скільки змінилося (by 40%), **to** — до якого значення (to 280 ms). Переплутаєш — і цифри у звіті стануть хибними.",
  },
  theory: [
    h("Дієслова тенденцій"),
    table(
      ["Вгору", "Вниз", "Без змін / інше"],
      [
        [
          "rise, increase, grow, climb",
          "fall, drop, decrease, decline",
          "remain stable, stay flat",
        ],
        [
          "soar, surge (різко й сильно)",
          "plunge, plummet (різко й сильно)",
          "level off, plateau (вирівнятися)",
        ],
        ["double, triple", "halve", "fluctuate (коливатися)"],
        ["peak at (досягти піку)", "hit a low of", "recover (відновитися)"],
      ],
    ),
    h("Швидкість і масштаб"),
    ex(
      ["Traffic rose **sharply / dramatically**.", "Різко, сильно."],
      ["Costs grew **steadily / gradually**.", "Поступово."],
      ["Errors fell **slightly / marginally**.", "Трохи."],
      ["There was a **sharp rise / slight dip / steady decline**.", "Іменник + прикметник."],
    ),
    h("Прийменники — найчастіша помилка"),
    table(
      ["Прийменник", "Значення", "Приклад"],
      [
        ["by", "на скільки", "Latency rose by 40 ms / by 20%."],
        ["to", "до якого значення", "It rose to 280 ms."],
        ["from … to …", "з … до …", "It fell from 5% to 2%."],
        ["at", "на рівні (пік, точка)", "It peaked at 310 ms."],
        ["of", "після іменника", "a rise of 20%, a peak of 310 ms"],
      ],
    ),
    h("Приблизні значення"),
    ex(
      ["**roughly / approximately / around** 300 users", "приблизно"],
      ["**just under / just over** 1%", "трохи менше / більше"],
      ["**nearly / almost** doubled", "майже подвоївся"],
      ["**well above** the target", "значно вище цільового"],
    ),
    trap(
      "Українське «зросла на 40%» і «зросла до 40%» відрізняються одним прийменником, і англійська так само: **by** ≠ **to**. А «відсоткові пункти» — окреме поняття: from 2% to 3% — це **one percentage point**, але **a 50% increase**.",
    ),
    rule(
      "Тенденція = дієслово + прислівник (rose sharply) або прикметник + іменник (a sharp rise). **by** — різниця, **to** — нове значення, **at** — пік.",
    ),
  ],
  exercises: [
    choice(
      "c1-04-e1",
      "Затримка була 200 мс, стала 250 мс. Latency rose ___ 50 ms.",
      ["to", "by", "at"],
      1,
      "by — на скільки.",
    ),
    choice(
      "c1-04-e2",
      "Затримка була 200 мс, стала 250 мс. Latency rose ___ 250 ms.",
      ["to", "by", "of"],
      0,
      "to — до якого значення.",
    ),
    choice(
      "c1-04-e3",
      "Графік спершу ріс, потім став рівним. Він…",
      ["fluctuated", "levelled off", "plummeted"],
      1,
      "level off — вирівнятися після зростання чи спаду.",
    ),
    choice(
      "c1-04-e4",
      "Частка помилок упала з 4% до 2%. Вона…",
      ["doubled", "halved", "tripled"],
      1,
      "Удвічі менше — halved.",
    ),
    gap(
      "c1-04-e5",
      "Traffic ___ at 12,000 requests per second on Black Friday.",
      ["peaked"],
      "peak at — досягти піку на рівні.",
      [m("Пік — peak at.", "topped", "maximised")],
    ),
    gap(
      "c1-04-e6",
      "There was a ___ rise in sign-ups after the launch. (різкий)",
      ["sharp", "dramatic", "steep"],
      "a sharp / dramatic / steep rise.",
      [m("Тут прикметник: sharp.", "sharply")],
    ),
    gap(
      "c1-04-e7",
      "Costs grew ___ over the year. (поступово)",
      ["steadily", "gradually"],
      "Прислівник після дієслова: steadily.",
      [m("Після дієслова — прислівник: steadily.", "steady", "gradual")],
    ),
    gap(
      "c1-04-e8",
      "Error rates stayed just ___ 1%. (трохи нижче)",
      ["under", "below"],
      "just under / just below — трохи менше.",
      [m("Трохи менше — just under.", "less", "lower")],
    ),
    translate(
      "c1-04-e9",
      "Кількість користувачів майже подвоїлася.",
      [
        "The number of users nearly doubled",
        "The number of users almost doubled",
        "The user count nearly doubled",
      ],
      "nearly / almost doubled.",
    ),
    translate(
      "c1-04-e10",
      "Витрати зросли на 20% до 12 000 доларів.",
      [
        "Costs rose by 20% to $12,000",
        "Costs increased by 20% to $12,000",
        "Costs rose by 20% to 12,000 dollars",
      ],
      "by — різниця, to — нове значення.",
    ),
    write(
      "c1-04-e11",
      "Опиши уявний графік (4–5 речень): кількість активних користувачів за рік — повільне зростання до травня, різкий стрибок у червні після запуску мобільного застосунку, пік у вересні, невеликий спад наприкінці року.",
      45,
      "Active users grew steadily from around 8,000 in January to roughly 11,000 in May. In June, following the launch of the mobile app, the number rose sharply by nearly 60%. Growth continued over the summer, and the figure peaked at just over 21,000 in September. Towards the end of the year, there was a slight decline to approximately 19,000.",
      "Перевір прийменники (by / to / at / from … to), прислівники після дієслів і приблизні вирази.",
    ),
  ],
  cards: [
    c104(
      "level-off",
      "level off",
      "вирівнятися (після зростання чи спаду)",
      "Growth began to level off in the autumn.",
      "Восени зростання почало вирівнюватися.",
      "Амер. leveled off.",
    ),
    c104(
      "peak-at",
      "peak at",
      "досягти піку на рівні",
      "CPU usage can peak at 95% during sales.",
      "Завантаження процесора досягло піку 95%.",
    ),
    c104(
      "fluctuate",
      "fluctuate",
      "коливатися",
      "Response times fluctuate during the day.",
      "Час відповіді коливається протягом дня.",
      undefined,
      "ˈflʌktʃueɪt",
    ),
    c104(
      "sharply",
      "sharply",
      "різко",
      "Errors rose sharply after the deploy.",
      "Після деплою помилки різко зросли.",
      undefined,
      "ˈʃɑːrpli",
    ),
    c104(
      "steadily",
      "steadily",
      "стабільно, поступово",
      "Revenue has grown steadily.",
      "Дохід стабільно зростав.",
      undefined,
      "ˈstedɪli",
    ),
    c104(
      "plummet",
      "plummet",
      "різко впасти, обвалитися",
      "Conversion plummeted when checkout broke.",
      "Конверсія обвалилася, коли зламалася оплата.",
      undefined,
      "ˈplʌmɪt",
    ),
    c104(
      "halve",
      "halve",
      "скоротити вдвічі",
      "The new index halved query time.",
      "Новий індекс удвічі скоротив час запиту.",
      undefined,
      "hæv",
    ),
    c104(
      "just-under",
      "just under",
      "трохи менше ніж",
      "The error rate is just under 1%.",
      "Частка помилок трохи менше 1%.",
    ),
  ],
  reading: {
    title: "Quarterly performance report",
    text: "Overall, the platform's performance improved significantly this quarter. Average response time fell from 240 ms in July to 160 ms in September, a decrease of one third. Most of the improvement came in August, when the new caching layer was introduced.\n\nTraffic grew steadily throughout the quarter and peaked at roughly 9,500 requests per second during the September sale. Despite this, the error rate remained stable at just under 0.5%.\n\nThe only negative trend was infrastructure cost, which rose by 18% to $42,000 per month, largely due to the additional cache servers. Costs are expected to level off next quarter as traffic stabilises.",
    translation:
      "Загалом продуктивність платформи цього кварталу значно покращилася. Середній час відповіді впав з 240 мс у липні до 160 мс у вересні, тобто на третину. Найбільше покращення припало на серпень, коли запровадили новий шар кешування.\n\nТрафік стабільно зростав протягом кварталу й досяг піку приблизно 9500 запитів на секунду під час вересневого розпродажу. Попри це частка помилок залишалася стабільною — трохи менше 0,5%.\n\nЄдина негативна тенденція — витрати на інфраструктуру, які зросли на 18% до $42 000 на місяць, переважно через додаткові сервери кешу. Очікується, що наступного кварталу витрати вирівняються, коли трафік стабілізується.",
    glossary: [
      { en: "a decrease of one third", uk: "зменшення на третину" },
      { en: "largely due to", uk: "переважно через" },
      { en: "stabilise", uk: "стабілізуватися (амер. stabilize)" },
    ],
    extra: {
      title: "A sales chart",
      text: "Online sales of the e-reader started slowly in January, at around 2,000 units a month. After a popular review in March, sales soared, nearly tripling by May. They fluctuated over the summer before falling sharply in September, when a competitor released a cheaper model. By December, sales had recovered to about 4,500 units.",
      task: "Намалюй графік за описом, потім опиши його своїми словами, не підглядаючи в текст.",
    },
    questions: [
      q(
        "c1-04-r1",
        "By how much did response time fall?",
        ["By 80 ms", "To 80 ms", "By 240 ms"],
        0,
        "From 240 ms to 160 ms — a fall of 80 ms (one third).",
      ),
      q(
        "c1-04-r2",
        "What happened to costs?",
        ["They fell by 18%", "They rose by 18% to $42,000", "They rose to 18%"],
        1,
        "…rose by 18% to $42,000 per month.",
      ),
    ],
  },
  speaking: {
    topic: "Описати дашборд на щотижневому огляді",
    prompt: tutorPrompt({
      level: "c1",
      topic: "describing charts and dashboards in a weekly metrics review",
      focus:
        "trend verbs (rise, fall, peak, level off, fluctuate, double, halve), adverbs of speed (sharply, steadily, slightly), prepositions by / to / from … to / at, approximation",
      steps: [
        "Describe a simple chart to me in numbers (for example, weekly active users over eight weeks) without describing the trend, and ask me to describe the trend.",
        "Then ask me to describe a real dashboard from my work: latency, errors, traffic or costs.",
        "Ask follow-up questions about causes and expectations, which I should answer with careful language.",
        "Correct every mix-up between 'by' and 'to', and every adjective used instead of an adverb.",
      ],
      watch:
        "'increased to' instead of 'increased by', adjectives instead of adverbs (rose sharp), 'percents', vague words like 'became bigger'",
      start:
        "Here are some numbers: weekly signups were 400, 420, 430, 900, 1,300, 1,320, 1,310, 1,280. How would you describe what happened?",
    }),
    phrases: [
      { en: "It rose sharply by 40% to 280 ms.", uk: "Вона різко зросла на 40% до 280 мс." },
      { en: "It peaked at just over 21,000.", uk: "Досягла піку трохи більше 21 000." },
      {
        en: "It levelled off towards the end of the month.",
        uk: "Наприкінці місяця вона вирівнялася.",
      },
      { en: "Error rates fluctuated slightly.", uk: "Частка помилок трохи коливалася." },
      { en: "This was largely due to…", uk: "Це було переважно через…" },
    ],
  },
  listening: [
    {
      title: "The best stats you've ever seen",
      url: "https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen",
      source: "TED · Hans Rosling",
      note: "Класична доповідь про статистику. Запиши, якими дієсловами й прислівниками спікер описує зміни на графіках.",
    },
    bc(
      "reading/b2/asteroids",
      "Asteroids",
      "читання B2",
      "Текст із цифрами: знайди приблизні значення та порівняння.",
    ),
  ],
};

/* --------------------------------- c1-05 ------------------------------- */

const c105 = cardsFor("c1-05");

const c1_05: Lesson = {
  id: "c1-05",
  level: "c1",
  title: "The case for a monorepo",
  goal: "Можу побудувати переконливий аргумент: теза, доводи з прикладами, чесний контраргумент і відповідь на нього.",
  goals: [
    "сформулювати тезу одним реченням;",
    "підкріпити доводи прикладами й даними;",
    "визнати контраргумент: **Admittedly, … However, …**;",
    "закінчити рекомендацією з умовою.",
  ],
  minutes: 35,
  grammar: "Аргументація: теза, довід, приклад, контраргумент",
  vocabulary: "ADR, технічні дебати",
  dialogue: {
    title: "Monorepo debate",
    setting:
      "Олена готує аргумент для ADR. Перша версія — лише перелік переваг без відповіді на заперечення.",
    lines: [
      say(
        "Olena",
        'My ADR says: "A monorepo is better. It\'s simpler, faster and everyone likes it."',
        "У моєму ADR написано: «Монорепозиторій кращий. Він простіший, швидший і всім подобається».",
      ),
      say(
        "Tom",
        '"Everyone likes it" isn\'t an argument. And what about build times?',
        "«Всім подобається» — не аргумент. А як щодо часу збірки?",
      ),
      say(
        "Olena",
        'Fair. "Admittedly, build times may grow. However, incremental builds keep CI under ten minutes."',
        "Слушно. «Слід визнати, що час збірки може зрости. Однак інкрементні збірки тримають CI в межах десяти хвилин».",
      ),
      say(
        "Tom",
        "Now that's convincing. Add an example from our last migration.",
        "Оце вже переконливо. Додай приклад з нашої останньої міграції.",
      ),
      say(
        "Olena",
        '"For instance, sharing types between the API and the app took two days instead of two weeks."',
        "«Наприклад, спільні типи для API й застосунку зайняли два дні замість двох тижнів».",
      ),
    ],
    snag: "Перша версія Олени — ~~It's simpler, faster and everyone likes it~~ — це перелік тверджень без доказів, ще й з апеляцією до більшості. Переконливий англомовний аргумент: **теза → довід → приклад → чесне визнання контраргументу (Admittedly…) → відповідь (However…)**.",
  },
  theory: [
    h("Анатомія аргументу"),
    table(
      ["Крок", "Функція", "Фрази"],
      [
        ["Claim", "теза", "We should…, I'd argue that…, The strongest option is…"],
        ["Reason", "довід", "The main reason is that…, This would allow us to…"],
        ["Evidence", "приклад, дані", "For instance, …, Our data show…, In our last project, …"],
        ["Concession", "визнати інший бік", "Admittedly, …, It's true that…, Granted, …"],
        ["Rebuttal", "відповісти", "However, …, That said, …, Even so, …"],
        ["Conclusion", "рекомендація", "On balance, …, For these reasons, I recommend…"],
      ],
    ),
    h("Сильний і слабкий довід"),
    ex(
      ["Слабко: Everyone uses it.", "апеляція до популярності"],
      ["Сильно: It cut our onboarding time from five days to two.", "конкретний результат"],
      ["Слабко: It's obviously better.", "оцінка без доводу"],
      [
        "Сильно: It removes the need to sync versions across 12 repos.",
        "конкретна проблема, яку розв'язує",
      ],
    ),
    tip(
      "Визнати контраргумент — не слабкість, а сила: читач бачить, що ти розглянув інший бік. Формула: **Admittedly, [контраргумент]. However, [чому твоя позиція все одно сильніша].**",
    ),
    h("Висновок з умовою"),
    ex(
      [
        "**On balance**, a monorepo is the better fit for us, **provided that** we invest in build tooling.",
        "Зваживши все, … за умови, що…",
      ],
      ["**For these reasons**, I recommend a three-month trial.", "З цих причин раджу…"],
    ),
    trap(
      "Українська дискусія часто закінчується категоричним «отже, X кращий». Англомовний ADR цінує **зважений** висновок: On balance…, provided that…, unless… Це звучить професійніше й залишає місце для рішення команди.",
    ),
    rule(
      "Аргумент: **теза → довід → приклад → Admittedly (контраргумент) → However (відповідь) → On balance (висновок з умовою)**.",
    ),
  ],
  exercises: [
    choice(
      "c1-05-e1",
      "Який довід найсильніший?",
      [
        "Most companies use it.",
        "It reduced deployment failures by 30% in our pilot.",
        "It is clearly the modern approach.",
      ],
      1,
      "Конкретний результат з даними.",
    ),
    choice(
      "c1-05-e2",
      "Чесно визнати контраргумент:",
      [
        "Admittedly, migration will take time.",
        "Nobody can say it's slow.",
        "Obviously, there are no downsides.",
      ],
      0,
      "Admittedly — «слід визнати».",
    ),
    choice(
      "c1-05-e3",
      "Зважений висновок:",
      [
        "So we must do it now.",
        "On balance, it's the better option, provided we budget for training.",
        "It's the best, period.",
      ],
      1,
      "On balance + умова.",
    ),
    gap(
      "c1-05-e4",
      "___, build times may increase. However, caching keeps them low.",
      ["Admittedly", "Granted"],
      "Admittedly / Granted — поступка.",
      [m("Поступка — Admittedly / Granted.", "Obviously", "Clearly")],
    ),
    gap("c1-05-e5", "That ___, the risks are manageable.", ["said"], "That said — утім, втім.", [
      m("Стала фраза: That said.", "says", "saying"),
    ]),
    gap(
      "c1-05-e6",
      "For ___, sharing types took two days instead of two weeks.",
      ["instance", "example"],
      "For instance / for example.",
      [m("Стала фраза: for instance.", "case", "sample")],
    ),
    gap(
      "c1-05-e7",
      "On ___, I recommend a three-month trial.",
      ["balance"],
      "On balance — зваживши все.",
      [m("Стала фраза: on balance.", "total", "result")],
    ),
    build(
      "c1-05-e8",
      "Головна причина в тому, що це спрощує спільне використання коду.",
      "The main reason is that it simplifies code sharing",
      ["because", "simple"],
      "The main reason is that…",
    ),
    translate(
      "c1-05-e9",
      "Слід визнати, що міграція займе час.",
      [
        "Admittedly, the migration will take time",
        "Admittedly, migration will take time",
        "Granted, the migration will take time",
      ],
      "Admittedly + кома.",
    ),
    translate(
      "c1-05-e10",
      "З цих причин я раджу пробний період.",
      [
        "For these reasons, I recommend a trial period",
        "For these reasons I recommend a trial period",
        "For these reasons, I recommend a trial",
      ],
      "For these reasons, I recommend…",
    ),
    write(
      "c1-05-e11",
      "Напиши абзац ADR (80–110 слів): чому команді варто перейти з ручних деплоїв на CI/CD. Теза, два доводи з прикладами, контраргумент і висновок з умовою.",
      70,
      "We should move from manual deployments to a CI/CD pipeline. The main reason is reliability: in the last quarter, four of our six incidents were caused by manual deployment mistakes. Automation would also speed up delivery; for instance, the pilot project now ships several times a day instead of once a week. Admittedly, setting up the pipeline will take about three weeks of engineering time. However, this investment is likely to pay for itself within two months. On balance, I recommend adopting CI/CD, provided that we start with one service and expand gradually.",
      "Перевір структуру: теза → доводи з даними → Admittedly → However → On balance + provided that.",
    ),
  ],
  cards: [
    c105(
      "admittedly",
      "admittedly",
      "слід визнати",
      "Admittedly, the new tool is more expensive.",
      "Слід визнати, новий інструмент дорожчий.",
      undefined,
      "ədˈmɪtɪdli",
    ),
    c105(
      "granted",
      "granted",
      "звісно, слід визнати",
      "Granted, it is slower, but it is far safer.",
      "Звісно, він повільніший, але значно безпечніший.",
      undefined,
      "ˈɡræntɪd",
    ),
    c105(
      "that-said",
      "that said",
      "утім, втім",
      "It's fast. That said, it's hard to maintain.",
      "Він швидкий. Утім, його важко підтримувати.",
    ),
    c105(
      "outweigh",
      "outweigh",
      "переважувати",
      "The benefits clearly outweigh the risks.",
      "Переваги явно переважують ризики.",
      undefined,
      "ˌaʊtˈweɪ",
    ),
    c105(
      "rebut",
      "rebut",
      "спростовувати",
      "He rebutted every objection with data.",
      "Він спростував кожне заперечення даними.",
      undefined,
      "rɪˈbʌt",
    ),
    c105(
      "make-the-case",
      "make the case for",
      "навести аргументи на користь",
      "Let me make the case for a monorepo.",
      "Дозвольте навести аргументи на користь монорепозиторію.",
    ),
    c105(
      "pay-for-itself",
      "pay for itself",
      "окупитися",
      "The tool will pay for itself in a month.",
      "Інструмент окупиться за місяць.",
    ),
    c105(
      "compelling",
      "compelling",
      "переконливий",
      "She made a compelling case for TypeScript.",
      "Вона навела переконливі аргументи на користь TypeScript.",
      undefined,
      "kəmˈpelɪŋ",
    ),
  ],
  reading: {
    title: "ADR-017: Adopt TypeScript for new services",
    text: "Decision. All new backend services will be written in TypeScript.\n\nContext. Most of our runtime errors over the past year were type-related: undefined values, wrong argument order, mismatched API responses. Our frontend already uses TypeScript, so engineers are familiar with it.\n\nArguments. First, static types catch a whole class of bugs before code reaches production; in the pilot service, type-related incidents fell from seven to one over six months. Second, shared types between frontend and backend remove the need to keep API contracts in sync manually.\n\nCounterarguments. Admittedly, TypeScript adds a build step and a learning curve for engineers who only know Python. That said, the build step adds less than ten seconds, and the learning curve was short for the two engineers in the pilot.\n\nConsequences. On balance, the benefits outweigh the costs. Existing Python services will not be rewritten unless they require major changes.",
    translation:
      "Рішення. Усі нові бекенд-сервіси писатимуть на TypeScript.\n\nКонтекст. Більшість наших помилок під час виконання за минулий рік стосувалися типів: невизначені значення, неправильний порядок аргументів, невідповідні відповіді API. Наш фронтенд уже використовує TypeScript, тож інженери з ним знайомі.\n\nАргументи. По-перше, статичні типи виявляють цілий клас багів, перш ніж код потрапить у продакшен; у пілотному сервісі інциденти, пов'язані з типами, скоротилися із семи до одного за шість місяців. По-друге, спільні типи для фронтенду й бекенду усувають потребу вручну синхронізувати контракти API.\n\nКонтраргументи. Слід визнати, що TypeScript додає крок збірки й час на навчання для інженерів, які знають лише Python. Утім, крок збірки додає менш як десять секунд, а навчання для двох інженерів у пілоті було коротким.\n\nНаслідки. Зваживши все, переваги переважують витрати. Наявні сервіси на Python не переписуватимуть, якщо вони не потребуватимуть суттєвих змін.",
    glossary: [
      { en: "ADR (Architecture Decision Record)", uk: "запис архітектурного рішення" },
      { en: "learning curve", uk: "час на освоєння" },
      { en: "keep in sync", uk: "тримати синхронізованими" },
    ],
    extra: {
      title: "A forum post",
      text: "Tabs are better than spaces. Everyone who knows anything about programming agrees. Spaces are for beginners. If you use spaces, you are simply wrong, and there is nothing more to discuss.",
      task: "Знайди в пості всі слабкі «аргументи». Перепиши його як зважений абзац: теза, довід, Admittedly, However, On balance.",
    },
    questions: [
      q(
        "c1-05-r1",
        "What evidence supports the decision?",
        [
          "Engineers prefer TypeScript",
          "Type-related incidents fell from seven to one in the pilot",
          "TypeScript is popular",
        ],
        1,
        "…type-related incidents fell from seven to one over six months.",
      ),
      q(
        "c1-05-r2",
        "Will existing Python services be rewritten?",
        ["Yes, all of them", "Only if they require major changes", "No, never"],
        1,
        "…will not be rewritten unless they require major changes.",
      ),
    ],
  },
  speaking: {
    topic: "Технічні дебати: захистити позицію",
    prompt: tutorPrompt({
      level: "c1",
      topic: "a structured technical debate, for example monorepo vs polyrepo or SQL vs NoSQL",
      focus:
        "argument structure (claim, reason, evidence, concession, rebuttal, balanced conclusion) and phrases like admittedly, that said, on balance, provided that",
      steps: [
        "Let me choose a side in a technical debate, then ask me to state my claim in one sentence.",
        "Ask me for two reasons, and push me for concrete evidence or examples each time.",
        "Take the opposite side and raise the strongest counterargument; I must concede and rebut it.",
        "Finish by asking for a balanced conclusion with a condition, and then give feedback on how convincing I was.",
      ],
      watch:
        "claims without evidence, appeals to popularity (everyone uses it), not acknowledging the other side, overly absolute conclusions, missing commas after admittedly / that said",
      start:
        "Let's debate. Monorepo or many small repos — which side do you take, and what's your claim in one sentence?",
    }),
    phrases: [
      { en: "I'd argue that…", uk: "Я б стверджував, що…" },
      { en: "The main reason is that…", uk: "Головна причина в тому, що…" },
      { en: "Admittedly, … However, …", uk: "Слід визнати, що… Однак…" },
      { en: "That said, …", uk: "Утім, …" },
      {
        en: "On balance, I'd recommend…, provided that…",
        uk: "Зваживши все, я б порадив…, за умови, що…",
      },
    ],
  },
  listening: [
    bc(
      "grammar/c1/contrasting-ideas",
      "Contrasting ideas",
      "граматика C1",
      "Nevertheless, even so, that said — засоби для контраргументу.",
    ),
    {
      title: "How to live before you die",
      url: "https://www.ted.com/talks/steve_jobs_how_to_live_before_you_die",
      source: "TED · Steve Jobs",
      note: "Промова будується на трьох історіях-доводах. Визнач тезу кожної історії й те, як спікер її підкріплює.",
    },
  ],
};

/* --------------------------------- c1-06 ------------------------------- */

const c106 = cardsFor("c1-06");

const c1_06: Lesson = {
  id: "c1-06",
  level: "c1",
  title: "One thread, ten pages",
  goal: "Можу написати довгий зв'язний текст: логічні абзаци, тематичні речення, посилання назад і плавні переходи.",
  goals: [
    "починати абзац тематичним реченням;",
    "зв'язувати речення посиланнями назад: **this approach, such issues, the former / the latter**;",
    "переходити між розділами: **Having covered X, we now turn to Y**;",
    "структурувати онбординг-гайд чи статтю.",
  ],
  minutes: 35,
  grammar: "Зв'язний довгий текст: тематичні речення, посилання назад, параграфи",
  vocabulary: "Документація, онбординг-гайди",
  dialogue: {
    title: "The onboarding guide",
    setting: "Марк читає онбординг-гайд Олени. Кожне речення правильне, але текст «розсипається».",
    lines: [
      say(
        "Mark",
        "Each sentence is fine, but the paragraphs feel like separate notes.",
        "Кожне речення гарне, але абзаци виглядають як окремі нотатки.",
      ),
      say(
        "Olena",
        'For example? "We use Docker. Install it. The database runs locally."',
        "Наприклад? «Ми використовуємо Docker. Установіть його. База працює локально».",
      ),
      say(
        "Mark",
        'Link them: "We use Docker for local development, so install it first. This setup also runs the database locally."',
        "Зв'яжи їх: «Для локальної розробки ми використовуємо Docker, тож спершу встановіть його. Це налаштування також запускає базу локально».",
      ),
      say(
        "Olena",
        'So "this setup" points back to Docker.',
        "Тобто «це налаштування» відсилає до Docker.",
      ),
      say(
        "Mark",
        "Exactly. And start each section with what it's about.",
        "Саме так. І починай кожен розділ із того, про що він.",
      ),
    ],
    snag: "У тексті Олени ~~We use Docker. Install it. The database runs locally.~~ речення не пов'язані: читач сам має вгадати логіку. Зв'язність дають **посилання назад** (this setup, such issues), **сполучники** (so, which means) і **тематичні речення** на початку абзаців.",
  },
  theory: [
    h("Тематичне речення"),
    p(
      "Кожен абзац англомовного тексту починається з **тематичного речення** — короткого твердження, про що абзац. Решта речень його розвивають. Читач може переглянути лише перші речення абзаців і зрозуміти весь текст.",
    ),
    h("Посилання назад"),
    table(
      ["Засіб", "Приклад"],
      [
        [
          "this / these + іменник-підсумок",
          "We cache responses for an hour. **This approach** reduces load.",
        ],
        [
          "such + іменник",
          "Timeouts and retries are common. **Such issues** are logged automatically.",
        ],
        ["the former / the latter", "We tried Redis and Memcached; **the latter** was faster."],
        ["синонім замість повтору", "the service → **it** → **the API** → **the system**"],
        ["do so", "If you need admin rights, ask IT **to do so**."],
      ],
    ),
    h("Переходи між частинами"),
    ex(
      [
        "**Having covered** the setup, **we now turn to** deployment.",
        "Розглянувши налаштування, перейдімо до деплою.",
      ],
      ["**As mentioned above**, …", "Як згадано вище, …"],
      ["**This brings us to** the question of security.", "Це підводить нас до питання безпеки."],
      ["**In the next section**, we look at…", "У наступному розділі ми розглянемо…"],
    ),
    tip(
      "Принцип «відоме → нове»: починай речення з того, що читач уже знає (з попереднього речення), а закінчуй новою інформацією. Тоді текст тече природно.",
    ),
    trap(
      "Українська терпимо ставиться до повторів, а англійська стилістично їх уникає: ~~The service… The service… The service~~ звучить незграбно. Заміни на it, the API, this component.",
    ),
    rule(
      "Зв'язний текст: **тематичне речення** на початку абзацу, **посилання назад** (this approach, such issues), **відоме → нове** в кожному реченні, **переходи** між розділами.",
    ),
  ],
  exercises: [
    choice(
      "c1-06-e1",
      "Найкраще тематичне речення для абзацу про налаштування середовища:",
      [
        "Docker is a container platform created in 2013.",
        "Setting up your local environment takes about an hour.",
        "Some people prefer Podman.",
      ],
      1,
      "Тематичне речення каже, про що абзац.",
    ),
    choice(
      "c1-06-e2",
      "We compared Redis and Memcached. ___ was faster for our workload. (другий)",
      ["The former", "The latter", "The second one of them"],
      1,
      "the latter — останній із двох.",
    ),
    choice(
      "c1-06-e3",
      "Найкращий перехід до розділу про деплой:",
      [
        "Deployment.",
        "Having covered the setup, we now turn to deployment.",
        "And now something different.",
      ],
      1,
      "Підсумок попереднього + анонс наступного.",
    ),
    gap(
      "c1-06-e4",
      "We cache responses for an hour. ___ approach reduces database load.",
      ["This"],
      "This + іменник-підсумок відсилає назад.",
      [m("Посилання назад: This approach.", "That", "The")],
    ),
    gap(
      "c1-06-e5",
      "Timeouts and retries are common. ___ issues are logged automatically.",
      ["Such", "These"],
      "Such / These issues — підсумок попереднього.",
      [m("Підсумок: Such issues.", "That", "Similar")],
    ),
    gap(
      "c1-06-e6",
      "As ___ above, all secrets are stored in the vault.",
      ["mentioned", "noted", "stated"],
      "As mentioned above — як згадано вище.",
      [m("Стала фраза: as mentioned above.", "said", "told")],
    ),
    gap(
      "c1-06-e7",
      "This brings ___ to the question of security.",
      ["us"],
      "This brings us to… — це підводить нас до…",
      [m("Стала фраза: This brings us to.", "we", "me")],
    ),
    build(
      "c1-06-e8",
      "У наступному розділі ми розглянемо тестування.",
      "In the next section we look at testing",
      ["consider", "on"],
      "In the next section, we look at…",
    ),
    translate(
      "c1-06-e9",
      "Розглянувши налаштування, перейдімо до деплою.",
      [
        "Having covered the setup, we now turn to deployment",
        "Having covered the setup, let's move on to deployment",
        "Having covered the setup, we turn to deployment",
      ],
      "Having covered…, we now turn to…",
    ),
    translate(
      "c1-06-e10",
      "Ми спробували два підходи; перший виявився простішим.",
      [
        "We tried two approaches; the former turned out to be simpler",
        "We tried two approaches, and the former turned out to be simpler",
        "We tried two approaches; the first turned out to be simpler",
      ],
      "the former — перший із двох.",
    ),
    write(
      "c1-06-e11",
      "Напиши два зв'язні абзаци онбординг-гайду (90–120 слів): про доступи першого дня й про перший пул-реквест. Кожен абзац — з тематичним реченням, між ними — перехід.",
      80,
      'Your first day is mostly about getting access to the tools you need. IT will send you a laptop and an invitation to our single sign-on system; once you have activated it, you will automatically get access to Slack, GitHub and Jira. If any of these accounts are missing, ask your buddy to help you request them.\n\nHaving set up your accounts, you are ready to make your first pull request. We recommend starting with a small task labelled "good first issue". Such tasks are chosen to help you learn our workflow without much risk, and your buddy will review your code within a day.',
      "Перевір: тематичні речення, посилання назад (such tasks, these accounts), перехід Having set up…",
    ),
  ],
  cards: [
    c106(
      "topic-sentence",
      "topic sentence",
      "тематичне речення",
      "Start every paragraph with a clear topic sentence.",
      "Починай кожен абзац із чіткого тематичного речення.",
    ),
    c106(
      "the-latter",
      "the latter",
      "останній (з двох)",
      "We tried Go and Rust; the latter was faster.",
      "Ми спробували Go й Rust; другий виявився швидшим.",
      "the former — перший із двох.",
    ),
    c106(
      "cohesion",
      "cohesion",
      "зв'язність (тексту)",
      "Linking words improve cohesion.",
      "Сполучні слова покращують зв'язність.",
      undefined,
      "koʊˈhiːʒən",
    ),
    c106(
      "as-mentioned-above",
      "as mentioned above",
      "як згадано вище",
      "As mentioned above, tokens expire after an hour.",
      "Як згадано вище, токени спливають через годину.",
    ),
    c106(
      "turn-to",
      "turn to",
      "перейти до (теми)",
      "We now turn to deployment.",
      "Тепер перейдімо до деплою.",
    ),
    c106(
      "outline",
      "outline",
      "план; окреслити",
      "Write an outline before the full guide.",
      "Напиши план, перш ніж писати весь гайд.",
      undefined,
      "ˈaʊtlaɪn",
    ),
    c106(
      "walkthrough",
      "walkthrough",
      "покрокове пояснення",
      "The guide includes a walkthrough of the first deploy.",
      "Гайд містить покрокове пояснення першого деплою.",
      undefined,
      "ˈwɔːkθruː",
    ),
    c106(
      "signpost",
      "signpost",
      "позначати структуру (тексту)",
      "Use headings to signpost each section.",
      "Використовуй заголовки, щоб позначити кожен розділ.",
      undefined,
      "ˈsaɪnpoʊst",
    ),
  ],
  reading: {
    title: "Onboarding guide: how we ship code",
    text: "Every change we make goes through the same four steps: branch, review, merge and deploy. This process may seem slow at first, but it has prevented most of the incidents we used to have.\n\nThe first step is creating a short-lived branch from main. Such branches should live for no more than two days; the longer a branch lives, the harder it becomes to merge.\n\nOnce your change is ready, open a pull request and request a review. Reviewers check two things: correctness and readability. The former is supported by automated tests, whereas the latter depends entirely on human judgement.\n\nHaving passed review, your change is merged and deployed automatically. This brings us to the most important rule: if something breaks after your deploy, you are expected to roll it back first and investigate later.",
    translation:
      "Кожна зміна проходить ті самі чотири кроки: гілка, рев'ю, мердж і деплой. Спершу цей процес може здатися повільним, але він запобіг більшості інцидентів, які траплялися раніше.\n\nПерший крок — створити короткоживучу гілку від main. Такі гілки мають існувати не довше двох днів: що довше живе гілка, то складніше її змерджити.\n\nКоли зміна готова, відкрийте пул-реквест і попросіть рев'ю. Рецензенти перевіряють дві речі: правильність і читабельність. Першу підтримують автоматичні тести, тоді як друга повністю залежить від людського судження.\n\nПройшовши рев'ю, зміна автоматично мерджиться й деплоїться. Це підводить нас до найважливішого правила: якщо після вашого деплою щось зламалося, від вас очікують спершу відкотити зміну, а потім розбиратися.",
    glossary: [
      { en: "short-lived branch", uk: "короткоживуча гілка" },
      { en: "human judgement", uk: "людське судження" },
      { en: "roll back", uk: "відкотити" },
    ],
    extra: {
      title: "Notes to turn into a paragraph",
      text: "Office has a kitchen. Coffee free. Lunch on Fridays paid by company. Quiet room on second floor. No calls in quiet room. Book meeting rooms in calendar. Bike parking in basement.",
      task: "Перетвори нотатки на два зв'язні абзаци для гайду: тематичні речення, посилання назад, жодних повторів.",
    },
    questions: [
      q(
        "c1-06-r1",
        "What do automated tests support?",
        ["Readability", "Correctness", "Both equally"],
        1,
        "The former (correctness) is supported by automated tests.",
      ),
      q(
        "c1-06-r2",
        "What is the most important rule?",
        [
          "Never deploy on Fridays",
          "Roll back first, investigate later",
          "Keep branches for a week",
        ],
        1,
        "…roll it back first and investigate later.",
      ),
      q(
        "c1-06-r3",
        "Why should branches be short-lived?",
        ["Long branches are harder to merge", "Reviewers prefer them", "CI is faster"],
        0,
        "…the longer a branch lives, the harder it becomes to merge.",
      ),
    ],
  },
  speaking: {
    topic: "Пояснити складний процес зв'язно",
    prompt: tutorPrompt({
      level: "c1",
      topic:
        "explaining a multi-step process from my work (for example, how a change goes from idea to production) in a long, connected monologue",
      focus:
        "cohesion in long speech: signposting (first of all, having covered, this brings us to), referring back (this approach, such issues, the former / the latter), avoiding repetition",
      steps: [
        "Ask me to explain a process from my work in a two-minute monologue, as if onboarding a new colleague.",
        "While I speak, do not interrupt; afterwards, tell me where the listener could get lost and which links were missing.",
        "Ask me to retell one part again using at least three referring-back expressions.",
        "Finish by asking me to summarise the whole process in three sentences with clear signposting.",
      ],
      watch:
        "repeating the same noun instead of referring back, missing signposts between steps, 'the former / the latter' misused, starting with details instead of an overview",
      start:
        "Imagine I'm your new colleague. Walk me through how a change goes from an idea to production in your team — take two minutes.",
    }),
    phrases: [
      { en: "Let me start with an overview.", uk: "Почну з загального огляду." },
      { en: "This approach means that…", uk: "Такий підхід означає, що…" },
      { en: "Having covered…, let's move on to…", uk: "Розглянувши…, перейдімо до…" },
      { en: "This brings us to…", uk: "Це підводить нас до…" },
      { en: "As I mentioned earlier, …", uk: "Як я згадував раніше, …" },
    ],
  },
  listening: [
    bc(
      "grammar/c1/avoiding-repetition-text",
      "Avoiding repetition in a text",
      "граматика C1",
      "Засоби уникнення повторів: do so, one, the former / the latter.",
    ),
    bc(
      "listening/b1/introduction-lecture",
      "Introduction to a lecture",
      "аудіювання B1",
      "Лектор анонсує структуру. Запиши всі сигнали переходу (first, then, having looked at…).",
    ),
  ],
};

export const c1Unit1: Lesson[] = [c1_01, c1_02, c1_03, c1_04, c1_05, c1_06];
