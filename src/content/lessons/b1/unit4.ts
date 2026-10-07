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

const c19 = cardsFor("b1-19");
const b1_19: Lesson = {
  id: "b1-19",
  level: "b1",
  title: "Stop doing vs stop to do",
  goal: "Можу розповісти про свої робочі звички й процеси, не плутаючи stop doing і stop to do, remember doing і remember to do.",
  minutes: 30,
  grammar:
    "Герундій та інфінітив зі зміною значення: stop, remember, forget, try, regret, go on; дієслово + додаток + інфінітив",
  vocabulary: "Процеси й звички",
  theory: [
    h("Одне дієслово — два значення"),
    p(
      "Після більшості дієслів форма фіксована: **enjoy doing**, **decide to do**. Але є невелика група, де можливі обидві форми, і від вибору **змінюється зміст** речення. Загальна підказка: **-ing** дивиться назад або на сам процес (те, що вже було чи триває), а **to + дієслово** — уперед (те, що ще треба зробити, мета).",
    ),
    table(
      ["Дієслово", "+ -ing", "+ to do"],
      [
        [
          "stop",
          "I **stopped checking** email at night. (перестав це робити)",
          "I **stopped to check** my email. (зупинився, щоб перевірити)",
        ],
        [
          "remember",
          "I **remember sending** the file. (пам'ятаю, що надсилав)",
          "**Remember to send** the file. (не забудь надіслати)",
        ],
        [
          "forget",
          "I'll never **forget fixing** my first bug. (не забуду, як це було)",
          "I **forgot to fix** the bug. (забув зробити)",
        ],
        [
          "try",
          "**Try restarting** the server. (спробуй як експеримент: раптом допоможе)",
          "I **tried to restart** the server. (намагався, це було важко або не вийшло)",
        ],
        [
          "regret",
          "I **regret skipping** the tests. (шкодую, що зробив)",
          "We **regret to inform** you that… (з жалем повідомляємо, формально)",
        ],
        [
          "go on",
          "He **went on talking** for an hour. (продовжував те саме)",
          "He **went on to explain** the fix. (перейшов до наступного)",
        ],
      ],
    ),
    h("Stop: найчастіша пастка"),
    p(
      "**Stop doing** — дія припинилася. **Stop to do** — ти зупинив щось інше, **щоб** зробити цю дію; тут to означає мету (= in order to).",
    ),
    ex(
      [
        "We stopped using jQuery two years ago.",
        "Ми перестали користуватися jQuery два роки тому.",
      ],
      [
        "I stopped to answer a message and lost my focus.",
        "Я зупинився, щоб відповісти на повідомлення, і втратив концентрацію.",
      ],
    ),
    warn(
      "Українське «перестав робити» — це завжди **stopped doing**. ~~I stopped to smoke~~ означає «я зупинився, щоб закурити», тобто протилежне до «кинув курити» → I **stopped smoking**.",
    ),
    h("Remember і forget: спогад чи обов'язок"),
    p(
      "**Remember / forget + -ing** — про спогад: дія вже відбулася, і ти її пам'ятаєш (forget doing майже завжди звучить як **I'll never forget doing**). **Remember / forget + to do** — про завдання: спочатку згадав, потім зробив (або забув і не зробив).",
    ),
    ex(
      [
        "I remember closing the ticket.",
        "Я пам'ятаю, що закривав тікет. (закрив → тепер пам'ятаю)",
      ],
      ["I remembered to close the ticket.", "Я не забув закрити тікет. (згадав → закрив)"],
      ["Don't forget to update the branch.", "Не забудь оновити гілку."],
    ),
    h("Try: експеримент чи зусилля"),
    p(
      "**Try doing** — зробити щось, щоб побачити результат; сама дія легка. **Try to do** — докладати зусиль, і не факт, що вийде. Порівняй: **Try clearing** the cache (це просто, перевір, чи допоможе). I **tried to clear** the cache, but I didn't have access (намагався й не зміг).",
    ),
    tip(
      "Дієслова **start, begin, continue** вживаються з обома формами майже без різниці: It started raining = It started to rain. **Like, love, hate** — теж: I like working / I like to work from home. Але після **would like / would love** — тільки to: I'd like **to work** remotely.",
    ),
    h("Дієслово + додаток + інфінітив"),
    p(
      "Коли ти хочеш, щоб дію виконав **хтось інший**, англійська не вживає that. Схема: дієслово + **кого** + **to do**. Так працюють **want, would like, ask, tell, expect, need, remind, encourage, persuade, allow, advise, teach**.",
    ),
    ex(
      ["I want you to review this pull request.", "Я хочу, щоб ти переглянув цей пул-реквест."],
      ["She asked me to join the call.", "Вона попросила мене приєднатися до дзвінка."],
      ["Remind me to call the client.", "Нагадай мені зателефонувати клієнту."],
      ["The lead told us not to deploy on Fridays.", "Лід сказав нам не деплоїти по п'ятницях."],
    ),
    warn(
      "~~I want that you check it~~ → I **want you to check** it. ~~She said me to wait~~ → She **told me to wait**. Заперечення: **not** перед to — He asked me **not to** touch the config. Після **make** і **let** частки to немає: They **made me rewrite** it. **Let me check**.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "I stopped ___ the logs manually: now a script does it.",
      ["checking", "to check", "check"],
      0,
      "Перестав це робити → stopped checking.",
      { "1": "Stopped to check = зупинився, щоб перевірити. Тут дія припинилася." },
    ),
    choice(
      "e2",
      "On the way to the office I stopped ___ some coffee.",
      ["buying", "to buy", "buy"],
      1,
      "Зупинився з метою → stopped to buy.",
      { "0": "Stopped buying = перестав купувати." },
    ),
    choice(
      "e3",
      "Did you remember ___ the ticket? It's still open.",
      ["closing", "to close", "close"],
      1,
      "Обов'язок, який треба було виконати → remember to close.",
      { "0": "Remember closing = пам'ятаю, що закривав. Але тікет досі відкритий." },
    ),
    choice(
      "e4",
      "The page is slow. — Try ___ the cache, maybe it will help.",
      ["clearing", "to clearing", "clear"],
      0,
      "Експеримент «раптом допоможе» → try clearing.",
    ),
    choice(
      "e5",
      "My manager wants ___ the estimate by Friday.",
      ["that I send", "me to send", "me sending"],
      1,
      "Want + кого + to do. Конструкції want that в англійській немає.",
    ),
    gap(
      "e6",
      "I'll never forget ___ my first production bug. (fix)",
      ["fixing"],
      "Спогад про те, що було → forget + -ing.",
      [m("Forget to fix = забути зробити. Тут ідеться про спогад → fixing.", "to fix", "fix")],
      "fix",
    ),
    gap(
      "e7",
      "Don't forget ___ the branch before you start. (update)",
      ["to update"],
      "Завдання на майбутнє → forget to do.",
      [m("Те, що ще треба зробити → to update.", "updating", "update")],
      "update",
    ),
    gap(
      "e8",
      "I regret ___ the tests last sprint. (skip)",
      ["skipping", "having skipped"],
      "Шкодую про зроблене → regret + -ing.",
      [
        m(
          "Regret to do — тільки формальне «з жалем повідомляю». Про минулий вчинок → skipping.",
          "to skip",
          "skip",
        ),
      ],
      "skip",
    ),
    gap(
      "e9",
      "She described the bug and then went on ___ us the fix. (show)",
      ["to show"],
      "Перейшла до наступної дії → go on to do.",
      [
        m(
          "Went on showing = продовжувала показувати те саме. Тут нова дія → to show.",
          "showing",
          "show",
        ),
      ],
      "show",
    ),
    build(
      "e10",
      "Я пам'ятаю, що надсилав цей лист.",
      "I remember sending this email",
      ["to", "send"],
      "Спогад про зроблене → remember + -ing.",
    ),
    translate(
      "e11",
      "Я перестав перевіряти пошту вранці.",
      [
        "I stopped checking my email in the morning",
        "I stopped checking email in the morning",
        "I stopped checking my emails in the morning",
        "I stopped checking emails in the morning",
        "I stopped checking my mail in the morning",
        "I have stopped checking my email in the morning",
        "I've stopped checking email in the morning",
        "I stopped checking my email in the mornings",
        "I stopped checking email in the mornings",
      ],
      "Перестав робити → stopped + -ing.",
      [
        m(
          "Stopped to check = зупинився, щоб перевірити. «Перестав» → stopped checking.",
          "I stopped to check my email in the morning",
          "I stopped to check email in the morning",
          "I stopped check my email in the morning",
        ),
      ],
    ),
    translate(
      "e12",
      "Нагадай мені зателефонувати клієнту.",
      [
        "Remind me to call the client",
        "Remind me to phone the client",
        "Remind me to ring the client",
        "Please remind me to call the client",
        "Remind me to call the customer",
      ],
      "Remind + кого + to do.",
      [
        m(
          "Після remind + me потрібен інфінітив з to.",
          "Remind me calling the client",
          "Remind me call the client",
        ),
        m(
          "Remember — «пам'ятати» самому. «Нагадати комусь» — remind.",
          "Remember me to call the client",
        ),
      ],
    ),
    dictation(
      "e13",
      "She reminded me to update the ticket and told me not to forget about the tests.",
      "Remind / tell + кого + to do; заперечення — not to.",
    ),
    write(
      "e14",
      "Опиши свої робочі звички у 7–8 реченнях: що ти перестав робити, що намагаєшся робити, що часто забуваєш, про що шкодуєш, чого від тебе очікує команда. Використай stop, try, remember або forget, regret і хоча б одну конструкцію «дієслово + кого + to do».",
      60,
      "Last year I stopped checking my email every ten minutes, and now I answer messages three times a day. I try to start my morning with the most difficult task. I often forget to update my tickets, so my manager reminds me to do it before the daily meeting. I remember working without code reviews, and I regret wasting so much time on simple bugs. Our lead expects us to write tests for every feature. When I get stuck, I stop to take a short walk. It really helps.",
      "-ing — про те, що було або триває; to do — про те, що треба зробити, і про мету.",
    ),
  ],
  cards: [
    c19(
      "regret",
      "regret",
      "шкодувати",
      "You will not regret this decision.",
      "Ти не пошкодуєш про це рішення.",
      "Regret doing — шкодую, що зробив.",
    ),
    c19(
      "advise",
      "advise",
      "радити",
      "I advise you to make a backup first.",
      "Раджу тобі спочатку зробити резервну копію.",
      "Advise + кого + to do. Іменник — advice.",
      "/ədˈvaɪz/",
    ),
    c19(
      "encourage",
      "encourage",
      "заохочувати",
      "Good managers encourage people to ask questions.",
      "Хороші менеджери заохочують людей ставити запитання.",
      "Encourage + кого + to do.",
    ),
    c19(
      "persuade",
      "persuade",
      "переконати, вмовити",
      "I can't persuade him to use TypeScript.",
      "Я не можу вмовити його використовувати TypeScript.",
      "Persuade + кого + to do.",
      "/pəˈsweɪd/",
    ),
    c19(
      "go-on",
      "go on",
      "продовжувати",
      "We can't go on working like this.",
      "Ми не можемо й далі так працювати.",
      "Go on doing — продовжувати; go on to do — перейти до наступного.",
    ),
    c19(
      "tend-to",
      "tend to",
      "мати схильність, зазвичай (робити)",
      "I tend to check my phone too often.",
      "Я схильний надто часто перевіряти телефон.",
    ),
    c19(
      "habit",
      "habit",
      "звичка",
      "Writing tests is a good habit.",
      "Писати тести — хороша звичка.",
      "Break a habit — позбутися звички.",
    ),
    c19(
      "routine",
      "routine",
      "розпорядок, рутина",
      "A short walk is part of my daily routine.",
      "Коротка прогулянка — частина мого щоденного розпорядку.",
      undefined,
      "/ruːˈtiːn/",
    ),
    c19(
      "stick-to",
      "stick to",
      "дотримуватися (плану, правила)",
      "Try to stick to the plan.",
      "Намагайся дотримуватися плану.",
      "Stick – stuck – stuck.",
    ),
    c19(
      "keep-track",
      "keep track of",
      "стежити за, вести облік",
      "I use a board to keep track of my tasks.",
      "Я користуюся дошкою, щоб стежити за своїми завданнями.",
    ),
  ],
  reading: {
    title: "How I stopped working late",
    text: "A year ago I was always tired. I remember sitting at my desk at 10 p.m. and trying to fix one more bug. I regret spending so many evenings like that.\n\nThe change started with a simple rule from my team lead. She told me to write down everything I did during the day. I tried doing it for a week, and the result surprised me: I stopped to read messages about forty times a day. Every time, I needed ten minutes to return to my task.\n\nSo I stopped checking the chat all the time. Now I open it once an hour. At first I often forgot to answer people, so I asked a colleague to remind me. I also try to finish the hardest task before lunch.\n\nMy lead encouraged me to go on writing down my day, and I still do it. I'll never forget seeing the first week of notes: the problem was not the amount of work. It was my habits.",
    glossary: [
      { en: "write down", uk: "записувати" },
      { en: "surprise", uk: "дивувати" },
      { en: "amount", uk: "кількість, обсяг" },
    ],
    questions: [
      q(
        "r1",
        "What did the team lead tell the author to do?",
        [
          "to stop working in the evening",
          "to write down everything he did during the day",
          "to answer messages faster",
        ],
        1,
        "She told me to write down everything I did during the day.",
      ),
      q(
        "r2",
        "What does 'I stopped to read messages about forty times a day' mean?",
        [
          "He interrupted his work forty times to read messages.",
          "He no longer read messages.",
          "He read forty messages a day.",
        ],
        0,
        "Stop to do = зупинитися, щоб зробити: він сорок разів на день переривав роботу.",
      ),
      q(
        "r3",
        "What was the real problem?",
        ["the amount of work", "his colleagues", "his habits"],
        2,
        "The problem was not the amount of work. It was my habits.",
      ),
    ],
  },
  speaking: {
    topic: "Мої робочі звички й процеси",
    prompt: tutorPrompt({
      level: "b1",
      topic:
        "my working habits and team processes: what I stopped doing, what I try to do, what I forget, what I regret",
      focus:
        "verbs that change meaning with a gerund or an infinitive (stop doing / stop to do, remember doing / remember to do, forget, try doing / try to do, regret doing, go on doing / go on to do) and verb + object + infinitive (want / ask / tell / expect / remind somebody to do)",
      steps: [
        "Ask me about my habits at work: what I stopped doing, what I am trying to change, what I often forget to do, what I regret doing in my first job. Ask follow-up questions.",
        "Then ask what my manager and my teammates expect me to do, ask me to do, and tell me not to do.",
        'Finally give me four pairs (for example "I stopped to drink coffee / I stopped drinking coffee") and ask me to explain the difference in simple English.',
      ],
      watch:
        '"stop to do" used for \'no longer do\', "forget doing" for a task that was not done, "want that you do" instead of "want you to do", "said me to" instead of "told me to", and "to not" / "don\'t" instead of "not to"',
      start:
        "Let's talk about habits at work. Is there anything you stopped doing in the last year that made your work better?",
    }),
    phrases: [
      { en: "I stopped checking my email at night.", uk: "Я перестав перевіряти пошту вночі." },
      { en: "I'm trying to plan my day better.", uk: "Я намагаюся краще планувати свій день." },
      { en: "I often forget to update my tickets.", uk: "Я часто забуваю оновлювати свої тікети." },
      {
        en: "I regret not asking for help earlier.",
        uk: "Я шкодую, що не попросив про допомогу раніше.",
      },
      { en: "My lead expects me to write tests.", uk: "Мій лід очікує, що я писатиму тести." },
    ],
  },
  listening: [
    bc(
      "listening/b1/work-life-balance",
      "Work–life balance",
      "аудіювання B1",
      "Розмова про робочі звички й межі: слухай, що люди перестали або почали робити.",
    ),
    bc(
      "speaking/b1/asking-favour",
      "Asking a favour",
      "говоріння B1",
      "Як попросити когось щось зробити: конструкції з ask / want + to do наживо.",
    ),
  ],
};

