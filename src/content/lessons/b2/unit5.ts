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
  variant,
  write,
} from "../kit";

const say = (speaker: string, en: string, uk: string) => ({ speaker, en, uk });

/* --------------------------------- b2-25 ------------------------------- */

const wf = cardsFor("b2-25");

const b2_25: Lesson = {
  id: "b2-25",
  level: "b2",
  title: "Reliable, reliability, unreliable",
  goal: "Можу утворити від одного кореня іменник, прикметник, дієслово й заперечення і вжити потрібну частину мови.",
  goals: [
    "утворювати іменники: **-tion, -ment, -ness, -ity, -er**;",
    "утворювати прикметники: **-able, -ful, -less, -ive, -al**;",
    "заперечувати префіксами: **un-, in-, im-, dis-, mis-, over-, re-**;",
    "обирати частину мови за місцем у реченні.",
  ],
  minutes: 30,
  grammar: "Словотворення: префікси й суфікси, частини мови",
  vocabulary: "Терміни документації",
  theory: [
    h("Один корінь — кілька слів"),
    p(
      "Англійська охоче робить із одного кореня різні частини мови. Від **rely** (покладатися) — **reliable** (надійний), **reliability** (надійність), **unreliable** (ненадійний), **reliably** (надійно). Знаючи кілька суфіксів, ти розумієш незнайомі слова й не шукаєш кожне в словнику.",
    ),
    h("Іменники"),
    table(
      ["Суфікс", "Від чого", "Приклади"],
      [
        [
          "-tion / -sion",
          "дієслово → процес, результат",
          "configure → configuration, decide → decision",
        ],
        ["-ment", "дієслово → процес, результат", "deploy → deployment, require → requirement"],
        ["-ness", "прикметник → якість", "aware → awareness, ready → readiness"],
        ["-ity", "прикметник → якість", "scalable → scalability, secure → security"],
        ["-er / -or", "дієслово → хто чи що робить", "maintain → maintainer, process → processor"],
        [
          "-ance / -ence",
          "дієслово / прикметник → стан",
          "perform → performance, depend → dependence",
        ],
      ],
    ),
    h("Прикметники"),
    table(
      ["Суфікс", "Значення", "Приклади"],
      [
        ["-able / -ible", "можна зробити", "maintainable, readable, accessible"],
        ["-ful", "сповнений", "useful, helpful, powerful"],
        ["-less", "без", "useless, stateless, serverless"],
        ["-ive", "здатний, схильний", "responsive, interactive, intuitive"],
        ["-al", "пов'язаний з", "functional, optional, critical"],
      ],
    ),
    h("Префікси"),
    table(
      ["Префікс", "Значення", "Приклади"],
      [
        [
          "un- / in- / im- / ir- / il-",
          "не-",
          "unstable, invalid, impossible, irrelevant, illegal",
        ],
        ["dis-", "протилежна дія", "disable, disconnect, disagree"],
        ["mis-", "неправильно", "misconfigure, misunderstand, mislead"],
        ["re-", "знову", "rebuild, restart, rewrite"],
        ["over- / under-", "надто / недостатньо", "overload, underestimate"],
        ["pre- / post-", "до / після", "preview, post-release"],
      ],
    ),
    tip(
      "**im-** — перед p і m (impossible, immature), **ir-** — перед r (irregular), **il-** — перед l (illogical). Решту доводиться запам'ятовувати: **un**able, але **in**ability.",
    ),
    h("Частину мови підказує місце"),
    ex(
      ["The **reliability** of the system is critical.", "після the — іменник"],
      ["The system is very **reliable**.", "після to be і very — прикметник"],
      ["It works **reliably** under load.", "після дієслова — прислівник"],
      ["We need to **rely** on it.", "після to — дієслово"],
    ),
    trap(
      "Українською «безпечний / безпека» легко переплутати з англійськими **secure** (захищений від атак) і **safe** (безпечний для людини). Security — кібербезпека, safety — техніка безпеки.",
    ),
    variant(
      "Американці пишуть **-ize** і **-or**: optimize, organization, behavior, color. Британці часто **-ise** і **-our**: optimise, organisation, behaviour, colour. У коді й документації курсу — американський варіант.",
    ),
    rule(
      "Частину мови визначає **місце в реченні**: після the — іменник (-tion, -ity, -ment), після be / very — прикметник (-able, -ful, -ive), після дієслова — прислівник (-ly).",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "The ___ of the API is excellent.",
      ["reliable", "reliability", "reliably"],
      1,
      "Після the потрібен іменник: reliability.",
      {
        "0": "Reliable — прикметник, після the тут потрібен іменник.",
        "2": "Reliably — прислівник.",
      },
    ),
    choice(
      "e2",
      "This code is hard to read. It isn't very ___.",
      ["readable", "reading", "readability"],
      0,
      "Після very — прикметник: readable (той, що можна прочитати).",
    ),
    choice(
      "e3",
      "Заперечення від valid:",
      ["unvalid", "invalid", "disvalid"],
      1,
      "Valid → invalid. Префікс доводиться запам'ятовувати.",
    ),
    choice(
      "e4",
      "Someone ___ the server, so it rejected all requests.",
      ["misconfigured", "disconfigured", "unconfigured"],
      0,
      "mis- = неправильно: misconfigured — налаштував неправильно.",
    ),
    gap(
      "e5",
      "We need better ___ before the release. (perform)",
      ["performance"],
      "Perform → performance (-ance).",
      [m("Тут іменник: performance.", "perform", "performing", "performant")],
      "perform",
    ),
    gap(
      "e6",
      "The new design is very ___. Users love it. (intuition)",
      ["intuitive"],
      "Intuition → intuitive (-ive): інтуїтивно зрозумілий.",
      [m("Після very — прикметник: intuitive.", "intuition", "intuitively")],
      "intuition",
    ),
    gap(
      "e7",
      "Please ___ the service after the update. (start again)",
      ["restart"],
      "re- = знову: restart.",
      [m("«Знову» передає префікс re-: restart.", "start again")],
    ),
    gap(
      "e8",
      "We ___ how long the migration would take. (estimate too low)",
      ["underestimated"],
      "under- = недостатньо: underestimated.",
      [m("«Занизили» — under-: underestimated.", "overestimated")],
    ),
    build(
      "e9",
      "Нам потрібна масштабованість, а не лише швидкість.",
      "We need scalability, not just speed",
      ["scalable", "fast"],
      "Після need тут іменник: scalability.",
    ),
    translate(
      "e10",
      "Ця функція необов'язкова.",
      ["This feature is optional", "This function is optional"],
      "Option → optional (-al).",
      [m("Тут прикметник: optional.", "This feature is option")],
    ),
    translate(
      "e11",
      "Документація застаріла й марна.",
      ["The documentation is outdated and useless", "The docs are outdated and useless"],
      "out- + dated = outdated; use + -less = useless.",
      [
        m(
          "Use + -less = useless (марний), а не useful.",
          "The documentation is outdated and useful",
        ),
      ],
    ),
    write(
      "e12",
      "Опиши 3–4 реченнями якийсь інструмент чи сервіс, використавши щонайменше чотири слова з суфіксами чи префіксами з уроку.",
      30,
      "Our new logging service is reliable and highly scalable. Its main advantage is readability: the dashboards are intuitive even for non-technical users. However, the configuration is complicated, and it is easy to misconfigure alerts.",
      "Перевір, чи кожне слово стоїть у правильній частині мови: після the — іменник, після is / very — прикметник.",
    ),
  ],
  cards: [
    wf(
      "reliability",
      "reliability",
      "надійність",
      "Reliability matters more than speed here.",
      "Тут надійність важливіша за швидкість.",
      "rely → reliable → reliability",
      "rɪˌlaɪəˈbɪləti",
    ),
    wf(
      "maintainable",
      "maintainable",
      "зручний для підтримки",
      "Small functions keep the code maintainable.",
      "Маленькі функції роблять код зручним для підтримки.",
      undefined,
      "meɪnˈteɪnəbəl",
    ),
    wf(
      "inflexible",
      "inflexible",
      "негнучкий",
      "The old framework is powerful but inflexible.",
      "Старий фреймворк потужний, але негнучкий.",
      "in- + flexible",
      "ɪnˈfleksəbəl",
    ),
    wf(
      "misconfigure",
      "misconfigure",
      "неправильно налаштувати",
      "It's easy to misconfigure the firewall.",
      "Фаєрвол легко неправильно налаштувати.",
      "mis- = неправильно",
      "ˌmɪskənˈfɪɡjər",
    ),
    wf(
      "outdated",
      "outdated",
      "застарілий",
      "The setup guide is outdated.",
      "Інструкція з налаштування застаріла.",
      undefined,
      "ˌaʊtˈdeɪtɪd",
    ),
    wf(
      "intuitive",
      "intuitive",
      "інтуїтивно зрозумілий",
      "The new editor is very intuitive.",
      "Новий редактор дуже інтуїтивний.",
      undefined,
      "ɪnˈtuːɪtɪv",
    ),
    wf(
      "overload",
      "overload",
      "перевантажувати; перевантаження",
      "Too many requests can overload the server.",
      "Забагато запитів можуть перевантажити сервер.",
      "over- = надто; under- = недостатньо",
      "ˌoʊvərˈloʊd",
    ),
    wf(
      "readability",
      "readability",
      "читабельність",
      "Good names improve readability.",
      "Гарні назви покращують читабельність.",
      undefined,
      "ˌriːdəˈbɪləti",
    ),
  ],
  reading: {
    title: "Choosing a framework",
    text: "When our team chose a new frontend framework, performance was not the only criterion. We also looked at maintainability: how easy would the code be to read and change in three years? Readability and good documentation turned out to be just as important as speed.\n\nThe most popular option was powerful but surprisingly inflexible. Its configuration was complicated, and two developers misconfigured the build in the first week. The second option was less well known, yet its error messages were clear and its API was intuitive.\n\nIn the end, we chose reliability over novelty. The decision was unpopular at first, but a year later nobody regrets it.",
    translation:
      "Коли наша команда обирала новий фронтенд-фреймворк, швидкодія не була єдиним критерієм. Ми також дивилися на зручність підтримки: наскільки легко буде читати й змінювати код через три роки? Читабельність і хороша документація виявилися так само важливими, як швидкість.\n\nНайпопулярніший варіант був потужним, але напрочуд негнучким. Його конфігурація була складною, і за перший тиждень двоє розробників неправильно налаштували збірку. Другий варіант був менш відомим, проте його повідомлення про помилки були зрозумілими, а API — інтуїтивним.\n\nЗрештою ми обрали надійність, а не новизну. Спершу рішення було непопулярним, але через рік ніхто про нього не шкодує.",
    glossary: [
      { en: "criterion", uk: "критерій (мн. criteria)" },
      { en: "inflexible", uk: "негнучкий" },
      { en: "novelty", uk: "новизна" },
    ],
    extra: {
      title: "A product review",
      text: "I wanted to love this smartwatch. The design is beautiful and the screen is bright and responsive. Unfortunately, the battery is unreliable: some days it lasts two days, other days barely ten hours. The companion app is also confusing, and the sleep tracking seems inaccurate. It is a promising product, but at this price it is hard to recommend.",
      task: "Випиши всі слова з префіксами un-, in-, -able, -ive, -ful і визнач, від яких слів вони утворені.",
    },
    questions: [
      q(
        "r1",
        "What did the team value in the end?",
        ["Novelty", "Reliability", "Popularity"],
        1,
        "We chose reliability over novelty.",
      ),
      q(
        "r2",
        "What was the problem with the most popular option?",
        ["It was slow", "It was inflexible and hard to configure", "It had no documentation"],
        1,
        "It was powerful but inflexible; its configuration was complicated.",
      ),
      q(
        "r3",
        "How do people feel about the decision now?",
        ["Nobody regrets it", "Everyone regrets it", "It is still unpopular"],
        0,
        "A year later nobody regrets it.",
      ),
    ],
  },
  speaking: {
    topic: "Порівняти два інструменти за якостями",
    prompt: tutorPrompt({
      level: "b2",
      topic: "comparing two tools or services my team could choose, using precise quality words",
      focus:
        "word formation: nouns in -tion, -ity, -ment, -ness; adjectives in -able, -ful, -less, -ive; prefixes un-, in-, mis-, over-, under-, re-",
      steps: [
        "Ask me which two tools I am choosing between, then ask about their reliability, scalability, usability and maintainability, one question at a time.",
        "When I use a basic word (good, bad, easy), ask me to say it more precisely with a derived word (for example reliable, intuitive, maintainable).",
        "Twice, give me a root word and ask me to make a noun, an adjective and a negative from it, then use one of them in a sentence about my tools.",
        "At the end, ask me to give a one-sentence recommendation using at least two derived words.",
      ],
      watch:
        "the wrong part of speech after the, be or very (the reliable of, very reliability), wrong negative prefixes (unvalid, unpossible), British spellings in technical writing",
      start: "So, which two tools are you choosing between, and what matters most to your team?",
    }),
    phrases: [
      {
        en: "Reliability matters more to us than raw speed.",
        uk: "Для нас надійність важливіша за чисту швидкість.",
      },
      {
        en: "The API is intuitive, but the setup is complicated.",
        uk: "API інтуїтивне, але налаштування складне.",
      },
      { en: "It's easy to misconfigure.", uk: "Його легко неправильно налаштувати." },
      { en: "We underestimated the migration effort.", uk: "Ми недооцінили зусилля на міграцію." },
      {
        en: "In terms of scalability, option B is stronger.",
        uk: "Щодо масштабованості варіант B сильніший.",
      },
    ],
  },
  listening: [
    bc(
      "reading/b2/why-bridges-collapse",
      "Why bridges collapse",
      "читання B2",
      "Технічний текст: знайди іменники на -tion, -ity, -ment і прикметники на -able, -al.",
    ),
    bc(
      "reading/b1/innovation-business",
      "Innovation in business",
      "читання B1",
      "Простеж, як автор чергує innovate, innovation, innovative.",
    ),
  ],
};

