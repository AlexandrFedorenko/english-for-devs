import type { Lesson } from "../../types";
import {
  bc,
  build,
  cardsFor,
  choice,
  dictation,
  ex,
  gap,
  h,
  m,
  p,
  q,
  table,
  tip,
  translate,
  tutorPrompt,
  warn,
  write,
} from "../kit";

const c10 = cardsFor("b1-10");
const b1_10: Lesson = {
  id: "b1-10",
  level: "b1",
  title: "It might be a cache issue",
  goal: "Можу висувати гіпотези про те, що відбувається зараз, і показувати, наскільки я впевнений.",
  minutes: 30,
  grammar: "Might / may / could / must / can't: припущення про теперішнє; must be doing",
  vocabulary: "Дебаг, гіпотези",
  theory: [
    h("Модальні дієслова як шкала впевненості"),
    p(
      "Коли ти шукаєш баг, ти рідко знаєш відповідь напевно. Англійська показує ступінь упевненості не словами «мабуть» чи «напевно», а **модальним дієсловом**. Після нього завжди йде інфінітив без to.",
    ),
    table(
      ["Наскільки впевнений", "Дієслово", "Приклад"],
      [
        [
          "впевнений, що так (є докази)",
          "**must**",
          "It **must** be a cache issue: a hard reload fixes it.",
        ],
        ["можливо, так", "**might / may / could**", "It **might** be a cache issue. Let's check."],
        [
          "можливо, ні",
          "**might not / may not**",
          "The client **might not** know about the update.",
        ],
        ["впевнений, що ні", "**can't**", "It **can't** be the server: the other sites are fine."],
      ],
    ),
    p(
      "Це не знання, а **логічний висновок**. Якщо ти знаєш факт, модальне дієслово не потрібне: It **is** a cache issue.",
    ),
    h("Might, may, could — яка різниця"),
    p(
      "У стверджувальних припущеннях різниці майже немає: It **might / may / could** be the CDN. **May** звучить трохи формальніше, **might** і **could** найчастіші в розмові.",
    ),
    warn(
      "У запереченні вони розходяться. **Might not / may not** = «можливо, ні»: He **might not** be online. А **couldn't / can't** = «це неможливо»: He **can't** be online, his laptop is here.",
    ),
    h("Must і can't — пара"),
    p(
      "Протилежність до **must** у припущеннях — **can't**, а не mustn't. **Mustn't** означає заборону («не можна»), а не «напевно ні».",
    ),
    ex(
      [
        "She has three monitors. She must be a designer.",
        "У неї три монітори. Вона, напевно, дизайнерка.",
      ],
      [
        "He started yesterday. He can't know the codebase yet.",
        "Він почав учора. Він не може вже знати кодову базу.",
      ],
      [
        "That can't be right. Check the numbers again.",
        "Це не може бути правильно. Перевір цифри ще раз.",
      ],
    ),
    h("Про те, що відбувається просто зараз"),
    p(
      "Для дії в процесі бери **modal + be + -ing**: He isn't answering. He **must be sleeping**. She **might be working** from home today. They **can't be testing** it: the server is off.",
    ),
    h("Типові помилки"),
    table(
      ["Неправильно", "Правильно", "Чому"],
      [
        [
          "~~It can be a cache issue.~~",
          "It **could / might** be a cache issue.",
          "can не вживають для припущення про конкретну ситуацію",
        ],
        ["~~It mustn't be the server.~~", "It **can't** be the server.", "mustn't — це заборона"],
        ["~~It must to be a typo.~~", "It **must be** a typo.", "після модального немає to"],
        [
          "~~It maybe a bug.~~",
          "It **may be** a bug. / **Maybe** it's a bug.",
          "maybe — прислівник, may be — дієслово",
        ],
        [
          "~~He must works here.~~",
          "He **must work** here.",
          "після модального — інфінітив без -s",
        ],
      ],
    ),
    tip(
      "Українські «мабуть», «напевно», «схоже» → **must**. «Можливо», «може бути» → **might / may / could**. «Не може бути», «навряд чи» → **can't**. А якщо хочеш простіше, є прислівники: **probably**, **maybe**, **perhaps** — It's **probably** a cache issue.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "The page works on my laptop but not on yours. It ___ be a cache issue — I'm not sure yet.",
      ["must", "might", "can't"],
      1,
      "Не впевнений, лише гіпотеза → might.",
      { "0": "Must — коли ти майже впевнений, а тут «I'm not sure yet»." },
    ),
    choice(
      "e2",
      "It ___ be the server: all the other sites on it are working fine.",
      ["must", "can't", "mustn't"],
      1,
      "Є доказ, що це неможливо → can't.",
      { "2": "Mustn't — це заборона, а не припущення." },
    ),
    choice(
      "e3",
      "She has been in meetings since nine without a break. She ___ be tired.",
      ["must", "can't", "can"],
      0,
      "Логічний висновок «напевно так» → must.",
    ),
    choice(
      "e4",
      "I don't know yet. ___ a problem with the API key.",
      ["It can be", "It could be", "It mustn't be"],
      1,
      "Припущення про конкретну ситуацію → could (не can).",
      { "0": "Can не вживають для припущення про конкретний випадок." },
    ),
    choice(
      "e5",
      "I can hear typing from his room. He ___ on something.",
      ["must work", "must be working", "must working"],
      1,
      "Дія відбувається просто зараз → must be + -ing.",
    ),
    gap(
      "e6",
      "I'm sure the bug is in this function. → The bug ___ be in this function.",
      ["must", "has to"],
      "Упевнений, що так → must.",
      [
        m("Ти впевнений, а might / may / could — це лише «можливо».", "might", "may", "could"),
        m("Can не вживають для припущень. Упевнений → must.", "can"),
      ],
    ),
    gap(
      "e7",
      "I'm sure it isn't a network problem. → It ___ be a network problem.",
      ["can't", "couldn't"],
      "Упевнений, що ні → can't.",
      [
        m("Mustn't — це заборона. «Напевно ні» → can't.", "mustn't"),
        m("Might not — це «можливо, ні», а ти впевнений → can't.", "might not", "may not"),
      ],
    ),
    gap(
      "e8",
      "Perhaps the API is down. → The API ___ be down.",
      ["might", "may", "could"],
      "Можливо → might / may / could.",
      [
        m("Can не вживають для припущення про конкретну ситуацію.", "can"),
        m("Perhaps = лише можливо, а must — це впевненість.", "must"),
        m("Maybe — прислівник, він не стоїть перед be як дієслово.", "maybe"),
      ],
    ),
    gap(
      "e9",
      "Perhaps she doesn't know about the change. → She ___ know about the change.",
      ["might not", "may not", "mightn't"],
      "Можливо, ні → might not / may not.",
      [
        m("Can't / couldn't = «це неможливо». Тут лише «можливо, ні».", "can't", "couldn't"),
        m(
          "Після модального заперечення — просто not, без do.",
          "doesn't might",
          "might doesn't",
          "don't might",
        ),
      ],
    ),
    build(
      "e10",
      "Він, мабуть, зараз обідає.",
      "He must be having lunch now",
      ["can", "has"],
      "Дія в процесі + впевненість → must be having.",
    ),
    translate(
      "e11",
      "Це не може бути правдою.",
      [
        "It can't be true",
        "That can't be true",
        "This can't be true",
        "It couldn't be true",
        "That couldn't be true",
      ],
      "Упевнений, що ні → can't be.",
      [
        m(
          "Mustn't — заборона. «Не може бути» → can't be.",
          "It mustn't be true",
          "That mustn't be true",
          "This mustn't be true",
        ),
        m("Після модального немає to.", "It can't to be true", "That can't to be true"),
      ],
    ),
    translate(
      "e12",
      "Можливо, це проблема з кешем.",
      [
        "It might be a cache issue",
        "It may be a cache issue",
        "It could be a cache issue",
        "It might be a cache problem",
        "It may be a cache problem",
        "It could be a cache problem",
        "It might be a problem with the cache",
        "It may be a problem with the cache",
        "It could be a problem with the cache",
        "It might be an issue with the cache",
        "It may be an issue with the cache",
        "It could be an issue with the cache",
        "Maybe it's a cache issue",
        "Maybe it's a cache problem",
        "Maybe it's a problem with the cache",
        "Perhaps it's a cache issue",
        "Perhaps it's a cache problem",
        "Perhaps it's a problem with the cache",
      ],
      "Можливо → might / may / could be.",
      [
        m(
          "Can не вживають для припущення про конкретну ситуацію → could / might.",
          "It can be a cache issue",
          "It can be a cache problem",
          "It can be a problem with the cache",
        ),
        m(
          "Maybe (разом) — прислівник: Maybe it's… Дієслово пишемо окремо: It may be…",
          "It maybe a cache issue",
          "It maybe a cache problem",
        ),
      ],
    ),
    dictation(
      "e13",
      "It can't be the server, so it must be the config, or it might be a cache issue.",
      "Can't — точно ні, must — точно так, might — можливо.",
    ),
    write(
      "e14",
      "Опиши дивний баг (реальний чи вигаданий) і свої гіпотези: 6–8 речень. Що ти бачиш, що це може бути, чим це точно не може бути і чому, який твій головний висновок. Використай might / may / could, must і can't.",
      60,
      "The contact form works on my laptop, but the client says it doesn't send anything. It can't be the server, because I can see my own test messages in the admin panel. It might be a cache issue: the client may still have the old version of the script. It could also be a browser extension that blocks the request. The client is using an old tablet, so it might not support the new date picker. There must be an error in the console. I'll ask for a screenshot and check the logs.",
      "Факти — без модальних. Гіпотези — might / may / could. Висновки — must і can't.",
    ),
  ],
  cards: [
    c10(
      "rule-out",
      "rule out",
      "виключити (варіант)",
      "We can rule out the database: it works fine.",
      "Базу даних можна виключити: вона працює нормально.",
    ),
    c10(
      "narrow-down",
      "narrow down",
      "звузити (коло пошуку)",
      "Let's narrow down the list of possible causes.",
      "Звузьмо список можливих причин.",
    ),
    c10(
      "suspect",
      "suspect",
      "підозрювати",
      "I suspect the problem is in the config.",
      "Підозрюю, що проблема в конфігу.",
      "Дієслово: sus-PECT. Іменник (підозрюваний): SUS-pect.",
    ),
    c10(
      "hypothesis",
      "hypothesis",
      "гіпотеза",
      "My first hypothesis was wrong.",
      "Моя перша гіпотеза була хибною.",
      "Множина: hypotheses.",
      "/haɪˈpɒθəsɪs/",
    ),
    c10(
      "likely",
      "likely",
      "імовірний; імовірно",
      "It is likely to be a config problem.",
      "Імовірно, це проблема з конфігом.",
      "Be likely to + дієслово.",
    ),
    c10(
      "unlikely",
      "unlikely",
      "малоймовірний",
      "A hardware failure is unlikely here.",
      "Апаратний збій тут малоймовірний.",
    ),
    c10(
      "obvious",
      "obvious",
      "очевидний",
      "The cause was not obvious at first.",
      "Причина спершу не була очевидною.",
      undefined,
      "/ˈɒbviəs/",
    ),
    c10(
      "evidence",
      "evidence",
      "докази, свідчення",
      "There is no evidence of an attack in the logs.",
      "У логах немає свідчень атаки.",
      "Незлічуване: ~~an evidence~~, ~~evidences~~.",
    ),
    c10(
      "clue",
      "clue",
      "зачіпка, підказка",
      "The error message gave us a clue.",
      "Повідомлення про помилку дало нам зачіпку.",
    ),
    c10(
      "related-to",
      "related to",
      "пов'язаний із",
      "The error may be related to the last update.",
      "Помилка може бути пов'язана з останнім оновленням.",
    ),
  ],
  reading: {
    title: "The old prices",
    text: "On Monday morning a client writes: 'The new prices are not showing on the site.'\n\nOlena opens the page on her laptop and sees the new prices. 'It can't be the deploy,' she says. 'The new version is live, I can see it.'\n\n'It might be a cache issue,' says Taras. 'The client may still have the old page in the browser.'\n\nOlena asks the client to open the site in a private window. The old prices are still there. 'So it can't be the browser cache,' she says. 'It must be something between us and the client.'\n\n'It could be the CDN,' Taras suggests. 'It might be serving an old copy in some regions. Where is the client?'\n\n'In Canada, I think. That must be it! We only checked from Europe.'\n\nTaras opens the CDN dashboard. The cache for North America is twelve hours old. 'There must be a problem with the purge job,' he says. 'It may not be running at all.'\n\nHe clears the cache by hand. Two minutes later the client writes: 'I can see the new prices now. Thank you!'",
    glossary: [
      { en: "private window", uk: "приватне вікно (браузера)" },
      { en: "purge job", uk: "завдання, що очищає кеш" },
      { en: "by hand", uk: "вручну" },
    ],
    questions: [
      q(
        "r1",
        "Why is Olena sure that the deploy is not the problem?",
        [
          "She can see the new version herself.",
          "The client told her so.",
          "Taras checked the server.",
        ],
        0,
        "The new version is live, I can see it.",
      ),
      q(
        "r2",
        "What shows that it can't be the browser cache?",
        [
          "The CDN dashboard is empty.",
          "The old prices are still there in a private window.",
          "The client is using a new laptop.",
        ],
        1,
        "In a private window the old prices are still there.",
      ),
      q(
        "r3",
        "What was the real cause?",
        [
          "The client was looking at the wrong site.",
          "The deploy failed in Europe.",
          "The CDN was serving an old copy in North America.",
        ],
        2,
        "The cache for North America is twelve hours old.",
      ),
    ],
  },
  speaking: {
    topic: "Шукаю причину бага",
    prompt: tutorPrompt({
      level: "b1",
      topic: "debugging together: making guesses about what is causing a problem right now",
      focus:
        "modals of deduction about the present: must (sure it is true), might / may / could (possible), might not / may not (possibly not), can't (sure it is not true), and modal + be + -ing for actions in progress",
      steps: [
        "Play a colleague who describes a strange bug with a few symptoms. Ask me what it might be and what it can't be, and ask me to give a reason for every guess.",
        "After each of my guesses, add one new fact that confirms or rules it out, so that I have to change my level of certainty.",
        "Then describe three everyday situations (a colleague is not answering, the office is empty, a parcel has not arrived) and ask me for one must, one might and one can't sentence about each.",
      ],
      watch:
        '"it can be" for a guess about a specific situation, "mustn\'t" instead of "can\'t" for deduction, "to" after a modal ("must to be"), "maybe" used as a verb ("it maybe a bug"), and -s after a modal',
      start:
        "I need your help. Our login page works for me, but two users say they get a white screen. What do you think it might be?",
    }),
    phrases: [
      { en: "It might be a cache issue.", uk: "Можливо, це проблема з кешем." },
      { en: "It can't be the server.", uk: "Це не може бути сервер." },
      { en: "There must be an error in the logs.", uk: "У логах має бути помилка." },
      {
        en: "It could be related to the last update.",
        uk: "Це може бути пов'язано з останнім оновленням.",
      },
      { en: "We can rule that out.", uk: "Це ми можемо виключити." },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/modals-deductions-about-present",
      "Modals: deductions about the present",
      "граматика",
      "Must, might, may, could і can't для припущень: правило й вправи.",
    ),
    bc(
      "listening/b1/making-decision",
      "Making a decision",
      "аудіювання B1",
      "Колеги зважують варіанти: звертай увагу, як вони показують упевненість і сумнів.",
    ),
  ],
};

