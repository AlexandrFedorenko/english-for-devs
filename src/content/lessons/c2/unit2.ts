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

/* --------------------------------- c2-06 ------------------------------- */

const k06 = cardsFor("c2-06");

const c2_06: Lesson = {
  id: "c2-06",
  level: "c2",
  title: "What the client actually means",
  goal: "Можу бути посередником: передати намір і потребу людини іншій стороні, адаптуючи зміст до її знань і культури.",
  goals: [
    "передавати **намір**, а не слова: **What she's really asking for is…**;",
    "пояснювати технічне нетехнічним людям і навпаки;",
    "згладжувати культурні відмінності в прямоті;",
    "перевіряти, що обидві сторони зрозуміли однаково.",
  ],
  minutes: 35,
  grammar: "Медіація: передати думку, а не слова; між клієнтом і командою",
  vocabulary: "Пояснення нетехнічним людям",
  dialogue: {
    title: "Between client and team",
    setting:
      "Клієнтка Сара роздратовано пише, що «застосунок жахливий». Олена переказує це команді дослівно.",
    lines: [
      say(
        "Olena",
        "Sara says the app is terrible and nothing works.",
        "Сара каже, що застосунок жахливий і нічого не працює.",
      ),
      say(
        "Tom",
        "Nothing? Our monitoring is all green.",
        "Нічого? У нас увесь моніторинг зелений.",
      ),
      say(
        "Mark",
        "Let's find out what she actually means. Olena, what did she try to do?",
        "З'ясуймо, що вона насправді має на увазі. Олено, що вона намагалася зробити?",
      ),
      say(
        "Olena",
        "She couldn't export the monthly report before her board meeting.",
        "Вона не змогла експортувати місячний звіт перед засіданням ради.",
      ),
      say(
        "Mark",
        "So what she really needs is a reliable export — and she needed it today.",
        "Тобто їй насправді потрібен надійний експорт — і потрібен був сьогодні.",
      ),
    ],
    snag: "Олена передала команді **слова** клієнтки — ~~the app is terrible and nothing works~~ — і викликала оборону. Медіатор передає **намір і потребу**: **What she really needs is a reliable export before her board meeting.** Емоцію визнаємо, але далі працюємо з суттю.",
  },
  theory: [
    h("Слова, намір, потреба"),
    table(
      ["Що кажуть", "Що мають на увазі", "Що потрібно"],
      [
        [
          "The app is terrible.",
          "I couldn't do one important thing.",
          "Fix the export before Friday.",
        ],
        [
          "Your estimate is crazy.",
          "I can't justify this cost to my boss.",
          "A cheaper first phase or clearer value.",
        ],
        ["Just make it pop.", "It looks dull to me.", "More contrast, a clearer visual hierarchy."],
        [
          "Can't you just add a button?",
          "I don't see why it's hard.",
          "A short explanation of the hidden work.",
        ],
      ],
    ),
    h("Фрази медіатора"),
    ex(
      ["**What she's really asking for is**…", "Насправді вона просить…"],
      ["**The underlying concern seems to be**…", "Глибинне занепокоєння, схоже, в тому, що…"],
      ["**To put it in their terms**, …", "Якщо сказати їхньою мовою, …"],
      [
        "**If I've understood correctly**, the priority is…",
        "Якщо я правильно зрозумів, пріоритет —…",
      ],
      ["**Let me check we're aligned**: …", "Перевірмо, що ми розуміємо однаково: …"],
    ),
    h("Пояснити технічне нетехнічним"),
    ex(
      [
        "Замість «The API rate limit was exceeded» → «Too many requests arrived at once, so the system paused some of them to stay safe.»",
        "Що сталося, без жаргону",
      ],
      [
        "Аналогія: «A cache is like keeping your most-used files on your desk instead of in the archive.»",
        "Порівняння з повсякденним",
      ],
      [
        "Наслідок, а не механізм: «This means reports will load in seconds instead of minutes.»",
        "Що це дає людині",
      ],
    ),
    tip(
      "Культура прямоти різна: те, що для одних — чесна оцінка, для інших — грубість. Медіатор пом'якшує різке (**She's quite frustrated about the export**) і уточнює розмите (**When he says \"soon\", does he mean this week?**).",
    ),
    trap(
      "Дослівний переклад «від однієї сторони до іншої» здається чесним, але часто шкодить: емоційні слова клієнта викликають оборону команди, технічний жаргон команди лякає клієнта. Медіація — це **переклад змісту й наміру**, а не слів.",
    ),
    variant(
      "Американські клієнти часто кажуть позитивно навіть про проблеми (This is great, just a few tweaks), британські — пом'якшують незадоволення (It's not quite what we had in mind = нам не подобається). Медіатор «розшифровує» обидва стилі.",
    ),
    rule(
      "Медіація: **визнай емоцію → знайди намір і потребу → передай їх мовою іншої сторони → перевір, що зрозуміли однаково**.",
    ),
  ],
  exercises: [
    choice(
      "c2-06-e1",
      "Клієнт: «Your estimate is crazy!» Найкраще переказати команді:",
      [
        "He says we're crazy.",
        "His concern seems to be that he can't justify the cost to his boss.",
        "He hates us.",
      ],
      1,
      "Передаємо глибинне занепокоєння.",
    ),
    choice(
      "c2-06-e2",
      "Як пояснити кеш нетехнічній людині?",
      [
        "It's an in-memory key-value store with TTL.",
        "It's like keeping your most-used files on your desk instead of in the archive.",
        "It's a database.",
      ],
      1,
      "Аналогія з повсякденним.",
    ),
    choice(
      "c2-06-e3",
      "Британський клієнт: «It's not quite what we had in mind.» Насправді…",
      ["Їм дуже подобається", "Їм не подобається, і потрібні зміни", "Вони ще не бачили"],
      1,
      "Британське пом'якшення незадоволення.",
    ),
    gap(
      "c2-06-e4",
      "What she's ___ asking for is a reliable export. (насправді)",
      ["really", "actually"],
      "What she's really asking for is…",
      [m("Насправді — really / actually.", "truly", "real")],
    ),
    gap(
      "c2-06-e5",
      "The ___ concern seems to be the budget. (глибинне)",
      ["underlying"],
      "underlying concern — глибинне занепокоєння.",
      [m("Глибинне — underlying.", "deep", "under")],
    ),
    gap(
      "c2-06-e6",
      "Let me check we're ___: the priority is the export. (розуміємо однаково)",
      ["aligned"],
      "Let me check we're aligned.",
      [m("Однаково розуміємо — aligned.", "agree", "same")],
    ),
    gap(
      "c2-06-e7",
      "To put it in their ___, the system was overloaded. (їхньою мовою)",
      ["terms"],
      "To put it in their terms — їхньою мовою.",
      [m("Стала фраза: in their terms.", "words", "language")],
    ),
    translate(
      "c2-06-e8",
      "Якщо я правильно зрозумів, пріоритет — експорт.",
      [
        "If I've understood correctly, the priority is the export",
        "If I understood correctly, the priority is the export",
        "If I've understood correctly, the priority is export",
      ],
      "If I've understood correctly…",
    ),
    translate(
      "c2-06-e9",
      "Це означає, що звіти завантажуватимуться за секунди, а не хвилини.",
      [
        "This means reports will load in seconds instead of minutes",
        "This means that reports will load in seconds instead of minutes",
        "This means reports will load in seconds rather than minutes",
      ],
      "Наслідок для людини, а не механізм.",
    ),
    build(
      "c2-06-e10",
      "Вона досить роздратована через експорт.",
      "She's quite frustrated about the export",
      ["angry", "very"],
      "Пом'якшуємо різке.",
    ),
    write(
      "c2-06-e11",
      "Клієнт написав: «Your devs keep breaking things. Every update is a disaster. I want this fixed NOW.» Напиши (1) коротке повідомлення команді, що передає суть без образ, і (2) відповідь клієнтові, яка визнає емоцію й пропонує дію.",
      55,
      "(1) Team: The client is frustrated — recent updates have broken things they rely on. The underlying concern seems to be stability: they need releases that don't disrupt their daily work. Can we look at the last three releases and propose safeguards?\n(2) Client: I understand how disruptive these issues have been, and I'm sorry. We're reviewing the last three updates today and will add extra testing before each release. I'll send you a short plan by tomorrow at noon.",
      "Перевір: команді — суть і потреба без образ; клієнтові — визнання, конкретна дія й термін.",
    ),
  ],
  cards: [
    k06(
      "mediate",
      "mediate",
      "бути посередником",
      "She mediated between the client and the team.",
      "Вона була посередницею між клієнтом і командою.",
      undefined,
      "ˈmiːdieɪt",
    ),
    k06(
      "underlying-concern",
      "underlying concern",
      "глибинне занепокоєння",
      "The underlying concern is cost.",
      "Глибинне занепокоєння — вартість.",
    ),
    k06(
      "aligned",
      "aligned",
      "узгоджений, на одній хвилі",
      "Let me check we're aligned.",
      "Перевірмо, що ми розуміємо однаково.",
      undefined,
      "əˈlaɪnd",
    ),
    k06(
      "in-their-terms",
      "in their terms",
      "їхньою мовою, у їхніх поняттях",
      "Explain the delay in their terms.",
      "Поясни затримку їхньою мовою.",
    ),
    k06(
      "analogy",
      "analogy",
      "аналогія",
      "A good analogy makes it click.",
      "Добра аналогія допомагає зрозуміти.",
      undefined,
      "əˈnælədʒi",
    ),
    k06(
      "frustrated",
      "frustrated",
      "роздратований, розчарований",
      "The client is frustrated about the delays.",
      "Клієнт роздратований затримками.",
      undefined,
      "ˈfrʌstreɪtɪd",
    ),
    k06(
      "defensive",
      "defensive",
      "в обороні, захисний",
      "Don't get defensive about feedback.",
      "Не стань в оборону через відгук.",
      undefined,
      "dɪˈfensɪv",
    ),
    k06(
      "decode",
      "decode",
      "розшифрувати",
      "Can you decode what he really wants?",
      "Можеш розшифрувати, чого він насправді хоче?",
      undefined,
      "diːˈkoʊd",
    ),
  ],
  reading: {
    title: "The translator in the room",
    text: 'On every project there is someone who quietly translates. Not between languages, but between worlds: the client who speaks in outcomes and deadlines, and the engineers who speak in systems and constraints.\n\nWhen a client says "Can\'t you just add a button?", an engineer hears "You don\'t respect our work." When an engineer says "That would require a schema migration", the client hears "No." Neither is what was meant. A good mediator hears the client\'s real question — "Why is this expensive?" — and the engineer\'s real answer — "Because the data structure has to change, and that takes time to do safely."\n\nThis role rarely appears in a job title, yet it often decides whether a project succeeds. It requires patience, curiosity and, above all, the habit of asking: what does this person actually need?',
    translation:
      "У кожному проєкті є хтось, хто тихо перекладає. Не між мовами, а між світами: клієнтом, який говорить мовою результатів і дедлайнів, та інженерами, які говорять мовою систем і обмежень.\n\nКоли клієнт каже «Хіба не можна просто додати кнопку?», інженер чує «Ви не поважаєте нашу роботу». Коли інженер каже «Це потребувало б міграції схеми», клієнт чує «Ні». Ні те, ні інше не мали на увазі. Добрий медіатор чує справжнє запитання клієнта — «Чому це дорого?» — і справжню відповідь інженера — «Бо треба змінити структуру даних, а на безпечну зміну потрібен час».\n\nЦя роль рідко з'являється в назві посади, але часто вирішує, чи вдасться проєкт. Вона вимагає терпіння, допитливості й насамперед звички питати: що цій людині насправді потрібно?",
    glossary: [
      { en: "constraint", uk: "обмеження" },
      { en: "schema migration", uk: "міграція схеми бази даних" },
    ],
    extra: {
      title: "Three messages to mediate",
      text: '1) From an engineer: "The SSO integration is blocked on their IdP config; no ETA until they fix the SAML metadata."\n2) From a client: "We were promised this in March. It\'s May. What exactly are we paying for?"\n3) From a designer: "The dev build looks nothing like the mockups. Did anyone even open Figma?"',
      task: "Для кожного повідомлення напиши, як ти передаси його іншій стороні: суть, намір, потреба, без образ і жаргону.",
    },
    questions: [
      q(
        "c2-06-r1",
        "What does a client often hear when an engineer mentions a technical requirement?",
        ["Yes", "No", "Maybe later"],
        1,
        '…the client hears "No."',
      ),
      q(
        "c2-06-r2",
        "What habit does the mediator role require above all?",
        ["Speaking fast", "Asking what the person actually needs", "Knowing many languages"],
        1,
        "…the habit of asking: what does this person actually need?",
      ),
    ],
  },
  speaking: {
    topic: "Посередник між клієнтом і командою",
    prompt: tutorPrompt({
      level: "c2",
      topic: "mediating between an emotional non-technical client and a defensive engineering team",
      focus:
        "conveying intention and need rather than words, explaining technical issues with analogies, softening harsh messages and clarifying vague ones, checking alignment",
      steps: [
        "Play two roles in turn: a frustrated client and a defensive senior engineer. Each gives me a message for the other side.",
        "After each message, I must convey it to the other side, keeping the substance but removing blame and jargon.",
        "Occasionally say something vague (soon, a bit later, it's mostly done) and see if I ask for clarification.",
        "At the end, tell me where I translated words instead of intentions, and where my explanation would confuse a non-technical person.",
      ],
      watch:
        "passing on insults or blame verbatim, technical jargon for the client, accepting vague timelines without clarifying, forgetting to acknowledge emotion",
      start:
        "(as the client) Honestly, I'm fed up. Every time your team releases something, our sales dashboard breaks. Tell them that!",
    }),
    phrases: [
      { en: "What she's really asking for is…", uk: "Насправді вона просить…" },
      {
        en: "The underlying concern seems to be…",
        uk: "Глибинне занепокоєння, схоже, в тому, що…",
      },
      { en: "Think of it like…", uk: "Уявіть це як…" },
      {
        en: 'When you say "soon", do you mean this week?',
        uk: "Коли ви кажете «незабаром», ви маєте на увазі цього тижня?",
      },
      { en: "Let me check we're aligned: …", uk: "Перевірмо, що ми розуміємо однаково: …" },
    ],
  },
  listening: [
    bc(
      "listening/b1/phone-call-customer",
      "A phone call with a customer",
      "аудіювання B1",
      "Як працівник з'ясовує справжню проблему клієнта. Запиши, які запитання він ставить.",
    ),
    bc(
      "reading/b2/cultural-expectations-leadership",
      "Cultural expectations and leadership",
      "читання B2",
      "Культурні відмінності в прямоті — основа медіації.",
    ),
  ],
  summary: {
    points: [
      "Передавай намір і потребу, а не слова.",
      "Фрази: What she's really asking for is…, The underlying concern seems to be…, Let me check we're aligned.",
      "Нетехнічним — аналогії й наслідки, без жаргону.",
      "Пом'якшуй різке, уточнюй розмите, перевіряй узгодженість.",
    ],
    bridge: "Далі — гумор та іронія: **Oh, great, another outage**.",
  },
  selfCheck: [
    { q: "Чим медіація відрізняється від перекладу?", a: "Передає намір і потребу, а не слова." },
    {
      q: "Як пояснити кеш нетехнічній людині?",
      a: "Аналогією: як тримати найпотрібніші файли на столі, а не в архіві.",
    },
    { q: "Що робити з розмитим «soon»?", a: "Уточнити: **Do you mean this week?**" },
    { q: "Як перевірити, що всі зрозуміли однаково?", a: "**Let me check we're aligned: …**" },
  ],
};