const c20 = cardsFor("b1-20");
const b1_20: Lesson = {
  id: "b1-20",
  level: "b1",
  title: "If we had tested it…",
  goal: "Можу сказати, що було б інакше, якби в минулому ми вчинили по-іншому, і сформулювати уроки з помилок.",
  minutes: 30,
  grammar:
    "Third Conditional (вступ): if + Past Perfect, would have + V3; could / might have; контраст із Second Conditional",
  vocabulary: "Уроки з помилок",
  theory: [
    h("Минуле, якого вже не змінити"),
    p(
      "Third Conditional говорить про **уявне минуле**: умова не виконалася, результату не було, і виправити це вже неможливо. Саме тому він такий корисний на ретроспективах: «якби ми протестували, ми б знайшли баг» (але не протестували й не знайшли).",
    ),
    table(
      ["Частина з if (умова)", "Головна частина (результат)"],
      [
        ["if + **Past Perfect** (had + V3)", "**would have** + V3"],
        ["If we **had tested** the release,", "we **would have found** the bug."],
        ["If I **hadn't ignored** the warning,", "the site **wouldn't have crashed**."],
      ],
    ),
    p(
      "Частини можна міняти місцями. Якщо if стоїть на початку, після умови ставимо кому; якщо в середині — коми немає: We **would have found** the bug if we **had tested** the release.",
    ),
    ex(
      [
        "If you had told me, I would have helped.",
        "Якби ти мені сказав, я б допоміг. (не сказав → не допоміг)",
      ],
      [
        "If we hadn't made a backup, we would have lost everything.",
        "Якби ми не зробили резервну копію, ми б утратили все. (зробили → не втратили)",
      ],
      [
        "What would you have done if the client had said no?",
        "Що б ти зробив, якби клієнт сказав «ні»?",
      ],
    ),
    warn(
      "Після **if** ніколи не ставимо would: ~~If we would have tested it~~ → If we **had tested** it. А в головній частині не губимо have: ~~we would found~~ → we **would have found**.",
    ),
    h("Скорочення: два різні 'd"),
    p(
      "У розмові обидві частини скорочують: If **I'd** known, **I'd have** come. Перше 'd — це **had** (далі йде V3: known), друге — **would** (далі йде have). Would have часто скорочують до **would've**: I **would've** helped.",
    ),
    h("Could have і might have"),
    p(
      "Замість would have можна взяти **could have** (була б можливість) або **might have** (можливо, але не напевно).",
    ),
    ex(
      [
        "If we had started earlier, we could have finished on time.",
        "Якби ми почали раніше, ми могли б закінчити вчасно.",
      ],
      [
        "If I had checked the logs, I might have noticed the problem.",
        "Якби я перевірив логи, я, можливо, помітив би проблему.",
      ],
    ),
    h("Second чи Third?"),
    table(
      ["", "Second Conditional", "Third Conditional"],
      [
        ["Про що", "уявне **теперішнє або майбутнє**", "уявне **минуле**"],
        ["Форма", "if + Past Simple, would + V1", "if + Past Perfect, would have + V3"],
        [
          "Приклад",
          "If I **had** time, I **would help** you. (зараз часу немає)",
          "If I **had had** time, I **would have helped** you. (тоді часу не було)",
        ],
      ],
    ),
    tip(
      "Українською обидва типи звучать однаково: «якби я мав час, я б допоміг». Тому щоразу став собі запитання: це про **зараз** чи про **тоді**? Маркери минулого (yesterday, last sprint, at that time) → Third Conditional.",
    ),
    warn(
      "**Had had** — не помилка: перше had — допоміжне, друге — V3 від have. If we **had had** more time, we would have written tests.",
    ),
    h("Уроки з помилок"),
    ex(
      [
        "If we had double-checked the config, the release wouldn't have failed.",
        "Якби ми перевірили конфіг ще раз, реліз не зірвався б.",
      ],
      ["We should have asked the client earlier.", "Нам слід було запитати клієнта раніше."],
      ["In hindsight, we underestimated the task.", "Озираючись назад, ми недооцінили завдання."],
    ),
  ],
  exercises: [
    choice(
      "e1",
      "If we ___ the release, we would have found the bug.",
      ["tested", "had tested", "would have tested"],
      1,
      "Умова в минулому → if + Past Perfect.",
      { "2": "Після if не вживаємо would." },
    ),
    choice(
      "e2",
      "If I had known about the meeting, I ___.",
      ["would come", "would have come", "had come"],
      1,
      "Результат у минулому → would have + V3.",
      { "0": "Would come — це Second Conditional, про теперішнє." },
    ),
    choice(
      "e3",
      "Яке речення говорить про минуле, якого вже не змінити?",
      [
        "If I have time, I'll help you.",
        "If I had time, I would help you.",
        "If I had had time, I would have helped you.",
      ],
      2,
      "Had had + would have helped — Third Conditional: тоді часу не було.",
      { "1": "Second Conditional: уявне теперішнє." },
    ),
    choice(
      "e4",
      "We ___ the deadline if the client hadn't changed the design.",
      ["wouldn't miss", "wouldn't have missed", "didn't miss"],
      1,
      "Hadn't changed → результат теж у минулому: wouldn't have missed.",
    ),
    choice(
      "e5",
      "If you had made a backup, we ___ the data. (можливо, але не напевно)",
      ["might have saved", "must have saved", "would save"],
      0,
      "Можливий результат у минулому → might have + V3.",
    ),
    gap(
      "e6",
      "If I ___ the docs, I wouldn't have made that mistake. (read)",
      ["had read"],
      "If + Past Perfect: had read.",
      [
        m("Після if не вживаємо would.", "would have read", "would've read"),
        m(
          "Умова в минулому, якого не змінити → Past Perfect: had read.",
          "read",
          "have read",
          "did read",
        ),
      ],
      "read",
    ),
    gap(
      "e7",
      "If we had started earlier, we ___ on time. (finish)",
      [
        "would have finished",
        "'d have finished",
        "would've finished",
        "could have finished",
        "might have finished",
      ],
      "Результат у минулому → would have + V3.",
      [
        m("Would finish — про теперішнє. Про минуле → would have finished.", "would finish"),
        m("Past Perfect стоїть лише в частині з if.", "had finished"),
        m("Після would потрібне have: would have finished.", "would finished"),
      ],
      "finish",
    ),
    gap(
      "e8",
      "If she ___ me, I would have helped her. (ask)",
      ["had asked", "'d asked"],
      "If + Past Perfect.",
      [
        m(
          "Asked — це Second Conditional. Головна частина would have helped → потрібен Past Perfect.",
          "asked",
        ),
        m("Після if не вживаємо would.", "would have asked", "would ask"),
      ],
      "ask",
    ),
    gap(
      "e9",
      "The site wouldn't have crashed if we ___ the warning. (not / ignore)",
      ["hadn't ignored", "had not ignored"],
      "Заперечення в Past Perfect: hadn't + V3.",
      [
        m(
          "Про минуле, якого не змінити → Past Perfect: hadn't ignored.",
          "didn't ignore",
          "did not ignore",
          "haven't ignored",
        ),
        m("Після if не вживаємо would.", "wouldn't have ignored", "wouldn't ignore"),
      ],
      "not ignore",
    ),
    build(
      "e10",
      "Якби ти сказав мені, я б перевірив.",
      "If you had told me I would have checked",
      ["did", "check"],
      "If + had told, would have checked.",
      ["I would have checked if you had told me"],
    ),
    translate(
      "e11",
      "Якби ми це протестували, ми б знайшли баг.",
      [
        "If we had tested it, we would have found the bug",
        "If we'd tested it, we'd have found the bug",
        "If we'd tested it, we would have found the bug",
        "If we had tested it, we'd have found the bug",
        "If we had tested this, we would have found the bug",
        "If we'd tested this, we'd have found the bug",
        "If we'd tested this, we would have found the bug",
        "We would have found the bug if we had tested it",
        "We'd have found the bug if we'd tested it",
        "We would have found the bug if we'd tested it",
        "We would have found the bug if we had tested this",
        "If we had tested it, we would have found a bug",
        "If we had tested it, we would have found that bug",
      ],
      "If + Past Perfect, would have + V3.",
      [
        m(
          "Після if не вживаємо would: If we had tested it.",
          "If we would have tested it, we would have found the bug",
          "If we would test it, we would have found the bug",
        ),
        m(
          "Це Second Conditional, про теперішнє. Про минуле: had tested, would have found.",
          "If we tested it, we would find the bug",
          "If we tested it, we would have found the bug",
        ),
      ],
    ),
    translate(
      "e12",
      "Якби я знав, я б не прийшов.",
      [
        "If I had known, I would not have come",
        "If I'd known, I wouldn't have come",
        "I wouldn't have come if I had known",
        "I wouldn't have come if I'd known",
        "If I had known that, I wouldn't have come",
        "If I had known about it, I wouldn't have come",
      ],
      "If I had known, I wouldn't have come.",
      [
        m(
          "Це Second Conditional — про теперішнє. Тут минуле: had known, wouldn't have come.",
          "If I knew, I wouldn't come",
          "If I knew, I wouldn't have come",
        ),
        m(
          "Після if не вживаємо would.",
          "If I would have known, I wouldn't have come",
          "If I would know, I wouldn't have come",
        ),
      ],
    ),
    dictation(
      "e13",
      "If we had checked the config, the release wouldn't have failed.",
      "Had checked в умові, wouldn't have failed у результаті.",
    ),
    write(
      "e14",
      "Напиши 6–7 речень для ретроспективи про проєкт чи завдання, де щось пішло не так. Що сталося? Що було б інакше, якби ви вчинили по-іншому? Використай щонайменше три речення в Third Conditional (одне з could have або might have) і сформулюй один урок.",
      60,
      "Last month we released a new checkout page, and it broke on mobile phones. We had tested it only on desktop because the deadline was close. If we had tested it on a real phone, we would have found the problem in five minutes. If the client hadn't changed the design two days before the release, we could have had more time for testing. If I had asked for one more day, the manager might have agreed. In hindsight, we rushed the release. The main lesson is simple: we will never skip mobile testing again.",
      "Умова: if + had + V3. Результат: would / could / might have + V3.",
    ),
  ],
  cards: [
    c20(
      "lesson-learned",
      "lesson learned",
      "засвоєний урок, висновок",
      "The main lesson learned: test before you deploy.",
      "Головний висновок: тестуй перед деплоєм.",
      "На ретро часто в множині: lessons learned.",
    ),
    c20(
      "take-for-granted",
      "take for granted",
      "сприймати як належне, не перевіряти",
      "Never take for granted that the backup works.",
      "Ніколи не сприймай як належне, що резервна копія працює.",
      "Take it for granted that… / take something for granted.",
    ),
    c20(
      "assume",
      "assume",
      "припускати, вважати (без перевірки)",
      "Never assume that the client has read the email.",
      "Ніколи не припускай, що клієнт прочитав лист.",
      undefined,
      "/əˈsjuːm/",
    ),
    c20(
      "underestimate",
      "underestimate",
      "недооцінювати",
      "Developers often underestimate small tasks.",
      "Розробники часто недооцінюють дрібні завдання.",
    ),
    c20(
      "in-hindsight",
      "in hindsight",
      "озираючись назад",
      "In hindsight, we needed more time.",
      "Озираючись назад, нам було потрібно більше часу.",
      undefined,
      "/ɪn ˈhaɪndsaɪt/",
    ),
    c20(
      "prevent",
      "prevent",
      "запобігати",
      "Good monitoring can prevent a lot of problems.",
      "Хороший моніторинг може запобігти багатьом проблемам.",
      "Prevent something from happening.",
    ),
    c20(
      "consequence",
      "consequence",
      "наслідок",
      "Every decision has a consequence.",
      "Кожне рішення має наслідок.",
      undefined,
      "/ˈkɒnsɪkwəns/",
    ),
    c20("skip", "skip", "пропускати", "Don't skip the code review.", "Не пропускай код-рев'ю."),
    c20(
      "rush",
      "rush",
      "поспішати; робити поспіхом",
      "We must not rush the release.",
      "Ми не повинні поспішати з релізом.",
    ),
    c20(
      "overlook",
      "overlook",
      "не помітити, прогледіти",
      "It's easy to overlook a small detail.",
      "Легко прогледіти дрібну деталь.",
    ),
  ],
  reading: {
    title: "Retrospective: the newsletter mistake",
    text: "Last Tuesday we sent a test newsletter to twelve thousand real customers. Here is what happened and what we learned.\n\nMarta was preparing a new email template. She wanted to send it to the test list, but the tool showed the real list first, and she didn't notice. If the two lists had had different names, she would have seen the difference. They were called 'Customers' and 'Customers 2'.\n\nThe tool also has a confirmation window, but we had turned it off a year earlier because it annoyed everyone. If we hadn't turned it off, Marta might have stopped in time.\n\nCould it have been worse? Yes. If the email had included a discount code, we would have lost a lot of money. Luckily, it only said 'Test test test'.\n\nNobody is to blame. If I had been in Marta's place, I would have made the same mistake. In hindsight, the process was the problem. We have renamed the lists and turned the confirmation back on.",
    glossary: [
      { en: "newsletter", uk: "розсилка" },
      { en: "confirmation window", uk: "вікно підтвердження" },
      { en: "discount code", uk: "промокод на знижку" },
    ],
    questions: [
      q(
        "r1",
        "Why didn't Marta see that she had chosen the wrong list?",
        ["The lists had almost the same names.", "She was in a hurry.", "The tool was broken."],
        0,
        "If the two lists had had different names, she would have seen the difference.",
      ),
      q(
        "r2",
        "What happened to the confirmation window?",
        ["It never existed.", "The team had turned it off a year before.", "Marta ignored it."],
        1,
        "We had turned it off a year earlier because it annoyed everyone.",
      ),
      q(
        "r3",
        "Did the company lose a lot of money?",
        [
          "Yes, because of a discount code.",
          "Yes, because customers left.",
          "No, the email had no discount code.",
        ],
        2,
        "If the email had included a discount code, we would have lost a lot of money — але коду не було.",
      ),
    ],
  },
  speaking: {
    topic: "Що було б, якби… Уроки з помилок",
    prompt: tutorPrompt({
      level: "b1",
      topic:
        "a retrospective: mistakes at work and what would have happened if we had acted differently",
      focus:
        "Third Conditional (if + past perfect, would have + past participle), also could have / might have, and the contrast with the Second Conditional",
      steps: [
        "Ask me to describe a project or task where something went wrong. Then ask 'What would have happened if…?' questions about it, one at a time.",
        'Give me five short situations (for example: "You didn\'t make a backup and lost the data") and ask me to make a Third Conditional sentence about each.',
        'Then mix in three questions about the present with the Second Conditional ("What would you do if…?") so that I have to choose the right form.',
      ],
      watch:
        '"would have" after if ("if I would have known"), missing have ("I would came"), Past Simple instead of Past Perfect in the if-clause, and the Second Conditional used for a past situation',
      start:
        "Let's do a small retrospective. Tell me about a task or project that didn't go as planned. What happened?",
    }),
    phrases: [
      { en: "If I had known, I would have told you.", uk: "Якби я знав, я б тобі сказав." },
      {
        en: "If we had tested it, we would have found the bug.",
        uk: "Якби ми це протестували, ми б знайшли баг.",
      },
      { en: "We could have finished on time.", uk: "Ми могли б закінчити вчасно." },
      { en: "In hindsight, it was a mistake.", uk: "Озираючись назад, це була помилка." },
      { en: "What would you have done?", uk: "Що б ти зробив (на моєму місці тоді)?" },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/conditionals-third-mixed",
      "Conditionals: third and mixed",
      "граматика",
      "Правило й вправи на Third Conditional; мішані умовні поки можна лише переглянути.",
    ),
    bc(
      "grammar/b1-b2/conditionals-zero-first-second",
      "Conditionals: zero, first and second",
      "граматика",
      "Повтори Second Conditional, щоб чітко бачити різницю з Third.",
    ),
  ],
};

