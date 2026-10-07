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

/** Every combination of the given sentence parts, joined with spaces. */
const combo = (...parts: string[][]): string[] =>
  parts.reduce<string[]>(
    (acc, part) => acc.flatMap((a) => part.map((b) => `${a} ${b}`.trim())),
    [""],
  );

const c10 = cardsFor("b2-10");
const b2_10: Lesson = {
  id: "b2-10",
  level: "b2",
  title: "As long as the tests pass",
  goal: "Можу точно сформулювати умови домовленості: «за умови, що», «на випадок, якщо», «інакше», «навіть якщо», «незалежно від того, чи».",
  minutes: 30,
  grammar:
    "Альтернативи if: provided (that) / as long as / on condition that, in case (vs if), otherwise, even if, whether or not, supposing",
  vocabulary: "Умови й домовленості",
  theory: [
    h("«Тільки якщо»: provided (that), as long as, on condition that"),
    p(
      "Звичайне **if** просто називає умову. Коли треба підкреслити, що це **обов'язкова** умова («тільки якщо», «за умови, що»), її вводять іншими сполучниками. Граматика та сама, що й після if: про майбутнє — **теперішній час, без will**.",
    ),
    table(
      ["Сполучник", "Відтінок", "Приклад"],
      [
        [
          "**as long as** / so long as",
          "нейтральне, розмовне «якщо тільки», «поки»",
          "You can deploy today **as long as** the tests **pass**.",
        ],
        [
          "**provided (that)** / providing (that)",
          "трохи формальніше «за умови, що»",
          "We'll start on Monday **provided that** the client **approves** the design.",
        ],
        [
          "**on condition that**",
          "формальне, для договорів і офіційних домовленостей",
          "Access is given **on condition that** the data **is not shared**.",
        ],
        [
          "**unless**",
          "«якщо не», «хіба що» (= if … not)",
          "We'll release on Friday **unless** QA **finds** something serious.",
        ],
      ],
    ),
    warn(
      "Після всіх цих сполучників will не ставлять: ~~provided that the client will approve~~ → provided that the client **approves**. ~~As long as you will finish~~ → as long as you **finish**. Will залишається тільки в головній частині.",
    ),
    h("In case — це не if"),
    p(
      "**In case** означає «на випадок, якщо»: я роблю щось **заздалегідь**, бо щось може статися. **If** означає, що я зроблю це **лише тоді**, коли воно станеться.",
    ),
    table(
      ["Речення", "Що це означає"],
      [
        [
          "I'll make a backup **in case** the migration fails.",
          "Зроблю копію зараз, про всяк випадок. Копія буде в будь-якому разі.",
        ],
        [
          "I'll restore the backup **if** the migration fails.",
          "Відновлю тільки тоді, коли міграція справді впаде.",
        ],
        [
          "I took my laptop **in case** I had to work on the train.",
          "У минулому: in case + Past Simple.",
        ],
        ["**In case of** fire, use the stairs.", "In case of + іменник: формальне «у разі»."],
      ],
    ),
    p(
      "Після in case теж **теперішній час замість will**: ~~in case it will rain~~ → in case it **rains**. Розмовне **just in case** («про всяк випадок») може стояти наприкінці саме: I'll take a charger, **just in case**.",
    ),
    h("Otherwise — «інакше»"),
    p(
      "**Otherwise** замінює ціле «якщо ні» і починає **нове речення або частину після крапки з комою**. Це прислівник, а не сполучник, тому після нього йде звичайне речення з наслідком.",
    ),
    ex(
      [
        "Leave a comment; otherwise nobody will understand this code.",
        "Залиш коментар, інакше ніхто не зрозуміє цей код.",
      ],
      [
        "We need to leave now. Otherwise we'll miss the train.",
        "Треба виходити зараз. Інакше спізнимося на потяг.",
      ],
      [
        "I was ill last week. Otherwise I would have finished it.",
        "Минулого тижня я хворів. Інакше я б це закінчив.",
      ],
    ),
    h("Even if і whether or not — умова нічого не змінює"),
    table(
      ["Сполучник", "Значення", "Приклад"],
      [
        [
          "**even if**",
          "«навіть якщо»: умова можлива, але результат той самий",
          "We won't finish by Friday **even if** we work all weekend.",
        ],
        [
          "**even though**",
          "«хоча»: це вже факт, а не умова",
          "We didn't finish **even though** we worked all weekend.",
        ],
        [
          "**whether or not**",
          "«незалежно від того, чи»",
          "The release goes ahead **whether or not** marketing is ready. = **whether** marketing is ready **or not**.",
        ],
      ],
    ),
    warn(
      "Типові помилки: ~~even it rains~~ → **even if** it rains (саме even сполучником не буває). ~~if or not marketing is ready~~ → **whether or not** marketing is ready. І не плутай even if (можливо) з even though (факт).",
    ),
    h("Supposing — «припустімо, що»"),
    p(
      "**Supposing** (або **suppose**) ставить уявну ситуацію на початку, найчастіше перед запитанням. Реальна можливість — теперішній час і will; малоймовірна чи уявна — минулий час і would, як у другому типі умовних.",
    ),
    ex(
      [
        "Supposing the client says no, what will we do?",
        "Припустімо, клієнт відмовить. Що будемо робити?",
      ],
      [
        "Supposing you got a job offer abroad, would you accept it?",
        "Припустімо, тобі запропонували б роботу за кордоном. Ти б погодився?",
      ],
    ),
    tip(
      "У домовленостях ці слова працюють разом: We can start on Monday **provided that** you send the designs by Friday. I've added two days **in case** the review takes longer. Please confirm by email; **otherwise** we can't book the team.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "You can work remotely ___ you attend the daily stand-up.",
      ["as long as", "in case", "otherwise"],
      0,
      "Обов'язкова умова («якщо тільки») → as long as.",
      {
        "1": "In case — це запобіжний захід «на випадок, якщо», а не умова.",
        "2": "Otherwise починає окреме речення з наслідком: «інакше».",
      },
    ),
    choice(
      "e2",
      "I'll make a backup before the migration ___ something goes wrong.",
      ["unless", "in case", "even if"],
      1,
      "Копію роблять заздалегідь, про всяк випадок → in case.",
    ),
    choice(
      "e3",
      "We have to merge today; ___ the feature won't make it into the release.",
      ["otherwise", "unless", "provided"],
      0,
      "Після крапки з комою, значення «інакше» → otherwise.",
      { "1": "Unless = if not: після нього йде умова, а не наслідок." },
    ),
    choice(
      "e4",
      "We won't be able to deliver it by Friday ___ the whole team works over the weekend.",
      ["provided that", "in case", "even if"],
      2,
      "Умова нічого не змінює («навіть якщо») → even if.",
    ),
    choice(
      "e5",
      "The release is going ahead on Monday ___ the marketing team is ready.",
      ["if or not", "whether or not", "otherwise"],
      1,
      "«Незалежно від того, чи» → whether or not. If or not не кажуть.",
    ),
    gap(
      "e6",
      "You can borrow my laptop ___ that you bring it back by six.",
      ["provided", "providing", "on condition", "on the condition"],
      "Перед that у значенні «за умови, що» → provided (providing) that або on condition that.",
      [
        m("Після if слово that не ставлять. Тут потрібне provided that.", "if", "only if"),
        m("As long as вживають без that: as long as you bring it back.", "as long as", "as long"),
        m("In case that не кажуть, і значення інше: «на випадок».", "in case"),
      ],
    ),
    gap(
      "e7",
      "Take a charger in ___ the battery dies during the workshop.",
      ["case"],
      "Запобіжний захід заздалегідь → in case.",
      [
        m("On condition that — це умова, і прийменник там on, а не in.", "condition"),
        m("In order — про мету, а тут «на випадок, якщо» → in case.", "order"),
      ],
    ),
    gap(
      "e8",
      "Provided that the client ___ the design tomorrow, we'll start coding on Monday. (approve)",
      ["approves"],
      "Після provided that про майбутнє — Present Simple, без will.",
      [
        m("Після provided that will не ставлять: approves.", "will approve"),
        m("The client — третя особа однини: approves.", "approve"),
        m("Ідеться про завтра, а умова реальна → Present Simple: approves.", "approved"),
      ],
      "approve",
    ),
    gap(
      "e9",
      "Supposing you ___ a job offer from a company abroad, would you accept it? (get)",
      ["got", "were to get"],
      "У головній частині would → уявна ситуація, після supposing — Past Simple.",
      [
        m("З would у головній частині потрібен минулий час: got.", "get", "will get"),
        m("Would не ставлять в умовній частині: got.", "would get"),
      ],
      "get",
    ),
    build(
      "e10",
      "Я піду на мітап, навіть якщо піде дощ.",
      "I will go to the meetup even if it rains",
      ["rain", "whether"],
      "Even if + Present Simple; will тільки в головній частині.",
      ["even if it rains I will go to the meetup"],
    ),
    translate(
      "e11",
      "Ти можеш узяти відпустку за умови, що закінчиш цю задачу.",
      combo(
        ["You can", "You may"],
        ["take a holiday", "take a vacation", "take time off", "go on holiday", "take leave"],
        [
          "provided that",
          "provided",
          "providing that",
          "providing",
          "as long as",
          "so long as",
          "on condition that",
          "on the condition that",
        ],
        ["you finish", "you complete"],
        ["this task", "the task"],
      ),
      "За умови, що → provided (that) / as long as / on condition that + Present Simple.",
      [
        m(
          "Після provided that / as long as will не ставлять: you finish.",
          "You can take a holiday provided that you will finish this task",
          "You can take a holiday provided you will finish this task",
          "You can take a holiday as long as you will finish this task",
          "You can take a holiday on condition that you will finish this task",
          "You can take a vacation provided that you will finish this task",
          "You can take a vacation as long as you will finish this task",
        ),
        m(
          "In case — «на випадок, якщо», а тут умова: provided that / as long as.",
          "You can take a holiday in case you finish this task",
          "You can take a vacation in case you finish this task",
        ),
      ],
    ),
    translate(
      "e12",
      "Я запишу пароль на випадок, якщо забуду його.",
      [
        ...combo(
          ["I will write down the password", "I will write the password down"],
          ["in case", "just in case"],
          ["I forget it", "I forget"],
        ),
        ...combo(
          ["I am going to write down the password", "I am going to write the password down"],
          ["in case"],
          ["I forget it", "I forget"],
        ),
      ],
      "Запобіжний захід → in case + Present Simple.",
      [
        m(
          "Після in case will не ставлять: in case I forget it.",
          "I will write down the password in case I will forget it",
          "I will write the password down in case I will forget it",
        ),
        m(
          "If означало б: запишу тільки тоді, коли вже забуду. На випадок → in case.",
          "I will write down the password if I forget it",
          "I will write the password down if I forget it",
        ),
      ],
    ),
    dictation(
      "e13",
      "You can deploy on Friday as long as someone is available to monitor the logs over the weekend.",
      "As long as + Present Simple: обов'язкова умова.",
    ),
    write(
      "e14",
      "Напиши клієнтові або колезі повідомлення з умовами домовленості (терміни, доступи, оплата, зміни в задачі): 7–9 речень. Використай щонайменше п'ять різних конструкцій з уроку: provided that / as long as, in case, otherwise, even if, whether or not, unless.",
      80,
      "Hi Olena, here is a summary of what we agreed today. We can start next Monday provided that we receive the final texts by Friday. As long as the scope stays the same, the landing page will be ready in two weeks. I have added one extra day in case the review takes longer than expected. Please send all your comments in one document; otherwise some of them may get lost. The price is fixed whether or not we finish early. However, even if a change looks small, we will need to estimate it separately. We won't start any extra work unless you confirm it in writing.",
      "Умова — provided that / as long as / unless + Present Simple; запобіжний захід — in case; наслідок — otherwise.",
    ),
  ],
  cards: [
    c10(
      "on-condition-that",
      "on condition that",
      "за умови, що (формально)",
      "They agreed to help on condition that we credit them.",
      "Вони погодилися допомогти за умови, що ми на них пошлемося.",
      "Формальніше, ніж as long as. Після нього — Present Simple, без will.",
    ),
    c10(
      "whether-or-not",
      "whether or not",
      "незалежно від того, чи",
      "We will ship on Monday whether or not the client replies.",
      "Ми випускаємо в понеділок незалежно від того, чи відповість клієнт.",
      "Не ~~if or not~~. Можна розділити: whether the client replies or not.",
    ),
    c10(
      "supposing",
      "supposing",
      "припустімо, що",
      "And supposing the server goes down, who will fix it?",
      "А припустімо, сервер упаде. Хто його лагодитиме?",
    ),
    c10(
      "just-in-case",
      "just in case",
      "про всяк випадок",
      "I'll save a copy of the file, just in case.",
      "Я збережу копію файлу, про всяк випадок.",
    ),
    c10(
      "hinge-on",
      "hinge on",
      "цілком залежати від",
      "The whole schedule will hinge on the client's answer.",
      "Увесь графік залежатиме від відповіді клієнта.",
      "Hinge — дверна завіса: усе «тримається» на одній умові.",
    ),
    c10(
      "back-out",
      "back out",
      "відмовитися від домовленості, позадкувати",
      "They can't back out of the deal now.",
      "Тепер вони не можуть відмовитися від угоди.",
      "Back out **of** something.",
    ),
    c10(
      "meet-halfway",
      "meet halfway",
      "піти назустріч, зійтися посередині",
      "We can't lower the price that much, but let's meet halfway.",
      "Так сильно знизити ціну ми не можемо, але зійдімося посередині.",
      "Також meet somebody halfway.",
    ),
    c10(
      "prerequisite",
      "prerequisite",
      "обов'язкова передумова",
      "A stable API is a prerequisite for the mobile app.",
      "Стабільний API — обов'язкова передумова для мобільного застосунку.",
      "A prerequisite **for** / **of** something.",
      "ˌpriːˈrekwəzɪt",
    ),
    c10(
      "subject-to",
      "subject to",
      "за умови (чогось), залежно від",
      "The offer is subject to approval by the board.",
      "Пропозиція чинна за умови схвалення радою.",
      "Після subject to — іменник: subject to change, subject to approval.",
    ),
    c10(
      "contingency-plan",
      "contingency plan",
      "запасний план (на випадок проблем)",
      "We need a contingency plan in case the provider goes offline.",
      "Нам потрібен запасний план на випадок, якщо провайдер стане недоступним.",
      undefined,
      "kənˈtɪndʒənsi plæn",
    ),
  ],
  reading: {
    title: "Terms for the checkout redesign",
    text: "Hi Marta,\n\nThanks for the call this morning. Here is what we agreed, so that we both have it in writing.\n\nWe can start on Monday provided that your team sends us the final designs by Friday. As long as the designs don't change after that, we will deliver the new checkout in four weeks. If they do change, the deadline moves, even if the change looks small: a 'small' change to a payment form usually means retesting everything.\n\nWe will give you access to a staging site on condition that it is not shared outside your company. Please leave your feedback there rather than sending it by email; otherwise comments get lost.\n\nI have added two extra days to the plan in case the payment provider is slow to approve our test account. Supposing they take longer than that, we will build the rest of the page first and connect payments last.\n\nOne more thing: the fixed price covers the scope in the attached document, whether or not we finish early. Anything outside it will be estimated separately, unless it takes less than an hour.\n\nIf all this sounds right, just reply 'agreed' and I'll send the contract. I'm out of the office on Thursday, so I'm copying Oleh in case you have questions.\n\nBest,\nDmytro",
    glossary: [
      { en: "staging site", uk: "тестова копія сайту перед релізом" },
      { en: "scope", uk: "обсяг робіт" },
      { en: "estimate", uk: "оцінювати (час, вартість)" },
    ],
    questions: [
      q(
        "r1",
        "What has to happen before the team can start on Monday?",
        [
          "The contract has to be signed by Thursday.",
          "The final designs have to arrive by Friday.",
          "The payment provider has to approve the test account.",
        ],
        1,
        "We can start on Monday provided that your team sends us the final designs by Friday.",
      ),
      q(
        "r2",
        "Why did Dmytro add two extra days to the plan?",
        [
          "Because the payment provider may be slow to approve the test account.",
          "Because the designs will probably change.",
          "Because he is out of the office on Thursday.",
        ],
        0,
        "I have added two extra days in case the payment provider is slow to approve our test account.",
      ),
      q(
        "r3",
        "What happens to the price if the team finishes early?",
        ["It goes down.", "It is estimated again.", "It stays the same."],
        2,
        "The fixed price covers the scope, whether or not we finish early.",
      ),
    ],
  },
  speaking: {
    topic: "Домовляюся про умови: терміни, доступи, зміни",
    prompt: tutorPrompt({
      level: "b2",
      topic: "negotiating the terms of a small web project with a client",
      focus:
        "alternatives to if: provided (that), as long as, on condition that, unless, in case (as a precaution, not a condition), otherwise, even if, whether or not, supposing; present tense instead of will after all of them",
      steps: [
        "Play a client who wants a new landing page. Make requests one at a time (a shorter deadline, a lower price, extra pages, access to our repository) and ask me on what conditions I can agree.",
        "Then ask five 'Supposing…' questions about risks, ONE at a time (for example 'Supposing your designer falls ill, what will you do?'), and ask what I do in advance in case each of them happens.",
        "Finally ask me to summarise the whole agreement in five or six sentences, as if I were writing a follow-up email.",
      ],
      watch:
        "will after provided that, as long as, unless and in case ('provided that you will send'), 'in case' used instead of 'if' for a real condition, 'if or not' instead of 'whether or not', 'even' without 'if', and 'otherwise' used as if it meant 'unless'",
      start:
        "Thanks for joining the call. We need a new landing page by the end of the month. Can you do it in two weeks?",
    }),
    phrases: [
      {
        en: "We can do it by Friday provided that we get the texts today.",
        uk: "Ми встигнемо до п'ятниці за умови, що отримаємо тексти сьогодні.",
      },
      {
        en: "That's fine as long as the scope doesn't change.",
        uk: "Це нормально, якщо тільки обсяг робіт не зміниться.",
      },
      {
        en: "I've added a day in case something goes wrong.",
        uk: "Я додав день на випадок, якщо щось піде не так.",
      },
      {
        en: "Please confirm in writing; otherwise we can't start.",
        uk: "Підтвердіть, будь ласка, письмово, інакше ми не зможемо почати.",
      },
      {
        en: "The price stays the same whether or not we finish early.",
        uk: "Ціна лишається тією самою незалежно від того, чи закінчимо ми раніше.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/conditionals-zero-first-second",
      "Conditionals: zero, first and second",
      "граматика",
      "Основа для цього уроку: після provided that, as long as і unless часи ті самі, що й після if.",
    ),
    bc(
      "listening/b2/office-party-planning",
      "Office party planning",
      "аудіювання B2",
      "Колеги про щось домовляються: звертай увагу, як вони формулюють умови й запасні варіанти.",
    ),
  ],
};

const c11 = cardsFor("b2-11");
const b2_11: Lesson = {
  id: "b2-11",
  level: "b2",
  title: "It's time we fixed this",
  goal: "Можу ввічливо, але чітко сказати, що давно час зробити і чого я хотів би від себе та від інших: it's time, would rather, would prefer.",
  minutes: 30,
  grammar:
    "Unreal past: it's (high) time + Past Simple; would rather + інфінітив vs would rather + підмет + Past; I'd prefer to / I'd prefer you to / I'd prefer it if",
  vocabulary: "Побажання й пріоритети",
  theory: [
    h("Минулий час, який не про минуле"),
    p(
      "Після **it's time**, **would rather** і **I'd prefer it if** англійська ставить Past Simple, хоча йдеться про **теперішнє чи майбутнє**. Це той самий «нереальний минулий», що й у другому типі умовних (If I **had** time…) та після wish (I wish I **knew**): форма минула, значення — «зараз це не так, а хотілося б».",
    ),
    h("It's time"),
    table(
      ["Форма", "Коли", "Приклад"],
      [
        ["it's time **to** + інфінітив", "нейтрально: настав час", "It's time **to go** home."],
        [
          "it's time **for** somebody **to** + інфінітив",
          "нейтрально, з виконавцем",
          "It's time **for us to make** a decision.",
        ],
        [
          "it's time + підмет + **Past Simple**",
          "із докором: це вже мало б статися",
          "It's time we **made** a decision.",
        ],
        [
          "it's **high** / **about** time + підмет + Past Simple",
          "ще сильніше: «давно час»",
          "It's high time somebody **updated** the docs.",
        ],
      ],
    ),
    warn(
      "~~It's time we fix this~~, ~~It's time we will fix this~~ → It's time we **fixed** this. І не ~~It's time that we should fix~~. Заперечення після it's time не вживають: замість ~~It's time we didn't ignore it~~ кажуть It's time we **stopped** ignoring it.",
    ),
    h("Would rather: про себе"),
    p(
      "Коли я кажу, що волію зробити **сам**, після would rather стоїть **інфінітив без to**. Заперечення — **would rather not**. Порівняння — через **than**.",
    ),
    ex(
      ["I'd rather work from home tomorrow.", "Я б краще попрацював завтра з дому."],
      [
        "I'd rather not discuss it in the public channel.",
        "Я б не хотів обговорювати це в загальному каналі.",
      ],
      [
        "I'd rather fix it now than patch it again later.",
        "Я б краще виправив це зараз, ніж знову латав потім.",
      ],
      ["Would you rather call or write?", "Ти б волів подзвонити чи написати?"],
    ),
    h("Would rather: про когось іншого"),
    p(
      "Коли підмети **різні** (я хочу, щоб **ти** щось зробив), після would rather іде **підмет + Past Simple**. Значення теперішнє або майбутнє. Якщо йдеться про те, що **вже сталося** і про що шкодуєш, — Past Perfect.",
    ),
    table(
      ["Про що", "Форма", "Приклад"],
      [
        [
          "зараз / майбутнє",
          "would rather + підмет + **Past Simple**",
          "I'd rather you **came** to the office tomorrow.",
        ],
        [
          "заперечення",
          "would rather + підмет + **didn't**",
          "I'd rather you **didn't push** to main on Fridays.",
        ],
        [
          "минуле (жаль)",
          "would rather + підмет + **Past Perfect**",
          "I'd rather you **hadn't told** the client yesterday.",
        ],
      ],
    ),
    p(
      "Це дуже зручна ввічлива відмова. — Do you mind if I share this with the team? — **I'd rather you didn't.** Звучить м'якше, ніж Don't або No.",
    ),
    h("Would prefer"),
    table(
      ["Форма", "Приклад"],
      [
        ["would prefer **to** + інфінітив", "I'd prefer **to move** the meeting to Thursday."],
        [
          "would prefer to … **rather than** + інфінітив без to",
          "I'd prefer to call **rather than write** a long email.",
        ],
        ["would prefer + когось + **to** + інфінітив", "I'd prefer **you to send** it by email."],
        [
          "would prefer **it if** + підмет + Past Simple",
          "I'd prefer **it if you asked** me first.",
        ],
      ],
    ),
    p(
      "Різниця між would rather і would prefer лише у формі: після **rather** — інфінітив **без to**, після **prefer** — **з to**. Про постійні вподобання кажуть без would: I **prefer** tea **to** coffee. I **prefer working** in the morning.",
    ),
    warn(
      "Типові помилки: ~~I'd rather to stay~~ → I'd rather **stay**. ~~I'd prefer stay~~ → I'd prefer **to stay**. ~~I'd rather you don't call~~ → I'd rather you **didn't call**. ~~I'd rather you to come~~ → I'd rather you **came**. ~~I'd rather not to go~~ → I'd rather **not go**.",
    ),
    tip(
      "Скорочення **'d** тут завжди **would**, а не had: I**'d** rather = I **would** rather. Had ховається тільки в **'d better** (про нього наступний урок).",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "It's high time we ___ this legacy module.",
      ["rewrite", "rewrote", "will rewrite"],
      1,
      "It's high time + підмет + Past Simple: rewrote.",
    ),
    choice(
      "e2",
      "I'd rather ___ from home tomorrow, if that's OK with you.",
      ["work", "to work", "worked"],
      0,
      "Той самий підмет → would rather + інфінітив без to.",
      {
        "2": "Past Simple потрібен, тільки коли після rather стоїть інший підмет: I'd rather you worked.",
      },
    ),
    choice(
      "e3",
      "I'd rather you ___ the config without telling me.",
      ["not change", "won't change", "didn't change"],
      2,
      "Інший підмет (you) → Past Simple: didn't change.",
    ),
    choice(
      "e4",
      "I'd prefer ___ the meeting to Thursday.",
      ["move", "to move", "moved"],
      1,
      "Would prefer + інфінітив із to.",
    ),
    choice(
      "e5",
      "I'd rather you ___ the client about the delay yesterday. Now they're worried.",
      ["didn't tell", "hadn't told", "wouldn't tell"],
      1,
      "Жаль про те, що вже сталося (yesterday) → Past Perfect: hadn't told.",
      {
        "0": "Didn't tell після would rather стосується теперішнього чи майбутнього, а тут уже вчора.",
      },
    ),
    gap(
      "e6",
      "It's about time somebody ___ the documentation. (update)",
      ["updated"],
      "It's about time + підмет + Past Simple.",
      [
        m("Після it's (about) time + підмет потрібен Past Simple: updated.", "update", "updates"),
        m("Will після it's time не ставлять: updated.", "will update"),
        m("Потрібен Past Simple, а не Present Perfect: updated.", "has updated"),
      ],
      "update",
    ),
    gap(
      "e7",
      "I'd rather we ___ discuss salaries in the public channel. (not)",
      ["didn't", "did not"],
      "Після would rather + підмет заперечення будують через didn't.",
      [
        m("Після would rather + підмет — минулий час: didn't.", "don't", "do not"),
        m("Would у цій частині не повторюють: didn't.", "wouldn't", "would not"),
        m(
          "Саме not можливе тільки без підмета: I'd rather not discuss. З we потрібне didn't.",
          "not",
        ),
      ],
      "not",
    ),
    gap(
      "e8",
      "I'd prefer you ___ send the report directly to the client.",
      ["to"],
      "Would prefer + когось + to + інфінітив.",
      [
        m("Після prefer you потрібен інфінітив із to: you to send.", "would", "will", "should"),
        m("Did тут не стоїть: або you to send, або it if you sent.", "did"),
      ],
    ),
    gap(
      "e9",
      "I'd prefer it ___ you asked me before booking a call with the client.",
      ["if"],
      "I'd prefer it if + підмет + Past Simple.",
      [m("Сталий зворот: I'd prefer it if…", "that", "when")],
    ),
    build(
      "e10",
      "Я б волів, щоб ти не чіпав продакшн-базу.",
      "I would rather you did not touch the production database",
      ["to", "touching"],
      "Інший підмет → would rather you did not + інфінітив.",
    ),
    translate(
      "e11",
      "Нам давно час оновити цю бібліотеку.",
      [
        ...combo(
          ["It is high time", "It is about time", "It is time"],
          ["we updated", "we upgraded"],
          ["this library"],
        ),
        ...combo(
          ["It is high time", "It is about time", "It is time"],
          ["for us to update", "to update", "for us to upgrade", "to upgrade"],
          ["this library"],
        ),
      ],
      "Давно час → it's high time + підмет + Past Simple: we updated.",
      [
        m(
          "Після it's (high) time + підмет — Past Simple: we updated.",
          "It is high time we update this library",
          "It is about time we update this library",
          "It is time we update this library",
        ),
        m(
          "Will після it's time не ставлять: we updated.",
          "It is high time we will update this library",
          "It is time we will update this library",
        ),
        m(
          "Потрібен Past Simple, а не Present Perfect: we updated.",
          "It is high time we have updated this library",
          "It is time we have updated this library",
        ),
      ],
    ),
    translate(
      "e12",
      "Я б волів, щоб ти прийшов завтра раніше.",
      [
        ...combo(
          ["I would rather you", "I would sooner you", "I would prefer it if you"],
          ["came", "came in", "arrived"],
          ["earlier tomorrow"],
        ),
        ...combo(["I would prefer you to"], ["come", "come in", "arrive"], ["earlier tomorrow"]),
      ],
      "Інший підмет: would rather you came / would prefer you to come / would prefer it if you came.",
      [
        m(
          "Після would rather + підмет — Past Simple: you came.",
          "I would rather you come earlier tomorrow",
          "I would rather you will come earlier tomorrow",
          "I would rather you would come earlier tomorrow",
        ),
        m(
          "Після would rather to не ставлять: I'd rather you came. З to — would prefer you to come.",
          "I would rather you to come earlier tomorrow",
        ),
        m(
          "Після I'd prefer it if — Past Simple: you came.",
          "I would prefer it if you come earlier tomorrow",
          "I would prefer it if you will come earlier tomorrow",
        ),
      ],
    ),
    dictation(
      "e13",
      "I'd rather we fixed the bug properly now than patched it again next month.",
      "Would rather + підмет + Past Simple, порівняння через than.",
    ),
    write(
      "e14",
      "Напиши команді повідомлення про те, що давно час змінити у вашому проєкті чи процесах і які в тебе пріоритети: 7–9 речень. Використай it's (high) time + Past Simple, would rather + інфінітив, would rather + підмет + Past Simple, would prefer to і I'd prefer it if.",
      80,
      "Hi team, I'd like to raise a few things before we plan the next sprint. First, it's high time we updated our dependencies: some of them are three years old. I'd rather spend two days on this now than deal with a security problem later. It's also about time we wrote proper tests for the checkout. I'd prefer to start with the payment form, because it breaks most often. One more request: I'd rather you didn't merge large pull requests on Friday evenings. And I'd prefer it if we discussed urgent bugs in a call rather than in long comment threads. What do you think?",
      "Давно час — it's (high) time + Past Simple. Мій вибір — I'd rather + інфінітив. Прохання до інших — I'd rather you + Past Simple, I'd prefer it if.",
    ),
  ],
  cards: [
    c11(
      "its-high-time",
      "it's high time",
      "давно час (щоб…)",
      "It's high time we replaced this script.",
      "Нам давно час замінити цей скрипт.",
      "Після нього підмет + Past Simple, хоча йдеться про теперішнє.",
    ),
    c11(
      "long-overdue",
      "long overdue",
      "давно на часі, давно мало бути зроблене",
      "This refactoring is long overdue.",
      "Цей рефакторинг давно на часі.",
    ),
    c11(
      "technical-debt",
      "technical debt",
      "технічний борг",
      "We need to pay off some technical debt before adding features.",
      "Нам треба сплатити частину технічного боргу, перш ніж додавати функції.",
      "Debt читається без b: /det/.",
      "ˌteknɪkl ˈdet",
    ),
    c11(
      "sooner-rather-than-later",
      "sooner rather than later",
      "краще раніше, ніж пізніше; не відкладаючи",
      "We should deal with this sooner rather than later.",
      "Нам варто розібратися з цим не відкладаючи.",
    ),
    c11(
      "get-round-to",
      "get round to",
      "нарешті дійти (руками) до чогось",
      "I never get round to writing the documentation.",
      "У мене ніяк не доходять руки написати документацію.",
      "Після нього -ing: get round to doing. В американській англійській — get around to.",
    ),
    c11(
      "top-priority",
      "top priority",
      "найвищий пріоритет",
      "Security must be our top priority this quarter.",
      "Цього кварталу безпека має бути нашим найвищим пріоритетом.",
    ),
    c11(
      "on-the-back-burner",
      "on the back burner",
      "відкладений на потім (не в пріоритеті)",
      "We had to put the redesign on the back burner.",
      "Нам довелося відкласти редизайн на потім.",
      "Буквально «на задній конфорці».",
    ),
    c11(
      "bring-forward",
      "bring forward",
      "перенести на раніший час",
      "Can we bring forward the release by a week?",
      "Можемо перенести реліз на тиждень раніше?",
      "Протилежне — put back / push back.",
    ),
    c11(
      "pressing",
      "pressing",
      "нагальний, невідкладний",
      "We have more pressing problems than the logo.",
      "У нас є нагальніші проблеми, ніж логотип.",
    ),
    c11(
      "tackle",
      "tackle",
      "братися за (проблему), розв'язувати",
      "It's time to tackle the performance issues.",
      "Час братися за проблеми зі швидкодією.",
      "Без прийменника: tackle a problem, не ~~tackle with~~.",
    ),
  ],
  reading: {
    title: "Notes from Friday's retrospective",
    text: "We spent most of the hour on one topic: the deployment script. Everyone agreed that it's high time we replaced it. It was written five years ago by someone who has since left, and it fails about once a week.\n\nIhor said he would rather rewrite it from scratch than keep patching it. Lena disagreed: she'd prefer to move to the platform's built-in pipeline rather than maintain our own code at all. 'I'd rather we didn't own a tool that nobody enjoys looking after,' she said.\n\nOur manager, Viktor, listened and then set out his priorities. He would rather we finished the payment feature first, because the client is waiting for it. 'I'd prefer it if you didn't start anything new before the fifteenth,' he said. 'After that, take a full week.'\n\nNobody loved this, but it is a fair compromise. Ihor asked for only one thing: 'I'd rather you put that week in the calendar now. Otherwise it will disappear.' Viktor did so during the meeting.\n\nThere was one smaller point. Lena would prefer us to write the retro notes on the same day, not a week later. She is right, and it's about time I stopped promising and actually did it. So here they are.",
    glossary: [
      { en: "from scratch", uk: "з нуля" },
      { en: "look after", uk: "доглядати, підтримувати" },
      { en: "set out", uk: "викласти, окреслити" },
    ],
    questions: [
      q(
        "r1",
        "What does Lena want to do about the deployment script?",
        [
          "Rewrite it from scratch.",
          "Keep patching it for now.",
          "Stop maintaining it and use the platform's pipeline.",
        ],
        2,
        "She'd prefer to move to the platform's built-in pipeline rather than maintain our own code.",
      ),
      q(
        "r2",
        "What does Viktor want the team to do first?",
        ["Finish the payment feature.", "Replace the script.", "Write the retro notes."],
        0,
        "He would rather we finished the payment feature first.",
      ),
      q(
        "r3",
        "Why did Ihor ask Viktor to put the week in the calendar straight away?",
        [
          "Because the client asked for a date.",
          "Because he was afraid the week would be forgotten.",
          "Because Lena would be on holiday later.",
        ],
        1,
        "I'd rather you put that week in the calendar now. Otherwise it will disappear.",
      ),
    ],
  },
  speaking: {
    topic: "Що давно час змінити і що я волів би робити",
    prompt: tutorPrompt({
      level: "b2",
      topic: "things that are overdue in my project and my working preferences",
      focus:
        "unreal past after it's (high / about) time + subject + past simple; would rather + bare infinitive (same subject) vs would rather + subject + past simple (different subject); would prefer to do, would prefer somebody to do, I'd prefer it if + past simple",
      steps: [
        "Ask me what is long overdue in my project, my team's processes and my own habits. For each answer ask me to say it with 'It's high time…' and to explain why it hasn't happened yet.",
        "Then give me six 'Would you rather…?' choices about work, ONE at a time (for example 'Would you rather fix old bugs or build new features?'), and ask me to justify each choice with 'I'd rather … than …'.",
        "Finally play a colleague who asks to do annoying things (call me at 8 p.m., merge without a review, move the deadline). I must refuse politely with 'I'd rather you didn't…' or 'I'd prefer it if you…' and suggest an alternative.",
      ],
      watch:
        "a present tense after it's time + subject ('it's time we fix'), 'to' after would rather ('I'd rather to stay'), no 'to' after would prefer ('I'd prefer stay'), a present tense after would rather + subject ('I'd rather you don't'), and 'I'd rather you to do'",
      start:
        "Every project has something that should have been done long ago. What is it in yours? Start with 'It's high time…'",
    }),
    phrases: [
      { en: "It's high time we wrote some tests.", uk: "Нам давно час написати тести." },
      {
        en: "I'd rather fix it properly than patch it again.",
        uk: "Я б краще виправив це як слід, ніж знову латав.",
      },
      {
        en: "I'd rather you didn't merge it today.",
        uk: "Я б волів, щоб ти не зливав це сьогодні.",
      },
      {
        en: "I'd prefer to discuss it in a call.",
        uk: "Я б волів обговорити це на дзвінку.",
      },
      {
        en: "I'd prefer it if you told me in advance.",
        uk: "Я б волів, щоб ти казав мені заздалегідь.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/c1/unreal-time",
      "Unreal time",
      "граматика C1",
      "Саме ця тема: it's time, would rather, would prefer та інші звороти з нереальним минулим.",
    ),
    bc(
      "grammar/b1-b2/wishes-wish-if-only",
      "Wishes: wish and if only",
      "граматика",
      "Та сама логіка «минула форма — теперішнє значення» після wish і if only.",
    ),
  ],
};

const c12 = cardsFor("b2-12");
const b2_12: Lesson = {
  id: "b2-12",
  level: "b2",
  title: "We're not supposed to push to main",
  goal: "Можу пояснити правила команди з потрібною силою: що дозволено, що заведено, чого очікують, що вимагається, а що просто необов'язково.",
  minutes: 30,
  grammar:
    "Обов'язок і дозвіл: be allowed to, be supposed to, be expected to, be required to, had better; needn't / don't have to vs mustn't; let / make / be made to",
  vocabulary: "Правила команди",
  theory: [
    h("Шкала: від дозволу до вимоги"),
    p(
      "Must, have to і can ти вже знаєш. На рівні B2 важливо передати, **звідки** береться правило й **наскільки** воно суворе. Усі звороти з be змінюються за часами, як звичайне be: **was** allowed to, **will be** expected to, **have been** required to.",
    ),
    table(
      ["Зворот", "Що означає", "Приклад"],
      [
        ["**be allowed to**", "є дозвіл", "We **are allowed to** work from home twice a week."],
        [
          "**be supposed to**",
          "так заведено або так домовлено (але буває інакше)",
          "We**'re supposed to** get two approvals before merging.",
        ],
        [
          "**be expected to**",
          "на це розраховують, хоч це й не записане правило",
          "You **are expected to** answer messages within a few hours.",
        ],
        [
          "**be required to**",
          "офіційна вимога: закон, договір, політика компанії",
          "All staff **are required to** complete the security training.",
        ],
      ],
    ),
    h("Be supposed to: правило і реальність"),
    p(
      "**Be supposed to** часто натякає, що правило порушують: We're supposed to write tests, **but** nobody does. У запереченні це м'яка заборона: You'**re not supposed to** push to main. У минулому — план, який **не здійснився**: He **was supposed to** call me yesterday (але не подзвонив).",
    ),
    warn(
      "У цьому звороті завжди є **be** і закінчення **-d**: ~~We suppose to get approvals~~, ~~We are suppose to~~ → We **are supposed to** get approvals. Не плутай з I suppose («гадаю»).",
    ),
    h("Be allowed to, can і let"),
    p(
      "**Can** і **be allowed to** в теперішньому часі взаємозамінні. Але про **один конкретний дозвіл у минулому** кажуть **was allowed to**, а не could: Yesterday I **was allowed to** leave early. Could — це загальний дозвіл: When I was a student, I **could** work from anywhere.",
    ),
    table(
      ["Конструкція", "Форма", "Приклад"],
      [
        [
          "**let** + когось + інфінітив **без to**",
          "дозволяти",
          "The manager **lets us choose** our own tools.",
        ],
        [
          "**make** + когось + інфінітив **без to**",
          "змушувати",
          "They **made me rewrite** the whole component.",
        ],
        [
          "**be made to** + інфінітив",
          "пасив від make: тут to **з'являється**",
          "I **was made to rewrite** the whole component.",
        ],
        [
          "**be allowed to** + інфінітив",
          "пасив замість let (let пасиву не має)",
          "We **are allowed to choose** our own tools.",
        ],
      ],
    ),
    warn(
      "~~They let us to choose~~ → let us **choose**. ~~She made me to stay~~ → made me **stay**. ~~I was made stay~~ → was made **to** stay. ~~We are let to choose~~ → We **are allowed to** choose.",
    ),
    h("Had better: порада з попередженням"),
    p(
      "**Had better** (**'d better**) + інфінітив **без to** — сильна порада щодо **конкретної ситуації зараз**: якщо не зробиш, будуть неприємності. Форма had, але значення теперішнє або майбутнє. Заперечення: **had better not**.",
    ),
    ex(
      [
        "You'd better back up the database before the migration.",
        "Краще зроби копію бази перед міграцією (бо пошкодуєш).",
      ],
      ["We'd better not merge this without a review.", "Нам краще не зливати це без рев'ю."],
      ["I'd better go, or I'll miss the stand-up.", "Я краще піду, бо пропущу стендап."],
    ),
    p(
      "Для загальних порад had better не годиться: ~~You'd better drink more water~~ як життєва порада звучить як погроза. Там кажуть **should**. До старших і клієнтів had better теж краще не вживати.",
    ),
    warn(
      "~~You'd better to check~~ → You'd better **check**. ~~You would better check~~ → You **had** better check ('d тут = had). ~~You hadn't better~~, ~~You'd better don't~~ → You'd better **not** check.",
    ),
    h("Не обов'язково чи заборонено"),
    table(
      ["Форма", "Значення", "Приклад"],
      [
        [
          "**don't have to** / don't need to",
          "немає потреби, вирішуй сам",
          "You **don't have to** come to the office on Fridays.",
        ],
        [
          "**needn't** + інфінітив без to",
          "те саме, формальніше, британське",
          "You **needn't** ask permission to install an editor.",
        ],
        ["**mustn't**", "заборонено", "You **mustn't** copy client data to your own laptop."],
      ],
    ),
    p(
      "Це найчастіша пастка: українське «не мусиш», «не повинен» перекладають як mustn't. Але **mustn't = не можна**, а **don't have to = не обов'язково**. You **mustn't** reply (відповідати заборонено) — You **don't have to** reply (можеш не відповідати).",
    ),
    tip(
      "Needn't — модальне дієслово: без to і без -s (He **needn't** come). Need як звичайне дієслово — з to і з do: He **doesn't need to** come. Змішувати не можна: ~~He needn't to come~~, ~~He doesn't need come~~.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "Interns ___ deploy to production; only senior developers can.",
      ["aren't allowed to", "don't have to", "needn't"],
      0,
      "Дозволу немає → aren't allowed to.",
      {
        "1": "Don't have to означало б «не зобов'язані», а тут ідеться про заборону.",
        "2": "Needn't = не обов'язково, а не заборонено.",
      },
    ),
    choice(
      "e2",
      "You ___ come to the office on Fridays; it's entirely up to you.",
      ["mustn't", "don't have to", "aren't allowed to"],
      1,
      "It's up to you → обов'язку немає: don't have to.",
      { "0": "Mustn't — це заборона, а тут людина вирішує сама." },
    ),
    choice(
      "e3",
      "The build is failing. You ___ fix it before the manager notices.",
      ["had better", "would better", "had better to"],
      0,
      "Had better + інфінітив без to: порада з попередженням.",
    ),
    choice(
      "e4",
      "My team lead ___ the whole component from scratch.",
      ["made me to rewrite", "made me rewriting", "made me rewrite"],
      2,
      "Make + когось + інфінітив без to.",
    ),
    choice(
      "e5",
      "I ___ be on call last night, but nobody told me, so I just went to bed.",
      ["had better", "was supposed to", "was let to"],
      1,
      "План, який не здійснився → was supposed to.",
      { "2": "Let не має пасиву; до того ж ідеться не про дозвіл." },
    ),
    gap(
      "e6",
      "We were made ___ a non-disclosure agreement on the first day. (sign)",
      ["to sign"],
      "У пасиві після made з'являється to: were made to sign.",
      [
        m("В активі make me sign, але в пасиві потрібне to: were made to sign.", "sign"),
        m("Після be made — інфінітив із to: to sign.", "signing", "signed"),
      ],
      "sign",
    ),
    gap(
      "e7",
      "You'd ___ not share your password with anyone, or you'll get into trouble.",
      ["better", "best"],
      "Порада з попередженням про наслідок → had better not.",
      [
        m("You'd rather not означало б «ти б волів не…». Попередження — had better.", "rather"),
        m("Сталий зворот: had better (not).", "good"),
      ],
    ),
    gap(
      "e8",
      "Our manager doesn't let us ___ personal laptops for client work. (use)",
      ["use"],
      "Let + когось + інфінітив без to.",
      [
        m("Після let to не ставлять: let us use.", "to use"),
        m("Після let — базова форма: use.", "using", "used"),
      ],
      "use",
    ),
    gap(
      "e9",
      "All employees are ___ to complete the security training by the end of the month. (require)",
      ["required"],
      "Be required to: офіційна вимога, пасивна форма з -d.",
      [m("Після are потрібна третя форма: required.", "require", "requiring", "requires")],
      "require",
    ),
    build(
      "e10",
      "Нам не дозволено встановлювати власне програмне забезпечення.",
      "We are not allowed to install our own software",
      ["let", "installing"],
      "Be not allowed to + інфінітив. Let пасиву не має.",
    ),
    translate(
      "e11",
      "Тобі не обов'язково відповідати сьогодні.",
      [
        ...combo(
          ["You do not have to", "You do not need to", "You need not"],
          ["reply", "answer", "respond"],
          ["today"],
        ),
        ...combo(
          ["You are not required to", "You are not obliged to"],
          ["reply", "answer", "respond"],
          ["today"],
        ),
      ],
      "Не обов'язково → don't have to / don't need to / needn't.",
      [
        m(
          "Mustn't означає «заборонено». Не обов'язково — don't have to.",
          "You must not reply today",
          "You must not answer today",
          "You must not respond today",
        ),
        m(
          "Needn't — модальне дієслово, після нього to не ставлять: needn't reply.",
          "You need not to reply today",
          "You need not to answer today",
        ),
        m(
          "Should not — це порада не відповідати. Не обов'язково — don't have to.",
          "You should not reply today",
          "You should not answer today",
        ),
      ],
    ),
    translate(
      "e12",
      "Нас змусили переписати тести.",
      [
        ...combo(["We were made to", "We were forced to"], ["rewrite"], ["the tests", "our tests"]),
        ...combo(["They made us rewrite", "They forced us to rewrite"], ["the tests", "our tests"]),
      ],
      "Пасив від make: were made to + інфінітив.",
      [
        m(
          "У пасиві після made потрібне to: were made to rewrite.",
          "We were made rewrite the tests",
          "We were made rewrite our tests",
        ),
        m(
          "В активі після make to не ставлять: made us rewrite.",
          "They made us to rewrite the tests",
          "They made us to rewrite our tests",
        ),
        m(
          "Бракує be: we were made to rewrite.",
          "We made to rewrite the tests",
          "We made rewrite the tests",
        ),
      ],
    ),
    dictation(
      "e13",
      "We're supposed to get two approvals before merging, but you don't have to wait for the whole team.",
      "Be supposed to — так заведено; don't have to — не обов'язково.",
    ),
    write(
      "e14",
      "Напиши новому колезі коротку пам'ятку про правила вашої команди (графік, код-рев'ю, доступи, дзвінки): 7–9 речень. Використай be allowed to, be supposed to, be expected to або be required to, had better, don't have to або needn't, mustn't і let або make.",
      80,
      "Welcome to the team! Here are a few rules you should know. You are allowed to work from home, but you are expected to join the daily call at ten. Every pull request is supposed to be reviewed by two people, so nobody is allowed to merge their own code. You don't have to turn your camera on, and you needn't reply to messages after six. However, you mustn't share client data outside the company. All new developers are required to complete the security training in their first week. Our lead lets us choose our own tools, but he makes everyone write tests. You'd better not skip them!",
      "Дозвіл — be allowed to, let. Норма — be supposed to, be expected to. Вимога — be required to, make. Не обов'язково — don't have to, needn't. Заборона — mustn't.",
    ),
  ],
  cards: [
    c12(
      "be-allowed-to",
      "be allowed to",
      "мати дозвіл, могти (за правилами)",
      "You won't be allowed to enter without a badge.",
      "Тебе не пустять без перепустки.",
      "Замінює let у пасиві: ~~be let to~~.",
    ),
    c12(
      "be-supposed-to",
      "be supposed to",
      "мати (за правилами чи домовленістю)",
      "Wait, I might be supposed to be in a meeting right now.",
      "Стривай, здається, я зараз маю бути на нараді.",
      "Завжди з be і з -d: ~~I suppose to~~.",
    ),
    c12(
      "be-expected-to",
      "be expected to",
      "від когось очікують, що…",
      "New developers will be expected to write tests from day one.",
      "Від нових розробників очікуватимуть, що вони писатимуть тести з першого дня.",
    ),
    c12(
      "had-better",
      "had better",
      "краще б (бо будуть наслідки)",
      "You had better tell the client before they find out themselves.",
      "Краще скажи клієнтові, поки він не дізнався сам.",
      "Після нього інфінітив без to. Скорочено: you'd better.",
    ),
    c12(
      "mandatory",
      "mandatory",
      "обов'язковий (за правилами)",
      "The security training is mandatory for all staff.",
      "Навчання з безпеки обов'язкове для всіх працівників.",
      undefined,
      "ˈmændətəri",
    ),
    c12(
      "comply-with",
      "comply with",
      "дотримуватися (вимог, правил)",
      "All our sites must comply with accessibility standards.",
      "Усі наші сайти мають відповідати стандартам доступності.",
    ),
    c12(
      "exempt",
      "exempt",
      "звільнений (від обов'язку)",
      "Contractors are exempt from this rule.",
      "Підрядники звільнені від цього правила.",
      "Exempt **from** something.",
      "ɪɡˈzempt",
    ),
    c12(
      "enforce",
      "enforce",
      "забезпечувати дотримання (правила)",
      "A linter can enforce the code style automatically.",
      "Лінтер може автоматично забезпечувати дотримання стилю коду.",
    ),
    c12(
      "code-of-conduct",
      "code of conduct",
      "кодекс поведінки",
      "Every contributor has to follow the code of conduct.",
      "Кожен учасник має дотримуватися кодексу поведінки.",
    ),
    c12(
      "bend-the-rules",
      "bend the rules",
      "трохи відступити від правил, зробити виняток",
      "We can bend the rules for an urgent fix.",
      "Заради термінового виправлення можемо трохи відступити від правил.",
      "Bend — м'якше, ніж break the rules.",
    ),
  ],
  reading: {
    title: "How we work: a short guide for new joiners",
    text: "Welcome to the team! Here are the rules that people usually ask about in their first week.\n\nWorking hours are flexible. You don't have to be online at nine, but you are expected to join the daily call at 10:30 and to answer messages within a few hours. You are allowed to work from anywhere in the country; if you want to work from abroad for more than two weeks, you are required to tell HR in advance, for tax reasons.\n\nNobody is allowed to push directly to the main branch, not even the team lead. Every change is supposed to get two approvals. In practice, small fixes are sometimes merged with one, but you had better not try that in your first month.\n\nYou needn't ask permission to install development tools. However, you mustn't copy client data to your own devices. This is the one rule we never bend: last year a contractor was made to leave the project because of it.\n\nWe don't make people turn their cameras on, and we let everyone choose their own editor and operating system. Finally, you aren't supposed to work at weekends. If a deadline ever makes you feel you have to, tell your lead: it means our planning has failed, not you.",
    glossary: [
      { en: "in advance", uk: "заздалегідь" },
      { en: "in practice", uk: "на практиці, насправді" },
      { en: "contractor", uk: "підрядник" },
    ],
    questions: [
      q(
        "r1",
        "What must you do if you want to work from abroad for a month?",
        [
          "Ask the team lead for two approvals.",
          "Tell HR in advance.",
          "Nothing: you can work from anywhere.",
        ],
        1,
        "If you want to work from abroad for more than two weeks, you are required to tell HR in advance.",
      ),
      q(
        "r2",
        "What does the guide say about getting two approvals?",
        [
          "It is the rule, although small fixes sometimes get only one.",
          "It is only necessary in your first month.",
          "The team lead doesn't need them.",
        ],
        0,
        "Every change is supposed to get two approvals. In practice, small fixes are sometimes merged with one.",
      ),
      q(
        "r3",
        "Which rule is never bent?",
        [
          "Joining the daily call at 10:30.",
          "Not working at weekends.",
          "Not copying client data to your own devices.",
        ],
        2,
        "You mustn't copy client data to your own devices. This is the one rule we never bend.",
      ),
    ],
  },
  speaking: {
    topic: "Правила моєї команди: що можна, що треба, що не обов'язково",
    prompt: tutorPrompt({
      level: "b2",
      topic: "the written and unwritten rules of my development team",
      focus:
        "nuances of obligation and permission: be allowed to, be supposed to (including 'was supposed to' for things that did not happen), be expected to, be required to, had better (not) + bare infinitive, needn't / don't have to (no obligation) vs mustn't (prohibition), let / make + bare infinitive and be made to + infinitive",
      steps: [
        "Play a new colleague on your first day. Ask me about our rules one at a time: working hours, remote work, code review, deployments, meetings, cameras, working with client data.",
        "For each rule ask a follow-up: is it a strict requirement, just something people are supposed to do, or completely optional? Ask what happens in practice.",
        "Then describe four risky things you are about to do (for example 'I'm going to deploy on Friday evening') and ask me for a warning with 'You'd better (not)…'.",
        "Finally ask me what my previous job made me do and what it didn't let me do.",
      ],
      watch:
        "'mustn't' used for 'not necessary', 'to' after let / make / had better / needn't ('let us to choose', 'you'd better to check'), 'I suppose to' or 'am suppose to' without be or -d, 'would better' instead of 'had better', and 'was made do' without to",
      start:
        "Hi! It's my first day here and I don't want to break any rules. Are we allowed to work from home?",
    }),
    phrases: [
      {
        en: "We're not supposed to push directly to main.",
        uk: "У нас не заведено пушити прямо в main.",
      },
      {
        en: "You don't have to turn your camera on.",
        uk: "Камеру вмикати не обов'язково.",
      },
      {
        en: "You'd better ask before you deploy.",
        uk: "Краще спитай, перш ніж деплоїти.",
      },
      {
        en: "We're expected to reply within a few hours.",
        uk: "Від нас очікують відповіді протягом кількох годин.",
      },
      {
        en: "They let us choose our own tools.",
        uk: "Нам дозволяють самим обирати інструменти.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/modals-permission-obligation",
      "Modals: permission and obligation",
      "граматика",
      "Повтори основу (can, must, have to, be allowed to) і порівняй mustn't з don't have to.",
    ),
    bc(
      "reading/b2/cultural-expectations-leadership",
      "Cultural expectations and leadership",
      "читання B2",
      "Текст про те, чого очікують від людей на роботі: шукай звороти з expected і supposed.",
    ),
  ],
};

export const b2Unit2b: Lesson[] = [b2_10, b2_11, b2_12];
