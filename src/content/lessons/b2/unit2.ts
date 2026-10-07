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

const c07 = cardsFor("b2-07");
const b2_07: Lesson = {
  id: "b2-07",
  level: "b2",
  title: "It must have been the cache",
  goal: "Можу міркувати вголос про причину того, що вже сталося: що напевно було, що могло бути і чого бути не могло.",
  minutes: 30,
  grammar:
    "Must have / may have / might have / could have / can't have + третя форма: припущення про минуле",
  vocabulary: "Пошук причини: баги, інциденти, розслідування",
  theory: [
    h("Здогад зараз — про подію в минулому"),
    p(
      "Модальні дієслова **must, might, may, could, can't** показують, наскільки ти впевнений. Якщо припущення стосується **теперішнього**, після них стоїть перша форма: It **must be** the cache. Якщо **минулого** — **have + третя форма**: It **must have been** the cache. Сам здогад ти робиш зараз, а подія вже відбулася.",
    ),
    table(
      ["Наскільки впевнений", "Форма", "Приклад"],
      [
        [
          "майже певен, що **так**",
          "must have + V3",
          "Someone **must have changed** the config. — Напевно, хтось змінив конфіг.",
        ],
        [
          "можливо, **так**",
          "might / may / could have + V3",
          "The token **might have expired**. — Можливо, термін дії токена минув.",
        ],
        [
          "можливо, **ні**",
          "might not / may not have + V3",
          "He **might not have seen** the message. — Можливо, він не бачив повідомлення.",
        ],
        [
          "майже певен, що **ні**",
          "can't / couldn't have + V3",
          "It **can't have been** the release. — Це не міг бути реліз.",
        ],
      ],
    ),
    p(
      "**Have** тут не змінюється ніколи: ні has, ні had. He **must have** forgotten — не ~~must has~~ і не ~~must had~~. У мовленні have стискається до **'ve** /əv/: must've, might've, could've. Звучить як «of», але писати ~~must of~~ — помилка.",
    ),
    h("Must have ↔ can't have"),
    p(
      "Протилежність до **must have** («напевно так») — це **can't have** або **couldn't have** («напевно ні»), а не mustn't have. У значенні здогаду ~~mustn't have~~ у стандартній британській англійській не вживають.",
    ),
    ex(
      [
        "She must have left early: her laptop is gone.",
        "Напевно, вона пішла раніше: її ноутбука немає.",
      ],
      [
        "She can't have left: her coat is still here.",
        "Не може бути, щоб вона пішла: її пальто досі тут.",
      ],
    ),
    warn(
      "**Might not have** і **couldn't have** — це різні речі. He **might not have** received the email — можливо, не отримав (а може, й отримав). He **couldn't have** received it — не міг отримати, це неможливо. У значенні «можливо, ні» вживай тільки might not / may not.",
    ),
    h("Тривала дія і пасив"),
    table(
      ["Що треба сказати", "Форма", "Приклад"],
      [
        [
          "дія тривала в той момент",
          "modal + have been + -ing",
          "The script **must have been running** all night.",
        ],
        [
          "з об'єктом щось зробили",
          "modal + have been + V3",
          "The file **might have been deleted** by mistake.",
        ],
      ],
    ),
    h("Здогад чи обов'язок?"),
    p(
      "Must у теперішньому має два значення, а в минулому вони розходяться. **Must have + V3** — тільки здогад. Обов'язок у минулому — це **had to**.",
    ),
    ex(
      ["He must have restarted the server.", "Напевно, він перезапустив сервер. (я здогадуюся)"],
      [
        "He had to restart the server.",
        "Йому довелося перезапустити сервер. (я знаю, що так було)",
      ],
    ),
    h("Запитання і короткі відповіді"),
    p(
      "Запитують зазвичай через **could**: **Could** it **have been** a network issue? Запитання з must have чи might have звучать неприродно. У короткій відповіді have залишається: — Did she see it? — She **might have**. / She **can't have**.",
    ),
    h("Як це звучить українською"),
    p(
      "Українська передає впевненість словами «напевно», «мабуть», «можливо», «навряд чи», «не може бути, щоб». Англійською можна сказати й probably або maybe, але в розмові про причини модальні конструкції звучать природніше: «Мабуть, він забув» → He **must have forgotten**. «Можливо, кеш не оновився» → The cache **might not have been updated**. «Не може бути, щоб вона це бачила» → She **can't have seen** it.",
    ),
    warn(
      "Типові помилки: ~~It must had been the cache~~ → must **have** been. ~~He might have forgot~~ → might have **forgotten** (третя форма). ~~She must to have seen it~~ → must have seen (без to). ~~Someone must changed it~~ → must **have** changed. ~~It mustn't have been the release~~ → **can't** have been.",
    ),
    tip(
      "Розслідування інциденту зручно вести за трьома кроками: що **can't have** happened (відкидаємо), що **might have** happened (гіпотези), що **must have** happened (висновок). The deploy can't have caused it. The disk might have filled up. So the job must have crashed.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "The page showed old prices all morning, and everything was fine once I cleared the cache. It ___ the cache.",
      ["must have been", "can't have been", "must had been"],
      0,
      "Є переконливий доказ → майже певен, що так: must have been. Have після модального не змінюється.",
    ),
    choice(
      "e2",
      "Olena ___ the config: she has been on holiday since Monday without her laptop.",
      ["must have changed", "can't have changed", "should change"],
      1,
      "Факти показують, що це неможливо → can't have + третя форма.",
    ),
    choice(
      "e3",
      "I'm not sure why the build failed. It ___ a network problem, or perhaps someone pushed a broken commit.",
      ["must have been", "can't have been", "might have been"],
      2,
      "Мовець вагається між двома версіями → лише можливість: might have been.",
    ),
    choice(
      "e4",
      "The server was down on Friday, so we ___ the release until Monday.",
      ["must have postponed", "had to postpone", "might have postponed"],
      1,
      "Ми знаємо, що зробили, — це не здогад, а вимушена дія в минулому → had to.",
      { "0": "Must have postponed — це здогад («напевно, відклали»), а тут мовець знає напевно." },
    ),
    choice(
      "e5",
      "He hasn't replied. He ___ my message — or perhaps he saw it and simply forgot.",
      ["can't have seen", "might not have seen", "didn't have to see"],
      1,
      "«Можливо, не бачив, а можливо, й бачив» → might not have seen. Can't have означало б «точно не бачив».",
    ),
    gap(
      "e6",
      "The logs are empty. Someone must ___ them last night. (delete)",
      ["have deleted"],
      "Здогад про минуле: must + have + третя форма.",
      [
        m("Після модального дієслова — тільки have, не had.", "had deleted"),
        m("Бракує have: must have deleted.", "deleted", "delete"),
        m("Після have — третя форма: deleted.", "have delete"),
        m("Пишемо have (скорочено 've), а не of.", "of deleted"),
      ],
      "delete",
    ),
    gap(
      "e7",
      "All the tests passed on a clean machine, so the bug ___ have been in my code. (я майже певен, що ні)",
      ["can't", "couldn't"],
      "Майже певен, що ні → can't have / couldn't have.",
      [
        m(
          "У значенні здогаду протилежність до must have — can't have, а не mustn't have.",
          "mustn't",
        ),
        m("Might not — це «можливо, ні», а тут мовець майже певен.", "might not", "may not"),
      ],
    ),
    gap(
      "e8",
      "The laptop is hot and the battery is dead. The script must have been ___ all night. (run)",
      ["running"],
      "Тривала дія в минулому: must have been + -ing.",
      [m("Після have been для тривалої дії потрібна -ing форма: running.", "run", "ran")],
      "run",
    ),
    gap(
      "e9",
      "The file isn't in the repository any more. It must have ___ deleted by mistake.",
      ["been"],
      "Пасив: must have been + третя форма (файл видалили).",
      [
        m("Після have — третя форма дієслова be: been.", "be", "being"),
        m("Після модального дієслова стоїть have been, а не was.", "was"),
      ],
    ),
    build(
      "e10",
      "Можливо, він забув оновити залежності.",
      "He might have forgotten to update the dependencies",
      ["forget", "of"],
      "Можливість у минулому: might + have + третя форма (forgotten).",
    ),
    translate(
      "e11",
      "Напевно, хтось змінив пароль. (must)",
      [
        "Someone must have changed the password",
        "Somebody must have changed the password",
        "Someone has probably changed the password",
        "Somebody has probably changed the password",
        "Someone probably changed the password",
        "Somebody probably changed the password",
      ],
      "Упевнений здогад про минуле: must have + третя форма.",
      [
        m(
          "Бракує have: must have changed.",
          "Someone must changed the password",
          "Somebody must changed the password",
        ),
        m(
          "Після must — have, а не had.",
          "Someone must had changed the password",
          "Somebody must had changed the password",
        ),
        m(
          "Must change — це обов'язок («мусить змінити»), а не здогад про минуле.",
          "Someone must change the password",
          "Somebody must change the password",
        ),
      ],
    ),
    translate(
      "e12",
      "Можливо, вони не отримали мого листа. (might)",
      [
        "They might not have received my email",
        "They may not have received my email",
        "They might not have got my email",
        "They may not have got my email",
        "They might not have gotten my email",
        "They may not have gotten my email",
        "They might have not received my email",
        "They might not have received my letter",
        "They may not have received my letter",
        "They might not have got my letter",
        "They may not have got my letter",
        "They might not have received my message",
        "They may not have received my message",
      ],
      "«Можливо, ні» про минуле: might not / may not + have + третя форма.",
      [
        m(
          "Couldn't have означає «не могли, це неможливо». Для «можливо, ні» — might not have.",
          "They could not have received my email",
          "They could not have received my letter",
          "They can not have received my email",
        ),
        m(
          "Бракує have: might not have received.",
          "They might not received my email",
          "They may not received my email",
          "They might not received my letter",
        ),
        m(
          "Після модального дієслова — have, а не had.",
          "They might not had received my email",
          "They may not had received my email",
        ),
      ],
    ),
    dictation(
      "e13",
      "The deploy can't have caused it, because the errors started an hour earlier.",
      "Can't have caused — «не міг спричинити»: упевнене заперечення про минуле.",
    ),
    write(
      "e14",
      "Опиши реальний або вигаданий інцидент на проєкті (сайт упав, зникли дані, зламалася збірка) і поміркуй про причину: 7–9 речень. Використай щонайменше двічі must have, двічі might / may / could have і раз can't have; додай одну тривалу або пасивну форму (must have been running / might have been deleted).",
      80,
      "Yesterday evening our landing page suddenly started loading without any styles. At first glance it looked like a CDN problem, but it can't have been the CDN, because the images were loading fine. Someone might have changed the build settings, or the cache might have been cleared at the wrong moment. Then we noticed that the CSS file had a new name. The last deploy must have generated a different hash, and the HTML must have been cached with the old link. It could have been caught earlier, but nobody was watching the monitoring at the time. In all likelihood the script had been running with an outdated config for days.",
      "Що точно було — must have; що могло бути — might / may / could have; чого не могло бути — can't have. Після модального завжди have + третя форма.",
    ),
  ],
  cards: [
    c07(
      "culprit",
      "culprit",
      "винуватець, причина проблеми",
      "The culprit was a single missing comma.",
      "Винуватцем виявилася одна пропущена кома.",
      "Про людину або про річ: the main culprit.",
      "ˈkʌlprɪt",
    ),
    c07(
      "pinpoint",
      "pinpoint",
      "точно визначити",
      "We couldn't pinpoint the moment when the data was lost.",
      "Ми не змогли точно визначити момент, коли дані було втрачено.",
      "Pinpoint the cause / the source / the problem.",
    ),
    c07(
      "trace-back-to",
      "trace back to",
      "простежити до (джерела)",
      "Most outages trace back to a recent change.",
      "Більшість збоїв можна простежити до якоїсь нещодавньої зміни.",
      "Trace something back to its source.",
    ),
    c07(
      "stale",
      "stale",
      "застарілий, несвіжий (про дані, кеш)",
      "The page must have shown stale data from the cache.",
      "Напевно, сторінка показувала застарілі дані з кешу.",
      "Буквально — черствий: stale bread. В IT: stale cache, stale branch.",
      "steɪl",
    ),
    c07(
      "in-all-likelihood",
      "in all likelihood",
      "найімовірніше",
      "In all likelihood, the token expired during the night.",
      "Найімовірніше, термін дії токена минув уночі.",
    ),
    c07(
      "side-effect",
      "side effect",
      "побічний ефект",
      "The slowdown might be a side effect of the new logging.",
      "Сповільнення може бути побічним ефектом нового логування.",
    ),
    c07(
      "process-of-elimination",
      "process of elimination",
      "метод виключення",
      "We found the broken plugin by a process of elimination.",
      "Ми знайшли зламаний плагін методом виключення.",
    ),
    c07(
      "red-herring",
      "red herring",
      "хибний слід, відволікання від суті",
      "The slow database was a red herring: the real problem was in the browser.",
      "Повільна база даних була хибним слідом: справжня проблема була в браузері.",
      "Буквально — «червоний оселедець».",
      "ˌred ˈherɪŋ",
    ),
    c07(
      "coincidence",
      "coincidence",
      "збіг обставин",
      "It can't have been a coincidence: both servers failed at the same minute.",
      "Це не міг бути збіг: обидва сервери впали тієї самої хвилини.",
      "By coincidence — випадково.",
      "kəʊˈɪnsɪdəns",
    ),
    c07(
      "jump-to-conclusions",
      "jump to conclusions",
      "робити поспішні висновки",
      "Let's not jump to conclusions before we read the logs.",
      "Не робімо поспішних висновків, поки не прочитаємо логи.",
    ),
  ],
  reading: {
    title: "The mystery of the missing orders",
    text: "On Monday morning the support team reported that about forty orders had disappeared over the weekend. Customers had paid, but the orders weren't in the admin panel.\n\nIryna, the team lead, opened a call. 'It must have been Friday's release,' said Taras. 'We changed the checkout form.' Iryna shook her head. 'It can't have been the release. The first order went missing on Saturday night, more than a day later, and hundreds of orders came through fine in between.'\n\n'Could the payment service have been down?' asked Dmytro. 'It might have been,' Iryna said, 'but then the customers couldn't have paid, and they did. Something must have gone wrong after the payment.'\n\nThey traced the problem back to a background job that saves paid orders. Its logs stopped at 23:40 on Saturday. 'The job must have crashed,' said Taras, 'and nobody noticed, because the alert goes to an old mailbox. The disk may have filled up — or the database might have restarted.'\n\nIt turned out to be the disk: a debug log had been growing for weeks. Someone must have switched it on during testing and forgotten about it. The orders hadn't been lost, though. They were still waiting in the queue, and by lunchtime they had all been processed.",
    glossary: [
      { en: "go missing", uk: "зникнути, пропасти" },
      { en: "background job", uk: "фонове завдання" },
      { en: "queue", uk: "черга" },
    ],
    questions: [
      q(
        "r1",
        "Why does Iryna think the release can't have caused the problem?",
        [
          "Because the release didn't touch the checkout form.",
          "Because orders kept arriving normally for more than a day after it.",
          "Because the release was rolled back on Friday.",
        ],
        1,
        "The first order went missing on Saturday night, more than a day later, and hundreds of orders came through fine in between.",
      ),
      q(
        "r2",
        "Why did nobody notice that the job had crashed?",
        [
          "The alert was sent to a mailbox nobody reads.",
          "The logs were deleted.",
          "The payment service was down.",
        ],
        0,
        "Nobody noticed, because the alert goes to an old mailbox.",
      ),
      q(
        "r3",
        "What was the real cause of the incident?",
        [
          "The database restarted on Saturday night.",
          "A customer paid twice.",
          "A forgotten debug log filled up the disk.",
        ],
        2,
        "It turned out to be the disk: a debug log had been growing for weeks.",
      ),
    ],
  },
  speaking: {
    topic: "Шукаємо причину: що могло статися?",
    prompt: tutorPrompt({
      level: "b2",
      topic: "investigating an incident and speculating about what caused it",
      focus:
        "past modals of deduction: must have / might have / may have / could have / can't have + past participle, including continuous (must have been running) and passive (might have been deleted) forms",
      steps: [
        "Describe a small mystery at work in two sentences (for example: the site was down for ten minutes at night, or a file disappeared from the repository) and ask me what must have, might have and can't have happened. Give me one new clue after each answer.",
        "Then ask me about a real bug or incident I once investigated: what we first suspected, what we ruled out, and what the cause turned out to be.",
        "Finally give me five situations, ONE at a time (for example 'Your colleague didn't come to the stand-up'), and ask me for two deductions about each: one certain, one possible.",
      ],
      watch:
        "'must had' or 'must has' instead of 'must have', a past simple form instead of the past participle ('might have forgot', 'must have went'), a missing 'have' ('he must forgot'), 'mustn't have' instead of 'can't have' for a negative deduction, 'couldn't have' where 'might not have' is meant, and 'must have' where 'had to' (past obligation) is needed",
      start:
        "Here's a mystery for you: this morning our website was showing last week's prices, although nobody deployed anything. What do you think must have happened?",
    }),
    phrases: [
      { en: "It must have been the cache.", uk: "Напевно, це був кеш." },
      {
        en: "Someone might have changed the settings.",
        uk: "Можливо, хтось змінив налаштування.",
      },
      {
        en: "It can't have been the last deploy.",
        uk: "Це не міг бути останній деплой.",
      },
      {
        en: "Could it have been a network issue?",
        uk: "А чи не могла це бути проблема з мережею?",
      },
      {
        en: "The job must have been running for hours.",
        uk: "Напевно, завдання працювало годинами.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/modals-deductions-about-past",
      "Modals: deductions about the past",
      "граматика",
      "Пояснення must have / might have / can't have з вправами — рівно тема уроку.",
    ),
    bc(
      "reading/b2/why-bridges-collapse",
      "Why bridges collapse",
      "читання B2",
      "Текст про пошук причин аварій: зверни увагу, як автор говорить про причини й наслідки.",
    ),
  ],
};

const c08 = cardsFor("b2-08");
const b2_08: Lesson = {
  id: "b2-08",
  level: "b2",
  title: "We should have tested it",
  goal: "Можу розібрати на ретроспективі, що пішло не так: що варто було зробити, чого не варто, що можна було зробити інакше і що виявилося зайвим.",
  minutes: 30,
  grammar:
    "Should have / shouldn't have / could have + третя форма; needn't have + третя форма і didn't need to + інфінітив",
  vocabulary: "Ретроспектива: помилки, уроки, відповідальність",
  theory: [
    h("Погляд назад: як мало бути"),
    p(
      "Конструкції цього уроку описують минуле, якого **не було**, або оцінюють те, що було. Форма та сама, що й у попередньому уроці, — **модальне дієслово + have + третя форма**, але значення інше: не здогад, а оцінка, жаль чи докір.",
    ),
    table(
      ["Форма", "Що сталося насправді", "Приклад"],
      [
        [
          "**should have** + V3",
          "цього не зробили, і дарма",
          "We **should have tested** it on staging. — Нам слід було протестувати це на стейджингу.",
        ],
        [
          "**shouldn't have** + V3",
          "це зробили, і дарма",
          "I **shouldn't have merged** it on Friday. — Не треба було мені мерджити це в п'ятницю.",
        ],
        [
          "**could have** + V3",
          "була можливість, але нею не скористалися",
          "We **could have asked** for more time. — Ми могли попросити більше часу.",
        ],
        [
          "**needn't have** + V3",
          "це зробили, але потреби не було",
          "I **needn't have hurried**. — Я дарма поспішав.",
        ],
      ],
    ),
    h("Should have і shouldn't have"),
    p(
      "Це головний інструмент ретроспективи. Українською — «треба було», «слід було», «варто було», «дарма я (не)…». **Ought to have** означає те саме, але звучить формальніше і трапляється рідше.",
    ),
    ex(
      ["You should have told me earlier.", "Тобі слід було сказати мені раніше."],
      ["We shouldn't have promised that date.", "Не варто було нам обіцяти цю дату."],
      ["I should have known better.", "Я мав би це передбачити. / Міг би й здогадатися."],
    ),
    warn(
      "**Should have** і **had to** — протилежні за результатом. I **had to** rewrite the module — мусив і **переписав**. I **should have** rewritten the module — треба було, але **не переписав**. Українське «треба було» покриває обидва випадки, тож спершу з'ясуй, чи дія відбулася.",
    ),
    h("Could have: втрачена можливість"),
    p(
      "**Could have + V3** каже, що щось було можливим, але не сталося. Часто це м'який докір або полегшення: You **could have warned** me! — Міг би й попередити! It **could have been** much worse. — Могло бути значно гірше. Заперечення **couldn't have** — «не зміг би, навіть якби старався»: We **couldn't have known** about the bug. — Ми ніяк не могли знати про цей баг.",
    ),
    tip(
      "Та сама форма could have в уроці про здогади означала «можливо, так і було»: He could have missed the email. Значення підказує контекст: якщо відомо, що цього не сталося, — це втрачена можливість; якщо невідомо — здогад.",
    ),
    h("Needn't have ↔ didn't need to"),
    table(
      ["Форма", "Чи зробили?", "Приклад"],
      [
        [
          "**needn't have** + V3",
          "так, але це виявилося зайвим",
          "I **needn't have printed** the slides: there was a projector. (надрукував дарма)",
        ],
        [
          "**didn't need to** + V",
          "потреби не було; зазвичай і не робили",
          "I **didn't need to print** the slides: there was a projector. (тож не друкував)",
        ],
      ],
    ),
    p(
      "**Didn't have to** працює так само, як didn't need to. Після needn't have стоїть третя форма без to; після didn't need — to та перша форма. Needn't have — здебільшого британська форма; в американській англійській частіше кажуть didn't need to або didn't have to, а чи відбулася дія, видно з контексту.",
    ),
    warn(
      "Типові помилки: ~~We should had tested it~~ → should **have** tested. ~~I should have went~~ → should have **gone**. ~~You should of told me~~ → should **have** ('ve) told. ~~We should test it yesterday~~ → should **have tested** (минуле). ~~I needn't to have come~~ → needn't have come. ~~I didn't need come~~ → didn't need **to** come.",
    ),
    tip(
      "На ретроспективі шукають урок, а не винного. Замість You should have checked it краще звучить **We** should have checked it, **In hindsight, we could have**… або **Next time, let's**… Про себе, навпаки, говорять прямо: I should have asked.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "The bug went straight to production. We ___ it on staging first.",
      ["must have tested", "should have tested", "had to test"],
      1,
      "Цього не зробили, і тепер шкодують → should have + третя форма.",
      {
        "0": "Must have tested — здогад «напевно, протестували», а баг якраз показує, що ні.",
        "2": "Had to test означало б, що мусили і таки протестували.",
      },
    ),
    choice(
      "e2",
      "I ___ that comment in the public channel. Now half the team is upset.",
      ["shouldn't post", "mustn't have posted", "shouldn't have posted"],
      2,
      "Дія відбулася, і це була помилка → shouldn't have + третя форма.",
    ),
    choice(
      "e3",
      "I stayed up all night polishing the slides, and then the demo was cancelled. I ___ them at all.",
      ["needn't have prepared", "couldn't have prepared", "mustn't have prepared"],
      0,
      "Зробив, але це виявилося зайвим → needn't have + третя форма.",
    ),
    choice(
      "e4",
      "The client had already sent all the texts, so I ___ them myself — I just pasted them in.",
      ["needn't have written", "shouldn't have written", "didn't need to write"],
      2,
      "Потреби не було, і мовець цього не робив (лише вставив готові тексти) → didn't need to write.",
      { "0": "Needn't have written означало б, що він їх таки написав, але дарма." },
    ),
    choice(
      "e5",
      "Why didn't you ask me? I ___ you with the migration: I had a free afternoon.",
      ["must have helped", "could have helped", "can help"],
      1,
      "Можливість була, але нею не скористалися → could have + третя форма.",
    ),
    gap(
      "e6",
      "You should ___ me about the deadline last week. (tell)",
      ["have told"],
      "Докір про минуле: should + have + третя форма.",
      [
        m("Після should — тільки have, не had.", "had told"),
        m("Бракує have: should have told.", "told"),
        m("Should tell — це порада на теперішнє; last week вимагає should have told.", "tell"),
        m("Після have — третя форма: told.", "have tell"),
      ],
      "tell",
    ),
    gap(
      "e7",
      "We ___ have deployed on a Friday evening: that was our biggest mistake. (should / shouldn't)",
      ["shouldn't"],
      "Задеплоїли, і це була помилка → shouldn't have.",
      [
        m(
          "Деплой відбувся і виявився помилкою, тому потрібне заперечення: shouldn't have.",
          "should",
        ),
      ],
    ),
    gap(
      "e8",
      "Everything went fine in the end. You needn't ___ so much last week. (worry)",
      ["have worried"],
      "Хвилювався, але дарма → needn't have + третя форма.",
      [
        m("Needn't worry — про теперішнє; last week вимагає needn't have worried.", "worry"),
        m("Після needn't to не ставлять: needn't have worried.", "to have worried", "to worry"),
        m("Після модального дієслова — have, не had.", "had worried"),
      ],
      "worry",
    ),
    gap(
      "e9",
      "The fix worked on the first try, so we ___ need to roll anything back.",
      ["didn't"],
      "Потреби не було, і відкату не робили → didn't need to.",
      [
        m("Needn't — саме модальне дієслово, після нього не може стояти need.", "needn't"),
        m("Ідеться про минуле (worked) → didn't.", "don't", "doesn't"),
      ],
    ),
    build(
      "e10",
      "Нам слід було зробити резервну копію перед оновленням.",
      "We should have made a backup before the update",
      ["make", "of"],
      "Should + have + третя форма (made): так не зробили, і дарма.",
      ["Before the update we should have made a backup"],
    ),
    translate(
      "e11",
      "Тобі не слід було видаляти цю гілку.",
      [
        "You should not have deleted this branch",
        "You should not have deleted that branch",
        "You should not have removed this branch",
        "You should not have removed that branch",
        "You ought not to have deleted this branch",
        "You ought not to have deleted that branch",
      ],
      "Дія відбулася, і дарма → shouldn't have + третя форма.",
      [
        m(
          "Shouldn't delete — порада на теперішнє чи майбутнє. Про минуле: shouldn't have deleted.",
          "You should not delete this branch",
          "You should not delete that branch",
        ),
        m(
          "Після should — have, а не had.",
          "You should not had deleted this branch",
          "You should not had deleted that branch",
        ),
        m(
          "Didn't have to — «не було потреби». «Не слід було» — shouldn't have.",
          "You did not have to delete this branch",
          "You did not need to delete this branch",
        ),
      ],
    ),
    translate(
      "e12",
      "Ти міг би мене попередити!",
      [
        "You could have warned me",
        "You might have warned me",
        "You could have told me",
        "You might have told me",
        "You could have let me know",
      ],
      "Докір за невикористану можливість: could have + третя форма.",
      [
        m(
          "Could warn — про теперішнє чи майбутнє. Докір про минуле: could have warned.",
          "You could warn me",
          "You could tell me",
        ),
        m("Після could — have, а не had.", "You could had warned me", "You could had told me"),
        m("Can have + V3 не вживається: could have warned.", "You can have warned me"),
      ],
    ),
    dictation(
      "e13",
      "In hindsight, we should have asked for more time instead of cutting corners.",
      "Should have asked — слід було попросити (але не попросили). Cut corners — робити абияк, щоб заощадити час.",
    ),
    write(
      "e14",
      "Напиши коротку ретроспективу проєкту чи спринту, який пішов не за планом: 7–9 речень. Використай щонайменше двічі should have, раз shouldn't have, раз could have і раз needn't have або didn't need to. Заверши одним уроком на майбутнє.",
      80,
      "Last month we launched a new landing page two days late, so we held a retrospective. First of all, we should have agreed on the final design before we started coding: half of the blocks were rebuilt twice. We shouldn't have promised the client a fixed date without checking the content. I could have raised this risk at the planning meeting, but I kept quiet. We also should have tested the form on mobile earlier. On the other hand, we needn't have worried about performance: the page loaded fast from day one. In hindsight, most of the delay came from poor communication, not from the code. Next time we will freeze the design first.",
      "Не зробили, а треба було — should have; зробили дарма — shouldn't have; могли, але не зробили — could have; зробили без потреби — needn't have.",
    ),
  ],
  cards: [
    c08(
      "cut-corners",
      "cut corners",
      "робити абияк, заощаджувати на якості",
      "If we cut corners on testing, we will pay for it later.",
      "Якщо ми заощадимо на тестуванні, то пізніше за це заплатимо.",
    ),
    c08(
      "take-responsibility",
      "take responsibility",
      "брати на себе відповідальність",
      "A good lead will take responsibility for the team's mistakes.",
      "Добрий лід бере на себе відповідальність за помилки команди.",
      "Take responsibility for something.",
    ),
    c08(
      "a-waste-of-time",
      "a waste of time",
      "марна трата часу",
      "The second meeting was a waste of time.",
      "Друга зустріч була марною тратою часу.",
    ),
    c08(
      "slip-through",
      "slip through",
      "прослизнути, залишитися непоміченим",
      "A few bugs always slip through, however careful you are.",
      "Кілька багів завжди прослизає, хоч який ти уважний.",
      "Slip through the net / the cracks — пройти повз усі перевірки.",
    ),
    c08(
      "learn-the-hard-way",
      "learn the hard way",
      "навчитися на гіркому досвіді",
      "Most teams learn the hard way that backups matter.",
      "Більшість команд на гіркому досвіді дізнається, що резервні копії важливі.",
    ),
    c08(
      "own-up-to",
      "own up to",
      "зізнатися в (помилці)",
      "It takes courage to own up to a mistake in front of the client.",
      "Потрібна сміливість, щоб визнати помилку перед клієнтом.",
    ),
    c08(
      "in-retrospect",
      "in retrospect",
      "озираючись назад, заднім числом",
      "In retrospect, the deadline was never realistic.",
      "Якщо озирнутися назад, дедлайн від початку не був реалістичним.",
      "Синонім in hindsight, трохи формальніший.",
      "ɪn ˈretrəspekt",
    ),
    c08(
      "blind-spot",
      "blind spot",
      "сліпа зона, слабке місце, якого не помічаєш",
      "Accessibility used to be a blind spot for our team.",
      "Доступність колись була сліпою зоною нашої команди.",
    ),
    c08(
      "flag-a-risk",
      "flag a risk",
      "вказати на ризик, попередити про нього",
      "You should flag a risk at the planning meeting, not after the launch.",
      "Про ризик слід казати на плануванні, а не після запуску.",
      "Flag — тут «позначити прапорцем», привернути увагу.",
    ),
    c08(
      "go-according-to-plan",
      "go according to plan",
      "іти за планом",
      "Releases rarely go according to plan.",
      "Релізи рідко йдуть за планом.",
    ),
  ],
  reading: {
    title: "Retrospective notes: the checkout redesign",
    text: "The new checkout went live on 3 March, a week later than planned, and during the first two days about five per cent of payments failed. Here is what we learned.\n\nWhat went wrong. We should have involved the payment provider much earlier. Their sandbox behaved differently from production, and we only found that out after the launch. We also shouldn't have changed the address form in the same release: it doubled the amount of testing, and two bugs slipped through.\n\nWhat we could have done differently. We could have released the new checkout to ten per cent of users first. The tools were there, but nobody suggested it. Maryna noticed the risk a month before the launch and, in her own words, should have spoken up sooner.\n\nWhat turned out to be unnecessary. We spent three days preparing a rollback script and, in the end, we needn't have written it: the bugs were fixed with two small patches. We didn't need to hire extra support staff either, so that budget was never used.\n\nWhat we are changing. From now on, every payment-related feature will be released gradually, and any team member can stop a launch if they see a serious risk.",
    glossary: [
      { en: "go live", uk: "запуститися, вийти в продакшн" },
      { en: "sandbox", uk: "тестове середовище, «пісочниця»" },
      { en: "gradually", uk: "поступово" },
    ],
    questions: [
      q(
        "r1",
        "What does the team regret about the payment provider?",
        [
          "They chose the wrong provider.",
          "They started working with the provider too late.",
          "They never used the provider's sandbox.",
        ],
        1,
        "We should have involved the payment provider much earlier.",
      ),
      q(
        "r2",
        "What happened with the rollback script?",
        [
          "It was written but never needed.",
          "The team decided not to write it.",
          "It was used twice after the launch.",
        ],
        0,
        "We needn't have written it: the bugs were fixed with two small patches.",
      ),
      q(
        "r3",
        "Did the team hire extra support staff?",
        [
          "Yes, but they weren't needed.",
          "Yes, and they handled the failed payments.",
          "No, it wasn't necessary.",
        ],
        2,
        "We didn't need to hire extra support staff either, so that budget was never used.",
      ),
    ],
  },
  speaking: {
    topic: "Ретроспектива: що ми мали зробити інакше",
    prompt: tutorPrompt({
      level: "b2",
      topic:
        "a project retrospective: looking back at what went wrong and what we would do differently",
      focus:
        "should have / shouldn't have / could have + past participle for criticism, regret and missed opportunities; needn't have + past participle versus didn't need to + infinitive",
      steps: [
        "Play the role of a facilitator at a retrospective. Ask me about a project or a sprint that did not go according to plan: what went wrong, what we should have done, what we shouldn't have done, and what we could have done differently.",
        "Then ask me about things that turned out to be unnecessary, so that I use 'needn't have' and 'didn't need to'. Ask a follow-up question to check whether I actually did the thing or not.",
        "Finally describe five short situations, ONE at a time (for example 'You missed your flight because you left home late'), and ask me to comment on each with should have, shouldn't have or could have.",
      ],
      watch:
        "'should had' or 'should of' instead of 'should have', a past simple form instead of the past participle ('should have went'), 'should + base verb' for the past ('we should test it yesterday'), 'had to' where 'should have' is meant, 'needn't to have', and 'needn't have' for something that was not actually done",
      start:
        "Welcome to the retrospective. Tell me about a project that didn't go quite as planned. What happened?",
    }),
    phrases: [
      {
        en: "We should have tested it on staging first.",
        uk: "Нам слід було спершу протестувати це на стейджингу.",
      },
      { en: "I shouldn't have promised that date.", uk: "Не варто було мені обіцяти цю дату." },
      { en: "We could have asked for more time.", uk: "Ми могли попросити більше часу." },
      {
        en: "We needn't have worried about performance.",
        uk: "Ми дарма хвилювалися через продуктивність.",
      },
      {
        en: "In hindsight, it could have been much worse.",
        uk: "Якщо озирнутися назад, могло бути значно гірше.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/wishes-wish-if-only",
      "Wishes: wish and if only",
      "граматика",
      "Сусідня тема — жаль про минуле через wish / if only + Past Perfect: I wish we had tested it = We should have tested it.",
    ),
    bc(
      "listening/b2/getting-advice",
      "Getting advice",
      "аудіювання B2",
      "Розмова з порадами: слухай, як мовці оцінюють рішення й радять, що варто було чи варто зробити.",
    ),
  ],
};

const c09 = cardsFor("b2-09");
const b2_09: Lesson = {
  id: "b2-09",
  level: "b2",
  title: "If I had learned it earlier…",
  goal: "Можу говорити про те, як минулі рішення вплинули на моє сьогодення і як мої постійні риси вплинули на минулі події.",
  minutes: 30,
  grammar:
    "Mixed conditionals: минула умова → теперішній наслідок; теперішня умова → минулий наслідок; порівняння з другим і третім типом",
  vocabulary: "Кар'єра й рішення",
  theory: [
    h("Два нереальні типи, які ти вже знаєш"),
    p(
      "Другий і третій тип умовних речень описують нереальні ситуації, і кожен тримається одного часу: в обох частинах або «зараз», або «тоді».",
    ),
    table(
      ["Тип", "If-частина", "Головна частина", "Приклад"],
      [
        [
          "другий: нереальне **зараз**",
          "Past Simple",
          "would + V",
          "If I **knew** German, I **would work** in Vienna.",
        ],
        [
          "третій: нереальне **тоді**",
          "Past Perfect",
          "would have + V3",
          "If I **had known** about the job, I **would have applied**.",
        ],
      ],
    ),
    h("Змішаний тип: частини з різних часів"),
    p(
      "Життя не завжди ділиться так рівно: рішення ухвалюють у минулому, а з наслідками живуть сьогодні. Тоді одну частину беруть із третього типу, а другу — з другого. Для кожної половини окремо запитай себе: **це про тоді чи про зараз?**",
    ),
    table(
      ["Що з чим поєднуємо", "If-частина", "Головна частина", "Приклад"],
      [
        [
          "**минула** умова → **теперішній** наслідок",
          "Past Perfect",
          "would + V",
          "If I **had learned** English earlier, I **would have** a better job now.",
        ],
        [
          "**теперішня** умова → **минулий** наслідок",
          "Past Simple",
          "would have + V3",
          "If I **spoke** German, I **would have applied** for that job last year.",
        ],
      ],
    ),
    h("Минула умова → теперішній наслідок"),
    p(
      "Найуживаніший змішаний тип. Умова — подія, яка в минулому сталася або не сталася; наслідок видно сьогодні. Підказки в головній частині: **now, today, still, at the moment**. Якщо наслідок триває саме зараз, бери **would be + -ing**.",
    ),
    ex(
      [
        "If we had chosen a simpler framework, we wouldn't be rewriting the app now.",
        "Якби ми обрали простіший фреймворк, ми б зараз не переписували застосунок.",
      ],
      [
        "If I hadn't missed the train, I would be at the office by now.",
        "Якби я не спізнився на потяг, я б уже був в офісі.",
      ],
    ),
    h("Теперішня умова → минулий наслідок"),
    p(
      "Тут умова — не подія, а **постійний стан чи риса**, яка правдива і зараз: характер, уміння, обставини. Через неї щось у минулому сталося або не сталося.",
    ),
    ex(
      [
        "If I weren't afraid of flying, I would have gone to the conference in Lisbon.",
        "Якби я не боявся літати, я б поїхав на конференцію в Лісабоні.",
      ],
      [
        "If she were more patient, she wouldn't have quit after a month.",
        "Якби вона була терплячішою, вона б не звільнилася через місяць.",
      ],
    ),
    tip(
      "If I **were** you — теж теперішня нереальна умова, тому порада про минуле звучить так: If I were you, I **would have backed up** the data first. — На твоєму місці я б спершу зробив резервну копію.",
    ),
    h("Порівняй чотири речення"),
    table(
      ["Речення", "Умова", "Наслідок"],
      [
        ["If I **saved** money, I **could afford** the course.", "зараз (не заощаджую)", "зараз"],
        [
          "If I **had saved** money, I **could have afforded** the course.",
          "тоді (не заощадив)",
          "тоді (курс уже минув)",
        ],
        [
          "If I **had saved** money, I **could afford** the course now.",
          "тоді (не заощадив)",
          "зараз",
        ],
        [
          "If I **were** better with money, I **would have saved** enough by last summer.",
          "зараз і завжди (така вдача)",
          "тоді",
        ],
      ],
    ),
    p(
      "Замість would можна поставити **could** («міг би») або **might** («можливо, …би»): If I had stayed, I **might be** a team lead now.",
    ),
    warn(
      "Українське «якби … б» однакове для всіх часів: «Якби я вивчив англійську, я б працював за кордоном» не показує, коли саме. В англійській час кожної половини треба позначити формою. Типові помилки: ~~If I learned English at school, I would have a better job now~~ → If I **had learned** (умова в минулому). ~~If I had taken that job, I would have lived in Berlin now~~ → I **would live / would be living** (наслідок зараз). ~~If I would have known~~ → If I **had known** (would в if-частині не ставлять).",
    ),
    tip(
      "Скорочення **'d** буває і had, і would: If I**'d** (had) taken the job, I**'d** (would) be in Berlin now. Після had іде третя форма, після would — перша.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "If I ___ that job offer in 2019, I'd be living in Berlin now.",
      ["accepted", "had accepted", "would have accepted"],
      1,
      "Умова в минулому (in 2019) → Past Perfect; наслідок зараз → would be living.",
      { "2": "Would в if-частині не вживають." },
    ),
    choice(
      "e2",
      "If she weren't so shy, she ___ a question at yesterday's meeting.",
      ["would ask", "had asked", "would have asked"],
      2,
      "Сором'язлива вона взагалі (теперішня умова), а нарада була вчора → would have asked.",
    ),
    choice(
      "e3",
      "If we had fixed it last week, the client ___ so angry now.",
      ["wouldn't be", "wouldn't have been", "isn't"],
      0,
      "Now показує теперішній наслідок → would + перша форма.",
    ),
    choice(
      "e4",
      "Which sentence means: 'I didn't save any money then, so I can't afford the course now'?",
      [
        "If I saved money, I could have afforded the course.",
        "If I had saved money, I could have afforded the course.",
        "If I had saved money, I could afford the course now.",
      ],
      2,
      "Умова в минулому (had saved), наслідок зараз (could afford now) — змішаний тип.",
      { "1": "Це третій тип: і умова, і наслідок у минулому — курс уже минув." },
    ),
    choice(
      "e5",
      "If I ___ a morning person, I would have joined you for the six o'clock run yesterday.",
      ["am", "would be", "were"],
      2,
      "Постійна риса, нереальна й зараз → Past Simple (were); наслідок учора → would have joined.",
    ),
    gap(
      "e6",
      "If I ___ the train this morning, I would be at the office by now. (not / miss)",
      ["hadn't missed"],
      "Умова — подія сьогодні вранці (минуле) → Past Perfect: hadn't missed.",
      [
        m("Умова стосується минулої події, тому Past Perfect: hadn't missed.", "didn't miss"),
        m("Would в if-частині не вживають.", "wouldn't have missed", "wouldn't miss"),
        m("Після had — третя форма: missed.", "hadn't miss"),
      ],
      "not / miss",
    ),
    gap(
      "e7",
      "If you had gone to bed earlier, you ___ so tired now. (not / be)",
      ["wouldn't be"],
      "Наслідок зараз (now) → would + перша форма: wouldn't be.",
      [
        m(
          "Now показує теперішній наслідок: wouldn't be, а не wouldn't have been.",
          "wouldn't have been",
        ),
        m("Ситуація нереальна, тому would, а не will.", "won't be"),
        m("У головній частині потрібне would: wouldn't be.", "weren't", "aren't"),
      ],
      "not / be",
    ),
    gap(
      "e8",
      "If he spoke German, the company ___ him to Munich last year. (send)",
      ["would have sent", "could have sent", "might have sent"],
      "Німецької він не знає й зараз, а відрядження було торік → would have + третя форма.",
      [
        m("Last year — наслідок у минулому: would have sent.", "would send"),
        m("Had sent — форма для if-частини; у головній потрібне would have sent.", "had sent"),
        m("Після have — третя форма: sent.", "would have send"),
      ],
      "send",
    ),
    gap(
      "e9",
      "If I ___ you, I would have backed up the data before the migration. (be)",
      ["were", "was"],
      "If I were you — теперішня нереальна умова; порада стосується минулого.",
      [
        m("Would в if-частині не вживають: If I were you.", "would be"),
        m("Умова нереальна, тому не am, а were.", "am"),
      ],
      "be",
    ),
    build(
      "e10",
      "Якби я не кинув університет, я б зараз був інженером.",
      "If I had not left university I would be an engineer now",
      ["did", "been"],
      "Минула умова (had not left) → теперішній наслідок (would be).",
      [
        "I would be an engineer now if I had not left university",
        "If I had not left university I would now be an engineer",
        "I would now be an engineer if I had not left university",
        "If I had not left university now I would be an engineer",
      ],
    ),
    translate(
      "e11",
      "Якби ми тоді обрали інший фреймворк, ми б зараз мали менше проблем.",
      [
        "If we had chosen a different framework then, we would have fewer problems now",
        "If we had chosen another framework then, we would have fewer problems now",
        "If we had chosen a different framework back then, we would have fewer problems now",
        "If we had chosen another framework back then, we would have fewer problems now",
        "If we had chosen a different framework then, we would now have fewer problems",
        "If we had chosen another framework then, we would now have fewer problems",
        "If we had chosen a different framework at that time, we would have fewer problems now",
        "If we had chosen another framework at that time, we would have fewer problems now",
        "We would have fewer problems now if we had chosen a different framework then",
        "We would have fewer problems now if we had chosen another framework then",
        "If we had picked a different framework then, we would have fewer problems now",
        "If we had picked another framework then, we would have fewer problems now",
      ],
      "Умова — «тоді» (had chosen), наслідок — «зараз» (would have fewer problems).",
      [
        m(
          "Умова в минулому («тоді») вимагає Past Perfect: had chosen.",
          "If we chose a different framework then, we would have fewer problems now",
          "If we chose another framework then, we would have fewer problems now",
        ),
        m(
          "Наслідок зараз: would have, а не would have had.",
          "If we had chosen a different framework then, we would have had fewer problems now",
          "If we had chosen another framework then, we would have had fewer problems now",
        ),
        m(
          "Would в if-частині не вживають: If we had chosen.",
          "If we would have chosen a different framework then, we would have fewer problems now",
          "If we would have chosen another framework then, we would have fewer problems now",
        ),
      ],
    ),
    translate(
      "e12",
      "Якби я не боявся літати, я б поїхав на ту конференцію торік.",
      [
        "If I were not afraid of flying, I would have gone to that conference last year",
        "If I was not afraid of flying, I would have gone to that conference last year",
        "If I were not afraid of flying, I would have gone to the conference last year",
        "If I was not afraid of flying, I would have gone to the conference last year",
        "If I were not afraid of flying, I would have attended that conference last year",
        "If I was not afraid of flying, I would have attended that conference last year",
        "If I were not afraid to fly, I would have gone to that conference last year",
        "If I was not afraid to fly, I would have gone to that conference last year",
        "If I were not scared of flying, I would have gone to that conference last year",
        "If I was not scared of flying, I would have gone to that conference last year",
        "I would have gone to that conference last year if I were not afraid of flying",
        "I would have gone to that conference last year if I was not afraid of flying",
        "If I had not been afraid of flying, I would have gone to that conference last year",
        "If I had not been afraid of flying, I would have gone to the conference last year",
      ],
      "Страх — постійний стан (Past Simple: weren't), поїздка — торік (would have gone).",
      [
        m(
          "Торік — наслідок у минулому: would have gone.",
          "If I were not afraid of flying, I would go to that conference last year",
          "If I was not afraid of flying, I would go to that conference last year",
        ),
        m(
          "Would в if-частині не вживають: If I weren't afraid.",
          "If I would not be afraid of flying, I would have gone to that conference last year",
        ),
        m(
          "Умова нереальна, тому не am, а were / was.",
          "If I am not afraid of flying, I would have gone to that conference last year",
        ),
      ],
    ),
    dictation(
      "e13",
      "If we had written proper tests, we wouldn't be fixing the same bug for the third time.",
      "Минула умова (had written) → теперішній тривалий наслідок (wouldn't be fixing).",
    ),
    write(
      "e14",
      "Озирнися на свою кар'єру чи навчання: 7–9 речень про рішення, які привели тебе туди, де ти є. Використай щонайменше три речення типу «минула умова → теперішній наслідок» (If I had…, I would… now), одне типу «теперішня умова → минулий наслідок» (If I were…, I would have…) і одне звичайне речення третього типу.",
      80,
      "I became a frontend developer almost by accident. If a friend hadn't shown me his first website, I would probably still be working in a bank. If I had stayed there, I would have a calmer life now, but I wouldn't enjoy my work nearly as much. My biggest regret is English: if I had taken it seriously at university, I would be applying for international projects today. I'm also quite cautious by nature. If I were braver, I would have accepted a job offer from a startup two years ago. If I had accepted it, I would have learned a lot about products. Still, if I hadn't made all those choices, I wouldn't be who I am.",
      "Для кожної половини окремо: про «тоді» — had + V3 / would have + V3; про «зараз» — Past Simple / would + V.",
    ),
  ],
  cards: [
    c09(
      "turning-point",
      "turning point",
      "переломний момент",
      "That internship was a turning point in my career.",
      "Те стажування стало переломним моментом у моїй кар'єрі.",
    ),
    c09(
      "career-path",
      "career path",
      "кар'єрний шлях",
      "There is no single career path for a developer.",
      "Для розробника не існує єдиного кар'єрного шляху.",
    ),
    c09(
      "take-a-chance",
      "take a chance",
      "ризикнути, спробувати",
      "Sometimes you have to take a chance on a new technology.",
      "Іноді доводиться ризикнути й поставити на нову технологію.",
      "Take a chance on something / somebody.",
    ),
    c09(
      "end-up",
      "end up",
      "зрештою опинитися, зрештою стати",
      "If you never say no, you will end up doing everyone's work.",
      "Якщо ніколи не відмовляти, зрештою робитимеш роботу за всіх.",
      "End up + -ing або end up in / as…",
    ),
    c09(
      "be-better-off",
      "be better off",
      "бути у кращому становищі",
      "You would be better off with a simpler tool.",
      "Тобі було б краще з простішим інструментом.",
      "Протилежне — be worse off.",
    ),
    c09(
      "miss-out-on",
      "miss out on",
      "проґавити, не скористатися",
      "I didn't want to miss out on a chance to work abroad.",
      "Я не хотів проґавити нагоду попрацювати за кордоном.",
    ),
    c09(
      "settle-for",
      "settle for",
      "погодитися на (менше, ніж хотів)",
      "Don't settle for a job that teaches you nothing.",
      "Не погоджуйся на роботу, яка тебе нічого не вчить.",
    ),
    c09(
      "take-the-plunge",
      "take the plunge",
      "наважитися (на серйозний крок)",
      "After years of doubt, she decided to take the plunge and go freelance.",
      "Після років вагань вона вирішила наважитися й піти у фриланс.",
      "Plunge — стрибок у воду.",
      "plʌndʒ",
    ),
    c09(
      "comfort-zone",
      "comfort zone",
      "зона комфорту",
      "Public speaking is far outside my comfort zone.",
      "Публічні виступи — далеко за межами моєї зони комфорту.",
    ),
    c09(
      "look-back-on",
      "look back on",
      "озиратися на, згадувати",
      "When I look back on my first project, I can see how much I have learned.",
      "Коли я озираюся на свій перший проєкт, то бачу, як багато я навчився.",
    ),
  ],
  reading: {
    title: "Two developers, two decisions",
    text: "Marta and Oleh started at the same agency ten years ago. Today Marta leads a product team in Lisbon, and Oleh runs a small studio in Lviv. Over coffee at a conference they looked back on the decisions that had shaped their careers.\n\n'If I hadn't taken that scary job in Portugal, I'd still be building landing pages,' Marta said. 'And honestly, if I weren't so stubborn, I would have given up in the first year. My Portuguese was terrible and I felt lost.'\n\nOleh laughed. 'If I were braver, I would have gone with you. I had an offer too, remember? But if I had left, the studio wouldn't exist, and six people wouldn't have the jobs they have today.'\n\n'Do you ever regret it?' Marta asked.\n\n'Sometimes. If I had spent those years in a big company, I'd probably know more about working at scale. On the other hand, if I didn't enjoy being my own boss so much, I would have closed the studio during the first crisis.'\n\nMarta nodded. 'I suppose every path has its price. If I had stayed, I might be less tired now — but I wouldn't be who I am.'\n\nThey agreed on one thing: neither of them would be where they are today if they had played it safe.",
    glossary: [
      { en: "stubborn", uk: "упертий" },
      { en: "at scale", uk: "у великому масштабі" },
      { en: "play it safe", uk: "не ризикувати, діяти обережно" },
    ],
    questions: [
      q(
        "r1",
        "According to Marta, what would she be doing now if she hadn't moved to Portugal?",
        [
          "Leading a product team in Lviv.",
          "Building landing pages.",
          "Running a studio with Oleh.",
        ],
        1,
        "If I hadn't taken that scary job in Portugal, I'd still be building landing pages.",
      ),
      q(
        "r2",
        "Why didn't Oleh go to Portugal?",
        ["He wasn't brave enough.", "He didn't get an offer.", "His Portuguese was terrible."],
        0,
        "If I were braver, I would have gone with you. I had an offer too.",
      ),
      q(
        "r3",
        "What stopped Oleh from closing the studio during the first crisis?",
        [
          "Six people depended on him.",
          "Marta talked him out of it.",
          "He enjoys being his own boss.",
        ],
        2,
        "If I didn't enjoy being my own boss so much, I would have closed the studio during the first crisis.",
      ),
    ],
  },
  speaking: {
    topic: "Якби я тоді вирішив інакше…",
    prompt: tutorPrompt({
      level: "b2",
      topic: "career choices and how past decisions shape the present",
      focus:
        "mixed conditionals: past condition with a present result (If I had studied design, I would be a designer now) and present condition with a past result (If I were more confident, I would have applied), contrasted with the second and third conditionals",
      steps: [
        "Ask me about three important decisions in my career or education and, for each one, ask how my life would be different now if I had decided differently.",
        "Then ask about my character: which of my traits helped or stopped me in the past, so that I use 'If I were / weren't …, I would (not) have …'.",
        "Finally say six facts, ONE at a time, each with a past cause and a present result or a present cause and a past result (for example 'I didn't sleep well, so I'm tired now'), and ask me to turn each one into a conditional sentence.",
      ],
      watch:
        "'would' in the if-clause ('if I would have known'), past simple instead of past perfect for a past condition ('if I learned it at school, I would be…'), 'would have + past participle' for a result that is true now ('I would have lived in Berlin now'), and a wrong past participle after 'had' or 'would have'",
      start:
        "Let's talk about the road not taken. What was one decision that changed your career, and where would you be now if you had chosen differently?",
    }),
    phrases: [
      {
        en: "If I had started earlier, I would be a senior developer by now.",
        uk: "Якби я почав раніше, я б уже був сеньйором.",
      },
      {
        en: "If I hadn't changed jobs, I would still be bored.",
        uk: "Якби я не змінив роботу, я б досі нудьгував.",
      },
      {
        en: "If I were more confident, I would have applied.",
        uk: "Якби я був упевненішим, я б подав заявку.",
      },
      {
        en: "If I were you, I would have said no.",
        uk: "На твоєму місці я б відмовився.",
      },
      {
        en: "I wouldn't be here today if I had played it safe.",
        uk: "Мене б тут сьогодні не було, якби я не ризикував.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/conditionals-third-mixed",
      "Conditionals: third and mixed",
      "граматика",
      "Третій і змішаний типи поруч, із вправами — рівно тема уроку.",
    ),
    bc(
      "grammar/b1-b2/conditionals-zero-first-second",
      "Conditionals: zero, first and second",
      "граматика",
      "Повтори другий тип: саме з нього змішані речення беруть «теперішню» половину.",
    ),
  ],
};

export const b2Unit2: Lesson[] = [b2_07, b2_08, b2_09];
