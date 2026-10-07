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

const c16 = cardsFor("b2-16");
const b2_16: Lesson = {
  id: "b2-16",
  level: "b2",
  title: "Having fixed the bug, we…",
  goal: "Можу писати стисло, як у звітах і документації: скорочувати підрядні речення до дієприкметникових зворотів і не плутати, хто в них виконує дію.",
  minutes: 30,
  grammar:
    "Дієприкметникові звороти: -ing, -ed, having + V3; скорочені означальні речення; правило одного підмета",
  vocabulary: "Стислий письмовий стиль",
  theory: [
    h("Навіщо потрібні participle clauses"),
    p(
      "Дієприкметниковий зворот — це підрядне речення, з якого прибрали сполучник, підмет і допоміжне дієслово. Залишилася тільки форма на **-ing**, третя форма (**V3**) або **having + V3**. Текст стає коротшим і щільнішим: **Because she didn't know** the password, she called support → **Not knowing** the password, she called support.",
    ),
    table(
      ["Форма", "Значення", "Приклад"],
      [
        [
          "**-ing**",
          "активна дія: одночасна з головною або її причина",
          "**Looking** at the logs, I noticed a strange request. **Being** new to the team, he asked a lot of questions.",
        ],
        [
          "**V3** (-ed)",
          "пасивне значення: з підметом щось зробили",
          "**Written** in 2015, the library is still popular. **Asked** about the delay, she blamed the client.",
        ],
        [
          "**having + V3**",
          "активна дія, що завершилася до головної",
          "**Having fixed** the bug, we deployed the new version.",
        ],
        [
          "**having been + V3**",
          "пасивна дія, що завершилася до головної",
          "**Having been tested** twice, the release was approved.",
        ],
        [
          "**not** + будь-яка з форм",
          "заперечення: not завжди на початку",
          "**Not knowing** what to do, I waited. **Not having read** the brief, he had no questions.",
        ],
      ],
    ),
    p(
      "Українською це зазвичай дієприслівниковий зворот: **Having fixed** the bug — «виправивши баг», **looking** at the logs — «дивлячись у логи», **not knowing** — «не знаючи». Пасивні форми перекладаються дієприкметником: **written** in 2015 — «написана 2015 року».",
    ),
    h("-ing чи having + V3"),
    p(
      "**Having + V3** підкреслює, що перша дія повністю завершилася, і лише потім почалася друга. Якщо дії відбуваються одночасно або одна пояснює іншу, достатньо **-ing**.",
    ),
    ex(
      [
        "Having read the documentation, I started writing the code.",
        "Прочитавши документацію, я почав писати код. (спершу прочитав, потім почав)",
      ],
      [
        "Reading the documentation, I found two mistakes.",
        "Читаючи документацію, я знайшов дві помилки. (знайшов під час читання)",
      ],
      [
        "Having worked there for ten years, she knows everyone.",
        "Пропрацювавши там десять років, вона знає всіх. (причина + попередній досвід)",
      ],
    ),
    h("Скорочені означальні речення"),
    p(
      "Ті самі форми скорочують підрядні з **who / which / that**. Активне дієслово стає формою на **-ing**, пасивне — третьою формою. Who / which і be просто зникають.",
    ),
    table(
      ["Повне речення", "Скорочене"],
      [
        [
          "The developer **who is working** on this feature is on holiday.",
          "The developer **working** on this feature is on holiday.",
        ],
        [
          "Anyone **who wants** to join should email me.",
          "Anyone **wanting** to join should email me.",
        ],
        [
          "The bugs **which were found** during testing have been fixed.",
          "The bugs **found** during testing have been fixed.",
        ],
        [
          "The data **that is stored** on our servers is encrypted.",
          "The data **stored** on our servers is encrypted.",
        ],
      ],
    ),
    warn(
      "Обирай форму за змістом, а не за часом. Дані самі нічого не зберігають, тому ~~the data storing on our servers~~ → the data **stored** on our servers. І навпаки: ~~the developer worked on this feature is on holiday~~ → the developer **working** on this feature. Одноразову завершену дію в активі так не скорочують: The developer **who fixed** the bug has left. ~~The developer fixing the bug has left~~ означало б «який зараз виправляє».",
    ),
    h("Правило одного підмета"),
    p(
      "У звороті немає власного підмета, тому читач автоматично бере його з головного речення. Отже, **дію звороту й дію головного речення має виконувати той самий підмет**. Якщо це не так, виходить «завислий» зворот (dangling participle), часто з комічним змістом.",
    ),
    table(
      ["Неправильно", "Чому", "Правильно"],
      [
        [
          "~~Having fixed the bug, the tests passed.~~",
          "виходить, що баг виправили тести",
          "Having fixed the bug, **we** ran the tests and they passed.",
        ],
        [
          "~~Walking into the office, the laptop was already on.~~",
          "виходить, що в офіс зайшов ноутбук",
          "Walking into the office, **I** saw that the laptop was already on.",
        ],
        [
          "~~Written in a hurry, I found many mistakes in the report.~~",
          "виходить, що поспіхом написали мене",
          "Written in a hurry, **the report** contained many mistakes.",
        ],
      ],
    ),
    p(
      "В українській діє те саме правило: «Підходячи до офісу, у мене задзвонив телефон» — така сама помилка. Тож перевірка проста: постав підмет головного речення перед зворотом і подивися, чи є в цьому сенс.",
    ),
    h("Після сполучників і прийменників"),
    p(
      "Щоб зв'язок між діями був очевидним, перед зворотом часто залишають сполучник або прийменник. Після **before, after, while, when, since, by, on, without, despite** стоїть форма на **-ing**; після **when, if, once, unless, as** може стояти й третя форма з пасивним значенням.",
    ),
    ex(
      [
        "Before merging your branch, make sure all the tests pass.",
        "Перш ніж зливати гілку, переконайся, що всі тести проходять.",
      ],
      [
        "After talking to the client, we changed the plan.",
        "Поговоривши з клієнтом, ми змінили план.",
      ],
      ["While testing the form, I noticed a typo.", "Тестуючи форму, я помітив одруківку."],
      ["Once installed, the plugin updates itself.", "Після встановлення плагін оновлюється сам."],
      [
        "If approved, the change will go live on Monday.",
        "Якщо зміну схвалять, вона вийде в понеділок.",
      ],
    ),
    warn(
      "Типові помилки: ~~Having fix the bug~~ → Having **fixed** (після having — третя форма). ~~Knowing not the answer~~ → **Not knowing** the answer. ~~Before to merge~~, ~~Before merge~~ → Before **merging**. ~~Fixed the bug, we went home~~ → **Having fixed** the bug (третя форма сама по собі має пасивне значення).",
    ),
    tip(
      "Це письмовий стиль: звіти, документація, резюме, статті. У розмові ті самі думки звучать природніше з because, after, when: **After we fixed** the bug, we deployed it. У мовленні звичні хіба що сталі звороти: **generally speaking**, **judging by**…, **given that**…, **compared with**…",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "___ the bug, we deployed the new version to production.",
      ["Having fixed", "Having fix", "Fixed"],
      0,
      "Перша дія завершилася до другої, і виконали її ми → having + третя форма.",
      {
        "1": "Після having завжди третя форма: fixed.",
        "2": "Третя форма сама по собі має пасивне значення: виходить, що виправили нас.",
      },
    ),
    choice(
      "e2",
      "The data ___ on our servers is encrypted.",
      ["storing", "stored", "having stored"],
      1,
      "Дані зберігають (пасивне значення) → третя форма: the data stored = the data that is stored.",
    ),
    choice(
      "e3",
      "У якому реченні зворот ужито правильно?",
      [
        "Walking into the office, the laptop was already on.",
        "Walking into the office, I saw that the laptop was already on.",
        "Walked into the office, I saw that the laptop was already on.",
      ],
      1,
      "Підмет головного речення має виконувати дію звороту: в офіс зайшов я, а не ноутбук. Дія активна → walking.",
    ),
    choice(
      "e4",
      "___ what to do, she asked the team lead for advice.",
      ["Not knowing", "Knowing not", "Not known"],
      0,
      "Заперечення ставиться перед формою на -ing: not knowing — «не знаючи».",
    ),
    choice(
      "e5",
      "___ in 2015, the library is still widely used today.",
      ["Writing", "Having written", "Written"],
      2,
      "Бібліотеку написали (пасивне значення) → третя форма: Written in 2015 = Although it was written in 2015.",
      {
        "0": "Writing означало б, що бібліотека сама щось пише.",
        "1": "Having written — активна форма: бібліотека нічого не написала. Пасивна була б Having been written.",
      },
    ),
    gap(
      "e6",
      "The developer ___ on this feature is on holiday until Monday. (work)",
      ["working", "who is working", "who works", "that is working", "that works", "who worked"],
      "Скорочене означальне речення: who is working → working.",
      [
        m("Worked тут мало б пасивне значення. Розробник працює сам → working.", "worked"),
        m("У реченні вже є присудок is. Потрібна форма на -ing або who + дієслово.", "works"),
        m("Або повна форма who is working, або просто working.", "who working", "is working"),
      ],
      "work",
    ),
    gap(
      "e7",
      "___ finished the report, she sent it to the client and went home. (have)",
      ["Having"],
      "Дія завершилася до наступної → having + третя форма.",
      [
        m("На початку звороту потрібна форма на -ing: Having finished.", "Have", "Has"),
        m("Had потребує підмета (She had finished…). У звороті — Having.", "Had"),
      ],
      "have",
    ),
    gap(
      "e8",
      "___ by thousands of companies, the tool is considered very reliable. (use)",
      ["Used", "Being used"],
      "Інструмент використовують (пасивне значення) → третя форма: Used by…",
      [
        m("Using означало б, що інструмент сам когось використовує.", "Using"),
        m("Having used — активна форма. Тут значення пасивне: Used.", "Having used"),
        m("Потрібна третя форма: used.", "Use"),
      ],
      "use",
    ),
    gap(
      "e9",
      "Before ___ your branch, make sure all the tests pass. (merge)",
      ["merging"],
      "Після прийменника before — форма на -ing.",
      [
        m("Після before без підмета стоїть -ing, а не інфінітив.", "merge", "to merge"),
        m("Merged мало б пасивне значення. Зливаєш ти → merging.", "merged"),
      ],
      "merge",
    ),
    build(
      "e10",
      "Не маючи доступу, я не міг перевірити логи.",
      "Not having access I could not check the logs",
      ["have", "no"],
      "Заперечення стоїть перед -ing: not having. Підмет обох дій той самий — I.",
      [
        "Having no access I could not check the logs",
        "I could not check the logs not having access",
        "I could not check the logs having no access",
      ],
    ),
    translate(
      "e11",
      "Закінчивши зустріч, ми повернулися до роботи.",
      [
        "Having finished the meeting, we went back to work",
        "Having finished the meeting, we returned to work",
        "Having finished the meeting, we got back to work",
        "Having finished the meeting, we came back to work",
        "After finishing the meeting, we went back to work",
        "After finishing the meeting, we returned to work",
        "After finishing the meeting, we got back to work",
        "After we finished the meeting, we went back to work",
        "After we had finished the meeting, we went back to work",
        "Having ended the meeting, we went back to work",
        "Having ended the meeting, we returned to work",
      ],
      "«Закінчивши» — дія завершилася раніше → Having finished.",
      [
        m(
          "Після having — третя форма: finished.",
          "Having finish the meeting, we went back to work",
          "Having finish the meeting, we returned to work",
        ),
        m(
          "Сама третя форма має пасивне значення. Для активної завершеної дії — Having finished.",
          "Finished the meeting, we went back to work",
          "Finished the meeting, we returned to work",
        ),
        m(
          "Після after потрібна форма на -ing: After finishing.",
          "After finish the meeting, we went back to work",
          "After finished the meeting, we went back to work",
        ),
      ],
    ),
    translate(
      "e12",
      "Помилки, знайдені під час тестування, вже виправлено.",
      [
        "The bugs found during testing have already been fixed",
        "The bugs found during testing have been fixed already",
        "The bugs found during testing have been fixed",
        "The bugs found during testing are already fixed",
        "The errors found during testing have already been fixed",
        "The errors found during testing have been fixed already",
        "The errors found during testing have been fixed",
        "The mistakes found during testing have already been fixed",
        "The mistakes found during testing have already been corrected",
        "The errors found during testing have already been corrected",
        "The bugs that were found during testing have already been fixed",
        "The bugs which were found during testing have already been fixed",
        "The errors that were found during testing have already been fixed",
        "The bugs found during the testing have already been fixed",
        "Bugs found during testing have already been fixed",
      ],
      "«Знайдені» — пасивне значення → третя форма без which were: the bugs found.",
      [
        m(
          "Помилки нічого не шукають — їх знайшли: found, а не finding.",
          "The bugs finding during testing have already been fixed",
          "The errors finding during testing have already been fixed",
          "The mistakes finding during testing have already been fixed",
        ),
        m(
          "Find – found – found. Founded — це «заснований».",
          "The bugs founded during testing have already been fixed",
          "The errors founded during testing have already been fixed",
          "The mistakes founded during testing have already been fixed",
        ),
        m(
          "Помилки не виправляють самі — потрібне been: have been fixed.",
          "The bugs found during testing have already fixed",
          "The errors found during testing have already fixed",
        ),
      ],
    ),
    dictation(
      "e13",
      "Having reviewed the logs, we found the request causing the error.",
      "Having reviewed — дія до головної; the request causing = the request that was causing.",
    ),
    write(
      "e14",
      "Напиши короткий звіт про інцидент або про завершену задачу (6–8 речень) у стислому письмовому стилі. Використай щонайменше п'ять зворотів: один із having + V3, один із третьою формою на початку речення, один із not + -ing, одне скорочене означальне речення і один зворот після before / after / while. Перевір, що підмет у кожному реченні той самий для обох дій.",
      80,
      "On Tuesday morning, users trying to log in from mobile devices started getting an error. Not knowing the cause, the support team escalated the problem to the developers. Having checked the logs, we found a library updated the day before. Released without proper testing, the new version did not work with older browsers. After talking to the product owner, we decided to go back to the previous version. Having restored the service, we wrote to all the customers affected by the problem. Before updating any library in the future, we will run the full set of tests.",
      "Having + V3 — дія завершилася раніше; третя форма — пасивне значення; -ing — активне. В усіх зворотах діє підмет головного речення.",
    ),
  ],
  cards: [
    c16(
      "given-that",
      "given that",
      "з огляду на те, що; зважаючи на те, що",
      "The result is impressive, given that we only had two weeks.",
      "Результат вражає, зважаючи на те, що в нас було лише два тижні.",
      "Колишній дієприкметник, що став сполучником. Перед іменником — просто given: given the deadline.",
    ),
    c16(
      "generally-speaking",
      "generally speaking",
      "загалом кажучи",
      "The first release went well, generally speaking.",
      "Перший реліз, загалом кажучи, пройшов добре.",
      "Сталий зворот: правило одного підмета на нього не поширюється. Так само: broadly speaking, roughly speaking.",
    ),
    c16(
      "judging-by",
      "judging by",
      "судячи з",
      "The client is happy, judging by her last email.",
      "Клієнтка задоволена, судячи з її останнього листа.",
      "Також judging from. Сталий зворот — власного підмета не потребує.",
    ),
    c16(
      "bear-in-mind",
      "bear in mind",
      "мати на увазі, пам'ятати",
      "You should bear in mind that the API is still unstable.",
      "Тобі слід мати на увазі, що API досі нестабільний.",
      "Bear – bore – borne. Як зворот: Bearing in mind the deadline, we cut two features.",
    ),
    c16(
      "compared-with",
      "compared with",
      "порівняно з",
      "The new build is tiny compared with the old one.",
      "Нова збірка крихітна порівняно зі старою.",
      "Compared with і compared to в цьому значенні взаємозамінні.",
    ),
    c16(
      "strictly-speaking",
      "strictly speaking",
      "строго кажучи",
      "A tomato is a fruit, strictly speaking.",
      "Помідор, строго кажучи, — це фрукт.",
      "Сталий зворот для уточнення: формально це так, хоча зазвичай кажуть інакше.",
    ),
    c16(
      "thereby",
      "thereby",
      "тим самим, таким чином",
      "This lets us cache the images, thereby reducing the load time.",
      "Це дає змогу кешувати зображення, тим самим скорочуючи час завантаження.",
      "Формальне слово; після нього майже завжди форма на -ing.",
      "ˌðeəˈbaɪ",
    ),
    c16(
      "concise",
      "concise",
      "стислий, лаконічний",
      "A good commit message should be concise and clear.",
      "Добре повідомлення коміту має бути стислим і зрозумілим.",
      "Комплімент тексту: коротко, але нічого не пропущено. Наголос на другому складі.",
      "kənˈsaɪs",
    ),
    c16(
      "assuming-that",
      "assuming that",
      "якщо припустити, що; за умови, що",
      "We can launch in May, assuming that the design is approved this week.",
      "Ми можемо запуститися в травні, якщо припустити, що дизайн затвердять цього тижня.",
      "That можна пропустити: assuming the design is approved.",
    ),
    c16(
      "followed-by",
      "followed by",
      "після чого йде; а за ним",
      "There will be a short demo, followed by questions from the team.",
      "Буде коротке демо, а після нього запитання від команди.",
      "Скорочене which is followed by: спершу демо, потім запитання.",
    ),
  ],
  reading: {
    title: "Incident report: checkout errors on 14 March",
    text: "Having received several complaints from customers, the support team escalated the issue at 9:40. Users trying to pay by card were seeing an error page instead of a confirmation.\n\nLooking at the logs, Olena noticed that all the failed requests were coming from one server. Deployed the previous evening, the new version of the payment module contained a setting copied from the test environment. As a result, the server was sending real orders to a test address.\n\nHaving found the cause, the team rolled the module back at 10:15. Orders placed while the module was broken were not lost: stored in a queue, they were processed again once the fix was live. Customers affected by the problem received an email explaining what had happened.\n\nAsked how this could be avoided, the team suggested two changes. First, settings used in production should be kept in a separate file reviewed by a second developer. Second, a test payment should be made automatically after every release.\n\nGenerally speaking, the incident was handled quickly. However, given that the error went unnoticed for almost fourteen hours, we clearly need better monitoring. Compared with last year, the number of incidents has fallen, but each one still costs us money and, more importantly, trust.",
    glossary: [
      { en: "escalate an issue", uk: "передати проблему на вищий рівень" },
      { en: "go unnoticed", uk: "залишитися непоміченим" },
      { en: "queue", uk: "черга" },
    ],
    questions: [
      q(
        "r1",
        "What caused the checkout errors?",
        [
          "A setting copied from the test environment.",
          "Too many customers paying at the same time.",
          "A server that had been switched off.",
        ],
        0,
        "The new version of the payment module contained a setting copied from the test environment.",
      ),
      q(
        "r2",
        "What happened to the orders placed while the module was broken?",
        [
          "They were lost and customers had to order again.",
          "They were kept in a queue and processed later.",
          "They were sent to another shop.",
        ],
        1,
        "Stored in a queue, they were processed again once the fix was live.",
      ),
      q(
        "r3",
        "Why does the author think better monitoring is needed?",
        [
          "Because the number of incidents has grown since last year.",
          "Because the team took too long to roll the module back.",
          "Because nobody noticed the error for almost fourteen hours.",
        ],
        2,
        "Given that the error went unnoticed for almost fourteen hours, we clearly need better monitoring.",
      ),
    ],
  },
  speaking: {
    topic: "Стислий звіт: що сталося і що ми зробили",
    prompt: tutorPrompt({
      level: "b2",
      topic:
        "summarising an incident or a finished task in a concise, report-like style, and then saying the same thing in a natural spoken way",
      focus:
        "participle clauses: -ing for active and simultaneous actions, past participle for passive meaning, having + past participle for an earlier action, not + -ing; reduced relative clauses (the bugs found during testing, users trying to log in); the same-subject rule",
      steps: [
        "Ask me to describe a recent problem at work and how we solved it. After each of my answers, ask me to say the same idea again as one sentence starting with a participle (Having…, Not knowing…, Looking at…).",
        "Then give me six pairs of short sentences, ONE pair at a time (for example 'We checked the logs. We found the cause.' or 'The library was written in 2015. It is still popular.'), and ask me to join each pair with a participle clause.",
        "Finally say four sentences, ONE at a time, some of them with a dangling participle (for example 'Having fixed the bug, the tests passed'), and ask me whether each one is correct and how to repair it.",
      ],
      watch:
        "the base form after having ('having fix'), -ing instead of the past participle for passive meaning ('the data storing on the server'), a bare past participle for an active action ('Fixed the bug, we…'), 'knowing not' instead of 'not knowing', an infinitive after before / after ('before to merge'), and dangling participles where the subject of the main clause does not perform the action of the participle",
      start:
        "Think of a problem you solved at work recently. What happened first, and what did you do about it?",
    }),
    phrases: [
      {
        en: "Having checked the logs, we found the cause.",
        uk: "Перевіривши логи, ми знайшли причину.",
      },
      {
        en: "Not knowing the details, I can't comment.",
        uk: "Не знаючи подробиць, я не можу коментувати.",
      },
      {
        en: "Judging by the feedback, users like the new design.",
        uk: "Судячи з відгуків, користувачам подобається новий дизайн.",
      },
      {
        en: "The bugs reported last week have been fixed.",
        uk: "Баги, про які повідомили минулого тижня, виправлено.",
      },
      {
        en: "Given that we're short of time, let's skip this part.",
        uk: "Зважаючи на те, що часу обмаль, пропустімо цю частину.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/c1/participle-clauses",
      "Participle clauses",
      "граматика C1",
      "Пояснення всіх трьох типів зворотів із вправами. Зверни увагу на розділ про perfect participle (having + V3).",
    ),
    bc(
      "reading/b2/why-bridges-collapse",
      "Why bridges collapse",
      "читання B2",
      "Науково-популярний текст: під час читання виписуй звороти з -ing і третьою формою та скорочені означальні речення.",
    ),
  ],
};

const c17 = cardsFor("b2-17");
const b2_17: Lesson = {
  id: "b2-17",
  level: "b2",
  title: "What we need is time",
  goal: "Можу виділити в реченні головне: наголосити на причині, людині чи факті за допомогою cleft sentences і підсилювального do / does / did.",
  minutes: 30,
  grammar:
    "Емфаза: cleft sentences (It was… that…, What… is…, The reason why… is that…, All I did was…); підсилювальне do / does / did",
  vocabulary: "Наголос на головному",
  theory: [
    h("Навіщо «розщеплювати» речення"),
    p(
      "Українською наголос роблять порядком слів або часткою: «**Саме кеш** спричинив проблему», «Проблему спричинив **кеш**». В англійській порядок слів жорсткий, тому для наголосу речення ділять на дві частини (cleft — «розщеплене»): одна вводить тему, друга подає головне. The cache caused the problem → **It was the cache that** caused the problem.",
    ),
    h("It is / was … that …"),
    p(
      "Формула: **It + is / was + те, що виділяємо + that / who + решта речення**. Так можна виділити майже будь-яку частину речення, крім дієслова. Найчастіше цією конструкцією щось виправляють або протиставляють.",
    ),
    table(
      ["Що виділяємо", "Olena found the bug on Friday."],
      [
        ["хто", "**It was Olena who / that** found the bug on Friday."],
        ["що", "**It was the bug that** Olena found on Friday (not the cause)."],
        ["коли", "**It was on Friday that** Olena found the bug."],
        ["заперечення", "**It wasn't Olena who** found the bug. It was Taras."],
        ["запитання", "**Was it Olena who** found the bug?"],
      ],
    ),
    p(
      "Про людей кажуть **who** або **that**, про все інше — **that**. Be завжди в однині (**It was** the tests…), а дієслово після that узгоджується з виділеним словом: It was **the tests** that **were** failing.",
    ),
    warn(
      "У цій конструкції не буває what і подвійного підмета: ~~It was the cache what caused the problem~~, ~~It was the cache that it caused the problem~~ → It was the cache **that caused** the problem.",
    ),
    h("What … is / was …"),
    p(
      "Формула: **What + підмет + дієслово + is / was + головне**. Тут what означає «те, що», а найважливіше стоїть наприкінці, де на нього природно падає наголос.",
    ),
    ex(
      ["What we need is more time.", "Що нам потрібно, то це більше часу."],
      [
        "What I like about this framework is its documentation.",
        "У цьому фреймворку мені подобається саме документація.",
      ],
      ["What worries me is the deadline.", "Мене турбує саме дедлайн."],
      [
        "What happened was (that) the server ran out of memory.",
        "Сталося ось що: на сервері закінчилася пам'ять.",
      ],
      ["What she did was (to) rewrite the whole module.", "Вона взяла й переписала весь модуль."],
    ),
    p(
      "Щоб виділити дію, беруть **What … do / did + was / is + базова форма**: What I **did was restart** the server. Для цілої події — **What happened was (that)** + речення. Частини можна поміняти місцями: More time **is what we need**.",
    ),
    warn(
      "Після what — прямий порядок слів, це не запитання: ~~What do we need is time~~ → **What we need** is time. Не дублюй підмет: ~~What we need it is time~~. І не плутай what із that: ~~That we need is time~~.",
    ),
    h("The reason why…, The thing that…, All…"),
    table(
      ["Початок", "Приклад", "Переклад"],
      [
        [
          "**The reason (why)** … is **that** …",
          "The reason why the build failed is that nobody updated the lock file.",
          "Збірка впала через те, що…",
        ],
        [
          "**The thing (that)** … is …",
          "The thing that annoys me most is the endless meetings.",
          "Найбільше мене дратують…",
        ],
        [
          "**The person who** … is …",
          "The person who knows this code best is Ihor.",
          "Найкраще цей код знає саме Ігор.",
        ],
        [
          "**The place where** … is …",
          "The place where we lose most users is the sign-up form.",
          "Найбільше користувачів ми втрачаємо саме на…",
        ],
        [
          "**All (that)** … is / was …",
          "All I did was refresh the page. All you need is a browser.",
          "Я лише оновив сторінку. Потрібен тільки браузер.",
        ],
      ],
    ),
    p(
      "**All** тут означає «єдине, що». Після All I did was / All you have to do is стоїть базова форма дієслова, to необов'язкове: All I did was **(to) refresh** the page.",
    ),
    warn(
      "~~All what I did~~ → **All (that) I did**: після all буває that або нічого, але не what. ~~All I did was refreshed~~ → was **refresh**. У письмовому тексті пиши The reason is **that**…, а не ~~The reason is because~~: у розмові так кажуть, але це вважають недбалим.",
    ),
    h("Підсилювальне do / does / did"),
    p(
      "У стверджувальному реченні в Present і Past Simple можна додати **do / does / did** перед базовою формою дієслова. У мовленні на нього падає наголос. Українською це «справді», «таки», «усе ж», «та ж».",
    ),
    table(
      ["Навіщо", "Приклад"],
      [
        ["заперечити чужий сумнів", "— You never tested it. — We **did test** it. Twice."],
        ["контраст", "I don't know React Native, but I **do know** React."],
        ["підсилити думку чи почуття", "I **do think** we should wait. She **does look** tired."],
        ["ввічливе запрошення", "**Do sit** down. **Do let** me know if you need anything."],
      ],
    ),
    warn(
      "Після do / does / did завжди базова форма: ~~We did tested it~~ → We **did test** it. ~~She does knows~~ → She **does know**. Якщо в реченні вже є допоміжне або модальне дієслово, do не додають — наголошують те, що є: I **have** sent it. We **can** fix it. I **am** listening.",
    ),
    tip(
      "Cleft sentences однаково доречні в розмові й на письмі, але це сильний засіб. Одне-два таких речення на абзац виділяють головне, а коли їх багато, наголос зникає. Найкорисніші готові початки: **What I mean is…**, **What matters is…**, **The thing is…**, **All I'm saying is…**",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "___ we need is more time, not more people.",
      ["What", "That", "It"],
      0,
      "What = «те, що»: What we need is…",
    ),
    choice(
      "e2",
      "It was the cache ___ caused the problem, not the database.",
      ["what", "that", "it"],
      1,
      "It was + виділене слово + that. What у цій конструкції не вживається.",
    ),
    choice(
      "e3",
      "— You forgot to test it on mobile. — No, we ___ test it on mobile. Here are the screenshots.",
      ["did", "were", "have"],
      0,
      "Заперечуємо чужий сумнів у Past Simple → did + базова форма.",
      {
        "1": "Після were потрібна була б форма на -ing або третя форма, а не test.",
        "2": "Після have потрібна третя форма: have tested.",
      },
    ),
    choice(
      "e4",
      "Don't look at me! All I did ___ restart the server.",
      ["is that", "was", "were"],
      1,
      "All I did was + базова форма. All — це «єдине, що», тому дієслово в однині.",
    ),
    choice(
      "e5",
      "The reason why the build failed ___ nobody had updated the lock file.",
      ["is that", "is why", "that"],
      0,
      "The reason why… is that + речення.",
      {
        "1": "Why вже є на початку: The reason why… Далі потрібне is that.",
        "2": "Бракує дієслова be: is that.",
      },
    ),
    gap(
      "e6",
      "It was Olena ___ found the memory leak, not me.",
      ["who", "that"],
      "Виділяємо людину → who або that.",
      [
        m("What у конструкції It was… не вживається. Про людину — who або that.", "what"),
        m("Which — тільки про речі. Про людину — who або that.", "which"),
        m("Підмет уже є (Olena), другий не потрібен.", "she", "who she"),
      ],
    ),
    gap(
      "e7",
      "What I like most about this framework ___ its documentation.",
      ["is"],
      "What… + is + головне. Documentation — однина.",
      [
        m("Documentation — однина, і вся частина з what теж: is.", "are"),
        m("Підмет уже є (What I like…), it зайве.", "it is"),
        m("Бракує дієслова be: is.", "that"),
      ],
    ),
    gap(
      "e8",
      "She ___ know the answer. She just needs a minute to put it into words. (підсилення)",
      ["does"],
      "Present Simple, she → does + базова форма know.",
      [
        m("З she потрібне does.", "do"),
        m("Друге речення в теперішньому часі (needs), тому does, а не did.", "did"),
        m("Know не вживається в Continuous, і після is не буває базової форми.", "is"),
      ],
    ),
    gap(
      "e9",
      "The ___ why I'm calling is that your invoice still hasn't arrived.",
      ["reason"],
      "The reason why… is that… — «Причина, чому… — це те, що…».",
      [
        m(
          "Cause — це причина події (the cause of the fire). Мотив чи пояснення — reason.",
          "cause",
        ),
        m("Після the thing стоїть that, а не why. З why — тільки reason.", "thing"),
      ],
    ),
    build(
      "e10",
      "Мене турбує саме дедлайн.",
      "It is the deadline that worries me",
      ["what", "worry"],
      "It is + виділене слово + that. Інший правильний варіант: What worries me is the deadline.",
      ["What worries me is the deadline", "The deadline is what worries me"],
    ),
    translate(
      "e11",
      "Єдине, що я зробив, — оновив сторінку.",
      [
        "All I did was refresh the page",
        "All I did was to refresh the page",
        "All that I did was refresh the page",
        "All I did was reload the page",
        "All I did was to reload the page",
        "All I did was update the page",
        "All I did was to update the page",
        "The only thing I did was refresh the page",
        "The only thing I did was to refresh the page",
        "The only thing that I did was refresh the page",
        "The only thing I did was reload the page",
        "The only thing I did was update the page",
        "The only thing I did was to update the page",
        "I only refreshed the page",
        "I just refreshed the page",
      ],
      "«Єдине, що я зробив» → All I did was + базова форма.",
      [
        m(
          "Після all — that або нічого, але не what: All I did.",
          "All what I did was refresh the page",
          "All what I did was to refresh the page",
          "All what I did was update the page",
          "All what I did was reload the page",
        ),
        m(
          "Після All I did was — базова форма: refresh.",
          "All I did was refreshed the page",
          "All I did was updated the page",
          "All I did was reloaded the page",
          "The only thing I did was refreshed the page",
          "The only thing I did was updated the page",
        ),
        m(
          "Did — минулий час, тому й be в минулому: was.",
          "All I did is refresh the page",
          "All I did is update the page",
        ),
      ],
    ),
    translate(
      "e12",
      "Я справді надіслав цей лист учора. (підсилювальне did)",
      [
        "I did send this email yesterday",
        "I did send that email yesterday",
        "I did send the email yesterday",
        "I did send this letter yesterday",
        "I did send that letter yesterday",
        "I did send the letter yesterday",
        "I really did send this email yesterday",
        "I really did send that email yesterday",
        "I did send this message yesterday",
        "I did send that message yesterday",
      ],
      "Підсилення в Past Simple: did + базова форма send.",
      [
        m(
          "Після did — базова форма: did send.",
          "I did sent this email yesterday",
          "I did sent that email yesterday",
          "I did sent the email yesterday",
          "I did sent this letter yesterday",
          "I did sent that letter yesterday",
        ),
        m(
          "Граматично правильно, але завдання — підсилити за допомогою did: I did send.",
          "I really sent this email yesterday",
          "I really sent that email yesterday",
          "I sent this email yesterday",
          "I sent that email yesterday",
          "I really sent this letter yesterday",
          "I sent this letter yesterday",
        ),
        m(
          "Yesterday — точний час у минулому, тому Past Simple: did send.",
          "I have sent this email yesterday",
          "I have really sent this email yesterday",
          "I do send this email yesterday",
        ),
      ],
    ),
    dictation(
      "e13",
      "What surprised me most was how quickly the team found the cause.",
      "What + дієслово + was + головне. Усе, що після was, — під наголосом.",
    ),
    write(
      "e14",
      "Напиши коротке повідомлення команді після невдалого релізу або складного спринту (6–8 речень): що насправді пішло не так, чого не варто робити і що потрібно змінити. Використай щонайменше два речення з What…, одне з It was / wasn't… that…, одне з The reason why… is that…, одне з All… і одне з підсилювальним do / does / did.",
      80,
      "I'd like to explain what happened yesterday. It wasn't the new feature that broke the site. What caused the problem was an old script that nobody had touched for two years. We did test the release, and the tests did pass, but none of them covered that script. The reason why we noticed the error so late is that our monitoring only checks the home page. All we need to do now is add two more checks. What we don't need is another long meeting about who is to blame. What matters is that it doesn't happen again.",
      "Найважливіше стоїть після be: It was X that…, What… is X. Після did і після All I did was — базова форма дієслова.",
    ),
  ],
  cards: [
    c17(
      "the-bottom-line",
      "the bottom line",
      "суть, головний висновок",
      "The bottom line is that we can't launch without testing.",
      "Суть у тому, що ми не можемо запускатися без тестування.",
      "Буквально — підсумковий рядок фінансового звіту. Звідси й «головне, до чого все зводиться».",
    ),
    c17(
      "above-all",
      "above all",
      "насамперед, понад усе",
      "The app must be fast, simple and, above all, reliable.",
      "Застосунок має бути швидким, простим і, насамперед, надійним.",
      "Ставиться перед останнім і найважливішим пунктом переліку.",
    ),
    c17(
      "first-and-foremost",
      "first and foremost",
      "передусім, у першу чергу",
      "A landing page is first and foremost a sales tool.",
      "Лендинг — це передусім інструмент продажу.",
      "Сильніше за first of all: не «по-перше», а «найголовніше».",
    ),
    c17(
      "crucial",
      "crucial",
      "вирішальний, надзвичайно важливий",
      "Good communication is crucial for a remote team.",
      "Добра комунікація надзвичайно важлива для віддаленої команди.",
      "Уже саме означає «дуже важливий», тому підсилюють його словом absolutely, а не very. Crucial for / to something.",
      "ˈkruːʃl",
    ),
    c17(
      "the-whole-point",
      "the whole point",
      "уся суть, увесь сенс",
      "Speed is the whole point of this update.",
      "Швидкість — це й є весь сенс цього оновлення.",
      "That's the whole point! — «У цьому ж і суть!»",
    ),
    c17(
      "emphasise",
      "emphasise",
      "наголошувати, підкреслювати",
      "I want to emphasise that nobody is being blamed.",
      "Я хочу наголосити, що нікого не звинувачують.",
      "Без прийменника: ~~emphasise on~~. Американське написання — emphasize. Іменник: emphasis (put emphasis on).",
      "ˈemfəsaɪz",
    ),
    c17(
      "make-it-clear",
      "make it clear",
      "чітко дати зрозуміти",
      "You should make it clear that the price doesn't include hosting.",
      "Тобі слід чітко дати зрозуміти, що ціна не включає хостинг.",
      "Make it clear that… / make it clear to somebody.",
    ),
    c17(
      "single-out",
      "single out",
      "виокремлювати, особливо відзначати",
      "It's hard to single out one reason for the delay.",
      "Важко виокремити одну причину затримки.",
      "Single somebody out for praise / criticism — відзначити або розкритикувати когось одного з усіх.",
    ),
    c17(
      "boil-down-to",
      "boil down to",
      "зводитися до",
      "Most performance problems boil down to too much JavaScript.",
      "Більшість проблем зі швидкодією зводиться до надміру JavaScript.",
      "Образ: виварити все зайве, щоб лишилася суть. It all boils down to money.",
    ),
    c17(
      "play-down",
      "play down",
      "применшувати значення",
      "The manager tried to play down the delay.",
      "Менеджер намагався применшити значення затримки.",
      "Антонім до emphasise. Американський варіант — downplay.",
    ),
  ],
  reading: {
    title: "What really happened on Thursday",
    text: "Hi everyone,\n\nThere have been a lot of rumours about Thursday's release, so let me make a few things clear.\n\nFirst, it wasn't the new design that broke the site. The design had been tested for two weeks and worked well. What caused the problem was a small change to the cache settings, made an hour before the release. It was this change that made old prices appear in the shop.\n\nSecond, some people say that nobody checked anything. That is not true. We did run all the tests, and they did pass. What the tests didn't cover was the cache, and that is exactly what we need to fix.\n\nThird, I've heard that Maksym is being blamed. All Maksym did was follow our release checklist, which says nothing about cache settings. The reason why the mistake got through is that our process has a gap, not that one person was careless.\n\nSo what happens now? What we need is not another long meeting. What we need is one extra step in the checklist and one automatic test. Iryna has already written both.\n\nThe bottom line is this: the process failed, not the people. And it is the process that we are going to change.\n\nThanks,\nDana",
    glossary: [
      { en: "rumour", uk: "чутка" },
      { en: "get through", uk: "прослизнути, пройти непоміченим" },
      { en: "gap", uk: "прогалина" },
    ],
    questions: [
      q(
        "r1",
        "What broke the site on Thursday?",
        ["The new design.", "A change to the cache settings.", "A test written by Iryna."],
        1,
        "What caused the problem was a small change to the cache settings.",
      ),
      q(
        "r2",
        "What does Dana say about the tests?",
        [
          "Nobody ran them before the release.",
          "They were run, but most of them failed.",
          "They were run and passed, but they didn't cover the cache.",
        ],
        2,
        "We did run all the tests, and they did pass. What the tests didn't cover was the cache.",
      ),
      q(
        "r3",
        "According to Dana, why did the mistake get through?",
        [
          "Because the release process has a gap.",
          "Because Maksym ignored the checklist.",
          "Because the team had too many meetings.",
        ],
        0,
        "The reason why the mistake got through is that our process has a gap, not that one person was careless.",
      ),
    ],
  },
  speaking: {
    topic: "Головне — ось що: розставляю наголоси",
    prompt: tutorPrompt({
      level: "b2",
      topic:
        "explaining what really matters in my work and correcting wrong assumptions about a project, with clear emphasis on the key point",
      focus:
        "cleft sentences (It was… that…, What we need is…, What happened was…, The reason why… is that…, The thing that… is…, All I did was…) and emphatic do / does / did for contradiction and contrast",
      steps: [
        "Ask me what I like and dislike most about my job, my tools and remote work. Ask me to start my answers with 'What I like about… is…', 'The thing that annoys me most is…' or 'The reason why… is that…'.",
        "Then make six wrong statements about me or my work, ONE at a time (for example 'So the designer found that bug' or 'You never write tests, do you?'), and ask me to correct each one with 'It wasn't… It was… that…' or with emphatic do / did.",
        "Finally play a manager who is looking for someone to blame after a failed release. I have to defend myself calmly, using 'All I did was…' and 'What happened was…'.",
      ],
      watch:
        "'what' instead of 'that' in it-clefts ('It was the cache what…'), question word order after what ('What do we need is…'), a doubled subject ('What we need it is…'), 'all what I did', a past form after did ('we did tested') or after 'All I did was' ('was refreshed'), and 'the reason is because' in careful speech",
      start:
        "Let's talk about what really matters to you at work. What do you like most about your current project?",
    }),
    phrases: [
      { en: "What I mean is that we need a plan.", uk: "Я маю на увазі, що нам потрібен план." },
      {
        en: "It's the deadline that worries me, not the budget.",
        uk: "Мене турбує саме дедлайн, а не бюджет.",
      },
      {
        en: "All I'm saying is we should test it first.",
        uk: "Я лише кажу, що спершу це варто протестувати.",
      },
      { en: "I do understand your concern.", uk: "Я справді розумію ваше занепокоєння." },
      {
        en: "The reason I'm asking is that the client wants an answer today.",
        uk: "Я питаю тому, що клієнт хоче відповідь сьогодні.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/c1/emphasis-cleft-sentences-inversion-auxiliaries",
      "Emphasis: cleft sentences, inversion and auxiliaries",
      "граматика C1",
      "Розділи про cleft sentences і допоміжні дієслова — це тема цього уроку. Інверсія буде в наступному.",
    ),
    bc(
      "listening/b2/design-presentation",
      "A design presentation",
      "аудіювання B2",
      "Послухай, як доповідач виділяє головне: лови речення, що починаються з What… і The reason…",
    ),
  ],
};

const c18 = cardsFor("b2-18");
const b2_18: Lesson = {
  id: "b2-18",
  level: "b2",
  title: "Never have I seen such code",
  goal: "Можу розпізнати й зрозуміти інверсію у формальних текстах (договори, офіційні листи, статті) і сам ужити кілька найкорисніших формул.",
  minutes: 30,
  grammar:
    "Інверсія після заперечних прислівників (Never, Not only, Hardly… when, No sooner… than, Under no circumstances, Only then / after); інверсія в умовних реченнях (Had / Should / Were)",
  vocabulary: "Формальний стиль",
  theory: [
    h("Що таке інверсія"),
    p(
      "Якщо речення починається із заперечного або обмежувального звороту (never, rarely, not only, under no circumstances, only then…), **допоміжне дієслово стає перед підметом** — так само, як у запитанні. Зміст той самий, але речення звучить урочисто й підкреслено: I **have never seen** such code → **Never have I seen** such code.",
    ),
    table(
      ["Звичайний порядок", "З інверсією"],
      [
        ["I **have never seen** such messy code.", "**Never have I** seen such messy code."],
        ["We **rarely see** such clear reports.", "**Rarely do we** see such clear reports."],
        ["He **didn't say** a word at any point.", "**At no point did he** say a word."],
        [
          "You **should not** share your password under any circumstances.",
          "**Under no circumstances should you** share your password.",
        ],
      ],
    ),
    p(
      "Якщо в реченні немає допоміжного дієслова, з'являється **do / does / did**, а основне дієслово повертається до базової форми — точно як у запитанні: We rarely **see** → Rarely **do** we **see**. He **said** → did he **say**.",
    ),
    tip(
      "Це формальний, здебільшого письмовий стиль: договори, умови користування, офіційні листи, промови, журналістика. У розмові чи в робочому чаті майже все з цього уроку звучало б надто пафосно. Тому головна мета — **впізнавати й розуміти** такі речення. Активно знадобляться три формули: **Should you have any questions…**, **Not only… but also…** і **Had I known…**",
    ),
    h("Після яких зворотів буває інверсія"),
    table(
      ["Зворот", "Приклад", "Переклад"],
      [
        [
          "**Never / Rarely / Seldom**",
          "Seldom **has a release gone** so smoothly.",
          "Рідко коли реліз проходив так гладко.",
        ],
        [
          "**Not only… but (also)…**",
          "Not only **did he fix** the bug, but he also wrote a test.",
          "Він не лише виправив баг, а й написав тест.",
        ],
        [
          "**Hardly / Scarcely… when…**",
          "Hardly **had we started** when the power went off.",
          "Щойно ми почали, як зникло світло.",
        ],
        [
          "**No sooner… than…**",
          "No sooner **had we deployed** the fix than a new bug appeared.",
          "Не встигли ми викотити виправлення, як з'явився новий баг.",
        ],
        [
          "**Under no circumstances / On no account**",
          "On no account **should this file be** deleted.",
          "Цей файл у жодному разі не можна видаляти.",
        ],
        [
          "**At no point / At no time / In no way**",
          "At no point **was your data** at risk.",
          "Ваші дані жодної миті не були під загрозою.",
        ],
        [
          "**Little** (+ know / realise / suspect)",
          "Little **did we know** that the server was already down.",
          "Ми й гадки не мали, що сервер уже не працює.",
        ],
        [
          "**Only then / Only later / Only by + -ing**",
          "Only then **did I understand** the problem.",
          "Лише тоді я зрозумів проблему.",
        ],
      ],
    ),
    warn(
      "У парах сполучники сталі: **hardly / scarcely… when**, але **no sooner… than** (sooner — вищий ступінь, тому than). ~~No sooner had we started when…~~ → **than**. У першій частині зазвичай Past Perfect, у другій — Past Simple.",
    ),
    h("Only after…, Not until… — інверсія в головному реченні"),
    p(
      "Після **Only after / Only when / Only if / Not until** часто стоїть ціле підрядне речення. Воно зберігає звичайний порядок слів, а інверсія відбувається **в головному реченні**, яке йде далі.",
    ),
    ex(
      [
        "Only after we restarted the server did the site work again.",
        "Лише після того, як ми перезапустили сервер, сайт знову запрацював.",
      ],
      [
        "Not until I read the logs did I realise what had happened.",
        "Лише прочитавши логи, я усвідомив, що сталося.",
      ],
      [
        "Only when the tests pass can the branch be merged.",
        "Лише коли тести проходять, гілку можна зливати.",
      ],
    ),
    warn(
      "~~Only after did we restart the server the site worked again~~ → Only after **we restarted** the server **did the site work** again. Інверсії немає й тоді, коли only чи not стосується самого підмета: **Only Ihor knows** the password. **Not everyone agrees**.",
    ),
    h("Інверсія в умовних реченнях"),
    p(
      "У формальному стилі **if** можна прибрати, а на перше місце винести **should, were** або **had**. Зміст не змінюється — змінюється лише тон.",
    ),
    table(
      ["Тип умови", "З if", "З інверсією"],
      [
        [
          "реальна (майбутнє)",
          "**If you need** any help, please call us.",
          "**Should you need** any help, please call us.",
        ],
        [
          "нереальна (теперішнє)",
          "**If I were** you, I would wait.",
          "**Were I** you, I would wait.",
        ],
        [
          "малоймовірна (майбутнє)",
          "**If we delayed** the launch, we would lose the client.",
          "**Were we to delay** the launch, we would lose the client.",
        ],
        [
          "нереальна (минуле)",
          "**If we had known** about it, we would have told you.",
          "**Had we known** about it, we would have told you.",
        ],
      ],
    ),
    p(
      "Друга половина речення залишається такою, як у звичайному умовному: після Should you… — наказовий спосіб або will, після Were… — would + базова форма, після Had… — would have + третя форма. Заперечення не скорочують, і not стоїть після підмета: **Had we not** made a backup, we would have lost everything. **Should you not** receive the email, please check your spam folder.",
    ),
    warn(
      "Типові помилки: ~~Never I have seen~~ → Never **have I** seen. ~~Not only he fixed the bug~~ → Not only **did he fix**. ~~Rarely did we saw~~ → Rarely did we **see**. ~~If had we known~~ → або **If we had** known, або **Had we** known: if та інверсія разом не вживаються. ~~Hadn't we known~~ → **Had we not** known. ~~Should you will need~~ → Should you **need**.",
    ),
    h("Де це трапляється"),
    table(
      ["Де", "Типове речення"],
      [
        [
          "офіційний лист",
          "**Should you have** any questions, please do not hesitate to contact us.",
        ],
        [
          "договір, умови користування",
          "**Under no circumstances shall** the company be liable for…",
        ],
        ["інструкція з безпеки", "**On no account should** the device be opened."],
        [
          "новини, статті",
          "**Not only has** the company lost users, but it has also lost their trust.",
        ],
        ["розповідь, промова", "**Little did I know** that this job would change my life."],
      ],
    ),
    tip(
      "Той самий порядок слів ти вже знаєш із коротких відповідей **So do I** і **Neither have I**. Ось ця інверсія цілком природна в повсякденній розмові, тож уживай її сміливо.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "Never ___ such messy code in a production project.",
      ["I have seen", "have I seen", "I saw"],
      1,
      "Never на початку речення → допоміжне дієслово перед підметом: have I seen.",
    ),
    choice(
      "e2",
      "No sooner had we deployed the fix ___ a new bug appeared.",
      ["when", "than", "that"],
      1,
      "No sooner… than. When буває після hardly / scarcely.",
    ),
    choice(
      "e3",
      "___ you need any further information, please contact our support team.",
      ["Should", "Would", "Had"],
      0,
      "Формальна заміна If you need… → Should you need…",
      {
        "1": "Would в умовній частині не вживається й if не замінює.",
        "2": "Had потребує третьої форми (Had you needed…) і означало б нереальну умову в минулому.",
      },
    ),
    choice(
      "e4",
      "Only after we restarted the server ___ again.",
      ["the site worked", "did the site work", "worked the site"],
      1,
      "Після Only after + підрядне інверсія відбувається в головному реченні: did the site work.",
    ),
    choice(
      "e5",
      "___ about the deadline, we would have started much earlier.",
      ["Had we known", "If had we known", "Have we known"],
      0,
      "Нереальна умова в минулому без if: Had + підмет + третя форма.",
      {
        "1": "If та інверсія разом не вживаються: або If we had known, або Had we known.",
        "2": "Потрібен Past Perfect: had, а не have.",
      },
    ),
    gap(
      "e6",
      "Not only ___ he miss the deadline, but he also forgot to tell the client.",
      ["did"],
      "Past Simple (forgot) без допоміжного дієслова → did + базова форма miss.",
      [
        m("Після has / had потрібна третя форма (missed), а тут базова — miss.", "has", "had"),
        m("Друга частина в минулому (forgot), тому did, а не does.", "does", "do"),
        m("Miss — звичайне дієслово, тому допоміжне did, а не was.", "was"),
      ],
    ),
    gap(
      "e7",
      "Hardly had the meeting started ___ the fire alarm went off.",
      ["when", "before"],
      "Hardly… when — «щойно…, як».",
      [
        m("Than буває після no sooner. Після hardly — when.", "than"),
        m("Тут потрібен сполучник часу: when.", "that", "as"),
      ],
    ),
    gap(
      "e8",
      "Under no circumstances ___ you share your password with anyone.",
      ["should", "must", "can", "may", "shall", "will", "do"],
      "Після Under no circumstances — модальне дієслово перед підметом: should you share.",
      [
        m(
          "Заперечення вже є в no circumstances. Друге not зробило б його подвійним.",
          "should not",
          "must not",
          "can not",
          "do not",
        ),
        m(
          "Підмет you уже стоїть після пропуску. Потрібне лише модальне дієслово.",
          "you should",
          "you must",
        ),
      ],
    ),
    gap(
      "e9",
      "___ I in your position, I would ask for more time.",
      ["Were"],
      "Нереальна умова в теперішньому без if: Were I… = If I were…",
      [
        m("В інверсії вживається тільки were, навіть з I.", "Was"),
        m(
          "З if порядок слів був би звичайний: If I were. Тут після пропуску одразу I → Were.",
          "If",
        ),
        m("Had потребує третьої форми: Had I been in your position.", "Had"),
      ],
    ),
    build(
      "e10",
      "Ми й гадки не мали, що сервер уже не працює.",
      "Little did we know that the server was already down",
      ["do", "have"],
      "Little на початку → інверсія: did we know. Сталий зворот для «ми й гадки не мали».",
      ["Little did we know the server was already down"],
    ),
    translate(
      "e11",
      "Якщо у вас виникнуть запитання, будь ласка, зв'яжіться з нами. (формально, почни з Should)",
      [
        "Should you have any questions, please contact us",
        "Should you have any questions, please get in touch with us",
        "Should you have any questions, please do not hesitate to contact us",
        "Should you have any questions, please feel free to contact us",
        "Should you have questions, please contact us",
        "Should you have any question, please contact us",
        "Should any questions arise, please contact us",
        "Should you have any queries, please contact us",
        "Should you have any questions, contact us please",
        "Should you have any questions, please get in touch",
      ],
      "If you have any questions → Should you have any questions: should + підмет + базова форма.",
      [
        m(
          "Після should + підмет — базова форма, без will.",
          "Should you will have any questions, please contact us",
        ),
        m(
          "Після should — базова форма без to і не минулий час.",
          "Should you to have any questions, please contact us",
          "Should you had any questions, please contact us",
        ),
        m(
          "If та інверсія разом не вживаються: або If you have, або Should you have.",
          "If should you have any questions, please contact us",
        ),
        m(
          "Граматично правильно, але завдання — формальний варіант без if: Should you have.",
          "If you have any questions, please contact us",
          "If you have any questions, please get in touch with us",
        ),
      ],
    ),
    translate(
      "e12",
      "Якби ми знали про цю проблему, ми б відклали реліз. (формально, почни з Had)",
      [
        "Had we known about this problem, we would have postponed the release",
        "Had we known about the problem, we would have postponed the release",
        "Had we known about this issue, we would have postponed the release",
        "Had we known about the issue, we would have postponed the release",
        "Had we known about this problem, we would have delayed the release",
        "Had we known about the problem, we would have delayed the release",
        "Had we known about this issue, we would have delayed the release",
        "Had we known about the issue, we would have delayed the release",
        "Had we known about this problem, we would have put off the release",
        "Had we known about this problem, we would have put the release off",
        "Had we known of this problem, we would have postponed the release",
      ],
      "If we had known → Had we known; далі, як завжди, would have + третя форма.",
      [
        m(
          "Після had — третя форма: known.",
          "Had we knew about this problem, we would have postponed the release",
          "Had we know about this problem, we would have postponed the release",
        ),
        m(
          "If та інверсія разом не вживаються: або If we had known, або Had we known.",
          "If had we known about this problem, we would have postponed the release",
        ),
        m(
          "Минуле вже не змінити → would have + третя форма.",
          "Had we known about this problem, we would postpone the release",
          "Had we known about this problem, we would delay the release",
          "Had we known about this problem, we will postpone the release",
        ),
        m(
          "Граматично правильно, але завдання — формальний варіант без if: Had we known.",
          "If we had known about this problem, we would have postponed the release",
          "If we had known about this problem, we would have delayed the release",
        ),
      ],
    ),
    dictation(
      "e13",
      "Not only did the update fix the bug, but it also made the page load faster.",
      "Not only + did + підмет + базова форма; у другій частині порядок слів звичайний.",
    ),
    write(
      "e14",
      "Напиши формальний лист клієнтам від імені компанії (6–8 речень): повідом про збій або про зміну правил, перепроси й поясни, що буде далі. Використай щонайменше п'ять речень з інверсією: одне з Not only…, одне з At no point або Under no circumstances, одне з Only after / Only then, одне з Had… і заверши формулою Should you have any questions…",
      80,
      "Dear customers,\n\nWe are writing to apologise for the interruption to our service on Monday. At no point was your personal data at risk. Not only did our engineers restore the service within an hour, but they also checked every account by hand. Only after this check had been completed did we reopen the website. Had we tested the update more carefully, the problem would not have occurred. From now on, under no circumstances will an update be released without a full review. Should you have any questions, please do not hesitate to contact us.\n\nYours faithfully,\nThe Support Team",
      "Заперечний зворот на початку → допоміжне дієслово перед підметом. В умовних: Had / Should / Were замість if.",
    ),
  ],
  cards: [
    c18(
      "under-no-circumstances",
      "under no circumstances",
      "за жодних обставин",
      "You should under no circumstances share your password.",
      "За жодних обставин не слід повідомляти нікому свій пароль.",
      "На початку речення вимагає інверсії: Under no circumstances should you…",
      "ˈsɜːkəmstənsɪz",
    ),
    c18(
      "on-no-account",
      "on no account",
      "у жодному разі",
      "This folder must on no account be deleted.",
      "Цю теку в жодному разі не можна видаляти.",
      "Типове для інструкцій. На початку речення — з інверсією: On no account must this folder be deleted.",
    ),
    c18(
      "seldom",
      "seldom",
      "рідко (формальне)",
      "We seldom get such detailed feedback from a client.",
      "Ми рідко отримуємо від клієнта такий докладний відгук.",
      "Формальний синонім rarely. У розмові кажуть not often або hardly ever.",
      "ˈseldəm",
    ),
    c18(
      "at-no-point",
      "at no point",
      "жодного разу, жодної миті",
      "The client was at no point informed about the delay.",
      "Клієнта жодного разу не повідомили про затримку.",
      "На початку речення — з інверсією: At no point was the client informed.",
    ),
    c18(
      "by-no-means",
      "by no means",
      "аж ніяк, зовсім не",
      "The project is by no means finished.",
      "Проєкт аж ніяк не завершено.",
      "Не плутай із by all means — «звісно, будь ласка».",
    ),
    c18(
      "prior-to",
      "prior to",
      "перед, до (формальне)",
      "All changes must be approved prior to the release.",
      "Усі зміни мають бути погоджені до релізу.",
      "Формальна заміна before. Після prior to — іменник або -ing: prior to signing the contract.",
      "ˈpraɪə tə",
    ),
    c18(
      "in-the-event-of",
      "in the event of",
      "у разі, у випадку",
      "Who should we call in the event of a server failure?",
      "Кому нам телефонувати в разі збою сервера?",
      "Формальна заміна if there is. Після неї — іменник: in the event of fire.",
    ),
    c18(
      "in-accordance-with",
      "in accordance with",
      "відповідно до, згідно з",
      "The data will be deleted in accordance with our privacy policy.",
      "Дані буде видалено відповідно до нашої політики приватності.",
      "Мова договорів і правил. У нейтральному стилі — according to або under.",
      "əˈkɔːdns",
    ),
    c18(
      "in-due-course",
      "in due course",
      "свого часу, у належний час",
      "We will inform you of our decision in due course.",
      "Ми повідомимо вам про наше рішення в належний час.",
      "Ввічливе офіційне «пізніше, коли настане час» — без точної дати.",
    ),
    c18(
      "do-not-hesitate",
      "do not hesitate",
      "не вагайтеся (звертайтеся сміливо)",
      "Please do not hesitate to contact me if anything is unclear.",
      "Будь ласка, звертайтеся до мене без вагань, якщо щось буде незрозуміло.",
      "Стандартне завершення офіційного листа. У менш формальному — feel free to contact me.",
      "ˈhezɪteɪt",
    ),
  ],
  reading: {
    title: "A notice to all customers",
    text: "Dear customers,\n\nRarely do we write to all of you at once, but the events of last month leave us no choice.\n\nOn 3 May, an attacker gained access to one of our backup servers. At no point were passwords or payment details exposed. Nevertheless, not only did we shut the server down within minutes, but we also asked an independent company to review our entire infrastructure. Only after their report had been completed did we feel ready to tell you the full story.\n\nNo sooner had the review begun than it became clear that some of our internal rules were out of date. Had we updated them earlier, the attacker would not have got in. We are sorry.\n\nFrom 1 July, the following rules will apply. Under no circumstances will our staff ask you for your password, by email or by phone. On no account should you share it with anyone claiming to work for us. Should you receive such a request, please report it to our security team immediately.\n\nSeldom has an incident taught us so much. Were we to face a similar attack today, we believe it would fail.\n\nShould you have any questions, please do not hesitate to contact us.\n\nYours faithfully,\nNorthgate Hosting",
    glossary: [
      { en: "gain access to", uk: "отримати доступ до" },
      { en: "out of date", uk: "застарілий" },
      { en: "expose", uk: "розкрити, зробити доступним для сторонніх" },
    ],
    questions: [
      q(
        "r1",
        "Were customers' passwords or payment details exposed?",
        [
          "Yes, but only for a few minutes.",
          "No, they were never exposed.",
          "The company does not know yet.",
        ],
        1,
        "At no point were passwords or payment details exposed.",
      ),
      q(
        "r2",
        "When did the company feel ready to tell customers the full story?",
        [
          "As soon as the attack was noticed.",
          "After the new rules came into force on 1 July.",
          "After the independent report had been completed.",
        ],
        2,
        "Only after their report had been completed did we feel ready to tell you the full story.",
      ),
      q(
        "r3",
        "What should a customer do if someone asks for their password?",
        [
          "Report the request to the security team.",
          "Give it only to the company's staff.",
          "Change the password and ignore the request.",
        ],
        0,
        "Should you receive such a request, please report it to our security team immediately.",
      ),
    ],
  },
  speaking: {
    topic: "Офіційним тоном: формальна мова і як сказати те саме простіше",
    prompt: tutorPrompt({
      level: "b2",
      topic:
        "understanding formal written English (contracts, terms of use, official emails) and switching between a formal and a neutral way of saying the same thing",
      focus:
        "inversion after negative adverbials (Never, Rarely, Not only… but also, Hardly… when, No sooner… than, Under no circumstances, At no point, Only then / Only after) and inversion in conditionals (Should you…, Were I…, Had we known…). Recognition matters more than active use, so do not expect me to use inversion in ordinary conversation",
      steps: [
        "Say eight formal sentences with inversion, ONE at a time, as if they came from a contract, a security notice or an official email, and ask me to say each one in plain everyday English.",
        "Then do the opposite with six everyday sentences, ONE at a time (for example 'If you need help, call us', 'I have never seen such a mess', 'If we had known, we would have told you'), and ask me to make each one formal by starting with the word you give me (Should, Never, Had, Not only, Under no circumstances, Only then).",
        "Finally ask me to dictate a short formal email to a client apologising for a service outage, with at least three inverted sentences, and help me polish it.",
      ],
      watch:
        "no inversion after a fronted negative adverbial ('Never I have seen', 'Not only he fixed'), a past form after did ('Rarely did we saw'), 'if' together with inversion ('If had we known'), contracted negatives in inverted conditionals ('Hadn't we known'), 'will' after should ('Should you will need'), 'when' after no sooner, and inversion in the wrong clause after Only after / Not until",
      start:
        "Let's practise formal English. Here is a sentence from a hosting company's terms of use: 'Under no circumstances should you share your login details with third parties.' How would you say that to a friend?",
    }),
    phrases: [
      {
        en: "Should you have any questions, please let me know.",
        uk: "Якщо у вас виникнуть запитання, будь ласка, дайте мені знати.",
      },
      {
        en: "Had I known about it, I would have told you.",
        uk: "Якби я про це знав, я б вам сказав.",
      },
      {
        en: "Not only is it faster, but it is also cheaper.",
        uk: "Це не лише швидше, а й дешевше.",
      },
      {
        en: "Never have I seen such a clear report.",
        uk: "Ніколи ще я не бачив такого чіткого звіту.",
      },
      {
        en: "Only then did we realise what had gone wrong.",
        uk: "Лише тоді ми усвідомили, що пішло не так.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/c1/inversion-after-negative-adverbials",
      "Inversion after negative adverbials",
      "граматика C1",
      "Усі звороти з цього уроку з вправами. Мета — впевнено розпізнавати структуру, а не вживати її щодня.",
    ),
    bc(
      "grammar/c1/inversion-conditionals",
      "Inversion and conditionals",
      "граматика C1",
      "Should you…, Were we to…, Had I known… — формальні умовні речення без if.",
    ),
  ],
};

export const b2Unit3b: Lesson[] = [b2_16, b2_17, b2_18];