const c21 = cardsFor("b1-21");
const b1_21: Lesson = {
  id: "b1-21",
  level: "b1",
  title: "I wish we had more time",
  goal: "Можу сказати, чого мені бракує зараз, про що шкодую в минулому і що мене дратує, за допомогою wish та if only.",
  minutes: 30,
  grammar:
    "Wish / if only: + Past Simple (теперішнє), + Past Perfect (жаль про минуле), + would (роздратування); wish чи hope",
  vocabulary: "Обмеження проєкту",
  theory: [
    h("Wish — це про нереальне"),
    p(
      "**I wish** означає «шкода, що це не так» або «якби ж то…». Ми говоримо про ситуацію, яка **суперечить реальності**, тому після wish час зсувається на крок назад — так само, як в умовних реченнях після if.",
    ),
    table(
      ["Про що", "Форма", "Приклад", "Реальність"],
      [
        ["теперішнє", "wish + **Past Simple**", "I wish we **had** more time.", "часу мало"],
        [
          "здатність, можливість",
          "wish + **could**",
          "I wish I **could** help.",
          "не можу допомогти",
        ],
        [
          "минуле (жаль)",
          "wish + **Past Perfect**",
          "I wish we **had tested** it.",
          "не протестували",
        ],
        [
          "чужа поведінка (дратує)",
          "wish + **would**",
          "I wish he **would answer** his emails.",
          "не відповідає",
        ],
      ],
    ),
    h("Wish + Past Simple: шкода, що зараз не так"),
    p(
      "Форма минула, а зміст — **теперішній**. Українською це «шкода, що…» із запереченням або «якби ж…»: I wish I **knew** the answer — «шкода, що я не знаю відповіді».",
    ),
    ex(
      ["I wish we had a bigger budget.", "Шкода, що в нас немає більшого бюджету."],
      ["I wish I didn't have so many meetings.", "Якби ж у мене не було стільки мітингів."],
      ["I wish the deadline were later.", "Якби ж дедлайн був пізніше."],
    ),
    tip(
      "Після wish з I / he / she / it можна сказати і **were**, і **was**: I wish it **were** / **was** easier. Were звучить трохи формальніше; у розмові обидва варіанти нормальні.",
    ),
    h("Wish + Past Perfect: жаль про минуле"),
    p(
      "Коли шкодуєш про те, що вже сталося (або не сталося), бери **had + V3**. Це та сама форма, що в умові Third Conditional.",
    ),
    ex(
      ["I wish we had started earlier.", "Шкода, що ми не почали раніше."],
      ["I wish I hadn't agreed to this deadline.", "Шкода, що я погодився на цей дедлайн."],
    ),
    warn(
      "Зверни увагу на заперечення: українське «шкода, що **не** почали» = I wish we **had** started (без not), а «шкода, що погодився» = I wish I **hadn't** agreed. Англійське речення описує бажану картину, а не реальну.",
    ),
    h("Wish + would: мене це дратує"),
    p(
      "**Wish + would** — про дії **інших людей чи речей**, які ти хочеш змінити, але не можеш: I wish the client **would stop** changing the requirements. I wish this laptop **would work** faster.",
    ),
    warn(
      "Про себе так не кажуть: ~~I wish I would have more time~~ → I wish I **had** more time. ~~I wish I would speak German~~ → I wish I **could** speak German. І не плутай із минулим: ~~I wish I would have known~~ → I wish I **had known**.",
    ),
    h("If only"),
    p(
      "**If only** — те саме, що I wish, тільки емоційніше: «якби ж тільки!». Граматика після нього така сама: **If only** we **had** one more developer! **If only** I **had made** a backup!",
    ),
    h("Wish чи hope?"),
    p(
      "**Wish** — про нереальне або малоймовірне. **Hope** — про те, що цілком може статися, і після нього йде звичайний теперішній чи майбутній час: I **hope** you **pass** the interview. I **hope** it **will work**.",
    ),
    warn(
      "~~I wish you will pass~~ → I **hope** you pass. Виняток — сталі побажання з іменником: I **wish you luck**. We **wish you a happy birthday**.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "I wish we ___ more time. The deadline is tomorrow.",
      ["have", "had", "would have"],
      1,
      "Шкода про теперішнє → wish + Past Simple.",
      { "2": "Would після wish — тільки про чужу поведінку, що дратує." },
    ),
    choice(
      "e2",
      "I wish I ___ about this limit last month. Now it's too late.",
      ["knew", "had known", "would know"],
      1,
      "Жаль про минуле (last month) → wish + Past Perfect.",
    ),
    choice(
      "e3",
      "I wish the client ___ changing the requirements every week! It's so annoying.",
      ["would stop", "stops", "will stop"],
      0,
      "Чужа поведінка, що дратує → wish + would.",
    ),
    choice(
      "e4",
      "I ___ you get the job! Good luck tomorrow.",
      ["wish", "hope", "if only"],
      1,
      "Реальна можливість у майбутньому → hope + Present Simple.",
    ),
    choice(
      "e5",
      "If only I ___ speak German! I'd apply for that job.",
      ["can", "could", "would"],
      1,
      "Про власну здатність → could, а не would.",
    ),
    gap(
      "e6",
      "I wish the budget ___ bigger. (be)",
      ["were", "was"],
      "Теперішнє після wish → were / was.",
      [
        m("Після wish час зсувається назад: is → were / was.", "is", "will be", "be"),
        m("Would після wish — про дії, а не про стан. Тут: were / was.", "would be"),
      ],
      "be",
    ),
    gap(
      "e7",
      "I wish we ___ the estimate so quickly last week. (not / give)",
      ["hadn't given", "had not given"],
      "Жаль про минуле → hadn't + V3.",
      [
        m(
          "Last week — минуле, якого не змінити → Past Perfect: hadn't given.",
          "didn't give",
          "did not give",
          "haven't given",
        ),
        m(
          "Про минуле після wish — Past Perfect, не would.",
          "wouldn't give",
          "wouldn't have given",
        ),
      ],
      "not give",
    ),
    gap(
      "e8",
      "I wish he ___ interrupt me in every meeting. It drives me crazy. (not)",
      ["wouldn't", "would not", "didn't", "did not"],
      "Роздратування чужою звичкою → wish + wouldn't (можливо й didn't — як простий факт про теперішнє).",
      [
        m("Після wish не буває will: will → would.", "won't", "will not"),
        m(
          "Після wish час зсувається назад: doesn't → didn't / wouldn't.",
          "doesn't",
          "does not",
          "don't",
        ),
      ],
      "not",
    ),
    gap(
      "e9",
      "If only I ___ a backup yesterday! (make)",
      ["had made", "'d made"],
      "If only про минуле → Past Perfect.",
      [
        m("Yesterday — минуле, якого не змінити → had made.", "made", "make", "have made"),
        m("Після if only про минуле — Past Perfect, не would.", "would have made", "would make"),
      ],
      "make",
    ),
    build(
      "e10",
      "Шкода, що я не можу працювати віддалено.",
      "I wish I could work remotely",
      ["can", "would"],
      "Про власну можливість → wish + could.",
    ),
    translate(
      "e11",
      "Якби ж у нас було більше часу! (почни з I wish або If only)",
      ["I wish we had more time", "If only we had more time"],
      "Теперішнє → wish + Past Simple.",
      [
        m(
          "Після wish час зсувається назад: have → had.",
          "I wish we have more time",
          "If only we have more time",
        ),
        m(
          "Про власну ситуацію would не вживаємо: I wish we had.",
          "I wish we would have more time",
          "If only we would have more time",
        ),
      ],
    ),
    translate(
      "e12",
      "Шкода, що я не перевірив це вчора. (почни з I wish)",
      [
        "I wish I had checked it yesterday",
        "I wish I'd checked it yesterday",
        "I wish I had checked this yesterday",
        "I wish I'd checked this yesterday",
        "I wish I had checked that yesterday",
      ],
      "Жаль про минуле → wish + Past Perfect.",
      [
        m(
          "Yesterday — минуле: потрібен Past Perfect, had checked.",
          "I wish I checked it yesterday",
          "I wish I checked this yesterday",
        ),
        m(
          "Не would have, а had: I wish I had checked.",
          "I wish I would have checked it yesterday",
        ),
        m(
          "Англійське речення описує бажане: «шкода, що не перевірив» = I wish I had checked (без not).",
          "I wish I hadn't checked it yesterday",
          "I wish I had not checked it yesterday",
        ),
      ],
    ),
    dictation(
      "e13",
      "I wish we had more time, and I wish the client would answer faster.",
      "Had — про теперішнє, would answer — про чужу поведінку.",
    ),
    write(
      "e14",
      "Напиши 7–8 речень про обмеження свого проєкту (час, бюджет, люди, технології). Використай wish + Past Simple (двічі), wish + Past Perfect, wish + would і один раз if only. Додай одне речення з hope.",
      60,
      "Our project has a lot of constraints. I wish we had a bigger team: there are only two developers. I wish I could spend more time on tests, but the deadline is very tight. I wish we had chosen a simpler design at the start. If only we had asked the client about the mobile version earlier! I also wish the client would answer our questions faster, because we often wait for days. We can't afford another designer, so we have to make compromises. I hope the next project has a more realistic plan.",
      "Теперішнє → Past Simple / could; минуле → Past Perfect; чужа поведінка → would.",
    ),
  ],
  cards: [
    c21(
      "constraint",
      "constraint",
      "обмеження",
      "Time is our main constraint.",
      "Час — наше головне обмеження.",
      "Budget / time constraints — бюджетні / часові обмеження.",
      "/kənˈstreɪnt/",
    ),
    c21(
      "if-only",
      "if only",
      "якби ж тільки",
      "If only we had one more week!",
      "Якби ж тільки в нас був іще тиждень!",
    ),
    c21(
      "realistic",
      "realistic",
      "реалістичний",
      "We need a realistic plan.",
      "Нам потрібен реалістичний план.",
    ),
    c21(
      "afford",
      "afford",
      "дозволити собі",
      "We can't afford another designer.",
      "Ми не можемо дозволити собі ще одного дизайнера.",
      "Майже завжди з can / can't: can't afford to do.",
    ),
    c21(
      "shortage",
      "shortage",
      "нестача, брак",
      "There is a shortage of good testers.",
      "Бракує хороших тестувальників.",
      "A shortage of + іменник.",
    ),
    c21(
      "understaffed",
      "understaffed",
      "з нестачею працівників",
      "The support team is understaffed.",
      "У команді підтримки бракує людей.",
    ),
    c21(
      "compromise",
      "compromise",
      "компроміс; іти на компроміс",
      "We have to make a compromise.",
      "Нам доводиться йти на компроміс.",
      "Make / reach a compromise.",
      "/ˈkɒmprəmaɪz/",
    ),
    c21(
      "tight-deadline",
      "tight deadline",
      "стислий термін",
      "We are working to a tight deadline.",
      "Ми працюємо в стислі терміни.",
      "Також: a tight budget, a tight schedule.",
    ),
    c21(
      "overtime",
      "overtime",
      "понаднормова робота",
      "I don't want to work overtime again.",
      "Я не хочу знову працювати понаднормово.",
      "Work overtime — без артикля й прийменника.",
    ),
    c21("limited", "limited", "обмежений", "We have limited resources.", "У нас обмежені ресурси."),
  ],
  reading: {
    title: "A message to a friend",
    text: "Hi Olena,\n\nYou asked about my new project. Honestly, it's hard. We are building a booking system for a chain of clinics, and everything is limited: time, money and people.\n\nI wish we had at least one more developer. There are only two of us, and the deadline is in six weeks. I wish I could say no to new features, but the client keeps adding them. I wish he would read our emails before the calls! We explain the same things again and again.\n\nThe saddest part is the estimate. I wish we hadn't given it after one short meeting. If only we had asked more questions! We thought the old system had an API. It doesn't.\n\nStill, it's not all bad. The team is great, and I'm learning a lot about planning. I hope we finish on time. And I hope the next project has a realistic budget.\n\nI wish you were here. We could complain together over coffee.\n\nTaras",
    glossary: [
      { en: "booking system", uk: "система бронювання, запису" },
      { en: "a chain of clinics", uk: "мережа клінік" },
      { en: "complain", uk: "скаржитися" },
    ],
    questions: [
      q(
        "r1",
        "How many developers are on the project?",
        ["one", "two", "three"],
        1,
        "There are only two of us.",
      ),
      q(
        "r2",
        "What does Taras regret about the past?",
        [
          "giving the estimate after one short meeting",
          "choosing this client",
          "hiring a second developer",
        ],
        0,
        "I wish we hadn't given it after one short meeting.",
      ),
      q(
        "r3",
        "What annoys Taras about the client?",
        [
          "He doesn't pay on time.",
          "He never comes to the calls.",
          "He doesn't read their emails before the calls.",
        ],
        2,
        "I wish he would read our emails before the calls!",
      ),
    ],
  },
  speaking: {
    topic: "Обмеження проєкту: чого бракує і про що шкодую",
    prompt: tutorPrompt({
      level: "b1",
      topic:
        "project constraints: what I wish were different now, what I regret about the past, and what annoys me",
      focus:
        "wish / if only + past simple for the present (I wish we had), + could for ability, + past perfect for past regrets (I wish we had tested), + would for annoying behaviour of other people; wish versus hope",
      steps: [
        'Ask me about my current project and its limits: time, budget, people, tools. After each answer ask: "So what do you wish?"',
        "Then ask about three decisions in my career or projects that I regret, so that I use wish + past perfect.",
        "Then ask what habits of clients, colleagues or tools annoy me, so that I use wish + would. Finish by asking what I hope for next year.",
      ],
      watch:
        'present tense after wish ("I wish we have"), "I wish I would" about myself, "I wish I would have known" instead of "I wish I had known", wrong polarity ("I wish we hadn\'t started earlier" when I mean we started too late), and wish instead of hope for real future possibilities',
      start:
        "Let's talk about your current project. What is the biggest limit you have: time, money or people?",
    }),
    phrases: [
      { en: "I wish we had more time.", uk: "Шкода, що в нас немає більше часу." },
      {
        en: "I wish I could help, but I'm fully booked.",
        uk: "Я б хотів допомогти, але в мене все розписано.",
      },
      {
        en: "I wish we had asked more questions.",
        uk: "Шкода, що ми не поставили більше запитань.",
      },
      { en: "I wish he would answer faster.", uk: "Якби ж він відповідав швидше." },
      { en: "I hope we finish on time.", uk: "Сподіваюся, ми закінчимо вчасно." },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/wishes-wish-if-only",
      "Wishes: wish and if only",
      "граматика",
      "Правило з прикладами й вправами на всі три форми після wish.",
    ),
    bc(
      "listening/b1/work-life-balance",
      "Work–life balance",
      "аудіювання B1",
      "Після прослуховування скажи три речення з I wish про власний графік.",
    ),
  ],
};