/* --------------------------------- b2-26 ------------------------------- */

const fl = cardsFor("b2-26");

const b2_26: Lesson = {
  id: "b2-26",
  level: "b2",
  title: "Dear Ms. Grant",
  goal: "Можу написати офіційний лист клієнтові чи партнерові: правильне звертання, чітка мета, ввічливе прохання й завершення.",
  goals: [
    "обрати звертання й завершення: **Dear Ms. Grant … Best regards / Sincerely**;",
    "одразу назвати мету листа: **I am writing to…**;",
    "просити непрямо й ввічливо: **I would appreciate it if you could…**;",
    "розрізняти формальний і нейтральний стиль.",
  ],
  minutes: 35,
  grammar: "Офіційний лист: структура, ввічливі формули, непрямі прохання",
  vocabulary: "Листи клієнтам і партнерам",
  dialogue: {
    title: "Checking the email",
    setting:
      "Олена просить Марка глянути на лист новій клієнтці до відправлення. Звертання вона взяла з українського листа.",
    lines: [
      say(
        "Olena",
        'Can you check my email? It starts: "Dear Mrs. Anna Grant!"',
        "Можеш глянути мій лист? Він починається так: «Шановна пані Анно Грант!»",
      ),
      say(
        "Mark",
        'In English it\'s "Dear Ms. Grant," — surname only, and a comma.',
        "Англійською — «Dear Ms. Grant,»: лише прізвище й кома.",
      ),
      say("Olena", "Why Ms., not Mrs.?", "Чому Ms., а не Mrs.?"),
      say(
        "Mark",
        "Ms. doesn't say if she's married. It's the safe default.",
        "Ms. не вказує, чи вона заміжня. Це безпечний варіант за замовчуванням.",
      ),
      say(
        "Olena",
        'Got it. Then: "I am writing to confirm the project timeline."',
        "Зрозуміла. Далі: «Пишу, щоб підтвердити графік проєкту».",
      ),
      say("Mark", "Perfect — the purpose in the first line.", "Ідеально — мета в першому рядку."),
    ],
    snag: "Олена написала ~~Dear Mrs. Anna Grant!~~ — як «Шановна пані Анно Грант!». В англійському листі: титул + **прізвище** без імені, після звертання — **кома**, а не знак оклику: **Dear Ms. Grant,**. Якщо невідомо, чи жінка заміжня, — **Ms.**",
  },
  theory: [
    h("Структура офіційного листа"),
    table(
      ["Частина", "Що пишемо", "Приклад"],
      [
        ["Звертання", "Dear + титул + прізвище + кома", "Dear Ms. Grant, / Dear Mr. Lee,"],
        ["Мета", "одне речення, одразу", "I am writing to confirm…"],
        ["Деталі", "1–2 короткі абзаци", "As agreed on our call, …"],
        ["Прохання / дія", "ввічливо, непрямо", "I would appreciate it if you could…"],
        ["Завершення", "наступний крок", "I look forward to hearing from you."],
        ["Підпис", "формула + ім'я, посада", "Best regards, Olena Kovalenko, Product Designer"],
      ],
    ),
    tip(
      "Ім'я одержувача невідоме — **Dear Hiring Manager,** / **Dear Support Team,**. Старе **Dear Sir or Madam** ще трапляється, але звучить застаріло. **To whom it may concern** — лише для довідок і рекомендацій.",
    ),
    h("Формальне, нейтральне, розмовне"),
    table(
      ["Формально", "Нейтрально", "Розмовно (не в офіційному листі)"],
      [
        ["I am writing to inquire about…", "I'm writing to ask about…", "Just wanted to ask…"],
        ["Please find attached…", "I've attached…", "Here's the file"],
        ["I would appreciate it if you could…", "Could you please…?", "Can you…?"],
        ["at your earliest convenience", "as soon as you can", "ASAP"],
        [
          "Should you have any questions, …",
          "If you have any questions, …",
          "Any questions — ping me",
        ],
        ["Sincerely, / Yours sincerely,", "Best regards, / Kind regards,", "Cheers, / Thanks!"],
      ],
    ),
    h("Ввічливе прохання: що непрямеше, то формальніше"),
    ex(
      ["Could you send the contract by Friday?", "Чи могли б ви надіслати договір до п'ятниці?"],
      [
        "I would appreciate it if you could send the contract by Friday.",
        "Буду вдячна, якщо ви надішлете договір до п'ятниці.",
      ],
      [
        "I was wondering whether you could send the contract by Friday.",
        "Хотіла б дізнатися, чи могли б ви надіслати договір до п'ятниці.",
      ],
    ),
    trap(
      "Українські ділові листи часто починаються з довгого вступу й «Шановний…!». Англійською — кома після звертання, без знака оклику, і **мета листа в першому реченні**. Не пиши ~~Dear Mr. John~~: з титулом — тільки прізвище (Dear Mr. Smith) або ім'я без титулу (Dear John).",
    ),
    variant(
      "Американці ставлять крапку після титулу: **Mr.**, **Ms.**, **Dr.** і часто двокрапку після звертання в дуже формальних листах (Dear Ms. Grant:). Британці пишуть **Mr**, **Ms** без крапки й ставлять кому. Завершення **Sincerely** — американське, **Yours sincerely** — британське.",
    ),
    rule(
      "Офіційний лист: **Dear Ms. / Mr. + прізвище,** → мета в першому реченні → коротко деталі → ввічливе непряме прохання → наступний крок → **Best regards,** та ім'я.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "Найкраще звертання до незнайомої жінки на ім'я Anna Grant:",
      ["Dear Mrs. Anna Grant!", "Dear Ms. Grant,", "Dear Anna Grant!"],
      1,
      "Титул + прізвище + кома. Ms. — безпечний варіант.",
    ),
    choice(
      "e2",
      "Як почати лист, щоб одразу назвати мету?",
      [
        "I hope this email finds you well and that the weather is nice.",
        "I am writing to confirm our meeting on Monday.",
        "Let me tell you about our company history.",
      ],
      1,
      "Мета — в першому реченні.",
    ),
    choice(
      "e3",
      "Найформальніше прохання:",
      ["Can you send it?", "Send it ASAP.", "I would appreciate it if you could send it."],
      2,
      "I would appreciate it if you could… — формально й ввічливо.",
    ),
    choice(
      "e4",
      "Формальний еквівалент «I've attached the report»:",
      ["Here's the report.", "Please find attached the report.", "Report attached lol."],
      1,
      "Please find attached… — стандартна формальна фраза.",
    ),
    gap(
      "e5",
      "I look forward to ___ from you.",
      ["hearing"],
      "Look forward to + -ing: to тут прийменник.",
      [m("Після look forward to — -ing: hearing.", "hear", "heard")],
    ),
    gap(
      "e6",
      "___ you have any questions, please do not hesitate to contact me.",
      ["Should"],
      "Should you have… = If you have… (формальна інверсія).",
      [m("Формальна умова без if: Should you have…", "If", "When")],
    ),
    gap(
      "e7",
      "I am writing ___ inquire about your API pricing.",
      ["to"],
      "I am writing to + дієслово — мета листа.",
      [m("Мета — to + дієслово: I am writing to inquire.", "for")],
    ),
    gap(
      "e8",
      "Could you reply at your earliest ___?",
      ["convenience"],
      "at your earliest convenience — формальне «щойно зможете».",
      [m("Стала фраза: at your earliest convenience.", "possibility", "opportunity")],
    ),
    build(
      "e9",
      "Пишу, щоб підтвердити графік проєкту.",
      "I am writing to confirm the project timeline",
      ["for", "confirming"],
      "I am writing to + дієслово.",
    ),
    translate(
      "e10",
      "Буду вдячний, якщо ви надішлете договір до п'ятниці.",
      [
        "I would appreciate it if you could send the contract by Friday",
        "I would appreciate it if you sent the contract by Friday",
        "I'd appreciate it if you could send the contract by Friday",
      ],
      "I would appreciate it if you could… — не забудь it.",
      [
        m(
          "Після appreciate потрібне it: I would appreciate **it** if…",
          "I would appreciate if you could send the contract by Friday",
        ),
      ],
    ),
    translate(
      "e11",
      "Чекаю на вашу відповідь.",
      ["I look forward to hearing from you", "I look forward to your reply"],
      "I look forward to hearing from you — стандартне завершення.",
      [m("Після to тут -ing: hearing.", "I look forward to hear from you")],
    ),
    write(
      "e12",
      "Напиши офіційний лист (80–120 слів) клієнтці Ms. Grant: дизайн готовий раніше строку, ти надсилаєш його й просиш відгук до середи.",
      70,
      "Dear Ms. Grant,\n\nI am writing to let you know that the new dashboard design is ready ahead of schedule. Please find attached the mockups for the main screens.\n\nAs agreed on our last call, the design focuses on faster navigation and clearer reports. I would appreciate it if you could share your feedback by Wednesday, so that we can start development next week.\n\nShould you have any questions, please do not hesitate to contact me.\n\nBest regards,\nOlena Kovalenko\nProduct Designer",
      "Перевір: звертання з прізвищем і комою, мета в першому реченні, ввічливе прохання з датою, завершення й підпис з посадою.",
    ),
  ],
  cards: [
    fl(
      "as-agreed",
      "as agreed",
      "як домовлено",
      "As agreed, we will deliver the prototype on Monday.",
      "Як домовлено, прототип ми надамо в понеділок.",
      "As agreed on our call, … — зручний початок другого абзацу.",
    ),
    fl(
      "inquire",
      "inquire",
      "запитувати, довідуватися",
      "I am writing to inquire about your pricing.",
      "Пишу, щоб дізнатися про ваші ціни.",
      "Брит. також enquire.",
      "ɪnˈkwaɪər",
    ),
    fl(
      "appreciate",
      "I would appreciate it if",
      "буду вдячний, якщо",
      "I would appreciate it if you could reply by Friday.",
      "Буду вдячний, якщо ви відповісте до п'ятниці.",
      "Не губи it після appreciate.",
    ),
    fl(
      "convenience",
      "at your earliest convenience",
      "щойно зможете",
      "Please reply at your earliest convenience.",
      "Будь ласка, відповідайте, щойно зможете.",
      "Формальна заміна ASAP.",
    ),
    fl(
      "attached",
      "please find attached",
      "у вкладенні надсилаю",
      "Please find attached the signed contract.",
      "У вкладенні надсилаю підписаний договір.",
    ),
    fl(
      "hesitate",
      "do not hesitate to contact me",
      "звертайтеся без вагань",
      "Please do not hesitate to contact me.",
      "Звертайтеся до мене без вагань.",
    ),
    fl(
      "behalf",
      "on behalf of",
      "від імені",
      "I am writing on behalf of our CTO.",
      "Пишу від імені нашого технічного директора.",
      undefined,
      "bɪˈhæf",
    ),
    fl(
      "sincerely",
      "Sincerely",
      "З повагою (завершення листа)",
      "Sincerely, Olena Kovalenko",
      "З повагою, Олена Коваленко",
      "Амер.; брит. — Yours sincerely. Нейтрально — Best regards.",
      "sɪnˈsɪrli",
    ),
  ],
  reading: {
    title: "An email to a new client",
    text: "Dear Ms. Grant,\n\nI am writing on behalf of Brightline Studio to confirm the timeline for your new customer portal. As agreed on our call on Monday, we will deliver the first prototype on March 14 and the final version on April 30.\n\nPlease find attached the detailed plan and the list of materials we need from your team. I would appreciate it if you could send the brand guidelines by March 3, so that the design work can start on schedule.\n\nShould you have any questions regarding the plan, please do not hesitate to contact me.\n\nI look forward to working with you.\n\nBest regards,\nOlena Kovalenko\nProduct Designer, Brightline Studio",
    translation:
      "Шановна пані Грант,\n\nПишу від імені Brightline Studio, щоб підтвердити графік робіт над вашим новим клієнтським порталом. Як ми домовилися на дзвінку в понеділок, перший прототип ми надамо 14 березня, а фінальну версію — 30 квітня.\n\nУ вкладенні надсилаю детальний план і перелік матеріалів, які нам потрібні від вашої команди. Буду вдячна, якщо ви надішлете брендбук до 3 березня, щоб роботи з дизайну почалися вчасно.\n\nЯкщо у вас виникнуть запитання щодо плану, звертайтеся до мене без вагань.\n\nЧекаю на нашу співпрацю.\n\nЗ повагою,\nОлена Коваленко\nПродуктова дизайнерка, Brightline Studio",
    glossary: [
      { en: "on schedule", uk: "за графіком, вчасно" },
      { en: "brand guidelines", uk: "брендбук" },
      { en: "deliver", uk: "надати, здати (результат роботи)" },
    ],
    extra: {
      title: "A request to a supplier",
      text: "Dear Mr. Patel,\n\nI am writing to inquire about the delivery of the twenty monitors we ordered on February 2 (order no. 4471). According to your confirmation, they were due to arrive last Friday, but we have not received them yet.\n\nI would be grateful if you could check the status of the order and let us know the new delivery date at your earliest convenience.\n\nKind regards,\nMark Davis\nOffice Manager",
      task: "Знайди мету листа, прохання й формальні фрази. Потім перепиши прохання нейтральним стилем (Could you…?).",
    },
    questions: [
      q(
        "r1",
        "Why is Olena writing?",
        ["To ask for payment", "To confirm the project timeline", "To cancel the project"],
        1,
        "…to confirm the timeline for your new customer portal.",
      ),
      q(
        "r2",
        "What does she need from the client by March 3?",
        ["The signed contract", "The brand guidelines", "The final version"],
        1,
        "…send the brand guidelines by March 3.",
      ),
      q(
        "r3",
        "When is the final version due?",
        ["March 14", "April 30", "March 3"],
        1,
        "…the final version on April 30.",
      ),
    ],
  },
  speaking: {
    topic: "Формальне листування: продиктувати й обговорити лист",
    prompt: tutorPrompt({
      level: "b2",
      topic: "writing and discussing formal emails to clients and partners",
      focus:
        "formal email structure, polite indirect requests (I would appreciate it if you could…, I was wondering whether…), formal vs neutral register",
      steps: [
        "Give me a situation (a delayed delivery, a change of scope, a request for feedback) and ask me to dictate a formal email to you, line by line.",
        "After each line, tell me whether it is formal, neutral or too informal, and offer a more appropriate version if needed.",
        "Then play the client: reply to my email briefly, and ask me to answer you formally again.",
        "Finally, ask me to say the same request in three ways: formal, neutral and casual (for a colleague in Slack).",
      ],
      watch:
        "Dear + first name and surname with a title (Dear Mr. John Smith), an exclamation mark after the greeting, missing 'it' in 'I would appreciate it if', 'look forward to hear', the purpose hidden at the end",
      start:
        "Let's practise formal emails. Situation one: your client is waiting for a report that will be three days late. How would you start the email?",
    }),
    phrases: [
      { en: "I am writing to confirm…", uk: "Пишу, щоб підтвердити…" },
      { en: "Please find attached…", uk: "У вкладенні надсилаю…" },
      { en: "I would appreciate it if you could…", uk: "Буду вдячний, якщо ви…" },
      {
        en: "Should you have any questions, please do not hesitate to contact me.",
        uk: "Якщо матимете запитання, звертайтеся без вагань.",
      },
      { en: "I look forward to hearing from you.", uk: "Чекаю на вашу відповідь." },
    ],
  },
  listening: [
    bc(
      "reading/b1/email-request-help",
      "An email asking for help",
      "читання B1",
      "Порівняй тон цього листа з формальним: які фрази ти б замінив?",
    ),
    bc(
      "reading/a2/invitation-job-interview",
      "An invitation to a job interview",
      "читання A2",
      "Короткий офіційний лист: знайди звертання, мету й завершення.",
    ),
  ],
};

export const b2Unit5: Lesson[] = [b2_25, b2_26];