const c11 = cardsFor("b1-11");
const b1_11: Lesson = {
  id: "b1-11",
  level: "b1",
  title: "I was able to reproduce it",
  goal: "Можу розповісти, що я вмів, що мені вдалося зробити і що я зможу робити в майбутньому.",
  minutes: 30,
  grammar:
    "Can / could / be able to / manage to: уміння й разовий успіх; will be able to, have been able to",
  vocabulary: "Досягнення",
  theory: [
    h("Can має лише дві форми"),
    p(
      "**Can** існує тільки в теперішньому (can) і минулому (could). У нього немає інфінітива, -ing форми й третьої форми. Усюди, де вони потрібні, його замінює **be able to**.",
    ),
    table(
      ["Час / форма", "Як сказати", "Приклад"],
      [
        ["теперішній", "can / can't", "I **can** read the docs in English."],
        [
          "минулий, загальне вміння",
          "could / couldn't",
          "I **could** type fast when I was a student.",
        ],
        [
          "минулий, один конкретний успіх",
          "was able to / managed to",
          "I **was able to** reproduce the bug.",
        ],
        ["майбутній", "will be able to", "You **will be able to** log in tomorrow."],
        ["Present Perfect", "have been able to", "I **haven't been able to** find the cause."],
        [
          "після to, might, should, would like",
          "be able to",
          "I'd like **to be able to** work from anywhere.",
        ],
      ],
    ),
    warn(
      "~~I will can~~, ~~to can~~, ~~I have could~~ → I **will be able to**, **to be able to**, I **have been able to**. Два модальні дієслова поруч не стоять.",
    ),
    h("Could чи was able to: головна пастка"),
    p(
      "Українське «зміг» однакове для обох випадків, а англійська розрізняє. **Could** — це вміння, яке було **загалом**, протягом якогось періоду. Якщо ж ідеться про те, що вдалося **один раз, у конкретній ситуації**, потрібне **was / were able to** або **managed to**.",
    ),
    ex(
      [
        "I could speak German when I lived in Vienna.",
        "Я вмів говорити німецькою, коли жив у Відні. (загальне вміння)",
      ],
      [
        "The call was bad, but I was able to explain the problem.",
        "Зв'язок був поганий, але я зміг пояснити проблему. (один раз)",
      ],
      [
        "After two hours we managed to restore the database.",
        "Через дві години нам вдалося відновити базу. (один раз, було важко)",
      ],
    ),
    warn(
      "~~Yesterday I could fix the bug.~~ → Yesterday I **was able to** fix the bug. / I **managed to** fix the bug. Найпростіше взагалі сказати: I **fixed** the bug.",
    ),
    h("Два винятки, де could нормальний"),
    p(
      "**1. Заперечення.** **Couldn't** годиться і для загального, і для разового: I **couldn't** reproduce it yesterday. = I **wasn't able to** reproduce it.",
    ),
    p(
      "**2. Дієслова сприйняття й розуміння**: see, hear, smell, feel, understand, remember. I **could see** the error in the console. I **could hear** everything.",
    ),
    h("Manage to — вдалося, хоч було непросто"),
    p(
      "**Manage to** + дієслово підкреслює зусилля: «впорався, зумів». **Did you manage to** talk to the client? We **didn't manage to** finish on time. Близьке за змістом, але формальніше: **succeed in** + -ing — We **succeeded in reducing** the load time.",
    ),
    warn(
      "Після manage завжди **to**: ~~I managed fix it~~, ~~I managed fixing it~~ → I **managed to fix** it. А після succeed — **in + -ing**: ~~succeeded to fix~~ → **succeeded in fixing**.",
    ),
    h("Can про майбутнє"),
    p(
      "Про домовленості й те, що вже вирішено, можна сказати просто **can**: I **can** help you tomorrow. Коли вміння чи можливість з'явиться лише згодом, бери **will be able to**: After the update, users **will be able to** export reports.",
    ),
    tip(
      "У резюме й на рев'ю результатів пиши про досягнення так: **I managed to** cut the build time by half. **I was able to** deliver the project a week early. **We succeeded in** moving to the new platform without downtime.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "The bug was hard to catch, but after two hours I ___ reproduce it.",
      ["could", "was able to", "can"],
      1,
      "Разовий успіх у конкретній ситуації → was able to.",
      { "0": "Could — для загального вміння в минулому, а не для одного успіху." },
    ),
    choice(
      "e2",
      "When I was a student, I ___ work all night without coffee.",
      ["could", "could to", "can"],
      0,
      "Загальне вміння протягом періоду в минулому → could.",
    ),
    choice(
      "e3",
      "After the course you ___ read documentation without a translator.",
      ["will can", "will be able to", "will able to"],
      1,
      "Майбутнє від can → will be able to.",
    ),
    choice(
      "e4",
      "I haven't ___ log in since Monday.",
      ["could", "can", "been able to"],
      2,
      "Present Perfect від can → have been able to.",
    ),
    choice(
      "e5",
      "The connection was terrible, but we ___ finish the call.",
      ["managed to", "managed", "could to"],
      0,
      "Manage + to + дієслово: вдалося, хоч було важко.",
    ),
    gap(
      "e6",
      "I'd love to ___ speak English without translating in my head.",
      ["be able to"],
      "Після to потрібен інфінітив, а в can його немає → be able to.",
      [
        m("У can немає інфінітива: після to ставимо be able to.", "can", "could"),
        m("Не вистачає to: be able to + дієслово.", "be able"),
      ],
      "can",
    ),
    gap(
      "e7",
      "It was not easy, but we ___ to fix it before the release. (manage)",
      ["managed"],
      "Разовий успіх у минулому → managed to.",
      [
        m("Це вже сталося → минулий час: managed.", "manage", "manages"),
        m("Після could немає to, і could не описує разовий успіх.", "could"),
      ],
      "manage",
    ),
    gap(
      "e8",
      "Sorry, I ___ come to the meeting yesterday: I was at the doctor's.",
      ["couldn't", "wasn't able to", "was unable to", "didn't manage to"],
      "У запереченні couldn't підходить і для разової ситуації.",
      [
        m("Yesterday → минулий час: couldn't.", "can't"),
        m("Can не поєднується з did: просто couldn't.", "didn't can", "didn't could"),
      ],
    ),
    gap(
      "e9",
      "She has never ___ able to explain this rule simply. (be)",
      ["been"],
      "Has + третя форма: has been able to.",
      [m("Після has потрібна третя форма: been.", "be", "was", "being")],
      "be",
    ),
    build(
      "e10",
      "Ти зможеш закінчити це до п'ятниці?",
      "Will you be able to finish it by Friday",
      ["being", "finishing"],
      "Питання в майбутньому: Will you be able to…?",
    ),
    translate(
      "e11",
      "Мені вдалося відтворити баг.",
      [
        "I managed to reproduce the bug",
        "I was able to reproduce the bug",
        "I succeeded in reproducing the bug",
        "I've managed to reproduce the bug",
        "I've been able to reproduce the bug",
      ],
      "Разовий успіх → managed to / was able to.",
      [
        m(
          "Could — про загальне вміння. Разовий успіх → managed to / was able to.",
          "I could reproduce the bug",
          "I could to reproduce the bug",
        ),
        m(
          "Після manage потрібне to + дієслово.",
          "I managed reproduce the bug",
          "I managed reproducing the bug",
        ),
        m("Succeed in + -ing: succeeded in reproducing.", "I succeeded to reproduce the bug"),
      ],
    ),
    translate(
      "e12",
      "Я не зможу прийти завтра.",
      [
        "I won't be able to come tomorrow",
        "I can't come tomorrow",
        "I won't be able to make it tomorrow",
        "I can't make it tomorrow",
        "Tomorrow I won't be able to come",
        "Tomorrow I can't come",
        "I'll be unable to come tomorrow",
        "I'm not able to come tomorrow",
      ],
      "Майбутнє від can → won't be able to (або просто can't про домовленість).",
      [
        m(
          "Will і can поруч не стоять → won't be able to.",
          "I won't can come tomorrow",
          "I will not can come tomorrow",
          "I will can't come tomorrow",
        ),
        m(
          "Couldn't — це минуле. Про завтра → won't be able to / can't.",
          "I couldn't come tomorrow",
        ),
        m("Не вистачає to: be able to come.", "I won't be able come tomorrow"),
      ],
    ),
    dictation(
      "e13",
      "I couldn't find the cause at first, but in the end I was able to reproduce the bug.",
      "Couldn't — заперечення; was able to — разовий успіх.",
    ),
    write(
      "e14",
      "Напиши 7–8 речень про свій професійний шлях: що ти не вмів на початку, що вмів, що тобі вдалося зробити (2–3 конкретні досягнення), чого ти досі не можеш і що хочеш уміти через рік. Використай could, couldn't, was able to, managed to, have been able to, will be able to.",
      70,
      "When I started working as a developer, I could build simple pages, but I couldn't read other people's code quickly. In my first year I managed to finish a large landing page project on my own. Later I was able to speed up one of our shops, and the client was very happy. Last spring we managed to move an old site to a new platform without any downtime. Since then I have been able to take on more difficult tasks. I still can't speak English confidently in meetings. I hope that in a year I will be able to lead calls with clients.",
      "Загальне вміння — could. Конкретний успіх — was able to / managed to. Інші часи — be able to.",
    ),
  ],
  cards: [
    c11(
      "struggle-with",
      "struggle with",
      "мати труднощі з, мучитися з",
      "Many users struggle with the new menu.",
      "Багато користувачів мають труднощі з новим меню.",
    ),
    c11(
      "be-able-to",
      "be able to",
      "могти, бути в змозі",
      "You will be able to log in tomorrow.",
      "Ти зможеш увійти завтра.",
      "Заміняє can у всіх часах, де can не має форми.",
    ),
    c11(
      "accomplish",
      "accomplish",
      "здійснити, досягти",
      "We can accomplish a lot in one sprint.",
      "За один спринт ми можемо зробити багато.",
      "Формальніше, ніж do чи achieve.",
    ),
    c11(
      "achievement",
      "achievement",
      "досягнення",
      "This release is a big achievement for the team.",
      "Цей реліз — велике досягнення для команди.",
    ),
    c11(
      "on-my-own",
      "on my own",
      "самостійно, сам",
      "I was able to set up the server on my own.",
      "Я зміг самостійно налаштувати сервер.",
      "On my / your / his / her own.",
    ),
    c11(
      "confident",
      "confident",
      "упевнений (у собі)",
      "I want to be confident in meetings.",
      "Я хочу бути впевненим на зустрічах.",
      "Хибний друг: «конфіденційний» — confidential.",
    ),
    c11(
      "effort",
      "effort",
      "зусилля",
      "It will take a lot of effort to rewrite it.",
      "Щоб це переписати, знадобиться багато зусиль.",
      "Make an effort — докласти зусиль.",
    ),
    c11(
      "overcome",
      "overcome",
      "подолати",
      "We need to overcome a few technical problems.",
      "Нам треба подолати кілька технічних проблем.",
      "Overcome – overcame – overcome.",
    ),
    c11(
      "make-it",
      "make it",
      "встигнути, змогти прийти",
      "Sorry, I can't make it on Friday.",
      "Вибач, у п'ятницю я не зможу.",
      "Розмовна заміна до be able to come.",
    ),
    c11(
      "proud-of",
      "proud of",
      "гордий (чимось), пишатися",
      "You should be proud of this result.",
      "Ти маєш пишатися цим результатом.",
      "Be proud **of**, не ~~proud with~~.",
    ),
  ],
  reading: {
    title: "My first year in the team",
    text: "When I joined the team a year ago, I couldn't read the backend code at all. I could write simple components, but I wasn't able to explain my decisions in English, so I was quiet in every meeting.\n\nThe first months were hard. In March a customer reported a bug that nobody could reproduce. I spent two evenings on it and finally managed to reproduce it on an old phone. It was a small thing, but I was able to show the team that I could solve real problems.\n\nSince then I have been able to do a lot more. I can review other people's code, and last month I managed to give a ten-minute demo to a client without notes. I still can't understand every joke on the calls, but I can always ask people to repeat.\n\nNext year I want to be able to lead a small project. I don't know if I'll be able to do it, but a year ago I couldn't even imagine this list.",
    glossary: [
      { en: "quiet", uk: "мовчазний, тихий" },
      { en: "without notes", uk: "без нотаток" },
      { en: "imagine", uk: "уявити" },
    ],
    questions: [
      q(
        "r1",
        "Why was the author quiet in meetings at first?",
        [
          "She couldn't write components.",
          "She wasn't able to explain her decisions in English.",
          "Nobody asked her anything.",
        ],
        1,
        "I wasn't able to explain my decisions in English.",
      ),
      q(
        "r2",
        "How did she manage to reproduce the bug?",
        ["on an old phone", "with the help of the client", "by reading the backend code"],
        0,
        "Finally managed to reproduce it on an old phone.",
      ),
      q(
        "r3",
        "What does she want to be able to do next year?",
        ["understand every joke", "give a demo without notes", "lead a small project"],
        2,
        "Next year I want to be able to lead a small project.",
      ),
    ],
  },
  speaking: {
    topic: "Мої досягнення",
    prompt: tutorPrompt({
      level: "b1",
      topic:
        "talking about my abilities and achievements, as in a performance review or a job interview",
      focus:
        "can / could for general ability, was able to / managed to for a single past success (not could), couldn't in negatives, and be able to in other tenses: will be able to, have been able to, to be able to",
      steps: [
        "Interview me as a manager in a yearly review: what I couldn't do a year ago, what I managed to achieve this year, what I still can't do, what I will be able to do next year. Ask follow-up questions about details.",
        "Then ask me about three difficult moments at work and how I managed to solve each of them.",
        "Finally give me five sentences with a mistake in can / could / be able to and ask me to correct them.",
      ],
      watch:
        '"could" for a single past success ("yesterday I could fix it"), "will can", "to can", "managed" without "to", and "succeeded to do"',
      start:
        "Thanks for joining the review. Let's start with something positive: what is one thing you managed to do this year that you are proud of?",
    }),
    phrases: [
      { en: "I was able to reproduce it.", uk: "Мені вдалося це відтворити." },
      { en: "We managed to finish on time.", uk: "Нам вдалося закінчити вчасно." },
      { en: "I haven't been able to find the cause yet.", uk: "Я поки що не зміг знайти причину." },
      { en: "I won't be able to join the call.", uk: "Я не зможу приєднатися до дзвінка." },
      { en: "Did you manage to talk to the client?", uk: "Тобі вдалося поговорити з клієнтом?" },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/past-ability",
      "Past ability",
      "граматика",
      "Could, was able to і managed to: правило й вправи саме на цю різницю.",
    ),
    bc(
      "listening/b1/work-life-balance",
      "Work–life balance",
      "аудіювання B1",
      "Розмова про роботу: слухай, як мовці кажуть, що вони можуть і чого не можуть робити.",
    ),
  ],
};