const c22 = cardsFor("b1-22");
const b1_22: Lesson = {
  id: "b1-22",
  level: "b1",
  title: "However, although, despite",
  goal: "Можу обґрунтувати рішення: назвати причину, мету й чесно визнати мінуси.",
  minutes: 30,
  grammar:
    "Сполучні слова: контраст (however, although, even though, despite, in spite of, whereas), причина (because, because of, since, as, due to), мета (to, in order to, so that)",
  vocabulary: "Обґрунтування рішення",
  theory: [
    h("Головне — що стоїть після слова"),
    p(
      "Значення цих слів прості. Помилки виникають через **граматику після них**: одні з'єднують два речення, другі вимагають іменника, треті починають нове речення. Тому вчи їх разом зі схемою.",
    ),
    h("Контраст"),
    table(
      ["Слово", "Що далі", "Приклад"],
      [
        [
          "**although / though**",
          "підмет + дієслово",
          "**Although** it is expensive, it saves time.",
        ],
        [
          "**even though**",
          "підмет + дієслово (сильніше)",
          "**Even though** we tested it twice, we missed the bug.",
        ],
        [
          "**despite / in spite of**",
          "іменник або -ing",
          "**Despite** the price, we chose it. **In spite of** being tired, he stayed.",
        ],
        [
          "**however**",
          "нове речення, після слова кома",
          "It is expensive. **However,** it saves time.",
        ],
        [
          "**whereas / while**",
          "порівняння двох фактів",
          "React is a library, **whereas** Next.js is a framework.",
        ],
      ],
    ),
    warn(
      "~~Despite of the price~~ → **despite** the price або **in spite of** the price (of є лише в другому). ~~Although it is expensive, but it saves time~~ → в англійській не можна «хоча…, але…»: або although, або but. ~~Despite it was late~~ → **although** it was late / **despite the fact that** it was late.",
    ),
    p(
      "**However** не з'єднує два речення через кому. ~~It is expensive, however it saves time~~ → It is expensive. **However,** it saves time. Якщо хочеш одне речення — бери **but** або **although**.",
    ),
    h("Причина"),
    table(
      ["Слово", "Що далі", "Приклад"],
      [
        ["**because**", "підмет + дієслово", "We were late **because** the build failed."],
        ["**because of**", "іменник", "We were late **because of** the build."],
        [
          "**due to**",
          "іменник (формальніше)",
          "The release was delayed **due to** a security issue.",
        ],
        [
          "**since / as**",
          "підмет + дієслово; причина вже відома слухачеві",
          "**Since** everyone is here, let's start.",
        ],
      ],
    ),
    warn(
      "~~Because of we had no time~~ → **because** we had no time / **because of** the lack of time. І не додавай so в другій частині після because: ~~Because it was late, so we stopped~~ → **Because** it was late, we stopped.",
    ),
    h("Мета"),
    table(
      ["Слово", "Що далі", "Приклад"],
      [
        ["**to**", "дієслово", "I use TypeScript **to catch** errors early."],
        [
          "**in order to**",
          "дієслово (формальніше)",
          "We added a cache **in order to reduce** the load.",
        ],
        [
          "**so that**",
          "підмет + can / could / will / would",
          "I wrote the docs **so that** new people **can** start faster.",
        ],
      ],
    ),
    p(
      "**To / in order to** — коли той, хто діє, один і той самий. **So that** — коли в другій частині інший підмет або потрібне модальне дієслово. Заперечення: **so that** we **don't** lose data або **in order not to** lose data.",
    ),
    warn(
      "Українське «для того, щоб» тягне за собою for: ~~I learn English for to work abroad~~, ~~for work abroad~~ → I learn English **to work** abroad. **For** + іменник можливе: I need it **for work**.",
    ),
    h("Як обґрунтувати рішення"),
    ex(
      [
        "We chose this library because of its documentation.",
        "Ми обрали цю бібліотеку через її документацію.",
      ],
      [
        "Although it has some downsides, it is the safest option.",
        "Хоча вона має певні мінуси, це найбезпечніший варіант.",
      ],
      [
        "We moved to a monorepo so that the teams could share code.",
        "Ми перейшли на монорепозиторій, щоб команди могли ділитися кодом.",
      ],
      [
        "The old tool was free, whereas the new one costs money.",
        "Старий інструмент був безкоштовний, тоді як новий коштує грошей.",
      ],
    ),
    tip(
      "Схема короткого обґрунтування: **рішення + because** (причина) → **so that / to** (мета) → **although / however** (чесний мінус) → **therefore** (висновок). Чотири речення — і твоя пропозиція звучить продумано.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "___ the deadline was tight, we finished on time.",
      ["Although", "Despite", "However"],
      0,
      "Далі підмет + дієслово (the deadline was) → although.",
      { "1": "Despite потребує іменника: despite the tight deadline." },
    ),
    choice(
      "e2",
      "___ the tight deadline, we finished on time.",
      ["Although", "Despite", "Whereas"],
      1,
      "Далі тільки іменник → despite.",
    ),
    choice(
      "e3",
      "The release was delayed ___ a bug in the payment module.",
      ["because", "because of", "since"],
      1,
      "Далі іменник (a bug) → because of.",
      { "0": "Після because потрібне речення: because we found a bug." },
    ),
    choice(
      "e4",
      "I wrote the docs ___ new developers can start faster.",
      ["so that", "in order to", "due to"],
      0,
      "Далі новий підмет + can → so that.",
    ),
    choice(
      "e5",
      "React is a library, ___ Next.js is a framework.",
      ["despite", "whereas", "because"],
      1,
      "Порівняння двох фактів → whereas.",
    ),
    gap(
      "e6",
      "We chose Next.js. ___, it has some downsides.",
      ["However", "Nevertheless", "Nonetheless", "Still"],
      "Нове речення + кома → However.",
      [
        m(
          "Although і despite не стоять окремо перед комою: вони приєднують частину речення. Тут → However.",
          "Although",
          "Despite",
          "Though",
          "Even though",
        ),
      ],
    ),
    gap(
      "e7",
      "In spite ___ the problems, the launch went well.",
      ["of"],
      "In spite of + іменник.",
      [m("Стала зв'язка: in spite **of**.", "from", "off", "the", "to")],
    ),
    gap(
      "e8",
      "The meeting was moved ___ to the public holiday.",
      ["due", "owing"],
      "Due to + іменник — формальне «через».",
      [m("Because вживається з of, а не з to: because of. Тут перед to → due.", "because")],
    ),
    gap(
      "e9",
      "We use TypeScript in ___ to catch errors early.",
      ["order"],
      "In order to + дієслово — «для того, щоб».",
      [m("Стала зв'язка: in **order** to.", "purpose", "case", "so")],
    ),
    build(
      "e10",
      "Хоча це дорожче, це надійніше.",
      "Although it is more expensive it is more reliable",
      ["despite", "but"],
      "Although + підмет + дієслово; but після нього не ставимо.",
      ["It is more reliable although it is more expensive"],
    ),
    translate(
      "e11",
      "Попри ризики, ми вирішили мігрувати.",
      [
        "Despite the risks, we decided to migrate",
        "In spite of the risks, we decided to migrate",
        "We decided to migrate despite the risks",
        "We decided to migrate in spite of the risks",
        "Despite the risks, we have decided to migrate",
        "In spite of the risks, we have decided to migrate",
      ],
      "Despite / in spite of + іменник.",
      [
        m(
          "Despite — без of. Of є тільки в in spite of.",
          "Despite of the risks, we decided to migrate",
          "We decided to migrate despite of the risks",
        ),
        m(
          "Although потребує речення з дієсловом. Перед іменником → despite.",
          "Although the risks, we decided to migrate",
        ),
      ],
    ),
    translate(
      "e12",
      "Я вивчаю англійську, щоб працювати з іноземними клієнтами.",
      [
        "I am learning English to work with foreign clients",
        "I learn English to work with foreign clients",
        "I am studying English to work with foreign clients",
        "I study English to work with foreign clients",
        "I am learning English in order to work with foreign clients",
        "I learn English in order to work with foreign clients",
        "I am studying English in order to work with foreign clients",
        "I study English in order to work with foreign clients",
        "I am learning English so that I can work with foreign clients",
        "I learn English so that I can work with foreign clients",
        "I am studying English so that I can work with foreign clients",
        "I study English so that I can work with foreign clients",
        "I am learning English to work with international clients",
        "I am learning English to work with foreign customers",
      ],
      "Мета → to / in order to + дієслово або so that I can.",
      [
        m(
          "Мета з дієсловом — to work, без for.",
          "I am learning English for to work with foreign clients",
          "I learn English for to work with foreign clients",
          "I am learning English for work with foreign clients",
          "I learn English for work with foreign clients",
          "I am learning English for working with foreign clients",
        ),
      ],
    ),
    dictation(
      "e13",
      "Although the new tool is expensive, we chose it because of its support.",
      "Although + речення; because of + іменник.",
    ),
    write(
      "e14",
      "Обґрунтуй одне технічне або життєве рішення у 7–8 реченнях (вибір інструмента, перехід на нову роботу, покупка). Назви причину, мету й мінуси. Використай щонайменше шість сполучних слів з уроку: з кожної групи (контраст, причина, мета) хоча б по одному.",
      70,
      "Last year our team decided to move from JavaScript to TypeScript. We made this decision because of the number of small bugs in production. We also did it so that new developers could understand the code faster. Although the migration took three months, it was worth it. Some people were against it since they had to learn new things. However, after a few weeks everybody got used to it. Despite the extra work, we now spend less time on fixing errors. The old code was fast to write, whereas the new code is easy to maintain. Therefore, I think it was the right choice.",
      "Because / so that / although + речення; because of / despite + іменник; however — нове речення.",
    ),
  ],
  cards: [
    c22(
      "although",
      "although",
      "хоча",
      "Although it was late, we kept working.",
      "Хоча було пізно, ми працювали далі.",
      "Далі — підмет + дієслово. Без but у другій частині.",
      "/ɔːlˈðəʊ/",
    ),
    c22(
      "even-though",
      "even though",
      "хоча, попри те що (сильніше)",
      "Even though I was ill, I joined the call.",
      "Хоча я хворів, я приєднався до дзвінка.",
    ),
    c22(
      "despite",
      "despite",
      "попри, незважаючи на",
      "Despite the rain, we went for a walk.",
      "Попри дощ, ми пішли на прогулянку.",
      "Без of: despite the rain.",
    ),
    c22(
      "in-spite-of",
      "in spite of",
      "попри, незважаючи на",
      "In spite of the problems, we finished on time.",
      "Попри проблеми, ми закінчили вчасно.",
      "= despite. Тут of обов'язкове.",
    ),
    c22(
      "whereas",
      "whereas",
      "тоді як",
      "I prefer tea, whereas my wife drinks coffee.",
      "Я віддаю перевагу чаю, тоді як моя дружина п'є каву.",
      undefined,
      "/ˌweərˈæz/",
    ),
    c22(
      "due-to",
      "due to",
      "через, унаслідок (формально)",
      "The flight was cancelled due to bad weather.",
      "Рейс скасували через погану погоду.",
      "Далі — іменник.",
    ),
    c22(
      "nevertheless",
      "nevertheless",
      "проте, і все ж (формально)",
      "The plan is risky. Nevertheless, I think we should try.",
      "План ризикований. І все ж я вважаю, що варто спробувати.",
      "Як however: нове речення, після слова кома.",
      "/ˌnevəðəˈles/",
    ),
    c22(
      "therefore",
      "therefore",
      "отже, тому",
      "The tests failed. Therefore, we can't release today.",
      "Тести не пройшли. Отже, сьогодні ми не можемо випустити реліз.",
      "Формальніше за so.",
      "/ˈðeəfɔː/",
    ),
    c22(
      "downside",
      "downside",
      "мінус, недолік",
      "The only downside is the price.",
      "Єдиний мінус — ціна.",
    ),
    c22(
      "justify",
      "justify",
      "обґрунтувати, виправдати",
      "Can you justify this decision?",
      "Можеш обґрунтувати це рішення?",
    ),
  ],
  reading: {
    title: "Why we chose a headless CMS",
    text: "Last quarter our team had to choose a new content system for a client's website. Here is how we made the decision.\n\nThe old site ran on a classic CMS. It was easy to set up. However, every design change took days because the content and the templates were mixed together.\n\nWe decided to move to a headless CMS so that editors and developers could work separately. Although it costs more per month, it saves us many hours of work. The classic CMS was free, whereas the new one has a monthly fee. Despite this, the client agreed, since the total cost of changes will be lower.\n\nThere were other reasons too. We wanted to use the same content in a mobile app, and we moved the site to faster hosting in order to improve loading time.\n\nThe launch was delayed by a week due to a problem with images. In spite of the delay, the client is happy: editors now publish a page in minutes.",
    glossary: [
      { en: "headless CMS", uk: "система керування вмістом без власного фронтенду" },
      { en: "monthly fee", uk: "щомісячна плата" },
      { en: "total cost", uk: "загальна вартість" },
    ],
    questions: [
      q(
        "r1",
        "What was the main problem with the old CMS?",
        ["It was expensive.", "Design changes took days.", "It was hard to set up."],
        1,
        "Every design change took days because the content and the templates were mixed together.",
      ),
      q(
        "r2",
        "Why did the client agree to pay a monthly fee?",
        [
          "because the total cost of changes will be lower",
          "because the old CMS was closed",
          "because the editors asked for it",
        ],
        0,
        "The client agreed, since the total cost of changes will be lower.",
      ),
      q(
        "r3",
        "Why was the launch delayed?",
        ["due to the client's holiday", "due to the price", "due to a problem with images"],
        2,
        "The launch was delayed by a week due to a problem with images.",
      ),
    ],
  },
  speaking: {
    topic: "Обґрунтовую рішення",
    prompt: tutorPrompt({
      level: "b1",
      topic: "justifying a decision: a tool, a technology, a job change or a purchase",
      focus:
        "linkers of contrast (however, although, even though, despite, in spite of, whereas), reason (because, because of, since, as, due to) and purpose (to, in order to, so that)",
      steps: [
        'Play a sceptical manager. Ask me to explain a technical decision I made (for example, why I chose a framework or a tool) and challenge each reason with "But what about…?".',
        "Ask me to name the downsides honestly, so that I use although / despite / however.",
        'Then give me six pairs of short sentences and ask me to join each pair with a linker you name (for example: "It was late. We continued. — use despite").',
      ],
      watch:
        '"despite of", "although … but", "because of" + a clause, "for to" + verb for purpose, however joining two clauses with only a comma, and "so that" followed by an infinitive',
      start:
        "I've heard you want to change one of the tools in the project. Convince me: what do you want to change, and why?",
    }),
    phrases: [
      { en: "We chose it because of its documentation.", uk: "Ми обрали це через документацію." },
      {
        en: "Although it's more expensive, it saves time.",
        uk: "Хоча це дорожче, це заощаджує час.",
      },
      {
        en: "Despite the risks, I think it's worth it.",
        uk: "Попри ризики, я вважаю, що воно того варте.",
      },
      {
        en: "We did it so that the team could work faster.",
        uk: "Ми зробили це, щоб команда могла працювати швидше.",
      },
      { en: "However, there is one downside.", uk: "Проте є один мінус." },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/contrasting-ideas-although-despite-others",
      "Contrasting ideas: although, despite and others",
      "граматика",
      "Правило й вправи на although / even though / despite / in spite of.",
    ),
    bc(
      "listening/b1/making-decision",
      "Making a decision",
      "аудіювання B1",
      "Колеги зважують варіанти й обґрунтовують вибір: випиши сполучні слова, які почуєш.",
    ),
  ],
};