/* --------------------------------- c2-07 ------------------------------- */

const k07 = cardsFor("c2-07");

const c2_07: Lesson = {
  id: "c2-07",
  level: "c2",
  title: "Oh, great, another outage",
  goal: "Розумію англійський гумор — іронію, сарказм, understatement, гру слів — і доречно жартую сам.",
  goals: [
    "розпізнавати іронію й сарказм за контекстом та інтонацією;",
    "розуміти understatement: **That didn't go brilliantly** = провал;",
    "помічати гру слів (puns) і подвійні значення;",
    "жартувати доречно й безпечно в робочій команді.",
  ],
  minutes: 30,
  grammar: "Гумор та іронія: understatement, сарказм, гра слів",
  vocabulary: "Командна культура",
  dialogue: {
    title: "Friday deploy",
    setting: "О 17:55 у п'ятницю падає продакшен. Том жартує, а Олена сприймає слова буквально.",
    lines: [
      say(
        "Tom",
        "Oh, brilliant. Production's down at five to six on a Friday. My favourite.",
        "О, чудово. Продакшен ліг о 17:55 у п'ятницю. Моє улюблене.",
      ),
      say(
        "Olena",
        "You like it? I thought it's stressful.",
        "Тобі подобається? Я думала, це стрес.",
      ),
      say(
        "Tom",
        "Ha — I'm being sarcastic. It's the worst possible time.",
        "Ха — я іронізую. Це найгірший можливий час.",
      ),
      say(
        "Mark",
        "Well, this weekend might be slightly less relaxing than planned.",
        "Ну, ці вихідні можуть виявитися трохи менш спокійними, ніж планувалося.",
      ),
      say(
        "Olena",
        "\"Slightly\" — that's understatement, right? Meaning it'll be terrible.",
        "«Трохи» — це ж understatement, так? Тобто буде жахливо.",
      ),
    ],
    snag: "Олена сприйняла ~~Oh, brilliant… My favourite~~ буквально. Це **сарказм**: слова позитивні, ситуація жахлива, інтонація підкреслено рівна. А Марків «slightly less relaxing» — **understatement**: применшення, яким англійці кажуть про серйозне.",
  },
  theory: [
    h("Види англійського гумору"),
    table(
      ["Тип", "Як упізнати", "Приклад"],
      [
        [
          "Sarcasm / irony",
          "позитивні слова про погане, рівна інтонація",
          "Oh, great, another meeting.",
        ],
        ["Understatement", "применшення серйозного", "The demo didn't go brilliantly. (= провал)"],
        ["Overstatement", "навмисне перебільшення", "I've told you a million times."],
        [
          "Pun",
          "гра слів, подвійне значення",
          "I'd tell you a UDP joke, but you might not get it.",
        ],
        ["Self-deprecation", "жарт над собою", "My code works. I have no idea why, but it works."],
        [
          "Deadpan",
          "жарт із серйозним обличчям",
          '"We\'ll fix it in production," she said, completely serious.',
        ],
      ],
    ),
    h("Understatement — британська суперсила"),
    ex(
      ["It's a bit chilly. (−10°C)", "Трохи прохолодно (лютий мороз)"],
      ["That could have gone better.", "Це був провал."],
      ["I'm not entirely convinced.", "Я категорично не згоден."],
      ["We've had a minor issue. (вся система лежить)", "Невеличка проблема"],
    ),
    h("Гумор у команді: безпечні правила"),
    ex(
      [
        "Жартуй над ситуацією чи над собою, а не над людиною.",
        "Self-deprecation безпечніший за сарказм щодо колег.",
      ],
      [
        "У письмовому чаті сарказм легко зрозуміти неправильно — додай емодзі чи /s.",
        "Без інтонації іронія губиться.",
      ],
      ["Стрес-інцидент — не час для жартів над винуватцем.", "Blameless culture."],
    ),
    tip(
      "Як відповісти, коли зрозумів іронію: підхопи її в тому самому тоні (**Tell me about it.** / **Living the dream.**) або засмійся й перейди до справи. «Tell me about it» тут означає «і не кажи», а не «розкажи».",
    ),
    trap(
      "Українська іронія теж існує, але англійський (особливо британський) гумор частіше будується на **понижених тонах і рівному голосі**. Буквальне розуміння «Brilliant!» чи «Not bad at all» (= дуже добре) призводить до незручних пауз.",
    ),
    variant(
      "Американський гумор частіше відкритий і з перебільшенням; британський — сухий, з understatement і самоіронією. «Not bad» у британців може означати «дуже добре», а «quite good» — лише «так собі».",
    ),
    rule(
      "Англійський гумор часто каже **протилежне** (сарказм) або **менше** (understatement). Орієнтуйся на **контекст і інтонацію**; жартуй над ситуацією чи собою, а не над людьми.",
    ),
  ],
  exercises: [
    choice(
      "c2-07-e1",
      "Колега каже рівним голосом: «Oh, great. Another meeting.» Він…",
      ["радий зустрічі", "не радий, це сарказм", "пропонує зустріч"],
      1,
      "Сарказм: позитивні слова, негативний зміст.",
    ),
    choice(
      "c2-07-e2",
      "Британець: «That could have gone better.» Насправді…",
      ["усе пройшло добре", "це був провал", "він не впевнений"],
      1,
      "Understatement.",
    ),
    choice(
      "c2-07-e3",
      "Найбезпечніший жарт у команді:",
      [
        "Жарт над помилкою колеги на загальному каналі",
        "Самоіронія: «My code works, I have no idea why»",
        "Сарказм щодо клієнта на дзвінку",
      ],
      1,
      "Self-deprecation безпечніший.",
    ),
    choice(
      "c2-07-e4",
      "Відповідь «Tell me about it!» на скаргу означає…",
      ["Розкажи детальніше", "І не кажи, я теж це знаю", "Я не вірю"],
      1,
      "Ідіоматичне «і не кажи».",
    ),
    gap(
      "c2-07-e5",
      "I'm being ___ — of course I don't love Friday outages. (саркастичний)",
      ["sarcastic", "ironic"],
      "sarcastic — саркастичний.",
      [m("Саркастичний — sarcastic.", "sarcasm", "serious")],
    ),
    gap(
      "c2-07-e6",
      '"A bit chilly" at −10°C is a classic ___. (применшення)',
      ["understatement"],
      "understatement — применшення.",
      [m("Применшення — understatement.", "overstatement", "joke")],
    ),
    gap(
      "c2-07-e7",
      "Living the ___! (іронічно: «живу мрією»)",
      ["dream"],
      "Living the dream — іронічна відповідь «як справи?» у важкий день.",
      [m("Стала фраза: living the dream.", "life", "best")],
    ),
    translate(
      "c2-07-e8",
      "Я жартую.",
      ["I'm joking", "I'm kidding", "Just kidding", "I'm only joking"],
      "I'm joking / kidding.",
    ),
    translate(
      "c2-07-e9",
      "Не сприймай це буквально.",
      ["Don't take it literally", "Don't take that literally", "Do not take it literally"],
      "take something literally — сприймати буквально.",
    ),
    build(
      "c2-07-e10",
      "Ці вихідні можуть бути трохи менш спокійними.",
      "This weekend might be slightly less relaxing",
      ["very", "calm"],
      "Understatement через slightly.",
    ),
    write(
      "c2-07-e11",
      "Напиши коротке повідомлення в командний чат після тяжкого, але успішного релізу о 3-й ночі: з легкою самоіронією чи understatement, але без насмішок над кимось.",
      25,
      "Well, that was a relaxing evening. Release is out, everything's green, and I've only aged about five years. Huge thanks to everyone who stayed up — coffee's on me tomorrow (well, later today).",
      "Перевір: іронія над ситуацією й собою, подяка команді, жодних жартів над конкретною людиною.",
    ),
  ],
  cards: [
    k07(
      "sarcastic",
      "sarcastic",
      "саркастичний",
      "He sounded sarcastic, not serious.",
      "Він звучав саркастично, а не серйозно.",
      undefined,
      "sɑːrˈkæstɪk",
    ),
    k07(
      "understatement",
      "understatement",
      "применшення",
      '"A minor issue" was an understatement.',
      "«Невелика проблема» — це було применшення.",
      undefined,
      "ˈʌndərsteɪtmənt",
    ),
    k07(
      "pun",
      "pun",
      "каламбур, гра слів",
      "The talk was full of terrible puns.",
      "Доповідь була повна жахливих каламбурів.",
      undefined,
      "pʌn",
    ),
    k07(
      "deadpan",
      "deadpan",
      "з кам'яним обличчям",
      "She told the joke completely deadpan.",
      "Вона розповіла жарт із кам'яним обличчям.",
      undefined,
      "ˈdedpæn",
    ),
    k07(
      "self-deprecating",
      "self-deprecating",
      "самоіронічний",
      "His self-deprecating humour made everyone relax.",
      "Його самоіронія всіх розслабила.",
      undefined,
      "ˌselfˈdeprəkeɪtɪŋ",
    ),
    k07(
      "tell-me-about-it",
      "tell me about it",
      "і не кажи",
      '"Mondays are hard." "Tell me about it."',
      "«Понеділки важкі». — «І не кажи».",
    ),
    k07(
      "tongue-in-cheek",
      "tongue-in-cheek",
      "жартома, напівсерйозно",
      "The release notes were a bit tongue-in-cheek.",
      "Реліз-ноти були трохи жартівливими.",
    ),
    k07(
      "take-literally",
      "take it literally",
      "сприймати буквально",
      "Don't take it literally — he was joking.",
      "Не сприймай буквально — він жартував.",
    ),
  ],
  reading: {
    title: "Release notes, version 4.2",
    text: 'Version 4.2 is here, and we are cautiously optimistic that it is our best release yet. Mostly because version 4.1 set the bar refreshingly low.\n\nWhat\'s new: search now returns results that are related to what you searched for. We know. We\'re as surprised as you are.\n\nFixed: the bug where the "Save" button occasionally decided it was a "Delete" button. We\'d like to thank the three users who reported it and apologise to the two who discovered it the hard way.\n\nKnown issues: the dark mode is still slightly darker than intended. Users with a strong preference for seeing things are advised to switch to light mode for now.',
    translation:
      "Версія 4.2 вийшла, і ми обережно оптимістичні, що це наш найкращий реліз. Здебільшого тому, що версія 4.1 поставила планку приємно низько.\n\nЩо нового: пошук тепер повертає результати, пов'язані з тим, що ви шукали. Знаємо. Ми здивовані не менше за вас.\n\nВиправлено: баг, коли кнопка «Зберегти» іноді вирішувала, що вона — кнопка «Видалити». Дякуємо трьом користувачам, які про нього повідомили, і вибачаємося перед двома, які виявили його на власному гіркому досвіді.\n\nВідомі проблеми: темна тема досі трохи темніша, ніж задумано. Користувачам, які дуже хочуть щось бачити, поки що радимо перейти на світлу тему.",
    glossary: [
      { en: "set the bar low", uk: "поставити низьку планку" },
      { en: "the hard way", uk: "на гіркому досвіді" },
    ],
    extra: {
      title: "Explain the jokes",
      text: '1) "There are 10 kinds of people: those who understand binary and those who don\'t."\n2) "It works on my machine." "Then we\'ll ship your machine."\n3) "Our servers aren\'t slow. They\'re just taking their time to think."',
      task: "Поясни англійською, на чому тримається кожен жарт (гра слів, іронія, перебільшення).",
    },
    questions: [
      q(
        "c2-07-r1",
        "Why is version 4.2 'probably the best release yet'?",
        ["It has many features", "Because 4.1 was so bad", "Users voted for it"],
        1,
        "…version 4.1 set the bar refreshingly low.",
      ),
      q(
        "c2-07-r2",
        '"Dark mode is still slightly darker than intended" — what does it really mean?',
        ["It's a little dark", "It's so dark it's almost unusable", "It's perfect"],
        1,
        "Understatement: далі радять перейти на світлу тему, щоб «бачити речі».",
      ),
    ],
  },
  speaking: {
    topic: "Гумор і small talk у команді",
    prompt: tutorPrompt({
      level: "c2",
      topic: "office small talk and team banter, full of irony, sarcasm, understatement and puns",
      focus:
        "recognising and responding to sarcasm, understatement, overstatement, puns and deadpan humour; making safe self-deprecating jokes",
      steps: [
        "Chat with me as a witty British colleague after a tough week; use plenty of understatement and dry humour.",
        "Sometimes say something ironic and see if I respond appropriately; if I take it literally, explain the joke afterwards.",
        "Tell me two tech puns and ask me to explain why they're funny.",
        "Ask me to make one self-deprecating joke about my own work, and give feedback on whether it would work in a team.",
      ],
      watch:
        "taking sarcasm or understatement literally, jokes at someone else's expense, sarcasm in a context where it could offend",
      start:
        "Well, that was a relaxing week, wasn't it? Three outages and a surprise audit. How are you holding up?",
    }),
    phrases: [
      { en: "Living the dream.", uk: "Живу мрією (іронічно)." },
      { en: "Tell me about it.", uk: "І не кажи." },
      { en: "I'm only joking.", uk: "Я лише жартую." },
      { en: "That could have gone better.", uk: "Могло бути й краще (провал)." },
      { en: "Well, that escalated quickly.", uk: "Ну, швидко ж воно вийшло з-під контролю." },
    ],
  },
  listening: [
    {
      title: "Do schools kill creativity?",
      url: "https://www.ted.com/talks/sir_ken_robinson_do_schools_kill_creativity",
      source: "TED · Ken Robinson",
      note: "Британський гумор у дії: понизь, understatement, самоіронія. Запиши три жарти й поясни, на чому вони тримаються.",
    },
    bc(
      "listening/b1/chatting-about-series",
      "Chatting about a series",
      "аудіювання B1",
      "Невимушена розмова з легкою іронією — знайди моменти, де мовці жартують.",
    ),
  ],
  summary: {
    points: [
      "Сарказм — позитивні слова про погане; understatement — применшення серйозного.",
      "Pun — гра слів; deadpan — жарт із серйозним обличчям; self-deprecation — над собою.",
      "Британський гумор сухий, американський — відкритіший.",
      "У команді жартуй над ситуацією чи собою; у чаті іронію легко не зрозуміти.",
    ],
    bridge: "Далі — публічний виступ і тост: **Two minutes on stage**.",
  },
  selfCheck: [
    {
      q: "Що таке understatement? Приклад.",
      a: "Применшення серйозного: **That could have gone better** про провал.",
    },
    { q: "Що означає «Tell me about it!» у відповідь на скаргу?", a: "І не кажи — я теж це знаю." },
    { q: "Чому сарказм ризикований у чаті?", a: "Без інтонації його легко зрозуміти буквально." },
    { q: "Який гумор найбезпечніший у команді?", a: "Самоіронія й жарти над ситуацією." },
  ],
};