const c12 = cardsFor("b1-12");
const b1_12: Lesson = {
  id: "b1-12",
  level: "b1",
  title: "I'll be working on it tomorrow",
  goal: "Можу сказати, чим буду зайнятий у певний момент у майбутньому, і ввічливо спитати про чужі плани.",
  minutes: 30,
  grammar: "Future Continuous: will be + -ing; порівняння з Future Simple",
  vocabulary: "Розклад, доступність",
  theory: [
    h("Форма"),
    table(
      ["", "Форма", "Приклад"],
      [
        ["+", "will be + дієслово-ing ('ll be)", "I'**ll be working** on it tomorrow."],
        ["−", "won't be + дієслово-ing", "I **won't be checking** my email."],
        ["?", "Will + підмет + be + дієслово-ing", "**Will** you **be using** the meeting room?"],
      ],
    ),
    p(
      "Форма однакова для всіх осіб. Змінюється тільки основне дієслово, а **will be** стоїть незмінно.",
    ),
    h("1. Дія в процесі в певний момент у майбутньому"),
    p(
      "Це Past Continuous, перенесений у майбутнє: у названий момент дія вже почнеться й ще не закінчиться.",
    ),
    ex(
      ["This time tomorrow I'll be flying to Lisbon.", "Завтра о цій порі я летітиму до Лісабона."],
      [
        "At ten I'll be presenting the demo, so I won't see your messages.",
        "О десятій я проводитиму демо, тож не побачу твоїх повідомлень.",
      ],
      [
        "Don't call between two and four: we'll be testing the release.",
        "Не дзвони між другою і четвертою: ми тестуватимемо реліз.",
      ],
    ),
    h("2. Те, що відбудеться за планом, «само собою»"),
    p(
      "Future Continuous описує майбутнє як частину звичного розкладу, без відтінку рішення чи обіцянки. Тому ним зручно повідомляти про свою доступність: I'**ll be working** from home next week. I'**ll be seeing** Ivan this afternoon anyway, so I can ask him.",
    ),
    h("3. Увічливе питання про плани"),
    p(
      "**Will you be using** the meeting room at three? — ти просто цікавишся планами людини й нічого не просиш. А **Will you use…?** звучить як прохання або запит на рішення.",
    ),
    table(
      ["Питання", "Як звучить"],
      [
        ["Will you help me with the report?", "прохання: «Допоможеш?»"],
        [
          "Will you be working on the report today?",
          "питання про плани: «Ти сьогодні ним займатимешся?»",
        ],
        [
          "Will you be passing the kitchen?",
          "тактовний вступ до прохання: «Ти проходитимеш повз кухню?»",
        ],
      ],
    ),
    h("Future Simple чи Future Continuous"),
    table(
      ["Future Simple (will do)", "Future Continuous (will be doing)"],
      [
        [
          "рішення щойно: OK, I'**ll check** it now.",
          "процес у момент: At five I'**ll be checking** the logs.",
        ],
        [
          "обіцянка, пропозиція: I'**ll help** you.",
          "нейтральний факт із розкладу: I'**ll be helping** Olha with the audit all day.",
        ],
        [
          "дія після іншої: When you arrive, I'**ll make** coffee.",
          "дія вже триває: When you arrive, I'**ll be making** coffee.",
        ],
      ],
    ),
    warn(
      "Дієслова стану не вживаються в Continuous і тут: ~~I'll be knowing the answer tomorrow~~ → I'**ll know** the answer tomorrow. Так само: be, have (мати), want, understand, believe.",
    ),
    h("Типові помилки"),
    table(
      ["Неправильно", "Правильно", "Чому"],
      [
        ["~~I will working tomorrow.~~", "I **will be working** tomorrow.", "пропущено be"],
        [
          "~~I'll be work on it.~~",
          "I'**ll be working** on it.",
          "після be потрібна форма на -ing",
        ],
        [
          "~~When I'll be working, don't call.~~",
          "**While I'm working**, don't call.",
          "після when / while / if майбутнє передаємо теперішнім часом",
        ],
        [
          "~~Will be you using the room?~~",
          "**Will you be using** the room?",
          "у питанні наперед виходить лише will",
        ],
      ],
    ),
    tip(
      "Українське «працюватиму» / «буду працювати» перекладається і як **will work**, і як **will be working**. Питай себе: це рішення чи обіцянка (Simple) — чи картинка того, чим я буду зайнятий у той момент (Continuous)?",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "Don't call me at ten tomorrow. I ___ the demo to the client.",
      ["will present", "will be presenting", "will presenting"],
      1,
      "Дія в процесі в названий момент → will be presenting.",
      { "2": "Пропущено be: will be presenting." },
    ),
    choice(
      "e2",
      "The build is red again. — OK, I ___ it right now.",
      ["'ll be checking", "'ll check", "check"],
      1,
      "Рішення в момент розмови → Future Simple.",
    ),
    choice(
      "e3",
      "Як найтактовніше спитати про плани колеги, нічого не просячи?",
      [
        "Will you use the meeting room at three?",
        "Will you be using the meeting room at three?",
        "Do you use the meeting room at three?",
      ],
      1,
      "Will you be using…? — нейтральне питання про плани.",
      {
        "0": "Will you use…? звучить як прохання або запит на рішення.",
        "2": "Present Simple — про звичку, а не про сьогоднішній план.",
      },
    ),
    choice(
      "e4",
      "This time next week we ___ on a beach.",
      ["will lie", "will be lying", "will be lie"],
      1,
      "This time next week → процес у той момент → will be lying.",
    ),
    choice(
      "e5",
      "Ask me tomorrow: I ___ the results by then.",
      ["will be knowing", "will know", "will knowing"],
      1,
      "Know — дієслово стану, Continuous не буває → will know.",
    ),
    gap(
      "e6",
      "This time tomorrow I ___ to Lisbon. (fly)",
      ["will be flying", "'ll be flying"],
      "This time tomorrow → will be flying.",
      [
        m("У цей момент дія триватиме → Continuous: will be flying.", "will fly", "'ll fly"),
        m("Пропущено be: will be flying.", "will flying", "'ll flying"),
      ],
      "fly",
    ),
    gap(
      "e7",
      "I ___ be working on Friday: it's my day off.",
      ["won't", "will not"],
      "Заперечення: won't be working.",
      [m("Майбутнє заперечуємо через won't.", "don't", "am not", "not")],
      "заперечення",
    ),
    gap(
      "e8",
      "___ you be joining us for lunch today?",
      ["Will"],
      "Питання: Will + you + be + -ing.",
      [m("Перед be joining потрібне will.", "Do", "Are", "Would")],
    ),
    gap(
      "e9",
      "I can't join at three: I'll still ___ working on the hotfix.",
      ["be"],
      "Will + be + -ing.",
      [m("Після will — інфінітив be.", "am", "being", "been")],
    ),
    build(
      "e10",
      "Завтра о цій порі я працюватиму над цим.",
      "This time tomorrow I will be working on it",
      ["work", "am"],
      "This time tomorrow + will be working.",
      ["I will be working on it this time tomorrow"],
    ),
    translate(
      "e11",
      "Завтра я працюватиму з дому.",
      [
        "I'll be working from home tomorrow",
        "Tomorrow I'll be working from home",
        "I'm working from home tomorrow",
        "Tomorrow I'm working from home",
        "I'm going to be working from home tomorrow",
        "I'm going to work from home tomorrow",
        "I'll be working at home tomorrow",
      ],
      "Факт із розкладу → I'll be working.",
      [
        m(
          "Пропущено be: will be working.",
          "I will working from home tomorrow",
          "Tomorrow I will working from home",
        ),
        m("Після be потрібна форма на -ing: working.", "I'll be work from home tomorrow"),
        m(
          "I'll work звучить як рішення, ухвалене щойно. Про відомий розклад → I'll be working.",
          "I'll work from home tomorrow",
          "Tomorrow I'll work from home",
        ),
        m(
          "«З дому» — from home, без артикля й не house.",
          "I'll be working from house tomorrow",
          "I'll be working from the home tomorrow",
        ),
      ],
    ),
    translate(
      "e12",
      "Ви користуватиметеся переговорною кімнатою сьогодні після обіду?",
      [
        "Will you be using the meeting room this afternoon",
        "Will you be using the conference room this afternoon",
        "Will you be using the meeting room after lunch today",
        "Will you be using the meeting room today after lunch",
        "Will you be using the meeting room after lunch",
        "Are you going to be using the meeting room this afternoon",
        "Are you using the meeting room this afternoon",
      ],
      "Увічливе питання про плани → Will you be using…?",
      [
        m(
          "Will you use…? звучить як прохання. Про плани → Will you be using…?",
          "Will you use the meeting room this afternoon",
          "Will you use the meeting room after lunch today",
        ),
        m(
          "У питанні наперед виходить лише will: Will you be using…?",
          "Will be you using the meeting room this afternoon",
          "You will be using the meeting room this afternoon",
        ),
      ],
    ),
    dictation(
      "e13",
      "I won't be available at two, because I'll be talking to the client.",
      "Won't be available — стан; will be talking — процес у той момент.",
    ),
    write(
      "e14",
      "Напиши колегам повідомлення про наступний тиждень: 6–8 речень. Коли й де ти працюватимеш, чим будеш зайнятий у конкретні дні й години, коли будеш недоступний, хто тебе підміняє. Додай одне ввічливе питання з Will you be …ing?",
      60,
      "Hi team, a quick note about next week. On Monday and Tuesday I'll be working from home as usual. On Wednesday I'll be attending a workshop, so I won't be checking messages until the evening. Olha will be covering for me in the daily meeting that day. On Thursday from ten to twelve I'll be showing the new design to the client. On Friday I'll be in the office, and I'll be finishing the migration plan. Will anyone be using the small meeting room on Friday morning? I'd like to book it.",
      "Розклад і зайнятість — will be + -ing. Стани (be available, be in the office) — will be без -ing.",
    ),
  ],
  cards: [
    c12(
      "availability",
      "availability",
      "доступність, вільний час",
      "Please check your availability for next week.",
      "Будь ласка, перевір, коли ти вільний наступного тижня.",
      undefined,
      "/əˌveɪləˈbɪləti/",
    ),
    c12(
      "out-of-office",
      "out of the office",
      "не на роботі, у відсутності",
      "I will be out of the office until Monday.",
      "Мене не буде на роботі до понеділка.",
      "Так само називається автовідповідь у пошті.",
    ),
    c12(
      "tied-up",
      "tied up",
      "зайнятий (не можу відволіктися)",
      "I will be tied up in meetings all morning.",
      "Увесь ранок я буду зайнятий на зустрічах.",
    ),
    c12(
      "this-time-tomorrow",
      "this time tomorrow",
      "завтра о цій порі",
      "I'll be sitting in the dentist's chair this time tomorrow.",
      "Завтра о цій порі я сидітиму в кріслі стоматолога.",
    ),
    c12(
      "cover-for",
      "cover for",
      "підміняти (когось)",
      "Can you cover for me on Friday?",
      "Можеш підмінити мене в п'ятницю?",
    ),
    c12(
      "on-call",
      "on call",
      "на чергуванні",
      "I will be on call this weekend.",
      "Цими вихідними я на чергуванні.",
    ),
    c12(
      "attend",
      "attend",
      "відвідувати, бути присутнім",
      "I will attend the workshop on Wednesday.",
      "У середу я буду на воркшопі.",
      "Без прийменника: attend a meeting, не ~~attend to a meeting~~.",
    ),
    c12(
      "time-slot",
      "time slot",
      "проміжок часу, вікно",
      "Please choose a time slot for the interview.",
      "Будь ласка, виберіть час для співбесіди.",
    ),
    c12(
      "by-then",
      "by then",
      "до того часу",
      "The report will be ready by then.",
      "До того часу звіт буде готовий.",
    ),
    c12(
      "handover",
      "handover",
      "передача справ",
      "We need to plan the handover before your holiday.",
      "Треба спланувати передачу справ перед твоєю відпусткою.",
    ),
  ],
  reading: {
    title: "Next week: who will be where",
    text: "Hi team,\n\nA quick note about next week, because several of us will be away.\n\nI'll be attending a conference in Warsaw from Monday to Wednesday. I won't be checking my email during the talks, but I'll be reading messages in the evenings. If something is urgent, call me.\n\nIvan will be working from home all week, so he will be online as usual. He'll be covering for me in the daily meetings.\n\nOlha will be on holiday from Thursday. This time next Friday she'll be lying on a beach, so please send her your questions before Wednesday.\n\nOn Tuesday at 2 p.m. the client will be testing the new checkout. Please don't deploy anything while they are testing. Dmytro will be watching the logs during the test, and he'll write in the chat if he sees a problem.\n\nWill anyone be using the big meeting room on Thursday morning? I'd like to book it for the planning session.\n\nThanks,\nNatalia",
    glossary: [
      { en: "urgent", uk: "терміновий" },
      { en: "as usual", uk: "як завжди" },
      { en: "talk", uk: "доповідь" },
    ],
    questions: [
      q(
        "r1",
        "When will Natalia be reading her messages during the conference?",
        ["during the talks", "in the evenings", "only on Wednesday"],
        1,
        "I'll be reading messages in the evenings.",
      ),
      q(
        "r2",
        "Who will be covering for Natalia in the daily meetings?",
        ["Ivan", "Olha", "Dmytro"],
        0,
        "He'll be covering for me in the daily meetings.",
      ),
      q(
        "r3",
        "What should the team not do on Tuesday at 2 p.m.?",
        ["write in the chat", "book the meeting room", "deploy anything"],
        2,
        "Please don't deploy anything while they are testing.",
      ),
    ],
  },
  speaking: {
    topic: "Мій розклад і доступність",
    prompt: tutorPrompt({
      level: "b1",
      topic:
        "my schedule and availability next week, and polite questions about other people's plans",
      focus:
        "Future Continuous (will be + -ing) for actions in progress at a future time and for neutral facts about my schedule, polite questions with Will you be …ing?, and the contrast with Future Simple for instant decisions, offers and promises",
      steps: [
        "Play a project manager who is planning next week. Ask me what I will be doing at specific times on specific days and when I won't be available. Ask follow-up questions.",
        'Then tell me your own plans and let me ask you five polite questions with "Will you be …ing?".',
        'Finally give me short situations where I have to choose between "I\'ll do" and "I\'ll be doing" and explain my choice in one sentence.',
      ],
      watch:
        'missing "be" ("I will working"), a base verb after "be" ("I\'ll be work"), stative verbs in the continuous ("I\'ll be knowing"), "will" after when / while / if, and Future Simple where a schedule is described',
      start: "Let's plan next week. What will you be working on on Monday morning?",
    }),
    phrases: [
      { en: "I'll be working on it tomorrow.", uk: "Я працюватиму над цим завтра." },
      {
        en: "I won't be available between two and four.",
        uk: "Мене не буде на зв'язку між другою й четвертою.",
      },
      { en: "Will you be using the meeting room?", uk: "Ви користуватиметеся переговорною?" },
      {
        en: "This time tomorrow I'll be presenting the demo.",
        uk: "Завтра о цій порі я проводитиму демо.",
      },
      { en: "Olha will be covering for me.", uk: "Мене підмінятиме Ольга." },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/future-continuous-future-perfect",
      "Future continuous and future perfect",
      "граматика",
      "Правило й вправи. Future Perfect поки що можеш лише переглянути.",
    ),
    bc(
      "reading/b1/planning-event",
      "Planning an event",
      "читання B1",
      "Текст про організацію події: звертай увагу, як описують плани й розклад.",
    ),
  ],
};

export const b1Unit2b: Lesson[] = [b1_10, b1_11, b1_12];