const c23 = cardsFor("b1-23");
const b1_23: Lesson = {
  id: "b1-23",
  level: "b1",
  title: "Figure out, run into, come up with",
  goal: "Можу розуміти й уживати найчастіші фразові дієслова на мітингах і ставити займенник у правильне місце.",
  minutes: 30,
  grammar:
    "Фразові дієслова для роботи: подільні й неподільні, місце займенника (figure it out, look into it)",
  vocabulary: "Мітинги",
  theory: [
    h("Чому без них ніяк"),
    p(
      "Фразове дієслово — це дієслово + коротке слово (**out, up, off, into, with**), які разом мають **нове значення**: run — «бігти», а **run into** a problem — «натрапити на проблему». У живій мові, особливо на мітингах, їх уживають замість «книжних» слів: не postpone, а **put off**; не discover, а **find out**.",
    ),
    table(
      ["Фразове дієслово", "Значення", "Формальний відповідник"],
      [
        ["figure out", "розібратися, з'ясувати", "understand, solve"],
        ["run into", "натрапити (на проблему, людину)", "encounter"],
        ["come up with", "придумати, запропонувати", "suggest, invent"],
        ["look into", "вивчити питання, розібратися", "investigate"],
        ["set up", "налаштувати; організувати", "configure, arrange"],
        ["roll back", "відкотити", "revert"],
        ["carry out", "провести, виконати", "perform, conduct"],
        ["put off", "відкласти", "postpone"],
        ["point out", "вказати, звернути увагу", "note, mention"],
        ["bring up", "порушити (тему)", "raise, mention"],
        ["go over", "пройтися по, переглянути", "review"],
        ["sort out", "владнати, дати лад", "resolve"],
        ["deal with", "займатися, давати раду", "handle"],
        ["catch up (on / with)", "надолужити; наздогнати", "—"],
        ["take over", "перейняти (завдання, керування)", "assume control of"],
        ["hand over", "передати (справи, завдання)", "transfer"],
      ],
    ),
    h("Подільні: додаток можна вставити всередину"),
    p(
      "У **подільних** дієсловах іменник може стояти і після, і всередині: **set up** a meeting = **set** a meeting **up**. Подільні в нашому списку: **figure out, set up, roll back, carry out, put off, point out, bring up, sort out, take over, hand over**.",
    ),
    warn(
      "Якщо додаток — **займенник** (it, them, this, me, him), він стоїть **тільки всередині**: **figure it out**, **put it off**, **roll them back**. ~~Figure out it~~, ~~put off it~~, ~~set up them~~ — помилка.",
    ),
    ex(
      [
        "Can you set up a call? — Sure, I'll set it up for Monday.",
        "Можеш організувати дзвінок? — Звісно, організую на понеділок.",
      ],
      ["The release is broken. Let's roll it back.", "Реліз зламаний. Відкотімо його."],
      ["Thanks for pointing that out.", "Дякую, що звернув на це увагу."],
    ),
    h("Неподільні: додаток завжди після"),
    p(
      "У **неподільних** дієсловах нічого не можна вставити всередину — ні іменник, ні займенник: **look into** the problem → **look into it**. Неподільні: **run into, look into, deal with, go over**.",
    ),
    p(
      "Дієслова з **трьох слів** неподільні завжди: **come up with** an idea → come up with **it**; **catch up with** the team → catch up with **them**; **run out of** time.",
    ),
    warn(
      "~~I'll look it into~~ → I'll **look into it**. ~~She came up it with~~ → She **came up with it**. ~~We ran a problem into~~ → We **ran into a problem**.",
    ),
    tip(
      "Як дізнатися, подільне дієслово чи ні? У словнику подільні записані як **figure sth out**, неподільні — як **look into sth**. А практична підказка така: якщо друге слово — справжній прийменник, що веде до додатка (**into, with, for, after**), дієслово зазвичай неподільне.",
    ),
    h("Без додатка"),
    p(
      "Частина фразових дієслів уживається взагалі без додатка: I was ill, so I need to **catch up**. The meeting **went on** for two hours. The server **broke down**. Коли додаток з'являється, потрібен прийменник: catch up **on** my tasks, catch up **with** the team.",
    ),
    h("Змінюється тільки дієслово"),
    p(
      "Час показує перша частина: run into → **ran** into, come up with → **came** up with, bring up → **brought** up, put off → **put** off, deal with → **dealt** with. Після прийменників і таких дієслів, як put off, іде -ing: We **put off releasing** the update.",
    ),
    ex(
      ["We ran into a problem with the API.", "Ми натрапили на проблему з API."],
      ["She came up with a great idea.", "Вона придумала чудову ідею."],
      ["Let's go over the plan once more.", "Пройдімося по плану ще раз."],
    ),
  ],
  exercises: [
    choice(
      "e1",
      "I can't ___ why the build fails only on the server.",
      ["figure out", "point out", "put off"],
      0,
      "Розібратися, з'ясувати → figure out.",
    ),
    choice(
      "e2",
      "We ___ a problem with the payment API yesterday.",
      ["ran into", "ran out", "came up"],
      0,
      "Натрапити на проблему → run into.",
    ),
    choice(
      "e3",
      "The release is broken. Can you ___?",
      ["roll back it", "roll it back", "roll it"],
      1,
      "Подільне дієслово + займенник → займенник усередині: roll it back.",
    ),
    choice(
      "e4",
      "Thanks for the report. I'll ___ today.",
      ["look it into", "look into it", "look into"],
      1,
      "Look into — неподільне: додаток завжди після into.",
    ),
    choice(
      "e5",
      "Half the team is ill. Let's ___ the meeting until Monday.",
      ["put off", "carry out", "point out"],
      0,
      "Відкласти → put off.",
    ),
    gap(
      "e6",
      "She came up ___ a great idea for the landing page.",
      ["with"],
      "Придумати → come up with.",
      [m("Стала зв'язка: come up **with** an idea.", "to", "for", "on")],
    ),
    gap(
      "e7",
      "I was ill last week, so I need to catch ___ on my tasks.",
      ["up"],
      "Надолужити → catch up (on something).",
      [m("Надолужити — catch **up**.", "out", "in", "on")],
    ),
    gap(
      "e8",
      "Thanks for pointing ___ the typo on the main page.",
      ["out"],
      "Вказати на щось → point out.",
      [
        m(
          "Point at / to — показати пальцем. «Звернути увагу на помилку» — point **out**.",
          "at",
          "to",
          "on",
        ),
      ],
    ),
    gap(
      "e9",
      "We carried ___ a security audit last month.",
      ["out"],
      "Провести, виконати → carry out.",
      [
        m("Carry on — продовжувати. «Провести аудит» — carry **out**.", "on"),
        m("«Провести, виконати» — carry **out**.", "off", "up"),
      ],
    ),
    build(
      "e10",
      "Я не можу в цьому розібратися.",
      "I can't figure it out",
      ["on", "in"],
      "Займенник — усередині: figure it out.",
    ),
    translate(
      "e11",
      "Ми натрапили на серйозну проблему. (run into)",
      [
        "We ran into a serious problem",
        "We have run into a serious problem",
        "We ran into a serious issue",
        "We have run into a serious issue",
      ],
      "Run into → ran into.",
      [
        m(
          "Минулий час від run — ran.",
          "We run into a serious problem",
          "We runned into a serious problem",
        ),
        m(
          "«Натрапити на» — run **into**.",
          "We ran in a serious problem",
          "We ran on a serious problem",
          "We ran to a serious problem",
        ),
      ],
    ),
    translate(
      "e12",
      "Давай відкладемо це. (put off)",
      ["Let's put it off", "Let's put this off", "Let's put that off"],
      "Займенник — усередині: put it off.",
      [m("Із займенником подільне дієслово розривається: put **it** off.", "Let's put off it")],
    ),
    dictation(
      "e13",
      "We ran into a problem, but Anna came up with a solution and we sorted it out.",
      "Ran into, came up with — неподільні; sorted it out — займенник усередині.",
    ),
    write(
      "e14",
      "Напиши короткий підсумок мітингу з 7–8 речень: що обговорили, на що натрапили, хто що запропонував, що відклали, хто чим займеться. Використай щонайменше шість фразових дієслів з уроку, і двічі — із займенником (наприклад, look into it, sort it out).",
      60,
      "Today we went over the plan for the next release. Ivan pointed out that the new search is still slow on mobile. We ran into the same problem last month, and nobody could figure it out. Olha came up with an idea: we can load the results in small parts. Ivan will look into it this week. We also talked about the old payment module. Nobody wants to deal with it now, so we put it off until May. Finally, Marta will set up a call with the client to bring up the question of the budget.",
      "Подільні: figure it out, put it off. Неподільні: look into it, deal with it.",
    ),
  ],
  cards: [
    c23(
      "run-into",
      "run into",
      "натрапити на (проблему, людину)",
      "You can run into problems with old browsers.",
      "Ти можеш натрапити на проблеми зі старими браузерами.",
      "Неподільне: run into it. Run – ran – run.",
    ),
    c23(
      "come-up-with",
      "come up with",
      "придумати, запропонувати",
      "We need to come up with a better name.",
      "Нам треба придумати кращу назву.",
      "Неподільне: come up with it. Come – came – come.",
    ),
    c23(
      "carry-out",
      "carry out",
      "провести, виконати",
      "We need to carry out more tests.",
      "Нам треба провести більше тестів.",
      "Подільне: carry them out. Не плутай із carry on — продовжувати.",
    ),
    c23(
      "put-off",
      "put off",
      "відкласти",
      "We can't put off the release again.",
      "Ми не можемо знову відкласти реліз.",
      "Подільне: put it off. Put – put – put.",
    ),
    c23(
      "catch-up",
      "catch up",
      "надолужити; наздогнати",
      "I need to catch up on my emails.",
      "Мені треба надолужити листування.",
      "Catch up on + справи; catch up with + людина.",
    ),
    c23(
      "hand-over",
      "hand over",
      "передати (справи, завдання)",
      "I need to hand over my tasks before my holiday.",
      "Мені треба передати свої завдання перед відпусткою.",
      "Подільне: hand them over.",
    ),
    c23(
      "bring-up",
      "bring up",
      "порушити (тему, питання)",
      "I'll bring up this question at the meeting.",
      "Я порушу це питання на мітингу.",
      "Подільне: bring it up. Bring – brought – brought.",
    ),
    c23(
      "go-over",
      "go over",
      "пройтися по, переглянути",
      "Let's go over the list once more.",
      "Пройдімося по списку ще раз.",
      "Неподільне: go over it.",
    ),
    c23(
      "sort-out",
      "sort out",
      "владнати, дати лад",
      "We need to sort out the access rights.",
      "Нам треба дати лад правам доступу.",
      "Подільне: sort it out.",
    ),
    c23(
      "take-over",
      "take over",
      "перейняти (завдання, керування)",
      "Can you take over this task while I'm away?",
      "Можеш перейняти це завдання, поки мене не буде?",
      "Подільне: take it over.",
    ),
  ],
  reading: {
    title: "Meeting notes: Monday sync",
    text: "Present: Anna, Ivan, Marta, Petro.\n\n1. Search page. Ivan pointed out that the new search is slow on mobile. He ran into the problem on Friday but couldn't figure it out. Anna came up with an idea: the page loads all the images at once. Ivan will look into it and report on Wednesday.\n\n2. Release. Friday's release broke the login form, so Petro rolled it back the same evening. We went over the list of changes and found the cause. Petro will sort it out today.\n\n3. Security audit. The client wants us to carry out an audit before June. Nobody has time now, so we decided to put it off until the release is stable. Marta will bring it up with the client on Thursday.\n\n4. Holidays. Ivan is away next week. Petro will take over his tasks, and Ivan will set up a short call to explain them.\n\nAnna was ill last week and needs two days to catch up.",
    glossary: [
      { en: "at once", uk: "одночасно, одразу" },
      { en: "stable", uk: "стабільний" },
      { en: "be away", uk: "бути відсутнім" },
    ],
    questions: [
      q(
        "r1",
        "Who suggested a possible cause of the slow search?",
        ["Ivan", "Anna", "Petro"],
        1,
        "Anna came up with an idea: the page loads all the images at once.",
      ),
      q(
        "r2",
        "What did Petro do on Friday evening?",
        ["He rolled back the release.", "He carried out an audit.", "He set up a call."],
        0,
        "Petro rolled it back the same evening.",
      ),
      q(
        "r3",
        "What did the team decide about the security audit?",
        ["to carry it out this week", "to cancel it", "to put it off until the release is stable"],
        2,
        "We decided to put it off until the release is stable.",
      ),
    ],
  },
  speaking: {
    topic: "Мітинг: проблеми, ідеї, домовленості",
    prompt: tutorPrompt({
      level: "b1",
      topic: "a team meeting: problems we ran into, ideas, what to put off and who deals with what",
      focus:
        "phrasal verbs for work (figure out, run into, come up with, look into, set up, roll back, carry out, put off, catch up, point out, bring up, go over, sort out, deal with, take over), separable versus inseparable verbs and the position of the pronoun (figure it out, look into it)",
      steps: [
        "Run a short stand-up meeting with me as my team lead: ask what I ran into yesterday, whether I figured it out, what I want to bring up, and what we should put off.",
        'Then say ten sentences with a formal verb (for example: "We must postpone the meeting", "I will investigate the problem") and ask me to say each one with a phrasal verb.',
        'Finally ask me short questions that I must answer with a pronoun (for example: "Did you set up the call?" — "Yes, I set it up.").',
      ],
      watch:
        'the pronoun after a separable verb ("figure out it", "put off it"), a pronoun inside an inseparable verb ("look it into"), wrong particles ("come up to an idea", "point at a mistake"), and wrong past forms ("runned into", "bringed up")',
      start: "Good morning! Let's start our stand-up. Did you run into any problems yesterday?",
    }),
    phrases: [
      { en: "I ran into a problem with the build.", uk: "Я натрапив на проблему зі збіркою." },
      { en: "I can't figure it out.", uk: "Я не можу в цьому розібратися." },
      {
        en: "I'll look into it and get back to you.",
        uk: "Я розберуся в цьому й повернуся до тебе з відповіддю.",
      },
      { en: "Let's put it off until next week.", uk: "Відкладімо це до наступного тижня." },
      { en: "Thanks for pointing that out.", uk: "Дякую, що звернув на це увагу." },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/phrasal-verbs",
      "Phrasal verbs",
      "граматика",
      "Подільні й неподільні фразові дієслова з вправами на порядок слів.",
    ),
    bc(
      "listening/b1/team-meeting-about-diversity",
      "A team meeting about diversity",
      "аудіювання B1",
      "Справжній робочий мітинг: слухай, як порушують теми й домовляються про наступні кроки.",
    ),
  ],
};

export const b1Unit4: Lesson[] = [b1_19, b1_20, b1_21, b1_22, b1_23];