/* --------------------------------- c2-08 ------------------------------- */

const k08 = cardsFor("c2-08");

const c2_08: Lesson = {
  id: "c2-08",
  level: "c2",
  title: "Two minutes on stage",
  goal: "Можу виголосити коротку доповідь, відкриття конференції чи тост: сильний початок, одна думка, риторичні прийоми й запам'ятовуваний фінал.",
  goals: [
    "відкривати виступ зачіпкою: історія, питання, несподіваний факт;",
    "будувати виступ навколо однієї думки;",
    "вживати риторичні прийоми: правило трьох, контраст, повтор, риторичне питання;",
    "виголосити тост на корпоративі й закінчити сильно.",
  ],
  minutes: 35,
  grammar: "Публічний виступ: структура, риторичні прийоми, тост",
  vocabulary: "Доповідь на конференції, тост на корпоративі",
  dialogue: {
    title: "Rehearsal",
    setting:
      "Олена репетирує двохвилинне відкриття внутрішньої конференції. Перший варіант починається з подяк і порядку денного.",
    lines: [
      say(
        "Olena",
        "\"Good morning. First, I'd like to thank the organisers, the sponsors and the catering team. Today's agenda has three parts…\"",
        "«Доброго ранку. Спершу хочу подякувати організаторам, спонсорам і кейтерингу. Порядок денний складається з трьох частин…»",
      ),
      say(
        "Mark",
        "By then, half the room is checking their phones. Start with something they'll remember.",
        "На цей момент пів зали вже дивиться в телефони. Почни з того, що запам'ятають.",
      ),
      say(
        "Olena",
        '"A year ago, our app crashed during the biggest sale of the year. Today, I\'ll tell you what we learned."',
        "«Рік тому наш застосунок упав під час найбільшого розпродажу року. Сьогодні розповім, чого ми навчилися».",
      ),
      say(
        "Mark",
        "Much better. Thank people at the end — briefly.",
        "Набагато краще. Подякуй наприкінці — коротко.",
      ),
      say(
        "Olena",
        "And finish with the one thing I want them to remember.",
        "І закінчу однією думкою, яку хочу, щоб вони запам'ятали.",
      ),
    ],
    snag: "Перший варіант Олени — ~~спершу подяки, потім порядок денний~~ — типовий, але втрачає зал у перші 20 секунд. Англомовні спікери відкривають **зачіпкою** (історія, питання, факт), подяки виносять наприкінці, а весь виступ будують навколо **однієї думки**.",
  },
  theory: [
    h("Структура короткого виступу"),
    table(
      ["Частина", "Що робити", "Приклад"],
      [
        [
          "Hook (10–20 с)",
          "історія, питання, несподіваний факт",
          "A year ago, our app crashed during the biggest sale of the year.",
        ],
        ["One idea", "одна головна думка", "Reliability isn't a feature. It's a promise."],
        [
          "Support (2–3 пункти)",
          "історія, дані, приклад",
          "Three things changed: how we test, how we release, how we listen.",
        ],
        [
          "Close",
          "повернення до зачіпки + заклик",
          "This year, the sale ran without a single minute of downtime. Let's keep that promise.",
        ],
      ],
    ),
    h("Риторичні прийоми"),
    table(
      ["Прийом", "Приклад"],
      [
        ["Rule of three", "We test early, we release small, and we listen to users."],
        ["Contrast", "It's not about working harder. It's about working smarter."],
        ["Repetition (anaphora)", "We learned to test. We learned to wait. We learned to ask."],
        ["Rhetorical question", "What would you do if your app went down right now?"],
        ["Pause", "And then… everything stopped. (пауза 2 секунди)"],
      ],
    ),
    h("Тост на корпоративі"),
    ex(
      ["**Can I have everyone's attention for a moment?**", "Можна хвилинку уваги?"],
      ["**I'd like to say a few words about** this team…", "Хочу сказати кілька слів про…"],
      [
        "Коротка історія чи жарт → щира подяка → **So please raise your glasses to…**",
        "Тож прошу підняти келихи за…",
      ],
      ["**To the team!** / **Cheers!**", "За команду! / Будьмо!"],
    ),
    tip(
      "Найкращий кінець — **повернення до початку**: якщо почав з історії про падіння, закінчи тим, як усе змінилося. І пам'ятай: дві хвилини — це приблизно 250–300 слів. Вирізай усе, що не працює на головну думку.",
    ),
    trap(
      "Українська традиція виступів часто починається з офіційних звертань і подяк («Шановні колеги, дозвольте подякувати…»), а тости бувають довгими. Англомовна аудиторія чекає короткого, особистого й з легким гумором — і з чітким сигналом кінця (**So, to the team!**).",
    ),
    variant(
      "Американські тости й доповіді частіше емоційні й надихаючі (incredible journey, so proud), британські — стриманіші, з самоіронією та understatement.",
    ),
    rule(
      "Виступ: **зачіпка → одна думка → 2–3 підтвердження → фінал, що повертає до зачіпки**. Риторика: **правило трьох, контраст, повтор, пауза**. Тост — коротко, особисто, з чітким «To…!»",
    ),
  ],
  exercises: [
    choice(
      "c2-08-e1",
      "Найкращий початок двохвилинного виступу:",
      [
        "Good morning. Let me first thank everyone who…",
        "A year ago, our app crashed during the biggest sale of the year.",
        "Today's agenda has five items.",
      ],
      1,
      "Зачіпка — історія.",
    ),
    choice(
      "c2-08-e2",
      "Приклад правила трьох:",
      [
        "We test, release and listen.",
        "We test early, we release small, and we listen to users.",
        "Testing is important.",
      ],
      1,
      "Три паралельні частини з однаковою будовою.",
    ),
    choice(
      "c2-08-e3",
      "Як закінчити тост?",
      ["That's all, thank you.", "So please raise your glasses — to the team!", "Any questions?"],
      1,
      "Чіткий сигнал і «To…!»",
    ),
    choice(
      "c2-08-e4",
      "Приклад контрасту:",
      [
        "It's not about working harder. It's about working smarter.",
        "We worked hard and smart.",
        "Work is important.",
      ],
      0,
      "Not about X — about Y.",
    ),
    gap(
      "c2-08-e5",
      "Can I have everyone's ___ for a moment?",
      ["attention"],
      "Can I have everyone's attention…? — початок тосту.",
      [m("Стала фраза: everyone's attention.", "eyes", "ears")],
    ),
    gap(
      "c2-08-e6",
      "Please ___ your glasses to the team.",
      ["raise"],
      "raise your glasses — підняти келихи.",
      [m("Стала фраза: raise your glasses.", "lift", "rise", "up")],
    ),
    gap(
      "c2-08-e7",
      "I'd like to say a ___ words about this team.",
      ["few"],
      "a few words — кілька слів.",
      [m("Стала фраза: a few words.", "little", "couple")],
    ),
    translate(
      "c2-08-e8",
      "Сьогодні я розповім вам одну річ, яку ми зрозуміли.",
      [
        "Today I'll tell you one thing we learned",
        "Today I will tell you one thing we learned",
        "Today, I'll tell you one thing we learned",
      ],
      "Анонс однієї думки.",
    ),
    translate(
      "c2-08-e9",
      "За команду!",
      ["To the team", "Cheers to the team", "Here's to the team"],
      "To… / Here's to… — тост.",
    ),
    build(
      "c2-08-e10",
      "Надійність — це не функція, це обіцянка.",
      "Reliability isn't a feature it's a promise",
      ["function", "is"],
      "Контраст: isn't X — it's Y.",
    ),
    write(
      "c2-08-e11",
      "Напиши тост на 60–90 секунд (110–150 слів) для команди після запуску великого проєкту: зачіпка, коротка історія, подяка, тост.",
      100,
      'Can I have everyone\'s attention for a moment? Six months ago, Tom showed me a diagram of this project on a napkin. I said, "That\'s ambitious." What I meant was, "That\'s impossible." Well — here we are. We missed one deadline, broke staging twice and drank an unreasonable amount of coffee. But we also built something our users genuinely love, and we did it without losing our sense of humour, or each other. So thank you: to Priya for the late nights, to Dan for the calm voice during every outage, and to all of you for making the impossible look almost easy. Please raise your glasses — to the napkin, and to the team!',
      "Перевір: зачіпка, особиста історія, самоіронія, конкретні подяки, повернення до зачіпки в тості.",
    ),
  ],
  cards: [
    k08(
      "rhetorical-question",
      "rhetorical question",
      "риторичне питання",
      "She opened with a rhetorical question.",
      "Вона почала з риторичного питання.",
    ),
    k08(
      "raise-glasses",
      "raise your glasses",
      "підняти келихи",
      "Please raise your glasses to the team.",
      "Прошу підняти келихи за команду.",
    ),
    k08("heres-to", "here's to", "за (тост)", "Here's to the next release!", "За наступний реліз!"),
    k08(
      "keynote",
      "keynote",
      "головна доповідь",
      "She gave the keynote at the conference.",
      "Вона виголосила головну доповідь на конференції.",
      undefined,
      "ˈkiːnoʊt",
    ),
    k08(
      "stage-fright",
      "stage fright",
      "страх сцени",
      "Everyone gets a little stage fright.",
      "Кожен трохи боїться сцени.",
    ),
    k08(
      "memorable",
      "memorable",
      "запам'ятовуваний",
      "End with a memorable line.",
      "Закінчи фразою, яку запам'ятають.",
      undefined,
      "ˈmemərəbəl",
    ),
    k08(
      "rehearse",
      "rehearse",
      "репетирувати",
      "Rehearse your talk out loud at least twice.",
      "Відрепетируй доповідь уголос щонайменше двічі.",
      undefined,
      "rɪˈhɜːrs",
    ),
    k08(
      "anecdote",
      "anecdote",
      "коротка історія з життя",
      "Start with a short anecdote.",
      "Почни з короткої історії.",
      undefined,
      "ˈænɪkdoʊt",
    ),
  ],
  reading: {
    title: "How to give a two-minute talk",
    text: "Two minutes feels short until you are standing in front of a room. Then it feels like a lifetime, and most speakers fill it with throat-clearing: thanks, apologies, agendas.\n\nThe best short talks do the opposite. They start in the middle of a story or with a question that makes the audience lean in. They make one point, not five. They support it with a single vivid example rather than a list of statistics. And they end by returning to where they began, so the audience feels the circle close.\n\nRhetorical devices help, but only when they serve the point. The rule of three is memorable because it is rhythmic; contrast is powerful because it forces a choice. A well-placed pause can be more persuasive than any sentence. Rehearse out loud, time yourself, and cut anything you would not miss.",
    translation:
      "Дві хвилини здаються короткими, доки не станеш перед залом. Тоді вони здаються вічністю, і більшість спікерів заповнює їх «прокашлюванням»: подяками, вибаченнями, порядком денним.\n\nНайкращі короткі виступи роблять навпаки. Вони починаються посеред історії або з питання, яке змушує аудиторію податися вперед. Вони мають одну думку, а не п'ять. Підкріплюють її одним яскравим прикладом, а не списком статистики. І закінчуються поверненням до початку, щоб аудиторія відчула, як коло замикається.\n\nРиторичні прийоми допомагають, але лише коли служать думці. Правило трьох запам'ятовується, бо воно ритмічне; контраст сильний, бо змушує обирати. Вчасна пауза може переконати більше, ніж будь-яке речення. Репетируй уголос, засікай час і вирізай усе, за чим не сумуватимеш.",
    glossary: [
      { en: "lean in", uk: "податися вперед (зацікавитися)" },
      { en: "vivid", uk: "яскравий" },
      { en: "persuasive", uk: "переконливий" },
    ],
    extra: {
      title: "A weak opening",
      text: "Hello everyone, thank you very much for coming. I'm not a very good speaker, so sorry in advance. I've prepared some slides, but I'm not sure if they're working. Anyway, I'll try to talk about a few things we did this year, if that's OK.",
      task: "Знайди всі «прокашлювання» (вибачення, невпевненість, розмитість) і перепиши відкриття як сильну зачіпку в 2 речення.",
    },
    questions: [
      q(
        "c2-08-r1",
        "How do the best short talks start?",
        [
          "With thanks and an agenda",
          "In the middle of a story or with a question",
          "With statistics",
        ],
        1,
        "They start in the middle of a story or with a question…",
      ),
      q(
        "c2-08-r2",
        "Why is the rule of three memorable?",
        ["It is short", "It is rhythmic", "It is funny"],
        1,
        "…memorable because it is rhythmic.",
      ),
    ],
  },
  speaking: {
    topic: "Двохвилинний виступ і тост",
    prompt: tutorPrompt({
      level: "c2",
      topic:
        "delivering a two-minute talk at an internal tech conference and a short toast at a team party",
      focus:
        "structure (hook, one idea, support, circular close), rhetorical devices (rule of three, contrast, repetition, rhetorical question, pause), toast phrases",
      steps: [
        "Ask me for the topic of my two-minute talk, then let me deliver it without interruption.",
        "Give feedback on the hook, the single idea, the rhetorical devices and the ending; then ask me to deliver an improved opening.",
        "Then set the scene of a team party and ask me to give a 60-second toast.",
        "Finish by suggesting one stronger closing line for the talk and one for the toast.",
      ],
      watch:
        "starting with thanks or apologies, too many points, weak endings (that's all, thank you), filler words, no clear signal of the toast's end",
      start:
        "You're up next at our internal conference. What's your talk about? When you're ready, the stage is yours — two minutes.",
    }),
    phrases: [
      { en: "Imagine this: …", uk: "Уявіть собі: …" },
      {
        en: "Here's the one thing I want you to remember.",
        uk: "Ось одна річ, яку я хочу, щоб ви запам'ятали.",
      },
      { en: "It's not about…, it's about…", uk: "Справа не в…, а в…" },
      { en: "Can I have everyone's attention for a moment?", uk: "Можна хвилинку уваги?" },
      {
        en: "So please raise your glasses — to the team!",
        uk: "Тож прошу підняти келихи — за команду!",
      },
    ],
  },
  listening: [
    {
      title: "How great leaders inspire action",
      url: "https://www.ted.com/talks/simon_sinek_how_great_leaders_inspire_action",
      source: "TED · Simon Sinek",
      note: "Одна думка, повтор, контраст. Запиши головну тезу й усі місця, де спікер її повторює.",
    },
    {
      title: "How to speak so that people want to listen",
      url: "https://www.ted.com/talks/julian_treasure_how_to_speak_so_that_people_want_to_listen",
      source: "TED · Julian Treasure",
      note: "Голос, темп, паузи. Спробуй вправи спікера перед власним виступом.",
    },
  ],
  summary: {
    points: [
      "Зачіпка → одна думка → 2–3 підтвердження → фінал, що повертає до зачіпки.",
      "Риторика: правило трьох, контраст, повтор, риторичне питання, пауза.",
      "Подяки — наприкінці й коротко; без вибачень на початку.",
      "Тост: Can I have everyone's attention? → історія → подяка → Please raise your glasses — to…!",
    ],
    bridge: "Останній урок курсу — повторення C2 і підсумковий проєкт.",
  },
  selfCheck: [
    {
      q: "З чого почати двохвилинний виступ?",
      a: "Із зачіпки: історія, питання чи несподіваний факт.",
    },
    {
      q: "Наведи приклад контрасту.",
      a: "**It's not about working harder. It's about working smarter.**",
    },
    { q: "Скільки слів у двохвилинному виступі?", a: "Приблизно 250–300." },
    { q: "Як завершити тост?", a: "**Please raise your glasses — to the team!**" },
  ],
};

