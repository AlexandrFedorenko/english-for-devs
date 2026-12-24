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

const c04 = cardsFor("b2-04");
const b2_04: Lesson = {
  id: "b2-04",
  level: "b2",
  title: "It's the first time I've seen this",
  goal: "Можу розповісти про досвід і свіжі новини, не плутаючи Present Perfect з Past Simple: що сталося «на зараз», а що — деталі з минулого.",
  minutes: 30,
  grammar:
    "Present Perfect: тонкощі (It's the first time I've…, so far, yet / still / already, been / gone, незавершений період) і порівняння з Past Simple",
  vocabulary: "Досвід і новини",
  theory: [
    h("Головне питання: період закінчився чи ще триває"),
    p(
      "Базове правило ти вже знаєш: **Present Perfect** пов'язує минуле з теперішнім, **Past Simple** описує завершене минуле. На рівні B2 помилки виникають не у формі, а у виборі. Вирішує одне питання: **чи закінчився період, про який ідеться?**",
    ),
    table(
      ["Період ще триває → Present Perfect", "Період закінчився → Past Simple"],
      [
        [
          "We **have released** three hotfixes **this week**. (тиждень ще не скінчився)",
          "We **released** three hotfixes **last week**.",
        ],
        [
          "I **have had** four calls **this morning**. (зараз 11:00)",
          "I **had** four calls **this morning**. (зараз 17:00)",
        ],
        [
          "She **has written** two books. (вона жива й може написати ще)",
          "Shakespeare **wrote** 39 plays.",
        ],
        [
          "**So far** we **have tested** two options.",
          "**In the first sprint** we **tested** two options.",
        ],
      ],
    ),
    p(
      "Маркери незавершеного періоду: **today, this week / month / year, so far, up to now, recently, lately, in the last few days, over the past year**. Маркери завершеного: **yesterday, last week, in 2022, two days ago, when I was a junior, at the time**.",
    ),
    h("It's the first time I've…"),
    p(
      "Після **It's / This is the first (second, third…) time** англійська вимагає **Present Perfect**, хоча українською тут теперішній час: «Я **вперше бачу** цю помилку» → It's the first time I**'ve seen** this error. Якщо розповідь у минулому, усе зсувається на крок назад: It **was** the first time I **had seen** it.",
    ),
    ex(
      ["It's the first time I've worked with GraphQL.", "Я вперше працюю з GraphQL."],
      ["This is the third time the build has failed today.", "Збірка падає сьогодні вже втретє."],
      [
        "It's the worst outage we've ever had.",
        "Це найгірший збій, який у нас коли-небудь був. (найвищий ступінь + ever — теж Present Perfect)",
      ],
      [
        "It's been two years since I last used jQuery.",
        "Минуло два роки, відколи я востаннє користувався jQuery. (після since — Past Simple)",
      ],
    ),
    h("Yet, still, already"),
    table(
      ["Слово", "Де стоїть", "Значення", "Приклад"],
      [
        [
          "**yet**",
          "у кінці заперечення чи запитання",
          "ще не / уже? (очікуємо, що станеться)",
          "They haven't replied **yet**. Have you merged it **yet**?",
        ],
        [
          "**still**",
          "перед haven't / hasn't",
          "досі не (довше, ніж ми чекали; нетерпіння)",
          "They **still** haven't replied.",
        ],
        [
          "**already**",
          "між have і третьою формою або в кінці",
          "уже (раніше, ніж очікували)",
          "I've **already** fixed it. Have you finished **already**? (подив)",
        ],
      ],
    ),
    p(
      "Порівняй: I haven't finished **yet** — нейтральне «ще не закінчив». I **still** haven't finished — «досі не закінчив», і це вже проблема. В офіційному стилі замість not… yet трапляється **have yet to**: We **have yet to** receive the payment.",
    ),
    h("Been чи gone"),
    table(
      ["Форма", "Де людина зараз", "Приклад"],
      [
        [
          "has **gone** to",
          "там або в дорозі, ще не повернулася",
          "Marta has **gone** to Lisbon. She's back on the 20th.",
        ],
        [
          "has **been** to",
          "з'їздила й повернулася (досвід)",
          "Marta has **been** to Lisbon twice. She loves it.",
        ],
        [
          "has **been in**",
          "перебуває там від якогось моменту",
          "Marta has **been in** Lisbon since Monday.",
        ],
      ],
    ),
    warn(
      "Про себе майже ніколи не кажуть ~~I've gone to Lisbon~~, якщо ти сидиш тут і розповідаєш про досвід: → I've **been** to Lisbon. Запитання про досвід — теж із been: Have you ever **been** to a tech conference?",
    ),
    h("Спершу новина, потім деталі"),
    p(
      "Типовий хід розмови: новину повідомляють у **Present Perfect** (важливий результат зараз), а щойно починаються подробиці — коли, де, як, чому — переходять на **Past Simple**, бо це вже конкретний момент у минулому.",
    ),
    ex(
      [
        "I've found the bug. It was in the date parser — somebody changed the format last week.",
        "Я знайшов баг. Він був у парсері дат — хтось змінив формат минулого тижня.",
      ],
      [
        "“Olha has resigned.” “Really? When did she tell you?”",
        "«Ольга звільнилася». — «Справді? Коли вона тобі сказала?»",
      ],
      [
        "“Have you ever worked with Kafka?” “Yes, I have. I used it on my previous project.”",
        "«Ти колись працював із Kafka?» — «Так. Я користувався нею на попередньому проєкті».",
      ],
    ),
    warn(
      "Типові помилки: ~~It's the first time I see this~~ → I**'ve seen**. ~~When have you found it?~~ → When **did you find** it? (про момент — Past Simple). ~~I have fixed it yesterday~~ → I **fixed** it yesterday. ~~I didn't finish yet~~ → I **haven't finished** yet. ~~I work here since 2020~~ → I**'ve worked** here since 2020. ~~They haven't still replied~~ → They **still haven't** replied.",
    ),
    tip(
      "Перевірка за секунду: чи можна додати «і це важливо зараз» або «за цей період, який ще триває»? Тоді Present Perfect. Чи можна запитати «коли саме?» і відповісти датою? Тоді Past Simple.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "What a strange stack trace. It's the first time I ___ anything like this.",
      ["see", "'ve seen", "'m seeing"],
      1,
      "Після It's the first time — Present Perfect, хоча українською «вперше бачу».",
    ),
    choice(
      "e2",
      "“Is Olena around?” “No, she ___ to the dentist. She'll be back by two.”",
      ["has been", "has gone", "goes"],
      1,
      "Вона зараз там і ще не повернулася → has gone. Has been означало б, що вже з'їздила й повернулася.",
    ),
    choice(
      "e3",
      "We ___ three hotfixes so far this week, and it's only Wednesday.",
      ["have released", "released", "had released"],
      0,
      "So far this week — тиждень ще триває → Present Perfect.",
    ),
    choice(
      "e4",
      "“I've found the cause of the crash.” “Brilliant! How ___ it?”",
      ["have you found", "did you find", "do you find"],
      1,
      "Новина — у Present Perfect, а деталі (як саме це сталося) — у Past Simple.",
    ),
    choice(
      "e5",
      "I emailed the client on Monday, and they ___ haven't replied.",
      ["yet", "already", "still"],
      2,
      "Перед haven't стоїть still: «досі не відповіли». Yet стояло б у кінці речення.",
    ),
    gap(
      "e6",
      "This is the second time the pipeline ___ today. (fail)",
      ["has failed"],
      "This is the second time + Present Perfect: has failed.",
      [
        m("Після This is the second time — Present Perfect, не Present Simple.", "fails"),
        m("Після This is the second time — Present Perfect: has failed.", "failed", "is failing"),
        m("The pipeline — однина → has.", "have failed"),
      ],
      "fail",
    ),
    gap(
      "e7",
      "Have you ever ___ to the Lisbon office? I've heard it's lovely. (been / gone)",
      ["been"],
      "Запитання про досвід (був і повернувся) → been.",
      [
        m("Gone означає «поїхав і досі там». Про досвід — been.", "gone"),
        m("Після have потрібна третя форма: been.", "was", "went", "be"),
      ],
    ),
    gap(
      "e8",
      "Sorry, I haven't had time to read the spec ___. (yet / still / already)",
      ["yet"],
      "У кінці заперечення — yet: «ще не».",
      [
        m("Still стоїть перед haven't: I still haven't had time.", "still"),
        m("Already — для стверджень («уже»). У запереченні — yet.", "already"),
      ],
    ),
    gap(
      "e9",
      "Last year we ___ four developers, and this year we have hired six so far. (hire)",
      ["hired"],
      "Last year — завершений період → Past Simple. This year… so far — незавершений → Present Perfect.",
      [
        m("Last year закінчився, тому Past Simple: hired.", "have hired", "has hired"),
        m("Past Perfect тут не потрібен: немає «ще ранішої» дії.", "had hired"),
      ],
      "hire",
    ),
    build(
      "e10",
      "Вона досі не відповіла на мій лист.",
      "She still has not replied to my email",
      ["did", "is"],
      "Still стоїть перед has not: «досі не».",
      ["She has still not replied to my email"],
    ),
    translate(
      "e11",
      "Я вперше працюю з цією бібліотекою.",
      [
        "It is the first time I have worked with this library",
        "This is the first time I have worked with this library",
        "It is the first time that I have worked with this library",
        "This is the first time that I have worked with this library",
        "It is the first time I have used this library",
        "This is the first time I have used this library",
        "It is the first time that I have used this library",
        "This is the first time that I have used this library",
        "It is my first time working with this library",
        "This is my first time working with this library",
        "It is my first time using this library",
        "This is my first time using this library",
        "I have never worked with this library before",
        "I have never used this library before",
        "I have not worked with this library before",
        "I have not used this library before",
        "I am working with this library for the first time",
        "I am using this library for the first time",
      ],
      "«Вперше працюю» → It's the first time + Present Perfect.",
      [
        m(
          "Після It's the first time — Present Perfect, а не Present Simple: I have worked.",
          "It is the first time I work with this library",
          "This is the first time I work with this library",
          "It is the first time I use this library",
          "This is the first time I use this library",
          "I work with this library for the first time",
        ),
        m(
          "Після It's the first time — Present Perfect, а не Continuous: I have worked.",
          "It is the first time I am working with this library",
          "This is the first time I am working with this library",
          "It is the first time I am using this library",
          "This is the first time I am using this library",
        ),
      ],
    ),
    translate(
      "e12",
      "Він поїхав до Варшави й повернеться в п'ятницю.",
      [
        "He has gone to Warsaw",
        "He's gone to Warsaw",
        "He has left for Warsaw",
        "He went to Warsaw",
        "He left for Warsaw",
      ].flatMap((s) => [
        `${s} and is back on Friday`,
        `${s} and he is back on Friday`,
        `${s} and will be back on Friday`,
        `${s} and he will be back on Friday`,
        `${s} and will come back on Friday`,
        `${s} and he will come back on Friday`,
        `${s} and will return on Friday`,
        `${s} and he will return on Friday`,
        `${s} and is coming back on Friday`,
        `${s} and he is coming back on Friday`,
      ]),
      "Він зараз там → has gone to. Has been to означало б, що він уже повернувся.",
      [
        m(
          "Has been to — «з'їздив і повернувся». Він ще там, тому has gone to.",
          "He has been to Warsaw and will be back on Friday",
          "He has been to Warsaw and he will be back on Friday",
          "He has been to Warsaw and will come back on Friday",
          "He has been to Warsaw and will return on Friday",
        ),
        m(
          "Третя форма go — gone: has gone.",
          "He has went to Warsaw and will be back on Friday",
          "He has go to Warsaw and will be back on Friday",
        ),
        m(
          "Напрямок — to Warsaw. In вживають із been: has been in Warsaw.",
          "He has gone in Warsaw and will be back on Friday",
        ),
      ],
    ),
    dictation(
      "e13",
      "I've just spoken to the client: they haven't signed the contract yet, but they've already paid the deposit.",
      "Три Present Perfect із just, yet і already: кожне слово на своєму місці.",
    ),
    write(
      "e14",
      "Напиши короткий апдейт для команди наприкінці тижня (8–9 речень). Повідом дві-три новини в Present Perfect і додай до кожної деталі в Past Simple (коли, як, чому). Скажи, що ще не зроблено (yet / still), що вже зроблено (already), скільки чого встигли so far, і вжий одне речення з It's the first time…",
      80,
      "Hi team, here is a quick update. We have finally released the new checkout. It went live on Wednesday evening, and the release took only ten minutes. It's the first time we have shipped a big feature without a single rollback. So far we have received about thirty orders through the new flow. I have already fixed the two small bugs that QA found on Thursday morning. However, we still haven't updated the documentation, and the client hasn't confirmed the new texts yet. Ivan has gone to Warsaw for the workshop, so he will answer your questions on Monday.",
      "Новина й результат на зараз — Present Perfect; щойно з'являється момент у минулому (on Wednesday, on Thursday morning) — Past Simple.",
    ),
  ],
  cards: [
    c04(
      "to-date",
      "to date",
      "на сьогодні, дотепер",
      "This is our most stable release to date.",
      "Це наш найстабільніший реліз на сьогодні.",
      "Офіційніше за so far; майже завжди з Present Perfect або найвищим ступенем.",
    ),
    c04(
      "unprecedented",
      "unprecedented",
      "безпрецедентний, небачений досі",
      "We have seen unprecedented growth in traffic this year.",
      "Цього року ми побачили небачене досі зростання трафіку.",
      "Тобто «такого ще ніколи не було» — природний сусід Present Perfect.",
      "ʌnˈpresɪdentɪd",
    ),
    c04(
      "come-across",
      "come across",
      "натрапити на, випадково зустріти",
      "You may come across this error in older browsers.",
      "Ти можеш натрапити на цю помилку в старіших браузерах.",
      "Have you ever come across…? — типове запитання про досвід.",
    ),
    c04(
      "prove-to-be",
      "prove to be",
      "виявитися (в результаті)",
      "The cheapest option may prove to be the most expensive one.",
      "Найдешевший варіант може виявитися найдорожчим.",
      "Has proved to be useful / difficult / a mistake.",
    ),
    c04(
      "breakthrough",
      "breakthrough",
      "прорив",
      "The team has finally made a breakthrough with the search speed.",
      "Команда нарешті зробила прорив зі швидкістю пошуку.",
      "Make / achieve a breakthrough.",
    ),
    c04(
      "hands-on-experience",
      "hands-on experience",
      "практичний досвід",
      "I have hands-on experience with payment systems.",
      "Я маю практичний досвід роботи з платіжними системами.",
      "Фраза для резюме й співбесіди.",
    ),
    c04(
      "first-hand",
      "first-hand",
      "з перших рук, на власному досвіді",
      "She has seen first-hand how a bad release hurts sales.",
      "Вона на власному досвіді бачила, як поганий реліз б'є по продажах.",
    ),
    c04(
      "keep-up-with",
      "keep up with",
      "встигати за, не відставати від",
      "It is hard to keep up with every new framework.",
      "Важко встигати за кожним новим фреймворком.",
    ),
    c04(
      "catch-up-on",
      "catch up on",
      "надолужити (пропущене)",
      "I need to catch up on my emails after the holiday.",
      "Мені треба розібрати пошту, що накопичилася за відпустку.",
      "Catch up on work / sleep / the news.",
    ),
    c04(
      "have-yet-to",
      "have yet to",
      "ще не (зробити) — офіційно",
      "We have yet to hear from the client.",
      "Ми ще не отримали відповіді від клієнта.",
      "= We haven't heard from the client yet. Після have yet to — базова форма.",
    ),
  ],
  reading: {
    title: "Weekly update from the platform team",
    text: "Hi everyone,\n\nIt has been a busy week, so here is the news so far.\n\nFirst, the good part: we have finally moved the image service to the new cluster. The migration took place on Tuesday night and lasted about forty minutes. Nobody noticed any downtime. In fact, it is the first time we have completed a migration without a single support ticket.\n\nSecond, we have had two incidents this week. The search went down on Monday morning because a certificate expired, and yesterday a faulty config slowed the checkout down for ten minutes. Both problems were fixed quickly, but we still haven't written the reports. I'll share them by Friday.\n\nThird, some news about people. Marta has gone to Lisbon to help the new office with their setup, so she won't be back until the 20th. Dmytro has just been there for the same reason and has already returned, so please send any questions about the Lisbon network to him.\n\nFinally, we haven't chosen a monitoring tool yet. We have tested three options so far, and one of them has turned out to be far too expensive. If you have come across a good alternative, let me know.\n\nThanks,\nIhor",
    glossary: [
      { en: "downtime", uk: "простій, час недоступності сервісу" },
      { en: "faulty", uk: "несправний, з помилкою" },
      { en: "far too expensive", uk: "аж надто дорогий" },
    ],
    questions: [
      q(
        "r1",
        "What was special about Tuesday's migration?",
        [
          "It was the fastest migration the team has ever done.",
          "Nobody contacted support about it.",
          "It was the first migration to the new cluster.",
        ],
        1,
        "It is the first time we have completed a migration without a single support ticket.",
      ),
      q(
        "r2",
        "Who should you ask about the Lisbon network right now?",
        ["Marta", "Dmytro", "Ihor"],
        1,
        "Marta has gone to Lisbon (she is still there); Dmytro has been there and has already returned.",
      ),
      q(
        "r3",
        "What does Ihor promise to do by Friday?",
        ["Share the incident reports.", "Choose a monitoring tool.", "Fix the faulty config."],
        0,
        "We still haven't written the reports. I'll share them by Friday.",
      ),
    ],
  },
  speaking: {
    topic: "Що нового: новини тижня й мій досвід",
    prompt: tutorPrompt({
      level: "b2",
      topic: "catching up with a colleague: this week's news at work and professional experience",
      focus:
        "Present Perfect for news, experience and unfinished time periods (this week, so far, recently) versus Past Simple for details and finished time; 'It's the first time I've…'; yet / still / already; been to versus gone to",
      steps: [
        "Ask me what has happened at work this week so far. After each piece of news, ask two follow-up questions about the details (when, how, why) so that I have to switch to the Past Simple.",
        "Then ask about my experience: technologies I have or haven't worked with, places I have been to for work, things I am doing for the first time this year. Use 'Have you ever…?' and 'Is this the first time you've…?'",
        "Finally ask what I haven't done yet this week, what I still haven't managed to do for a long time, and what I have already finished ahead of schedule.",
      ],
      watch:
        "Present Perfect with a finished time ('I have fixed it yesterday'), Past Simple with 'so far' or 'this week' when the period is not over, a present tense after 'it's the first time' ('it's the first time I see'), 'When have you…?' instead of 'When did you…?', 'yet' and 'still' in the wrong position, and 'gone to' instead of 'been to' for experience",
      start:
        "Hi! I haven't seen you all week. So, what's new? What has happened on your project so far this week?",
    }),
    phrases: [
      {
        en: "It's the first time I've had to deal with this.",
        uk: "Я вперше маю з цим справу.",
      },
      { en: "So far, everything has gone to plan.", uk: "Поки що все йде за планом." },
      { en: "I still haven't heard back from them.", uk: "Я досі не отримав від них відповіді." },
      {
        en: "I've been there twice, but never for work.",
        uk: "Я був там двічі, але жодного разу по роботі.",
      },
      {
        en: "We've found the cause. It was a typo in the config.",
        uk: "Ми знайшли причину. Це була одруківка в конфігу.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/present-perfect-just-yet-still-already",
      "Present perfect: just, yet, still and already",
      "граматика",
      "Пояснення й вправи саме на місце та значення just, yet, still і already.",
    ),
    bc(
      "grammar/b1-b2/present-perfect",
      "Present perfect",
      "граматика",
      "Повтори всі вживання Present Perfect і порівняння з Past Simple, потім зроби вправи.",
    ),
  ],
};

const c05 = cardsFor("b2-05");
const b2_05: Lesson = {
  id: "b2-05",
  level: "b2",
  title: "We would deploy by hand",
  goal: "Можу розповісти, як усе було раніше і як я звикав до нового: used to і would для минулих звичок, be / get used to для звикання.",
  minutes: 30,
  grammar:
    "Would і used to для минулих звичок (would не для станів); be used to / get used to + -ing; порівняння з Past Simple",
  vocabulary: "Як було раніше",
  theory: [
    h("Used to: так було, а тепер ні"),
    p(
      "**Used to + базова форма** описує минулі **звички** і минулі **стани**, яких тепер уже немає: We **used to deploy** by hand. — «Раніше ми деплоїли вручну (а тепер ні)». Форма є тільки в минулому часі.",
    ),
    table(
      ["", "Форма", "Приклад"],
      [
        ["твердження", "used to + V", "We **used to release** once a month."],
        ["заперечення", "didn't **use** to + V", "We **didn't use to write** tests."],
        ["запитання", "Did … **use** to + V?", "**Did** you **use to work** in an office?"],
        ["«ніколи раніше»", "never used to + V", "I **never used to drink** coffee."],
      ],
    ),
    h("Would: тільки повторювані дії"),
    p(
      "**Would + базова форма** (у мовленні **'d**) теж означає «бувало, зазвичай робив», але має два обмеження. Перше: тільки **дії**, що повторювалися, — **не стани**. Друге: потрібен зрозумілий часовий контекст (when I was a junior, in those days, every Friday), тому розповідь зазвичай починають з used to, а продовжують через would.",
    ),
    ex(
      [
        "We used to release once a month. Our team lead would copy the files by hand, and we'd all watch the logs.",
        "Раніше ми релізили раз на місяць. Тімлід копіював файли вручну, а ми всі стежили за логами.",
      ],
      [
        "Every Friday we would stay late to fix what had broken during the week.",
        "Щоп'ятниці ми засиджувалися допізна, щоб полагодити те, що зламалося за тиждень.",
      ],
    ),
    table(
      ["Що описуємо", "used to", "would", "Past Simple"],
      [
        [
          "повторювана дія в минулому",
          "✓ We **used to test** by hand.",
          "✓ We **would test** by hand.",
          "✓ We **tested** by hand.",
        ],
        [
          "стан у минулому (be, have, live, know, like, believe, own)",
          "✓ The office **used to be** in the center.",
          "✗ ~~The office would be in the center.~~",
          "✓ The office **was** in the center.",
        ],
        ["одна подія", "✗", "✗", "✓ We **moved** to the cloud in 2021."],
        [
          "скільки разів або як довго",
          "✗ ~~I used to work there for three years.~~",
          "✗",
          "✓ I **worked** there for three years.",
        ],
      ],
    ),
    warn(
      "Would не вживають зі станами: ~~I would have long hair~~, ~~We would live in Kharkiv~~, ~~I would be afraid of code reviews~~ → I **used to have** long hair. We **used to live** in Kharkiv. I **used to be** afraid of code reviews.",
    ),
    tip(
      "Заперечне **wouldn't** про минуле найчастіше означає не «зазвичай не робив», а «відмовлявся, ніяк не хотів»: The build **wouldn't** start. He **wouldn't** listen. Для «раніше не робив» бери **didn't use to** або **never used to**.",
    ),
    h("Be used to і get used to: звичка як стан"),
    p(
      "Це зовсім інша конструкція, хоч і схожа на вигляд. Тут **used** — прикметник «звиклий», а **to** — прийменник, тому після нього стоїть **іменник або -ing**, а не базова форма.",
    ),
    table(
      ["Конструкція", "Значення", "Далі", "Приклад"],
      [
        ["**used to**", "раніше робив (тепер ні)", "базова форма", "I **used to work** at night."],
        [
          "**be used to**",
          "я звик, це для мене нормально",
          "іменник / -ing",
          "I**'m used to working** at night.",
        ],
        [
          "**get used to**",
          "звикаю, звикнув (процес)",
          "іменник / -ing",
          "I**'m getting used to working** at night.",
        ],
      ],
    ),
    p(
      "Be і get тут змінюються за всіма часами: I **was** used to it. You**'ll get** used to it. I**'ve got** used to it. I **can't get** used to it. It took me a month **to get** used to it. She **isn't** used to being interrupted.",
    ),
    warn(
      "Типові помилки: ~~I'm used to work remotely~~ → I'm used to work**ing** remotely. ~~I used to working~~ → I**'m** used to working. ~~I didn't used to~~ → I didn't **use** to. ~~I use to get up early~~ (про теперішнє) → I **usually** get up early: теперішньої форми use to не існує. ~~I got used to the noise for a week~~ → It **took me a week** to get used to the noise.",
    ),
    tip(
      "Корисні сусіди: **no longer** / **not… any more** (We no longer deploy by hand), **still** (He still prints every email) і **in those days** / **at the time** як рамка для would.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "Before we had a pipeline, we ___ every release by hand on Friday evenings.",
      ["were used to deploy", "would deploy", "use to deploy"],
      1,
      "Повторювана дія в минулому з чіткою рамкою (before we had a pipeline) → would deploy.",
      {
        "0": "Після be used to потрібна -ing форма, і значення інше: «були звиклі».",
        "2": "У твердженні форма — used to, з -d.",
      },
    ),
    choice(
      "e2",
      "Our office ___ be on the fifth floor, right above a bakery.",
      ["would", "used to", "was used to"],
      1,
      "Be — це стан, а не дія. Зі станами тільки used to, не would.",
    ),
    choice(
      "e3",
      "I've worked remotely for six years, so I'm used to ___ my own day.",
      ["plan", "planning", "planned"],
      1,
      "Be used to + -ing: to тут прийменник.",
    ),
    choice(
      "e4",
      "It took me a few months to ___ speaking English in every meeting.",
      ["used to", "be used to", "get used to"],
      2,
      "Процес звикання → get used to. It takes time to get used to something.",
    ),
    choice(
      "e5",
      "I ___ at that agency for three years before I moved into product development.",
      ["used to work", "would work", "worked"],
      2,
      "Коли сказано, як довго це тривало (for three years), — тільки Past Simple.",
    ),
    gap(
      "e6",
      "Did you ___ to write tests in your first job, or did nobody bother? (use / used)",
      ["use"],
      "Після did — базова форма: Did you use to…?",
      [m("Минулий час уже показує did, тому use без -d.", "used")],
    ),
    gap(
      "e7",
      "She has just moved from a tiny startup, so she isn't used to ___ for approval. (wait)",
      ["waiting"],
      "Be used to + -ing: isn't used to waiting.",
      [
        m("Після be used to — -ing, а не базова форма: to тут прийменник.", "wait", "to wait"),
        m("Потрібна -ing форма: waiting.", "waited", "waits"),
      ],
      "wait",
    ),
    gap(
      "e8",
      "When I was a junior, I ___ to be terrified of code reviews. (use)",
      ["used"],
      "Стан у минулому, якого вже немає → used to be.",
      [
        m("У твердженні — used to, з -d.", "use"),
        m(
          "Was used to означає «був звиклий» і вимагає -ing. Тут «раніше боявся» → used to be.",
          "was used",
        ),
        m("Would не вживають зі станами (be terrified).", "would"),
      ],
      "use",
    ),
    build(
      "e9",
      "Раніше мені не подобалося писати документацію.",
      "I did not use to like writing documentation",
      ["would", "liking"],
      "Заперечення: did not use to + базова форма. Like — стан, тому would не підходить.",
    ),
    build(
      "e10",
      "Ти звикнеш до нового редактора за тиждень.",
      "You will get used to the new editor in a week",
      ["use", "did"],
      "Звикнеш (процес у майбутньому) → will get used to + іменник.",
      ["In a week you will get used to the new editor"],
    ),
    translate(
      "e11",
      "Раніше ми тестували все вручну.",
      [
        "We used to test everything manually",
        "We used to test everything by hand",
        "We used to manually test everything",
        "We would test everything manually",
        "We would test everything by hand",
        "Previously we tested everything manually",
        "Previously we tested everything by hand",
        "In the past we tested everything manually",
        "In the past we tested everything by hand",
        "In the past we used to test everything manually",
        "In the past we used to test everything by hand",
        "Before we used to test everything manually",
        "Before we used to test everything by hand",
        "We tested everything manually before",
        "We tested everything by hand before",
      ],
      "«Раніше робили (а тепер ні)» → used to + базова форма.",
      [
        m(
          "У твердженні — used to, з -d. Теперішньої форми use to не існує.",
          "We use to test everything manually",
          "We use to test everything by hand",
        ),
        m(
          "Were used to означає «були звиклі» і вимагає -ing. «Раніше робили» → used to test.",
          "We were used to test everything manually",
          "We were used to test everything by hand",
        ),
        m(
          "Після used to (минула звичка) — базова форма: used to test.",
          "We used to testing everything manually",
          "We used to testing everything by hand",
          "We used to tested everything manually",
        ),
      ],
    ),
    translate(
      "e12",
      "Я звик працювати вночі.",
      [
        "I am used to working at night",
        "I am used to working nights",
        "I am used to working at nights",
        "I have got used to working at night",
        "I have gotten used to working at night",
        "I have got used to working nights",
        "I got used to working at night",
        "I got used to working nights",
        "I am accustomed to working at night",
        "I have become used to working at night",
      ],
      "«Я звик» (стан зараз) → be used to + -ing.",
      [
        m(
          "Після be / get used to — -ing: used to working.",
          "I am used to work at night",
          "I got used to work at night",
          "I have got used to work at night",
        ),
        m(
          "I used to work at night означає «раніше я працював уночі (а тепер ні)». «Звик» → I am used to working.",
          "I used to work at night",
          "I used to work nights",
        ),
        m("Бракує be: I am used to working.", "I used to working at night"),
      ],
    ),
    dictation(
      "e13",
      "We used to release once a month, and everyone would stay late, but I'm slowly getting used to shipping every day.",
      "Три конструкції в одному реченні: used to release, would stay, getting used to shipping.",
    ),
    write(
      "e14",
      "Розкажи, як змінилася твоя робота за останні роки (8–9 речень). Опиши, як було раніше: два речення з used to (одне — про стан), два з would (повторювані дії), одне заперечення з didn't use to. Потім — до чого ти вже звик (be used to + -ing) і до чого досі звикаєш або не можеш звикнути (get used to).",
      80,
      "When I started working as a developer, things used to be very different. We used to work in a small office near the station, and there was no remote work at all. Every morning the whole team would meet in the kitchen, and our manager would write the tasks on a whiteboard. We didn't use to write any tests, so every release was stressful. Now I work from home, and I'm used to planning my own day. I've also got used to discussing everything in writing. However, I still can't get used to having five video calls in a row. I'm not sure I ever will.",
      "Used to — звички й стани; would — тільки повторювані дії; be / get used to + -ing — звикання.",
    ),
  ],
  cards: [
    c05(
      "in-those-days",
      "in those days",
      "у ті часи, тоді",
      "In those days we had no code review at all.",
      "У ті часи в нас узагалі не було код-рев'ю.",
      "Зручна рамка для розповіді з would.",
    ),
    c05(
      "by-hand",
      "by hand",
      "вручну, руками",
      "We had to copy every file by hand.",
      "Нам доводилося копіювати кожен файл вручну.",
    ),
    c05(
      "tedious",
      "tedious",
      "нудний, марудний",
      "Updating the translations is a tedious job.",
      "Оновлювати переклади — марудна робота.",
      undefined,
      "ˈtiːdiəs",
    ),
    c05(
      "error-prone",
      "error-prone",
      "схильний до помилок, ненадійний",
      "Manual deployment is slow and error-prone.",
      "Ручний деплой повільний і часто призводить до помилок.",
      "Prone to + іменник: prone to errors.",
    ),
    c05(
      "settle-into",
      "settle into",
      "освоїтися в, втягнутися в",
      "It takes a few weeks to settle into a new team.",
      "Потрібно кілька тижнів, щоб освоїтися в новій команді.",
      "Settle into a job / a routine / a new flat.",
    ),
    c05(
      "adjust-to",
      "adjust to",
      "пристосуватися до",
      "It was hard to adjust to working from home.",
      "Було важко пристосуватися до роботи з дому.",
      "Як і get used to: + іменник або -ing.",
    ),
    c05(
      "second-nature",
      "second nature",
      "друга натура, те, що робиш не замислюючись",
      "After a year, writing tests becomes second nature.",
      "За рік писати тести стає звичкою, про яку не замислюєшся.",
    ),
    c05(
      "streamline",
      "streamline",
      "спростити, оптимізувати (процес)",
      "We want to streamline the review process.",
      "Ми хочемо спростити процес рев'ю.",
    ),
    c05(
      "time-consuming",
      "time-consuming",
      "такий, що забирає багато часу",
      "Manual testing is far too time-consuming.",
      "Ручне тестування забирає аж надто багато часу.",
    ),
    c05(
      "do-away-with",
      "do away with",
      "позбутися, скасувати",
      "We decided to do away with the weekly status report.",
      "Ми вирішили скасувати щотижневий звіт про статус.",
      "Розмовний відповідник abolish / get rid of.",
    ),
  ],
  reading: {
    title: "How we used to ship",
    text: "When I joined the company eight years ago, there was no pipeline at all. We used to release once a month, always on a Thursday night, because the site was quietest then. Our team lead would copy the files to the server by hand, and the rest of us would sit next to him and watch the logs. If something broke, he would restore last month's backup, and we would all go home at two in the morning.\n\nIt sounds awful now, but at the time nobody complained. We were used to it, and we honestly believed that releases were supposed to be painful. I used to think that automation was something only huge companies could afford.\n\nThen a new engineer, Halyna, joined us. She wasn't used to working like that, and she said so on her first day. Within three months she had built a simple pipeline. At first the older developers didn't trust it. They would run the script and then check every file manually anyway. It took them almost a year to get used to pressing one button and walking away.\n\nToday we deploy about ten times a day, and I'm so used to it that I hardly notice. Still, on Thursday evenings I sometimes catch myself looking at the logs.",
    glossary: [
      { en: "restore a backup", uk: "відновити резервну копію" },
      { en: "afford", uk: "дозволити собі" },
      { en: "catch myself looking", uk: "ловлю себе на тому, що дивлюся" },
    ],
    questions: [
      q(
        "r1",
        "Why did the team release on Thursday nights?",
        [
          "Because the team lead was only free then.",
          "Because the site had the fewest visitors then.",
          "Because the backup was made on Thursdays.",
        ],
        1,
        "Always on a Thursday night, because the site was quietest then.",
      ),
      q(
        "r2",
        "How did the older developers react to the pipeline at first?",
        [
          "They refused to use it.",
          "They used it but checked the files by hand as well.",
          "They got used to it within three months.",
        ],
        1,
        "They would run the script and then check every file manually anyway.",
      ),
      q(
        "r3",
        "What does the author say about deploying today?",
        [
          "It has become so normal that he hardly notices it.",
          "He still finds it painful.",
          "It only happens on Thursday evenings.",
        ],
        0,
        "I'm so used to it that I hardly notice.",
      ),
    ],
  },
  speaking: {
    topic: "Як було раніше і до чого я звик",
    prompt: tutorPrompt({
      level: "b2",
      topic: "how work and everyday life used to be different, and what I have had to get used to",
      focus:
        "used to + infinitive for past habits and states; would + infinitive for repeated past actions only (never states); be used to / get used to + noun or -ing; Past Simple for single events and for 'how long'",
      steps: [
        "Ask me how my team worked when I started my career: tools, releases, meetings, the office. Encourage me to tell it as a story: 'used to' to set the scene, then 'would' for the repeated actions.",
        "Then ask what was hard to get used to when things changed (remote work, a new tool, working in English), how long it took, and what I still can't get used to.",
        "Finally say six short sentences, ONE at a time, some correct and some wrong (for example 'I would have a slow laptop', 'I'm used to work late', 'I didn't use to like meetings'), and ask me to say whether each is correct and fix the wrong ones.",
      ],
      watch:
        "'would' with states ('I would live', 'I would be shy'), a base form after 'be / get used to' ('I'm used to work'), 'I used to working', 'use to' for present habits ('I use to get up early'), 'didn't used to', and 'used to' with a stated duration ('I used to work there for two years')",
      start:
        "Let's go back in time. Think about your very first job as a developer. What did a normal working day use to look like?",
    }),
    phrases: [
      {
        en: "We used to do all of this by hand.",
        uk: "Раніше ми все це робили вручну.",
      },
      {
        en: "Every Friday we would stay late to fix things.",
        uk: "Щоп'ятниці ми засиджувалися допізна, щоб усе полагодити.",
      },
      {
        en: "I'm used to working with tight deadlines.",
        uk: "Я звик працювати зі стислими дедлайнами.",
      },
      {
        en: "It took me a while to get used to it.",
        uk: "Мені знадобився якийсь час, щоб до цього звикнути.",
      },
      {
        en: "I still can't get used to being on camera all day.",
        uk: "Я досі не можу звикнути цілий день бути в кадрі.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2-grammar/past-habits-used-to-would-past-simple",
      "Past habits: used to, would and the past simple",
      "граматика",
      "Саме тема уроку: коли можна would, а коли тільки used to або Past Simple.",
    ),
    bc(
      "grammar/b1-b2-grammar/different-uses-of-used-to",
      "Different uses of 'used to'",
      "граматика",
      "Used to, be used to і get used to поруч — із вправами на розрізнення.",
    ),
  ],
};

const c06 = cardsFor("b2-06");
const b2_06: Lesson = {
  id: "b2-06",
  level: "b2",
  title: "Who broke the build?",
  goal: "Можу точно й ввічливо уточнювати на мітингу: запитати, хто що зробив, поставити непряме запитання, запропонувати щось через Why don't we… і правильно відповісти на заперечне запитання.",
  minutes: 30,
  grammar:
    "Запитання до підмета й до додатка; непрямі запитання; заперечні запитання; прийменник у кінці запитання",
  vocabulary: "Уточнення на мітингу",
  theory: [
    h("Запитання до підмета: без do"),
    p(
      "Якщо питальне слово (**who, what, which, whose, how many**) замінює **підмет**, допоміжне do / does / did **не потрібне**, а порядок слів — як у звичайному твердженні. Якщо воно замінює **додаток** — усе як завжди: допоміжне дієслово перед підметом.",
    ),
    table(
      ["Твердження", "Запитання до підмета", "Запитання до додатка"],
      [
        [
          "**Ivan** broke **the build**.",
          "**Who broke** the build? — Ivan.",
          "**What did** Ivan **break**? — The build.",
        ],
        [
          "**Olha** asked **the client**.",
          "**Who asked** the client? — Olha.",
          "**Who did** Olha **ask**? — The client.",
        ],
        [
          "**The cache** causes **this error**.",
          "**What causes** this error?",
          "**What does** the cache **cause**?",
        ],
        [
          "**Two teams** use **this API**.",
          "**How many teams use** this API?",
          "**Which API do** two teams **use**?",
        ],
      ],
    ),
    p(
      "Після who і what у ролі підмета дієслово стоїть в **однині**, навіть якщо у відповіді очікуємо кількох людей: Who **knows** the password? Who **has** access? What **happens** next? У запереченні допоміжне дієслово повертається: Who **didn't** submit the report?",
    ),
    warn(
      "~~Who did break the build?~~ ~~Who does know the answer?~~ ~~What did happen?~~ → Who **broke** the build? Who **knows** the answer? What **happened**? Перевірка: якщо у відповіді це слово стане підметом (**Ivan** broke it), do не потрібне.",
    ),
    h("Прийменник — у кінці"),
    p(
      "Українською прийменник стоїть перед питальним словом: «**На** кого ти чекаєш?» Англійською в живій мові він залишається **після дієслова**, тобто в кінці запитання. Варіант To whom…? звучить дуже офіційно.",
    ),
    ex(
      ["Who are you waiting for?", "На кого ти чекаєш?"],
      ["What does it depend on?", "Від чого це залежить?"],
      ["Which branch are you working on?", "Над якою гілкою ти працюєш?"],
      ["Who did you send it to?", "Кому ти це надіслав?"],
      ["What is this flag for?", "Для чого цей прапорець?"],
      ["What is the new manager like?", "Який він, новий менеджер?"],
    ),
    p(
      "Короткі перепитування будують так само: “I'm going to the conference.” “**Who with?**” “We need a new server.” “**What for?**”",
    ),
    h("Непрямі запитання: порядок слів як у твердженні"),
    p(
      "Пряме запитання до малознайомої людини чи до керівника може звучати різко. Його пом'якшують вступом: **Could you tell me…, Do you know…, Do you happen to know…, I was wondering…, I'd like to know…, Do you have any idea…** Після вступу йде **не запитання, а твердження**: підмет перед дієсловом, без do / does / did.",
    ),
    table(
      ["Пряме", "Непряме"],
      [
        ["Where **is the config**?", "Could you tell me where **the config is**?"],
        ["When **does the sprint end**?", "Do you know when **the sprint ends**?"],
        ["Why **did they change** it?", "Do you have any idea why **they changed** it?"],
        ["**Is the API** stable?", "Do you know **if / whether the API is** stable?"],
        ["**Can you** review it?", "I was wondering **if you could** review it."],
        [
          "**Who owns** this service?",
          "Do you know **who owns** this service? (підмет — без змін)",
        ],
      ],
    ),
    p(
      "Запитання без питального слова приєднують через **if** або **whether**. Знак питання ставлять лише тоді, коли сам вступ є запитанням: Do you know where he is**?** — але: I was wondering where he is**.**",
    ),
    warn(
      "Найчастіша помилка — зберегти порядок прямого запитання: ~~Could you tell me where is the config?~~ ~~Do you know what does it mean?~~ ~~I wonder why did they change it.~~ → where **the config is**, what **it means**, why **they changed** it.",
    ),
    h("Заперечні запитання"),
    table(
      ["Форма", "Що означає", "Приклад"],
      [
        [
          "Didn't you…? Haven't you…?",
          "подив або перевірка: я думав, що так",
          "**Didn't you test** it? — Хіба ти це не тестував?",
        ],
        [
          "Isn't it…? Don't you think…?",
          "чекаю, що зі мною погодяться",
          "**Isn't it** easier to roll back? — Хіба не простіше відкотити?",
        ],
        [
          "Why don't we / you…?",
          "пропозиція чи порада, а не запитання про причину",
          "**Why don't we** ask the client? — Може, запитаймо клієнта?",
        ],
        [
          "Why didn't you…?",
          "справжнє запитання про причину; легко звучить як докір",
          "**Why didn't you** tell me? — Чому ти мені не сказав?",
        ],
      ],
    ),
    warn(
      "Відповідь на заперечне запитання залежить від **факту**, а не від форми запитання. “Didn't you test it?” — **Yes, I did.** (тестував) / **No, I didn't.** (не тестував). Українське «Так, не тестував» англійською неможливе: ~~Yes, I didn't~~.",
    ),
    tip(
      "На мітингу Didn't you…? і Why didn't you…? легко сприймаються як звинувачення. Нейтральніше — непряме запитання: Do you know **if it was tested**? Could you tell me **why it wasn't tested**?",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "“The build is red again.” “Who ___ it this time?”",
      ["did broke", "broke", "did broken"],
      1,
      "Who — підмет, тому без did: Who broke it?",
    ),
    choice(
      "e2",
      "Could you tell me where ___?",
      ["is the staging config", "the staging config is", "does the staging config is"],
      1,
      "Непряме запитання: порядок слів як у твердженні — підмет, потім дієслово.",
    ),
    choice(
      "e3",
      "“Who ___ about the delay?” “Only the project manager. I'll tell the client tomorrow.”",
      ["told", "did you tell", "you told"],
      1,
      "Питаємо про додаток (кому ти сказав) → did + підмет + базова форма.",
      {
        "0": "Who told…? питало б про підмет: хто сказав. Але відповідь називає того, кому сказали.",
      },
    ),
    choice(
      "e4",
      "“Didn't you run the tests before pushing?” “___ I ran the whole suite twice.”",
      ["No, I didn't.", "Yes, I did.", "Yes, I didn't."],
      1,
      "Відповідаємо за фактом: тести запускав → Yes, I did.",
    ),
    choice(
      "e5",
      "I was wondering ___ you could have a look at my pull request today.",
      ["do", "if", "that"],
      1,
      "Непряме запитання без питального слова приєднується через if або whether.",
    ),
    gap(
      "e6",
      "Who ___ access to the production database? — Only Ira and Stas. (have, Present Simple)",
      ["has"],
      "Who у ролі підмета: без does, дієслово в однині → has.",
      [
        m("Після who-підмета дієслово в однині: has.", "have"),
        m("У запитанні до підмета do / does не потрібне: Who has…?", "does have", "do have"),
      ],
      "have",
    ),
    gap(
      "e7",
      "What does the final price depend ___?",
      ["on"],
      "Depend on; прийменник залишається в кінці запитання.",
      [m("Українське «залежати від» — англійською depend on.", "from", "of")],
    ),
    gap(
      "e8",
      "Do you know what time the stand-up ___ tomorrow? (start)",
      ["starts", "is starting", "will start", "is going to start"],
      "У непрямому запитанні порядок як у твердженні: the stand-up starts.",
      [
        m("У непрямому запитанні does не потрібне: the stand-up starts.", "does start"),
        m("The stand-up — третя особа однини: starts.", "start"),
      ],
      "start",
    ),
    gap(
      "e9",
      "This call is dragging on. Why ___ we continue the discussion in the thread? (пропозиція)",
      ["don't"],
      "Why don't we…? — це пропозиція: «Може, продовжимо в треді?»",
      [
        m("Пропозиція будується через заперечення: Why don't we…?", "do", "not", "will"),
        m("Про зараз і майбутнє — don't. Why didn't we…? — це вже жаль про минуле.", "didn't"),
      ],
    ),
    build(
      "e10",
      "Про що ти хотів мене запитати?",
      "What did you want to ask me about",
      ["wanted", "of"],
      "Прийменник about залишається в кінці; після did — базова форма want.",
      ["About what did you want to ask me", "What did you want to ask me"],
    ),
    translate(
      "e11",
      "Хто затвердив цей дизайн?",
      [
        "Who approved this design",
        "Who has approved this design",
        "Who signed off on this design",
        "Who has signed off on this design",
        "Who signed this design off",
      ],
      "Who — підмет, тому без did: Who approved…?",
      [
        m(
          "У запитанні до підмета did не потрібне: Who approved…?",
          "Who did approve this design",
          "Who did approved this design",
          "Who did sign off on this design",
        ),
        m("Минулий час: approved.", "Who approve this design", "Who approves this design"),
      ],
    ),
    translate(
      "e12",
      "Ти знаєш, чому вони змінили дедлайн?",
      [
        "Do you know why they changed the deadline",
        "Do you know why they have changed the deadline",
        "Do you know why they moved the deadline",
        "Do you know why they have moved the deadline",
        "Do you happen to know why they changed the deadline",
        "Do you have any idea why they changed the deadline",
        "Any idea why they changed the deadline",
      ],
      "Непряме запитання: після why — порядок слів як у твердженні, без did.",
      [
        m(
          "У непрямому запитанні немає did і немає інверсії: why they changed.",
          "Do you know why did they change the deadline",
          "Do you know why did they changed the deadline",
          "Do you know why they did change the deadline",
          "Do you know why have they changed the deadline",
        ),
        m(
          "Вступ теж є запитанням: Do you know…?",
          "You know why they changed the deadline",
          "Are you know why they changed the deadline",
        ),
      ],
    ),
    dictation(
      "e13",
      "Could you remind me who I should talk to about access, and whether I need to fill in a form?",
      "Два непрямі запитання (who I should talk to, whether I need) і прийменник to після дієслова.",
    ),
    write(
      "e14",
      "Після мітингу в тебе залишилися запитання. Напиши повідомлення тімлідові (8–9 речень): одне запитання до підмета (Who… / What… без do), одне до додатка, щонайменше три непрямі запитання (Could you tell me…, Do you know if…, I was wondering…), одне запитання з прийменником у кінці й одну пропозицію через Why don't we…",
      80,
      "Hi Petro, thanks for the meeting. I have a few questions, because some things are still unclear to me. First, who owns the payment module now that Oleh has left? Could you tell me where the latest documentation is? I was also wondering whether the deadline includes testing or only development. Do you know if the client has approved the new design? Who did you discuss the estimate with, and what does the final date depend on? Finally, who decides which tasks go into the first release? Why don't we have a short call tomorrow morning to go through all of this? It shouldn't take more than fifteen minutes.",
      "Who owns…? / Who decides…? — без do. Після Could you tell me / I was wondering / Do you know — порядок слів як у твердженні.",
    ),
  ],
  cards: [
    c06(
      "be-responsible-for",
      "be responsible for",
      "відповідати за",
      "Each team should be responsible for its own services.",
      "Кожна команда має відповідати за власні сервіси.",
      "Who is responsible for…? — запитання до підмета, без do.",
    ),
    c06(
      "give-the-go-ahead",
      "give the go-ahead",
      "дати «добро», дозволити почати",
      "The client has to give the go-ahead before we start.",
      "Клієнт має дати «добро», перш ніж ми почнемо.",
      "Who gave the go-ahead? — запитання до підмета, без did.",
    ),
    c06(
      "elaborate-on",
      "elaborate on",
      "розповісти докладніше про",
      "Could you elaborate on the second point?",
      "Чи не могли б ви докладніше розповісти про другий пункт?",
      "Ввічливе прохання пояснити детальніше.",
      "ɪˈlæbəreɪt",
    ),
    c06(
      "follow-up-on",
      "follow up on",
      "повернутися до (питання), простежити за",
      "I will follow up on this after the meeting.",
      "Я повернуся до цього питання після мітингу.",
    ),
    c06(
      "shed-light-on",
      "shed light on",
      "пролити світло на, прояснити",
      "Can anyone shed light on why the tests were skipped?",
      "Хтось може пояснити, чому тести пропустили?",
    ),
    c06(
      "happen-to-know",
      "happen to know",
      "випадково знати",
      "Do you happen to know who owns this repository?",
      "Ти часом не знаєш, хто відповідає за цей репозиторій?",
      "Дуже м'який вступ до непрямого запитання.",
    ),
    c06(
      "off-the-top-of-my-head",
      "off the top of my head",
      "з голови, не перевіряючи",
      "I can't tell you the exact number off the top of my head.",
      "Не можу назвати точну цифру з голови.",
    ),
    c06(
      "be-to-blame",
      "be to blame",
      "бути винним",
      "A single typo in the config may be to blame for the outage.",
      "У збої може бути винна одна-єдина одруківка в конфігу.",
      "Who is to blame? — «Хто винен?»",
    ),
    c06(
      "stem-from",
      "stem from",
      "випливати з, бути наслідком",
      "Most of these bugs seem to stem from one old module.",
      "Більшість цих багів, схоже, походить з одного старого модуля.",
      "What does the problem stem from? — прийменник у кінці.",
    ),
    c06(
      "be-aware-of",
      "be aware of",
      "знати про, усвідомлювати",
      "You should be aware of the risks before you agree.",
      "Тобі слід знати про ризики, перш ніж погоджуватися.",
      "Is there anything else I should be aware of?",
    ),
  ],
  reading: {
    title: "The newest person in the room",
    text: "Nadia had been on the team for three days when she joined her first planning meeting. Ten minutes in, she was lost. Everybody kept mentioning 'the Falcon migration', and nobody explained it.\n\nShe unmuted. 'Sorry to interrupt. Could you tell me what the Falcon migration is?'\n\n'It's the move to the new billing provider,' said Petro, the tech lead. 'Didn't anyone send you the overview?'\n\n'No, they didn't. Who wrote it?'\n\n'Oksana, I think. Oksana, who did you share it with?'\n\n'Only the backend team,' Oksana admitted. 'I'll send it round now.'\n\nNadia went on. 'I was also wondering who decides when the old provider is switched off. And what does the date depend on?'\n\nThere was a pause. 'Honestly, I have no idea who owns that decision,' said Petro. 'Does anybody know whether finance has agreed a date?'\n\nNobody did.\n\n'Why don't we invite someone from finance to Thursday's call?' Nadia suggested.\n\nAfter the meeting Petro messaged her: 'Thanks for asking. Three other people have told me they didn't understand it either. Isn't it strange that the newest person asks the most useful questions?'\n\nNadia smiled. What had she been so afraid of?",
    glossary: [
      { en: "unmute", uk: "увімкнути мікрофон" },
      { en: "send it round", uk: "розіслати всім" },
      { en: "switch off", uk: "вимкнути, відключити" },
    ],
    questions: [
      q(
        "r1",
        "Why was Nadia lost in the meeting?",
        [
          "She had missed the first ten minutes.",
          "People used a project name that nobody had explained to her.",
          "The meeting was about finance, not development.",
        ],
        1,
        "Everybody kept mentioning 'the Falcon migration', and nobody explained it.",
      ),
      q(
        "r2",
        "Who had received the overview before the meeting?",
        ["the whole team", "only the backend team", "nobody"],
        1,
        "'Who did you share it with?' — 'Only the backend team.'",
      ),
      q(
        "r3",
        "What did Nadia suggest?",
        [
          "Switching off the old provider on Thursday.",
          "Asking Oksana to rewrite the overview.",
          "Inviting someone from finance to the next call.",
        ],
        2,
        "'Why don't we invite someone from finance to Thursday's call?'",
      ),
    ],
  },
  speaking: {
    topic: "Уточнюю на мітингу: хто, що і чому",
    prompt: tutorPrompt({
      level: "b2",
      topic: "asking clarifying questions in a project meeting",
      focus:
        "subject questions without do (Who broke…? What caused…?) versus object questions (Who did you ask?); indirect questions with statement word order (Could you tell me where it is?); negative questions (Didn't you…? Why don't we…?); prepositions at the end of questions",
      steps: [
        "Role-play: you are a project manager who gives me a vague status update about a failed release, two or three sentences at a time. I must ask clarifying questions. Leave out who did what, so that I need subject and object questions.",
        "Then tell me to make my questions more polite, and give me six direct questions, ONE at a time (for example 'Where is the report?', 'Did the client approve it?'), which I must turn into indirect questions.",
        "Finally ask me five negative questions about my work (for example 'Don't you use TypeScript?', 'Haven't you finished the task yet?') and check that my Yes / No answers match the facts. Then ask me to make three suggestions with 'Why don't we…?'",
      ],
      watch:
        "'did' in subject questions ('Who did break it?'), question word order in indirect questions ('Could you tell me where is it?', 'Do you know what does it mean?'), a preposition moved to the front or dropped ('For what is it?', 'Who are you waiting?'), and 'Yes, I didn't' as an answer to a negative question",
      start:
        "Right, quick update: the release failed last night. Somebody changed something, and somebody else approved it. Any questions?",
    }),
    phrases: [
      { en: "Who signed off on this?", uk: "Хто це затвердив?" },
      {
        en: "Could you tell me who I should talk to about it?",
        uk: "Не підкажете, з ким мені про це поговорити?",
      },
      {
        en: "Do you happen to know if it has been tested?",
        uk: "Ви часом не знаєте, чи це тестували?",
      },
      { en: "What does that depend on?", uk: "Від чого це залежить?" },
      {
        en: "Why don't we take this offline?",
        uk: "Може, обговорімо це окремо, після мітингу?",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/reported-speech-questions",
      "Reported speech: questions",
      "граматика",
      "Той самий порядок слів, що й у непрямих запитаннях: if / whether і твердження замість інверсії.",
    ),
    bc(
      "listening/b2/business-interview",
      "A business interview",
      "аудіювання B2",
      "Слухай, як ведучий формулює запитання, і познач собі прямі та непрямі.",
    ),
  ],
};

export const b2Unit1b: Lesson[] = [b2_04, b2_05, b2_06];