/* --------------------------------- c2-09 ------------------------------- */

const k09 = cardsFor("c2-09");

const c2_09: Lesson = {
  id: "c2-09",
  level: "c2",
  title: "C2 review",
  goal: "Поєдную все вивчене: керую тоном, точно добираю слова, редагую, медіюю, розумію підтекст і гумор, виступаю — і знаю, як рости далі самостійно.",
  goals: [
    "виконати підсумковий проєкт: один інцидент — п'ять текстів для різних читачів;",
    "оцінити себе за шкалою C2 із загальноєвропейських рекомендацій;",
    "скласти план самостійного розвитку після курсу;",
    "підсумувати весь курс A0–C2.",
  ],
  minutes: 40,
  grammar: "Повторення рівня: регістр, точність, медіація",
  vocabulary: "Підсумковий проєкт",
  dialogue: {
    title: "What now?",
    setting:
      "Олена закінчила курс і питає Марка, що робити далі. Вона вважає, що вчити більше нічого.",
    lines: [
      say(
        "Olena",
        "So I've finished C2. That means I'm done with English, right?",
        "Отже, я закінчила C2. Тобто з англійською все, так?",
      ),
      say(
        "Mark",
        "C2 isn't a finish line. It means you can keep learning on your own — from real life.",
        "C2 — не фінішна пряма. Це означає, що ти можеш учитися сама — з реального життя.",
      ),
      say("Olena", "From real life how?", "З реального життя — це як?"),
      say(
        "Mark",
        "Read widely, write publicly, speak at meetups, and keep a notebook of phrases you steal from good writers.",
        "Багато читай, пиши публічно, виступай на мітапах і веди зошит фраз, які «крадеш» у гарних авторів.",
      ),
      say(
        "Olena",
        "So the course ends, but the habit doesn't.",
        "Тобто курс закінчується, а звичка — ні.",
      ),
    ],
    snag: "Олена сприйняла C2 як ~~кінець навчання~~. За загальноєвропейською шкалою C2 — рівень дуже успішного учня, який **сам себе вчить**: помічає нові вирази, порівнює стилі, виправляє власні тексти. Мова, яку не вживати, швидко «іржавіє».",
  },
  theory: [
    h("C2: що це насправді"),
    p(
      "За загальноєвропейськими рекомендаціями (CEFR), користувач рівня C2 розуміє практично все, що чує й читає, підсумовує інформацію з різних джерел у зв'язну розповідь і висловлюється спонтанно, дуже вільно й точно, розрізняючи тонкі відтінки значень навіть у складних ситуаціях. Це **не «як носій»**: акцент і окремі помилки можуть лишатися.",
    ),
    h("Підсумок курсу"),
    table(
      ["Рівень", "Що ти вмієш"],
      [
        ["A0–A1", "звуки, to be, Present Simple і Continuous, can, минуле, плани"],
        [
          "A2",
          "минулі часи, майбутнє, модальні, Present Perfect, артиклі, умови, фразові дієслова",
        ],
        ["B1", "система часів, усі умовні, пасив, непряма мова, зв'язні тексти"],
        [
          "B2",
          "тонкощі часів, модальні в минулому, емфаза, інверсія, офіційний лист, словотворення",
        ],
        [
          "C1",
          "регістр, номіналізація, обережність, дані, аргументація, жива мова, кар'єра, переговори",
        ],
        [
          "C2",
          "тон, відтінки значень, редагування, художній текст, договори, медіація, гумор, виступи",
        ],
      ],
    ),
    h("Як рости після курсу"),
    ex(
      [
        "Читай щодня 20 хвилин: есе, технічні блоги, художню прозу.",
        "The Atlantic, The Guardian Long Read, інженерні блоги великих компаній.",
      ],
      ["Записуй фрази, а не слова, — особливо колокації й переходи.", "Зошит «украдених» фраз."],
      [
        "Пиши публічно: README, пости, коментарі в open source.",
        "Зворотний зв'язок від реальних читачів.",
      ],
      ["Виступай: мітапи, внутрішні демо, подкасти.", "Говоріння — найшвидший тест рівня."],
      ["Картки в цьому застосунку — щодня, щоб не забувати.", "Інтервальне повторення."],
    ),
    tip(
      "Міжнародні іспити рівня C2 — Cambridge C2 Proficiency (CPE) та IELTS 8.5–9. Для роботи в IT сертифікат рідко потрібен, але підготовка до них — добра структурована практика.",
    ),
    trap(
      "Найбільший ризик після курсу — зупинитися. Мова без практики втрачається швидше, ніж здається: спершу колокації, потім швидкість реакції. Тримай мінімальну щоденну звичку — 15 хвилин читання чи карток.",
    ),
    rule(
      "C2 — не фініш, а **самостійність**: ти помічаєш, порівнюєш і виправляєш сам. Тримай щоденну звичку: **читати, записувати фрази, писати й говорити публічно**.",
    ),
  ],
  exercises: [
    choice(
      "c2-09-e1",
      "Що означає рівень C2 за CEFR?",
      [
        "Рівень носія мови без акценту",
        "Дуже вільне й точне володіння, розрізнення тонких відтінків",
        "Знання всіх слів",
      ],
      1,
      "C2 — дуже успішний учень, не «носій».",
    ),
    choice(
      "c2-09-e2",
      "Найкраща звичка після курсу:",
      [
        "Чекати, поки знадобиться",
        "Щоденне читання й записування фраз",
        "Повторювати граматичні таблиці",
      ],
      1,
      "Регулярна практика з реальними текстами.",
    ),
    choice(
      "c2-09-e3",
      "Найкраща версія для клієнта після збою (C2-01):",
      [
        "Our infra is a mess, sorry.",
        "Between 2:00 and 2:40 a.m., some users couldn't log in. We've fixed the cause and added monitoring.",
        "Some users may have experienced issues.",
      ],
      1,
      "Конкретно, чесно, з діями.",
    ),
    choice(
      "c2-09-e4",
      "Точна колокація (C2-02):",
      ["catch a deadline", "meet a deadline", "do a deadline"],
      1,
      "meet a deadline.",
    ),
    gap(
      "c2-09-e5",
      "To use this library, ___ Node. (стисло, C2-03)",
      ["install"],
      "Plain English: to + наказовий спосіб.",
      [m("Стисло: install.", "you need to install", "it is necessary to install")],
    ),
    gap(
      "c2-09-e6",
      "The Provider ___ respond within four hours. (зобов'язання, C2-05)",
      ["shall", "must"],
      "shall = must у договорі.",
      [m("Зобов'язання — shall.", "may", "can")],
    ),
    gap(
      "c2-09-e7",
      "What she's really ___ for is a reliable export. (C2-06)",
      ["asking"],
      "What she's really asking for is…",
      [m("Стала фраза: asking for.", "wanting", "looking")],
    ),
    gap(
      "c2-09-e8",
      '"That could have gone better" is an ___ — it was a disaster. (C2-07)',
      ["understatement"],
      "understatement — применшення.",
      [m("Применшення — understatement.", "overstatement", "irony")],
    ),
    translate(
      "c2-09-e9",
      "Ось одна річ, яку я хочу, щоб ви запам'ятали.",
      [
        "Here's the one thing I want you to remember",
        "Here is the one thing I want you to remember",
        "This is the one thing I want you to remember",
      ],
      "Фінал виступу (C2-08).",
    ),
    translate(
      "c2-09-e10",
      "Курс закінчується, а звичка — ні.",
      [
        "The course ends, but the habit doesn't",
        "The course ends but the habit doesn't",
        "The course ends, but the habit does not",
      ],
      "Контраст — і головна думка уроку.",
    ),
    write(
      "c2-09-e11",
      "Підсумковий проєкт. Факт: через помилку в міграції 2 години частина користувачів бачила чужі замовлення (без платіжних даних). Напиши: (1) повідомлення в командний чат, (2) лист клієнтам, (3) один рядок для ради директорів, (4) пояснення для юриста простими словами, (5) перше речення доповіді на внутрішньому мітапі.",
      120,
      "(1) Team: Heads-up — the 14:00 migration mixed up order IDs for about two hours, so some users saw other people's orders. Rolled back at 16:05; no payment data exposed. Post-mortem tomorrow at 10.\n(2) Customers: Yesterday, between 2 and 4 p.m. UTC, a technical error meant that some customers could briefly see order details belonging to other customers. No payment information was visible. We fixed the problem the same afternoon, and we are contacting everyone affected directly. We are truly sorry, and we have added checks so this cannot happen again.\n(3) Board: Two-hour data exposure (order details, no payment data) caused by a migration error; resolved, affected users notified, safeguards added.\n(4) Legal: For two hours, some customers could see other customers' order details — names, addresses and items, but not card numbers. We've identified who was affected and can share the full list. We need to know whether this requires notifying the regulator.\n(5) Talk: \"Last spring, for two hours, our customers could see each other's orders — and that was the best thing that ever happened to our testing culture.\"",
      "Перевір кожну версію: тон і деталі під читача (C2-01), точні слова (C2-02), стислість (C2-03), юридично значущі факти (C2-05), зачіпка (C2-08).",
    ),
  ],
  cards: [
    k09(
      "proficiency",
      "proficiency",
      "вільне володіння",
      "C2 is described as mastery or proficiency.",
      "C2 описують як майстерність або вільне володіння.",
      undefined,
      "prəˈfɪʃənsi",
    ),
    k09(
      "rusty",
      "rusty",
      "що «заіржавів» (про навички)",
      "My German is a bit rusty.",
      "Моя німецька трохи «заіржавіла».",
      undefined,
      "ˈrʌsti",
    ),
    k09(
      "well-read",
      "well-read",
      "начитаний",
      "Good writers are usually well-read.",
      "Гарні автори зазвичай начитані.",
    ),
    k09(
      "nuance",
      "nuance",
      "нюанс, тонкий відтінок",
      "C2 learners notice nuance in tone.",
      "Учні рівня C2 помічають нюанси тону.",
      undefined,
      "ˈnuːɑːns",
    ),
    k09(
      "fluent",
      "fluent",
      "вільний (у мові)",
      "She is fluent in three languages.",
      "Вона вільно володіє трьома мовами.",
      undefined,
      "ˈfluːənt",
    ),
    k09(
      "lifelong-learner",
      "lifelong learner",
      "людина, що вчиться все життя",
      "Every good engineer is a lifelong learner.",
      "Кожен добрий інженер учиться все життя.",
    ),
    k09(
      "brush-up-on",
      "brush up on",
      "освіжити (знання)",
      "I need to brush up on my legal English.",
      "Мені треба освіжити юридичну англійську.",
    ),
    k09(
      "plateau",
      "hit a plateau",
      "застрягнути на одному рівні",
      "Many learners hit a plateau at B2.",
      "Багато учнів застрягають на рівні B2.",
    ),
  ],
  reading: {
    title: "A letter to the learner",
    text: 'If you are reading this, you have travelled from "I am a developer" to clauses that begin with "Notwithstanding the foregoing". That is a long road, and you walked it one small lesson at a time.\n\nYou may still have an accent. You may still occasionally reach for the wrong preposition. That is fine: so do many native speakers, and none of it stops you from being understood, trusted and, on a good day, admired for how clearly you write.\n\nWhat matters now is what you do next. Read things that are slightly too difficult. Steal phrases from writers you admire. Write in public, where real readers will tell you what works. Speak before you feel ready. And come back to your flashcards, even for five minutes, on the days when you would rather not.\n\nThe course ends here. The language does not.',
    translation:
      "Якщо ти це читаєш, ти пройшов шлях від «I am a developer» до пунктів договору, що починаються з «Notwithstanding the foregoing». Це довга дорога, і ти пройшов її маленькими уроками, один за одним.\n\nМожливо, акцент лишився. Можливо, ти ще іноді хапаєшся не за той прийменник. Це нормально: багато носіїв теж, і ніщо з цього не заважає тебе розуміти, довіряти тобі й у вдалий день захоплюватися тим, як ясно ти пишеш.\n\nВажливо, що ти робитимеш далі. Читай те, що трохи заскладне. «Кради» фрази в авторів, якими захоплюєшся. Пиши публічно, де справжні читачі скажуть, що працює. Говори, перш ніж почуваєшся готовим. І повертайся до карток — хоч на п'ять хвилин — у дні, коли не хочеться.\n\nКурс закінчується тут. Мова — ні.",
    glossary: [
      { en: "reach for", uk: "тягнутися до, хапатися за" },
      { en: "admire", uk: "захоплюватися" },
    ],
    extra: {
      title: "The CEFR C2 self-assessment",
      text: "Listening: I have no difficulty understanding any kind of spoken language, even when delivered at fast native speed. Reading: I can read with ease virtually all forms of the written language, including abstract, structurally complex texts. Speaking: I can express myself fluently and convey finer shades of meaning precisely. Writing: I can write clear, smoothly flowing text in an appropriate style.",
      task: "Оціни себе за кожним пунктом від 1 до 5 і напиши, що робитимеш, щоб підтягнути найслабший навик.",
    },
    questions: [
      q(
        "c2-09-r1",
        "According to the letter, what is fine?",
        ["Stopping practice", "Still having an accent and occasional mistakes", "Avoiding writing"],
        1,
        "You may still have an accent… That is fine.",
      ),
      q(
        "c2-09-r2",
        "Which advice is NOT in the letter?",
        ["Read slightly difficult texts", "Write in public", "Stop using flashcards"],
        2,
        "Навпаки: come back to your flashcards.",
      ),
      q(
        "c2-09-r3",
        "What is the main message of the last line?",
        [
          "The course was too long",
          "Learning continues after the course",
          "The language is difficult",
        ],
        1,
        "The course ends here. The language does not.",
      ),
    ],
  },
  speaking: {
    topic: "Підсумкова розмова: мій шлях і план",
    prompt: tutorPrompt({
      level: "c2",
      topic:
        "a final reflective conversation about my English learning journey and my plan for the future, followed by a short mixed challenge",
      focus:
        "all of C2: tone and register shifts, precise word choice, concise phrasing, mediation, understanding irony, a short speech",
      steps: [
        "Ask me to reflect on my learning journey: what was hardest, what changed, what I'm proud of.",
        "Then give me a quick mixed challenge: explain a technical idea to a child, then to a CTO; react to an ironic remark; summarise a vague client request.",
        "Ask me to describe my plan for the next six months of English practice, and challenge it if it's vague.",
        "Finish by asking me for a 60-second closing speech about my journey, with a hook and a memorable last line, and give honest C2-level feedback.",
      ],
      watch:
        "register that doesn't fit the listener, imprecise collocations, wordiness, taking irony literally, a vague or unrealistic plan",
      start:
        "Congratulations on reaching the end of the course! Looking back, what was the hardest part of learning English for you?",
    }),
    phrases: [
      { en: "Looking back, the hardest part was…", uk: "Озираючись назад, найважчим було…" },
      { en: "What surprised me most was…", uk: "Найбільше мене здивувало…" },
      { en: "My plan for the next six months is to…", uk: "Мій план на наступні пів року —…" },
      { en: "I need to brush up on…", uk: "Мені треба освіжити…" },
      { en: "The course ends, but the habit doesn't.", uk: "Курс закінчується, а звичка — ні." },
    ],
  },
  listening: [
    {
      title: "The best stats you've ever seen",
      url: "https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen",
      source: "TED · Hans Rosling",
      note: "Підсумкове аудіювання: числа, гумор, контраст, зачіпка й фінал. Перекажи доповідь трьома версіями — другу, колезі й керівникові.",
    },
    {
      title: "CEFR self-assessment grid",
      url: "https://europass.europa.eu/en/common-european-framework-reference-language-skills",
      source: "Europass · CEFR",
      note: "Офіційна шкала самооцінки. Оціни кожен навик і склади план на пів року.",
    },
  ],
  summary: {
    points: [
      "C2 — дуже вільне й точне володіння, не «як носій»; акцент може лишитися.",
      "Підсумковий проєкт: той самий факт — для команди, клієнта, ради, юриста й сцени.",
      "Після курсу: читай, записуй фрази, пиши й говори публічно, повторюй картки.",
      "Курс пройдено: A0 → C2.",
    ],
    bridge: "Наступний крок — тест рівня C2. А далі — щоденна звичка: картки, читання й розмова.",
  },
  selfCheck: [
    {
      q: "Чи означає C2 «як носій мови»?",
      a: "Ні: це дуже успішний учень; акцент і окремі помилки можуть лишатися.",
    },
    {
      q: "Назви дві звички для росту після курсу.",
      a: "Наприклад: щоденне читання й записування фраз; публічне письмо.",
    },
    {
      q: "Що означає «my English is a bit rusty»?",
      a: "Моя англійська трохи «заіржавіла» через брак практики.",
    },
    { q: "Головна думка останнього уроку?", a: "Курс закінчується, а звичка вчитися — ні." },
  ],
};

export const c2Unit2: Lesson[] = [c2_06, c2_07, c2_08, c2_09];
