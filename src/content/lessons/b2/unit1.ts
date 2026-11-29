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

const c01 = cardsFor("b2-01");
const b2_01: Lesson = {
  id: "b2-01",
  level: "b2",
  title: "By the time we noticed…",
  goal: "Можу зв'язно розповісти, як розвивався інцидент: що сталося, що відбувалося на тлі, що трапилося раніше і скільки це вже тривало на той момент.",
  minutes: 30,
  grammar:
    "Narrative tenses: Past Simple, Past Continuous, Past Perfect і Past Perfect Continuous (had been doing vs had done)",
  vocabulary: "Розбір інциденту: причини, перебіг, наслідки",
  theory: [
    h("Чотири часи однієї розповіді"),
    p(
      "Розповідь про минуле тримається на чотирьох часах, і кожен має свою роль. **Past Simple** рухає сюжет уперед, **Past Continuous** малює тло, а два перфектні часи дають змогу **озирнутися назад** від тієї точки, до якої дійшла розповідь.",
    ),
    table(
      ["Час", "Роль у розповіді", "Приклад"],
      [
        [
          "Past Simple",
          "головні події одна за одною",
          "The alert **fired**, Marta **opened** the dashboard and **called** the team.",
        ],
        [
          "Past Continuous",
          "тло: що тривало саме в ту мить",
          "We **were sitting** in a meeting when the alert fired.",
        ],
        [
          "Past Perfect",
          "те, що сталося раніше й уже завершилося (результат, кількість)",
          "By then three hundred orders **had failed**.",
        ],
        [
          "Past Perfect Continuous",
          "те, що почалося раніше і тривало аж до тієї миті",
          "The service **had been returning** errors for an hour.",
        ],
      ],
    ),
    h("Past Perfect Continuous: форма"),
    table(
      ["", "Форма", "Приклад"],
      [
        ["ствердження", "had been + дієслово з -ing", "The queue **had been growing** all night."],
        [
          "заперечення",
          "had not (hadn't) been + -ing",
          "The backup **hadn't been running** since May.",
        ],
        [
          "запитання",
          "had + підмет + been + -ing",
          "How long **had** it **been happening** before you noticed?",
        ],
      ],
    ),
    p(
      "Форма однакова для всіх осіб. У мовленні had скорочується: **I'd been waiting**, **they'd been testing**. Типові супутники — **for, since, all night, all morning, how long**.",
    ),
    h("Had been doing чи had done"),
    table(
      ["", "had been doing", "had done"],
      [
        ["у центрі уваги", "сам процес і його тривалість", "результат або кількість"],
        ["запитання", "how long?", "how many? how much? how many times?"],
        [
          "приклад",
          "The script **had been writing** logs all weekend.",
          "The script **had written** two million files.",
        ],
        [
          "приклад",
          "She **had been debugging** since six in the morning.",
          "She **had** already **found** two of the three bugs.",
        ],
      ],
    ),
    p(
      "Past Perfect Continuous також пояснює **стан, який було видно** в ту мить: He looked exhausted because he **had been working** all night. The office was hot: the servers **had been running** at full load.",
    ),
    warn(
      "Дієслова стану (**know, be, have** у значенні «мати», **want, need, belong, understand**) не мають форми з -ing, навіть коли йдеться про тривалість: ~~We had been knowing about the bug for weeks~~ → We **had known** about the bug for weeks. ~~The site had been being down for an hour~~ → The site **had been** down for an hour.",
    ),
    h("Was doing чи had been doing"),
    p(
      "**Past Continuous** показує, що дія тривала в певну мить, і нічого не каже про те, коли вона почалася. Щойно з'являється **тривалість до тієї миті** (for an hour, since Monday), потрібен **Past Perfect Continuous**.",
    ),
    ex(
      [
        "When I joined the call, they were discussing the outage.",
        "Коли я приєднався до дзвінка, вони обговорювали збій (саме в ту мить).",
      ],
      [
        "When I joined the call, they had been discussing the outage for an hour.",
        "Коли я приєднався до дзвінка, вони обговорювали збій уже годину.",
      ],
    ),
    p(
      "Українською в обох реченнях стоїть «обговорювали», тому орієнтуйся на слова **«вже», «уже годину», «з понеділка»**: вони майже завжди означають had been doing, а не ~~were discussing for an hour~~.",
    ),
    h("By the time…"),
    p(
      "**By the time** означає «на той момент, коли». У підрядній частині стоїть **Past Simple**, у головній — перфектний час, бо дія відбулася або тривала **до** цього моменту.",
    ),
    ex(
      [
        "By the time we noticed, the data had already been lost.",
        "Коли ми помітили, дані вже було втрачено.",
      ],
      [
        "By the time the engineer logged in, the queue had been growing for forty minutes.",
        "Коли інженер увійшов у систему, черга росла вже сорок хвилин.",
      ],
    ),
    warn(
      "Типові помилки: ~~We had been waited for an hour~~ → We **had been waiting**. ~~When I came, they have been arguing for an hour~~ → they **had been arguing** (розповідь у минулому — have стає had). ~~By the time we had noticed, the site went down~~ → By the time we **noticed**, the site **had gone** down. ~~It had been failing three times~~ → It **had failed** three times (кількість разів — had done).",
    ),
    tip(
      "Не став Past Perfect у кожне речення. Якщо події йдуть у тому порядку, в якому відбувалися, досить Past Simple: We **found** the bug, **fixed** it and **deployed** the patch. Перфектний час потрібен лише там, де ти **повертаєшся назад**: We found the bug. Somebody **had changed** the config the day before.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "By the time we noticed the problem, the service ___ errors for almost an hour.",
      ["was returning", "had been returning", "has been returning"],
      1,
      "Тривалість до моменту в минулому (for almost an hour) → had been + -ing.",
      {
        "0": "Was returning не поєднується з тривалістю «вже майже годину до тієї миті».",
        "2": "Розповідь у минулому: has been стає had been.",
      },
    ),
    choice(
      "e2",
      "The disk was full because the script ___ 40,000 log files during the night.",
      ["had been creating", "was creating", "had created"],
      2,
      "Названо кількість (40,000 files) — це результат, тому had done, а не had been doing.",
    ),
    choice(
      "e3",
      "At 3:15, while we ___ the logs, the second alert came in.",
      ["were reading", "read", "had read"],
      0,
      "Тло, на якому сталася коротка подія: while + Past Continuous.",
    ),
    choice(
      "e4",
      "Anna looked exhausted at the stand-up: she ___ the outage all night.",
      ["is dealing with", "had been dealing with", "has been dealing with"],
      1,
      "Стан, який було видно в минулому (looked exhausted), пояснюємо через had been + -ing.",
    ),
    choice(
      "e5",
      "We ___ about the memory leak for weeks before it finally took the site down.",
      ["had been knowing", "had known", "were knowing"],
      1,
      "Know — дієслово стану, форми з -ing не має: had known, навіть із for weeks.",
    ),
    gap(
      "e6",
      "By the time the on-call engineer logged in, the queue ___ growing for forty minutes. (два слова)",
      ["had been"],
      "Процес тривав сорок хвилин до моменту в минулому → had been growing.",
      [
        m("Із тривалістю до моменту в минулому потрібен перфектний час: had been growing.", "was"),
        m("Розповідь у минулому: не has been, а had been.", "has been", "have been"),
        m("Бракує been: had been growing.", "had"),
      ],
    ),
    gap(
      "e7",
      "The customers were furious: they had been ___ for a reply since Monday. (wait)",
      ["waiting"],
      "Had been + дієслово з -ing.",
      [
        m("Після had been в активі — форма з -ing: waiting.", "waited", "wait"),
        m("Had been — це вже допоміжна частина, потрібне лише waiting.", "been waiting"),
      ],
      "wait",
    ),
    gap(
      "e8",
      "When we finally found the bug, it ___ already corrupted three hundred records. (have)",
      ["had"],
      "Раніше за іншу минулу подію + кількість (three hundred records) → had corrupted.",
      [
        m("Розповідь у минулому: has стає had.", "has", "have"),
        m("Названо кількість записів, тобто результат: had corrupted, без been.", "had been"),
      ],
      "have",
    ),
    gap(
      "e9",
      "The server crashed while the nightly backup ___ running. (be)",
      ["was"],
      "Тло для події crashed: while + Past Continuous.",
      [
        m("Тут немає тривалості «вже скільки» — просто дія в ту мить: was running.", "had been"),
        m("The backup — однина → was.", "were"),
        m("Розповідь у минулому: was.", "is"),
      ],
      "be",
    ),
    build(
      "e10",
      "Як довго сервер втрачав дані, перш ніж ви це помітили?",
      "How long had the server been losing data before you noticed",
      ["has", "being"],
      "How long + had + підмет + been + -ing: тривалість до моменту в минулому.",
    ),
    translate(
      "e11",
      "Коли я приєднався до дзвінка, вони обговорювали проблему вже годину.",
      [
        "When I joined the call, they had been discussing the problem for an hour",
        "When I joined the call, they had already been discussing the problem for an hour",
        "When I joined the call, they had been discussing the issue for an hour",
        "When I joined the call, they had already been discussing the issue for an hour",
        "They had been discussing the problem for an hour when I joined the call",
        "They had already been discussing the problem for an hour when I joined the call",
        "They had been discussing the issue for an hour when I joined the call",
        "They had already been discussing the issue for an hour when I joined the call",
        "By the time I joined the call, they had been discussing the problem for an hour",
        "By the time I joined the call, they had been discussing the issue for an hour",
      ],
      "«Уже годину» до моменту в минулому → had been discussing for an hour.",
      [
        m(
          "Were discussing не поєднується з «уже годину»: потрібне had been discussing.",
          "When I joined the call, they were discussing the problem for an hour",
          "When I joined the call, they were already discussing the problem for an hour",
          "When I joined the call, they were discussing the issue for an hour",
        ),
        m(
          "Розповідь у минулому: have been стає had been.",
          "When I joined the call, they have been discussing the problem for an hour",
          "When I joined the call, they have already been discussing the problem for an hour",
          "When I joined the call, they have been discussing the issue for an hour",
        ),
        m(
          "Тривалість процесу → had been discussing, а не had discussed.",
          "When I joined the call, they had discussed the problem for an hour",
          "When I joined the call, they had already discussed the problem for an hour",
        ),
      ],
    ),
    translate(
      "e12",
      "Ми не могли увійти, бо хтось змінив пароль.",
      [
        "We couldn't log in because someone had changed the password",
        "We couldn't log in because somebody had changed the password",
        "We couldn't sign in because someone had changed the password",
        "We couldn't sign in because somebody had changed the password",
        "We weren't able to log in because someone had changed the password",
        "We weren't able to log in because somebody had changed the password",
        "We weren't able to sign in because someone had changed the password",
        "We weren't able to sign in because somebody had changed the password",
        "We were unable to log in because someone had changed the password",
        "We were unable to log in because somebody had changed the password",
        "We couldn't log in as someone had changed the password",
        "We couldn't log in since someone had changed the password",
      ],
      "Пароль змінили раніше, ніж ми спробували увійти → had changed.",
      [
        m(
          "Зміна пароля сталася раніше й пояснює ситуацію: у розповіді це had changed.",
          "We couldn't log in because someone changed the password",
          "We couldn't log in because somebody changed the password",
          "We couldn't sign in because someone changed the password",
        ),
        m(
          "Розповідь у минулому: has changed стає had changed.",
          "We couldn't log in because someone has changed the password",
          "We couldn't log in because somebody has changed the password",
        ),
        m(
          "Тут важливий результат (пароль уже інший), а не процес: had changed.",
          "We couldn't log in because someone had been changing the password",
        ),
      ],
    ),
    dictation(
      "e13",
      "By the time we rolled back the release, customers had been complaining for over an hour.",
      "By the time + Past Simple, а в головній частині had been + -ing із тривалістю.",
    ),
    write(
      "e14",
      "Напиши короткий розбір інциденту (справжнього або вигаданого), 8–9 речень: що сталося, що команда робила в ту мить, що відбулося раніше і скільки це вже тривало. Використай усі чотири часи: Past Simple, Past Continuous, Past Perfect і щонайменше двічі Past Perfect Continuous. Одне речення почни з By the time.",
      80,
      "Last Thursday our search stopped working for about ninety minutes. When the first complaint arrived, most of the team were having lunch, so nobody was watching the dashboard. By the time I opened it, the search service had been timing out for half an hour, and more than two thousand requests had failed. At first we thought the problem was in the release that we had deployed that morning, so we rolled it back. Nothing changed. Then Ihor noticed that the index had not been updated since Tuesday. A scheduled job had been failing silently for two days because somebody had renamed a config file. We restored the file, rebuilt the index, and the search came back. While we were fixing it, support was replying to the customers who had been waiting.",
      "Події по черзі — Past Simple, тло — Past Continuous, крок назад із результатом — had done, крок назад із тривалістю — had been doing.",
    ),
  ],
  cards: [
    c01(
      "go-unnoticed",
      "go unnoticed",
      "залишитися непоміченим",
      "A small memory leak can go unnoticed for months.",
      "Невеликий витік пам'яті може місяцями залишатися непоміченим.",
      "Go + прикметник із un-: go unanswered, go unreported.",
    ),
    c01(
      "false-alarm",
      "false alarm",
      "хибна тривога",
      "Luckily, the alert was a false alarm.",
      "На щастя, сповіщення виявилося хибною тривогою.",
    ),
    c01(
      "fail-silently",
      "fail silently",
      "падати непомітно, без повідомлення про помилку",
      "A background job should never fail silently.",
      "Фонове завдання ніколи не повинно падати непомітно.",
    ),
    c01(
      "come-to-light",
      "come to light",
      "з'ясуватися, випливти",
      "The real problem did not come to light until the audit.",
      "Справжня проблема з'ясувалася лише під час аудиту.",
    ),
    c01(
      "kick-in",
      "kick in",
      "спрацювати, почати діяти",
      "The fallback should kick in when the main server fails.",
      "Резервний варіант має спрацювати, коли основний сервер відмовить.",
    ),
    c01(
      "aftermath",
      "aftermath",
      "наслідки, період після (неприємної події)",
      "We had to deal with the aftermath of the outage for a week.",
      "Ми тиждень розгрібали наслідки збою.",
      "In the aftermath of + подія.",
    ),
    c01(
      "wake-up-call",
      "wake-up call",
      "тривожний сигнал, урок на майбутнє",
      "The data loss was a wake-up call for the whole team.",
      "Втрата даних стала тривожним сигналом для всієї команди.",
    ),
    c01(
      "pile-up",
      "pile up",
      "накопичуватися",
      "Requests start to pile up when the worker is slow.",
      "Запити починають накопичуватися, коли воркер працює повільно.",
    ),
    c01(
      "out-of-the-blue",
      "out of the blue",
      "зненацька, як грім серед ясного неба",
      "The error appeared out of the blue on a quiet Sunday.",
      "Помилка з'явилася зненацька тихої неділі.",
    ),
    c01(
      "grind-to-a-halt",
      "grind to a halt",
      "поступово зупинитися, стати",
      "Without the cache the whole site will grind to a halt.",
      "Без кешу весь сайт поступово зупиниться.",
    ),
  ],
  reading: {
    title: "Incident review: the checkout outage",
    text: "Last Tuesday our checkout went down for almost two hours. Here is what happened.\n\nAt 9:40 a customer wrote to support: she had been trying to pay for twenty minutes, and the page kept freezing. At that moment nobody on the team was looking at the dashboard, because we were sitting in the sprint planning meeting. When Marta finally opened the monitoring page at 10:05, she saw that the payment service had been returning errors since 9:15. By then more than three hundred orders had failed.\n\nAt first we suspected the release that Oleh had deployed the evening before. We rolled it back, but nothing changed. Then Marta noticed that the disk on the database server was full. A debugging script, which somebody had started on Friday and had forgotten to stop, had been writing logs all weekend. It had created over two million files.\n\nWe deleted the logs, and by 11:30 the checkout was working again. While we were cleaning up, the support team was answering customers who had been waiting all morning.\n\nThe disk space alert had actually fired on Sunday night, but it had gone unnoticed because it was sent to a channel that nobody had been reading for months.",
    glossary: [
      { en: "keep freezing", uk: "постійно зависати" },
      { en: "suspect", uk: "підозрювати" },
      { en: "fire (про сповіщення)", uk: "спрацювати" },
    ],
    extra: {
      title: "When the lights went out",
      text: "By the time I reached the community hall, the concert had already started. The volunteers had been preparing for weeks, and every seat was taken. A local singer was halfway through her second song when the lights went out and the microphone stopped working.\n\nAt first we assumed there had been a power cut in the whole building. But the lights in the kitchen were still on. One volunteer went to find the caretaker while the rest of us guided people away from the dark staircase. The singer asked everyone to stay seated and carried on without a microphone.\n\nThe caretaker discovered that the stage and the heaters shared a circuit. The heaters had been running since early afternoon, and someone had plugged in another speaker just before the concert. He switched off the heaters, checked the equipment and restored the lights.\n\nWe finished only fifteen minutes late. At the next planning meeting we drew a simple power diagram and assigned someone to test the equipment before the audience arrived. We also agreed to keep a torch by the stage. That small change would have helped while we were looking for the caretaker.",
      task: "Перекажи інцидент у порядку подій. Поясни, що відбувалося під час відключення, що сталося раніше і що тривало до цього.",
    },
    questions: [
      q(
        "r1",
        "Why did nobody see the errors when they started?",
        [
          "The dashboard had been switched off.",
          "The team was in a planning meeting.",
          "The monitoring page was frozen.",
        ],
        1,
        "Nobody was looking at the dashboard, because we were sitting in the sprint planning meeting.",
      ),
      q(
        "r2",
        "What had filled the disk on the database server?",
        [
          "Logs from a debugging script that had been running all weekend.",
          "The release that Oleh had deployed the evening before.",
          "Three hundred failed orders.",
        ],
        0,
        "A debugging script had been writing logs all weekend. It had created over two million files.",
      ),
      q(
        "r3",
        "Why had the disk space alert gone unnoticed?",
        [
          "It had fired too late.",
          "It had been sent to the support team.",
          "It went to a channel that nobody had been reading.",
        ],
        2,
        "It was sent to a channel that nobody had been reading for months.",
      ),
    ],
  },
  speaking: {
    topic: "Розбір інциденту: розповідаю, що і як сталося",
    prompt: tutorPrompt({
      level: "b2",
      topic:
        "an incident review: telling the story of an outage, a failed release or a serious bug",
      focus:
        "narrative tenses: Past Simple for the main events, Past Continuous for the background, Past Perfect for earlier completed actions and results, Past Perfect Continuous (had been doing) for duration up to a past moment",
      steps: [
        "Ask me to tell the story of a real or invented incident at work. Interrupt with follow-up questions that require looking back: 'How long had it been happening before you noticed?', 'What had changed before that?', 'What were you doing when the alert came in?'",
        "Then give me five situations, ONE at a time (for example 'You arrived at the office and your colleague looked exhausted'), and ask me to explain each one with had been doing or had done.",
        "Finally ask me to summarise the whole incident in five or six sentences, as if for a written report, starting one sentence with 'By the time'.",
      ],
      watch:
        "Past Continuous with for or since instead of Past Perfect Continuous ('they were waiting for an hour when I came'), have been instead of had been in a past story, had been doing with a number of times or items ('it had been failing three times'), -ing forms of stative verbs ('had been knowing'), and Past Perfect after 'by the time' in the wrong clause",
      start:
        "Tell me about an incident at work that you remember well. What happened, and how did you find out about it?",
    }),
    phrases: [
      {
        en: "By the time we noticed, it had been going on for hours.",
        uk: "Коли ми помітили, це тривало вже кілька годин.",
      },
      {
        en: "At that moment I was reviewing a pull request.",
        uk: "У ту мить я переглядав пул-реквест.",
      },
      {
        en: "It turned out that someone had changed the config.",
        uk: "Виявилося, що хтось змінив конфіг.",
      },
      {
        en: "The job had been failing silently since Tuesday.",
        uk: "Завдання непомітно падало з вівторка.",
      },
      {
        en: "We had already lost about two hundred orders by then.",
        uk: "На той момент ми вже втратили близько двохсот замовлень.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/past-perfect",
      "Past perfect",
      "граматика",
      "Повтори Past Perfect із вправами: на ньому тримається «крок назад» у будь-якій розповіді.",
    ),
    bc(
      "reading/b2/why-bridges-collapse",
      "Why bridges collapse",
      "читання B2",
      "Текст про причини аварій: звертай увагу, якими часами описано події та їхні передумови.",
    ),
  ],
};

const c02 = cardsFor("b2-02");
const b2_02: Lesson = {
  id: "b2-02",
  level: "b2",
  title: "By Friday we will have shipped",
  goal: "Можу назвати дедлайн і дати оцінку: що буде готово до певного моменту в майбутньому і скільки щось триватиме на той час.",
  minutes: 30,
  grammar:
    "Future Perfect (will have done) і Future Perfect Continuous (will have been doing); by, by the time, until",
  vocabulary: "Дедлайни, оцінки, запас часу",
  theory: [
    h("Погляд назад із майбутнього"),
    p(
      "Future Perfect працює так само, як Present Perfect, тільки точка відліку перенесена в майбутнє. Ти подумки стаєш у п'ятницю й дивишся назад: що на той момент **уже буде зроблено**? Тому цей час майже завжди супроводжує дедлайн: **by Friday, by the end of the sprint, by then, by the time…**",
    ),
    table(
      ["", "Форма", "Приклад"],
      [
        [
          "ствердження",
          "will have + третя форма",
          "By Friday we **will have shipped** the update.",
        ],
        [
          "заперечення",
          "will not (won't) have + третя форма",
          "We **won't have finished** the tests by then.",
        ],
        [
          "запитання",
          "will + підмет + have + третя форма",
          "**Will** you **have fixed** it by Monday?",
        ],
      ],
    ),
    p(
      "Have не змінюється за особами: she **will have** finished, а не ~~she will has finished~~. У мовленні звучить скорочено: **we'll have shipped**, **they won't have finished**.",
    ),
    h("Future Perfect Continuous: скільки це триватиме на той момент"),
    p(
      "Форма — **will have been + дієслово з -ing**. Вона показує, **як довго** щось триватиме до певної точки в майбутньому, тому майже завжди стоїть поруч із **for**.",
    ),
    ex(
      [
        "By next June I will have been working here for six years.",
        "У червні наступного року буде шість років, як я тут працюю.",
      ],
      [
        "By the time the release goes out, QA will have been testing it for two weeks.",
        "Коли реліз вийде, тестувальники перевірятимуть його вже два тижні.",
      ],
    ),
    table(
      ["", "will have done", "will have been doing"],
      [
        ["у центрі уваги", "результат або кількість", "тривалість процесу"],
        ["запитання", "how many? how much?", "how long?"],
        [
          "приклад",
          "By Friday I **will have reviewed** twelve pull requests.",
          "By Friday I **will have been reviewing** this code for a week.",
        ],
      ],
    ),
    warn(
      "Дієслова стану форми з -ing не мають: ~~By December we will have been knowing each other for ten years~~ → we **will have known** each other for ten years. Так само: will have **been**, will have **had**, will have **owned**.",
    ),
    h("By the time, when, before: без will"),
    p(
      "Після **by the time, when, before, as soon as, until** майбутній час не вживають — там стоїть **Present Simple**. Will залишається лише в головній частині.",
    ),
    ex(
      [
        "By the time you get back, we will have migrated everything.",
        "Коли ти повернешся, ми вже все перенесемо.",
      ],
      [
        "We will have finished before the contract expires.",
        "Ми закінчимо раніше, ніж спливе контракт.",
      ],
    ),
    h("By чи until"),
    table(
      ["", "Що означає", "Приклад"],
      [
        [
          "**by** Friday",
          "не пізніше п'ятниці: дедлайн для результату",
          "I'll have finished the estimate **by** Friday.",
        ],
        [
          "**until** Friday",
          "аж до п'ятниці: дія триває весь цей час",
          "I'll be working on the estimate **until** Friday.",
        ],
      ],
    ),
    p(
      "Українське «до п'ятниці» покриває обидва значення, тому помилка ~~I'll have finished it until Friday~~ дуже поширена. Якщо можна сказати «не пізніше ніж» — це **by**.",
    ),
    h("Will have done чи will be doing"),
    ex(
      [
        "At five o'clock I'll be deploying the fix.",
        "О п'ятій я саме викочуватиму виправлення (процес у ту мить).",
      ],
      [
        "By five o'clock I'll have deployed the fix.",
        "До п'ятої я вже викочу виправлення (результат на ту мить).",
      ],
    ),
    tip(
      "Для оцінок із різним ступенем упевненості заміни will іншим модальним дієсловом: We **should have finished** by Thursday (очікую, що так). We **might have finished** by Thursday (можливо). We **won't have finished** by Thursday (точно ні).",
    ),
    warn(
      "Типові помилки: ~~By Friday we will finished~~ → we **will have finished**. ~~We will have finish~~ → will have finish**ed**. ~~By the time you will arrive~~ → By the time you **arrive**. ~~I will have been worked here for five years~~ → I will have been work**ing** here. ~~I'll have done it until Monday~~ → **by** Monday.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "Don't worry: by the time the client wakes up, we ___ the fix.",
      ["are deploying", "will have deployed", "have deployed"],
      1,
      "Результат до моменту в майбутньому (by the time the client wakes up) → will have + третя форма.",
    ),
    choice(
      "e2",
      "By the time you ___ back from holiday, we'll have migrated everything.",
      ["will get", "get", "will have got"],
      1,
      "Після by the time — Present Simple, хоча йдеться про майбутнє.",
    ),
    choice(
      "e3",
      "By next June I ___ at this company for six years.",
      ["am working", "will be working", "will have been working"],
      2,
      "Тривалість до точки в майбутньому (for six years) → will have been + -ing.",
    ),
    choice(
      "e4",
      "By December we ___ each other for ten years.",
      ["will have been knowing", "will have known", "are knowing"],
      1,
      "Know — дієслово стану: will have known, без -ing.",
    ),
    choice(
      "e5",
      "I'll have finished the estimate ___ Thursday at the latest.",
      ["until", "by", "for"],
      1,
      "Дедлайн, «не пізніше ніж» → by.",
      { "0": "Until означає, що дія триває аж до четверга; для дедлайну потрібне by." },
    ),
    gap(
      "e6",
      "By the end of the day I will ___ answered all the review comments.",
      ["have"],
      "Will + have + третя форма.",
      [
        m("Після will завжди have, навіть для he / she / it.", "has"),
        m(
          "Will be answered означало б, що відповідають мені. Тут дію виконую я: will have answered.",
          "be",
        ),
        m("Had — це минулий час; після will стоїть базова форма have.", "had"),
      ],
    ),
    gap(
      "e7",
      "By the time the release goes out, QA will have ___ testing it for two weeks.",
      ["been"],
      "Will have + been + -ing: тривалість до моменту в майбутньому.",
      [m("Після have — третя форма be: been.", "be", "being")],
    ),
    gap(
      "e8",
      "By next month we will have ___ over two hundred tickets. (close)",
      ["closed"],
      "Will have + третя форма; кількість → результат.",
      [
        m("Після will have потрібна третя форма: closed.", "close", "closing"),
        m("Названо кількість тикетів, тобто результат: will have closed.", "been closing"),
      ],
      "close",
    ),
    gap(
      "e9",
      "We'll have finished the migration by the time the contract ___. (expire)",
      ["expires"],
      "Після by the time — Present Simple: the contract expires.",
      [
        m("Після by the time will не вживають: expires.", "will expire", "will have expired"),
        m("The contract — третя особа однини → expires.", "expire"),
        m("Йдеться про майбутнє, тому Present Simple, а не минулий час.", "expired"),
      ],
      "expire",
    ),
    build(
      "e10",
      "До кінця року ми перепишемо весь застосунок.",
      "By the end of the year we will have rewritten the whole app",
      ["rewrote", "until"],
      "By + дедлайн, will have + третя форма (rewrite – rewrote – rewritten).",
      ["We will have rewritten the whole app by the end of the year"],
    ),
    translate(
      "e11",
      "Наступного місяця буде п'ять років, як я тут працюю.",
      [
        "Next month I will have been working here for five years",
        "By next month I will have been working here for five years",
        "I will have been working here for five years next month",
        "I will have been working here for five years by next month",
        "Next month I will have worked here for five years",
        "By next month I will have worked here for five years",
        "I will have worked here for five years next month",
        "I will have worked here for five years by next month",
      ],
      "Тривалість до точки в майбутньому → will have been working for five years.",
      [
        m(
          "Після will have been в активі — форма з -ing: working.",
          "Next month I will have been worked here for five years",
          "By next month I will have been worked here for five years",
        ),
        m(
          "Will work не показує, що п'ять років набіжить саме до того моменту: will have been working.",
          "Next month I will work here for five years",
          "By next month I will work here for five years",
          "Next month I will be working here for five years",
        ),
        m(
          "Точка відліку в майбутньому, тому не have been, а will have been.",
          "Next month I have been working here for five years",
        ),
      ],
    ),
    translate(
      "e12",
      "Коли ти приїдеш, ми вже все протестуємо.",
      [
        "By the time you arrive, we will have tested everything",
        "By the time you arrive, we will have already tested everything",
        "By the time you arrive, we will already have tested everything",
        "By the time you get here, we will have tested everything",
        "By the time you get here, we will have already tested everything",
        "By the time you get here, we will already have tested everything",
        "When you arrive, we will have tested everything",
        "When you arrive, we will have already tested everything",
        "When you arrive, we will already have tested everything",
        "When you get here, we will have tested everything",
        "When you get here, we will have already tested everything",
        "When you get here, we will already have tested everything",
        "We will have tested everything by the time you arrive",
        "We will have already tested everything by the time you arrive",
        "We will already have tested everything by the time you arrive",
        "We will have tested everything by the time you get here",
        "We will have already tested everything by the time you get here",
        "We will already have tested everything by the time you get here",
        "By the time you come, we will have tested everything",
        "By the time you come, we will have already tested everything",
        "When you come, we will have tested everything",
        "When you come, we will have already tested everything",
        "We will have tested everything by the time you come",
        "We will have tested everything when you arrive",
        "We will have tested everything when you get here",
      ],
      "By the time + Present Simple, у головній частині will have + третя форма.",
      [
        m(
          "Після by the time і when майбутній час не вживають: you arrive.",
          "By the time you will arrive, we will have tested everything",
          "By the time you will arrive, we will have already tested everything",
          "When you will arrive, we will have tested everything",
          "When you will arrive, we will have already tested everything",
          "By the time you will come, we will have tested everything",
        ),
        m(
          "«Вже протестуємо» до твого приїзду — це результат на той момент: will have tested.",
          "By the time you arrive, we will test everything",
          "By the time you arrive, we will already test everything",
          "When you arrive, we will already test everything",
        ),
        m(
          "Після will have — третя форма: tested.",
          "By the time you arrive, we will have test everything",
          "When you arrive, we will have test everything",
        ),
      ],
    ),
    dictation(
      "e13",
      "By the time the client reads this email, we will have fixed the bug and deployed the new version.",
      "By the time + Present Simple (reads), далі will have + дві треті форми: fixed, deployed.",
    ),
    write(
      "e14",
      "Напиши клієнтові або менеджерові лист з оцінкою термінів (8–9 речень): що буде готово до кінця тижня, що до кінця місяця, чого точно не встигнете, скільки часу команда вже працюватиме над проєктом на момент релізу. Використай щонайменше чотири рази Future Perfect, один раз Future Perfect Continuous і одне речення з by the time.",
      80,
      "Hi Olena, here is a realistic estimate for the next four weeks. By the end of this week we will have finished the new product page, and the designer will have sent you the mobile layouts. By the 15th we will have connected the page to the payment service, although we will not have tested it on real cards by then. I have allowed three extra days for that. By the time you come back from your trip, QA will have been testing the whole flow for at least a week, so we should have found most of the bugs. One thing we definitely won't have done by the end of the month is the loyalty programme: it needs a separate estimate. If nothing unexpected comes up, we will have released the first version by the 30th.",
      "Результат до дедлайну — will have + третя форма. Тривалість до моменту — will have been + -ing. Після by the time — Present Simple.",
    ),
  ],
  cards: [
    c02(
      "rough-estimate",
      "rough estimate",
      "приблизна оцінка",
      "Can you give me a rough estimate by tomorrow?",
      "Можеш дати мені приблизну оцінку до завтра?",
    ),
    c02(
      "at-this-rate",
      "at this rate",
      "такими темпами",
      "We will not finish before Christmas at this rate.",
      "Такими темпами ми не закінчимо до Різдва.",
    ),
    c02(
      "wrap-up",
      "wrap up",
      "завершувати, закінчувати",
      "Let's wrap up the sprint before we plan the next one.",
      "Завершімо спринт, перш ніж планувати наступний.",
      "Часто про зустріч: Let's wrap up.",
    ),
    c02(
      "worst-case-scenario",
      "worst-case scenario",
      "найгірший сценарій",
      "In the worst-case scenario we will need another month.",
      "За найгіршого сценарію нам знадобиться ще місяць.",
      "Протилежне — best-case scenario.",
    ),
    c02(
      "leeway",
      "leeway",
      "запас, свобода маневру",
      "The schedule should give us some leeway for testing.",
      "Графік має дати нам певний запас на тестування.",
      "Незлічуваний іменник: some leeway, a bit of leeway.",
    ),
    c02(
      "overrun",
      "overrun",
      "перевищити (термін, бюджет)",
      "Projects like this tend to overrun their budget.",
      "Такі проєкти зазвичай перевищують бюджет.",
      "Overrun – overran – overrun.",
    ),
    c02(
      "with-time-to-spare",
      "with time to spare",
      "із запасом часу",
      "If we start today, we will finish with time to spare.",
      "Якщо почнемо сьогодні, закінчимо із запасом часу.",
    ),
    c02(
      "allow-for",
      "allow for",
      "закладати, враховувати",
      "You should allow for delays on the client's side.",
      "Варто закласти затримки з боку клієнта.",
    ),
    c02(
      "cut-it-fine",
      "cut it fine",
      "залишати мало часу, ризикувати не встигнути",
      "We would cut it fine if we released on Friday evening.",
      "Якби ми релізили в п'ятницю ввечері, це було б упритул.",
      "Британський розмовний вислів; ще кажуть cut it close.",
    ),
    c02(
      "knock-on-effect",
      "knock-on effect",
      "ланцюговий наслідок",
      "A delay here will have a knock-on effect on the whole roadmap.",
      "Затримка тут потягне за собою зсув усього плану.",
    ),
  ],
  reading: {
    title: "Where we are with the redesign",
    text: "Hi Daniel,\n\nHere is where we are with the redesign and what you can expect over the next few weeks.\n\nBy this Friday we will have finished all the page templates, and Iryna will have sent you the final version of the style guide. Next week we start connecting the pages to the CMS. It is the riskiest part, so I have built a three-day buffer into the plan. If nothing unexpected comes up, we will have moved all the content by the 20th.\n\nYou asked whether we can go live on the 1st of next month. At this rate, yes: by then the QA team will have been testing the site for a full week, and we will have fixed everything critical. A few minor things, such as the blog search, will not be ready by that date, but they will not block the launch.\n\nOne request from our side. By the time we start the migration, your editors will need to have checked the old articles, otherwise we will be moving content that nobody needs.\n\nBy the end of the month we will have been working together for exactly a year, by the way. Thank you for that!\n\nBest,\nTaras",
    glossary: [
      { en: "buffer", uk: "запас часу" },
      { en: "go live", uk: "запуститися, вийти в продакшн" },
      { en: "block the launch", uk: "перешкодити запуску" },
    ],
    questions: [
      q(
        "r1",
        "What will have happened by this Friday?",
        [
          "All the content will have been moved.",
          "The page templates will have been finished.",
          "The site will have gone live.",
        ],
        1,
        "By this Friday we will have finished all the page templates.",
      ),
      q(
        "r2",
        "Why does Taras think the launch on the 1st is realistic?",
        [
          "Because the blog search will be ready by then.",
          "Because the client's editors have already checked the articles.",
          "Because QA will have been testing for a week and critical bugs will have been fixed.",
        ],
        2,
        "By then the QA team will have been testing the site for a full week, and we will have fixed everything critical.",
      ),
      q(
        "r3",
        "What does Taras ask the client to do?",
        [
          "To have the old articles checked before the migration starts.",
          "To approve a three-day buffer.",
          "To postpone the launch by a month.",
        ],
        0,
        "By the time we start the migration, your editors will need to have checked the old articles.",
      ),
    ],
  },
  speaking: {
    topic: "Дедлайни й оцінки: що буде готово і коли",
    prompt: tutorPrompt({
      level: "b2",
      topic: "deadlines and estimates: what will be done by a certain date on a project",
      focus:
        "Future Perfect (will have done) for results before a future deadline, Future Perfect Continuous (will have been doing) for duration up to a future point, 'by' versus 'until', Present Simple after 'by the time'",
      steps: [
        "Play a project manager. Ask me about my current project and press me for deadlines: 'What will you have finished by Friday?', 'Will you have fixed it by the time the client comes back?', 'What won't you have done by the end of the month?'",
        "Then ask me questions about milestones in my life and career that need Future Perfect Continuous: 'By next year, how long will you have been working as a developer?', 'How long will you have been learning English by then?'",
        "Finally ask me to give a one-minute status update with an estimate for the next four weeks, using 'by', 'by the time' and 'by then'.",
      ],
      watch:
        "will after 'by the time' or 'when' ('by the time you will come'), 'until' instead of 'by' for a deadline, a missing 'have' ('we will finished'), the base form instead of the past participle ('will have finish'), and -ing forms of stative verbs ('will have been knowing')",
      start:
        "Let's talk about your current project. What will you have finished by the end of this week?",
    }),
    phrases: [
      {
        en: "We'll have finished the first version by the end of the month.",
        uk: "До кінця місяця ми закінчимо першу версію.",
      },
      {
        en: "By the time you get back, it will have been deployed.",
        uk: "Коли ти повернешся, це вже буде викочено.",
      },
      {
        en: "We won't have tested everything by Friday.",
        uk: "До п'ятниці ми не встигнемо все протестувати.",
      },
      {
        en: "By March I'll have been working on this project for two years.",
        uk: "У березні буде два роки, як я працюю над цим проєктом.",
      },
      {
        en: "We should have fixed it by tomorrow morning.",
        uk: "До завтрашнього ранку ми маємо це виправити.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/future-continuous-future-perfect",
      "Future continuous and future perfect",
      "граматика",
      "Пояснення й вправи на will be doing та will have done: саме та пара, яку найчастіше плутають.",
    ),
    bc(
      "listening/b2/design-presentation",
      "A design presentation",
      "аудіювання B2",
      "Робоча презентація: послухай, як доповідач говорить про плани й терміни.",
    ),
  ],
};

const c03 = cardsFor("b2-03");
const b2_03: Lesson = {
  id: "b2-03",
  level: "b2",
  title: "It was supposed to be easy",
  goal: "Можу розповісти про плани, які змінилися або зірвалися: що збиралися зробити, що ось-ось мало статися і що мало бути за розкладом чи домовленістю.",
  minutes: 30,
  grammar:
    "Future in the past: was going to, was about to, would; be about to / be due to / be supposed to в теперішньому й минулому",
  vocabulary: "Плани, що змінилися: перенесення, скасування, зміна рішень",
  theory: [
    h("Майбутнє, на яке дивляться з минулого"),
    p(
      "Коли ти розповідаєш про минуле й згадуєш, що **тоді** було планом, наміром чи прогнозом, усі майбутні форми зсуваються на крок назад. Саме так говорять про плани, які не здійснилися.",
    ),
    table(
      ["Тоді це звучало так", "Тепер розповідаю про це", "Приклад"],
      [
        [
          "am / is / are going to",
          "**was / were going to**",
          "I **was going to** call you, but I forgot.",
        ],
        ["will", "**would**", "I thought it **would** take an hour."],
        [
          "is / are doing (домовленість)",
          "**was / were doing**",
          "We **were meeting** the client on Friday, but he cancelled.",
        ],
        ["is about to", "**was about to**", "I **was about to** leave when the phone rang."],
        ["is due to", "**was due to**", "The release **was due to** go out on Monday."],
        ["is supposed to", "**was supposed to**", "It **was supposed to** be easy."],
      ],
    ),
    h("Was going to: намір, який (найчастіше) не здійснився"),
    p(
      "**Was / were going to + базова форма** — головний спосіб сказати «збирався, але…». Продовження зазвичай починається з **but**. Ця ж форма передає прогноз, зроблений у минулому: It was obvious the server **was going to** crash.",
    ),
    ex(
      [
        "We were going to rewrite the module, but there was never enough time.",
        "Ми збиралися переписати модуль, але на це постійно бракувало часу.",
      ],
      ["I was going to tell you, honestly.", "Я збирався тобі сказати, чесно."],
    ),
    h("Would: погляд уперед у розповіді"),
    p(
      "**Would** — це will, зсунуте в минуле. Воно стоїть після дієслів думки й мовлення (**thought, knew, hoped, said, promised, had no idea**) і в розповіді про те, що сталося згодом.",
    ),
    ex(
      [
        "We all thought the migration would take a couple of hours.",
        "Ми всі думали, що міграція займе кілька годин.",
      ],
      [
        "Nobody knew then that this startup would become our biggest client.",
        "Тоді ніхто не знав, що цей стартап стане нашим найбільшим клієнтом.",
      ],
    ),
    warn(
      "Власний нездійснений намір — це **was going to**, а не would: ~~I would call you yesterday, but I forgot~~ → I **was going to** call you yesterday, but I forgot. І не залишай will після минулого дієслова: ~~I thought it will be easy~~ → I thought it **would** be easy.",
    ),
    h("Be about to: ось-ось"),
    p(
      "**Be about to + базова форма** означає, що дія почнеться буквально зараз. У минулому **was about to** майже завжди описує дію, яку щось перервало. Підсилюється словом **just**. Близькі за змістом вирази: **be on the point of doing**, **be on the verge of doing**.",
    ),
    ex(
      ["Hurry up, the demo is about to start.", "Поквапся, демо ось-ось почнеться."],
      [
        "I was just about to press 'Deploy' when QA found a bug.",
        "Я якраз збирався натиснути «Deploy», коли тестувальники знайшли баг.",
      ],
    ),
    warn(
      "About to вже містить значення «от-от», тому з ним не вживають точного часу в майбутньому: ~~The release is about to go out next Friday~~ → The release **is due to** go out next Friday / **is going to** go out next Friday.",
    ),
    h("Be due to і be supposed to"),
    table(
      ["Вираз", "Значення", "Приклад"],
      [
        [
          "**be due to** + базова форма",
          "заплановано на певний час, за розкладом чи графіком",
          "The contract **is due to** expire in March. The train **was due to** arrive at six.",
        ],
        [
          "**be supposed to** + базова форма",
          "так має бути за домовленістю, правилом чи очікуванням (і часто буває інакше)",
          "You **are supposed to** open a pull request. The fix **was supposed to** take two days.",
        ],
        [
          "**not be supposed to**",
          "не можна, не годиться",
          "You'**re not supposed to** push directly to main.",
        ],
      ],
    ),
    p(
      "**Was supposed to** майже завжди натякає, що вийшло не так: He **was supposed to** send the files yesterday (але не надіслав). У розмовній мові так само вживають **be meant to**. Ще одне значення supposed to — «кажуть, що»: This library **is supposed to** be very fast.",
    ),
    tip(
      "Не плутай **be due to + дієслово** (заплановано) з прийменником **due to + іменник** (через, унаслідок): The launch **is due to start** at noon. — The launch was delayed **due to a bug**.",
    ),
    warn(
      "Типові помилки: ~~I supposed to finish it yesterday~~ → I **was** supposed to finish it (потрібне be). ~~You are suppose to test it~~ → suppose**d**. ~~I was going call you~~ → going **to** call. ~~She was about leaving~~ → about **to leave**. ~~The meeting was due start at ten~~ → due **to** start.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "I ___ send you the estimate yesterday, but the client changed the scope again.",
      ["was going to", "would", "am going to"],
      0,
      "Власний намір у минулому, який не здійснився → was going to.",
      { "1": "Would не описує власний нездійснений план: потрібне was going to." },
    ),
    choice(
      "e2",
      "We all thought the migration ___ a couple of hours. It took three days.",
      ["will take", "would take", "is taking"],
      1,
      "Після thought майбутнє зсувається: will → would.",
    ),
    choice(
      "e3",
      "Sorry, I can't talk right now — the demo is ___ start.",
      ["due", "about to", "supposed"],
      1,
      "Ось-ось почнеться → is about to start. Після due і supposed бракувало б to.",
    ),
    choice(
      "e4",
      "According to the roadmap, the new version is ___ go out on 3 May.",
      ["about to", "due to", "on the point to"],
      1,
      "Заплановано на конкретну дату → is due to. About to з точною датою не вживають.",
    ),
    choice(
      "e5",
      "You ___ push directly to main — open a pull request instead.",
      ["aren't about to", "aren't due to", "aren't supposed to"],
      2,
      "Заборона за правилами команди → not be supposed to.",
    ),
    gap(
      "e6",
      "She was ___ the point of resigning when they offered her the team lead role.",
      ["on"],
      "Сталий вираз be on the point of doing — «ось-ось зробити».",
      [m("У цьому виразі завжди on: on the point of resigning.", "at", "in", "to")],
    ),
    gap(
      "e7",
      "The feature was ___ to take two days. It took two weeks. (suppose)",
      ["supposed"],
      "Be supposed to: очікування, яке не справдилося.",
      [m("Після be потрібна форма з -d: supposed to.", "suppose", "supposing", "supposes")],
      "suppose",
    ),
    gap(
      "e8",
      "We ___ going to rewrite the module in the spring, but there was never enough time. (be)",
      ["were"],
      "План у минулому: were going to; we — множина.",
      [
        m("We — множина → were.", "was"),
        m("Розповідь про минуле (there was never enough time) → were going to.", "are"),
      ],
      "be",
    ),
    gap(
      "e9",
      "Nobody knew then that this small startup ___ become our biggest client. (will)",
      ["would"],
      "Після knew майбутнє зсувається: will → would.",
      [
        m("Головне дієслово в минулому (knew), тому will стає would.", "will"),
        m("Після would — базова форма без to.", "would to"),
      ],
      "will",
    ),
    build(
      "e10",
      "Я якраз збирався тобі написати.",
      "I was just about to message you",
      ["were", "would"],
      "Was just about to + базова форма: дія, яка от-от мала початися.",
    ),
    translate(
      "e11",
      "Ми збиралися запустити сайт у понеділок, але клієнт передумав.",
      [
        "We were going to launch the site on Monday, but the client changed their mind",
        "We were going to launch the site on Monday, but the client changed his mind",
        "We were going to launch the site on Monday, but the client changed her mind",
        "We were going to launch the website on Monday, but the client changed their mind",
        "We were going to launch the website on Monday, but the client changed his mind",
        "We were going to launch the website on Monday, but the client changed her mind",
        "We were planning to launch the site on Monday, but the client changed their mind",
        "We were planning to launch the site on Monday, but the client changed his mind",
        "We were planning to launch the website on Monday, but the client changed their mind",
        "We were planning to launch the website on Monday, but the client changed his mind",
        "We were going to launch the site on Monday, but the client has changed their mind",
        "We were going to launch the site on Monday, but the client has changed his mind",
      ],
      "Намір у минулому, що не здійснився → were going to + базова форма.",
      [
        m(
          "Нездійснений план — це were going to, а не would.",
          "We would launch the site on Monday, but the client changed their mind",
          "We would launch the site on Monday, but the client changed his mind",
          "We would launch the website on Monday, but the client changed his mind",
        ),
        m(
          "We — множина → were going to.",
          "We was going to launch the site on Monday, but the client changed their mind",
          "We was going to launch the site on Monday, but the client changed his mind",
        ),
        m(
          "План належить минулому: не are, а were going to.",
          "We are going to launch the site on Monday, but the client changed their mind",
          "We are going to launch the site on Monday, but the client changed his mind",
        ),
      ],
    ),
    translate(
      "e12",
      "Зустріч мала початися о десятій.",
      [
        "The meeting was supposed to start at ten",
        "The meeting was supposed to start at 10",
        "The meeting was supposed to start at ten o'clock",
        "The meeting was supposed to begin at ten",
        "The meeting was due to start at ten",
        "The meeting was due to start at 10",
        "The meeting was due to start at ten o'clock",
        "The meeting was due to begin at ten",
        "The meeting was meant to start at ten",
        "The meeting was meant to start at 10",
        "The meeting was scheduled to start at ten",
        "The meeting was scheduled to start at 10",
        "The meeting was to start at ten",
        "The meeting was to start at 10",
        "The meeting was going to start at ten",
        "The meeting was going to start at 10",
        "The meeting should have started at ten",
        "The meeting should have started at 10",
      ],
      "«Мала початися» за розкладом → was supposed to / was due to + базова форма.",
      [
        m(
          "Бракує be: was supposed to.",
          "The meeting supposed to start at ten",
          "The meeting supposed to start at 10",
        ),
        m(
          "Had to означає «була змушена». Для плану чи розкладу — was supposed to або was due to.",
          "The meeting had to start at ten",
          "The meeting had to start at 10",
        ),
        m(
          "Після was due потрібне to: was due to start.",
          "The meeting was due start at ten",
          "The meeting was due start at 10",
        ),
        m(
          "Форма з -d: supposed to.",
          "The meeting was suppose to start at ten",
          "The meeting was suppose to start at 10",
        ),
      ],
    ),
    dictation(
      "e13",
      "We were supposed to release on Friday, but just as we were about to deploy, QA found a critical bug.",
      "Два способи сказати про зірваний план: were supposed to і were about to.",
    ),
    write(
      "e14",
      "Розкажи про проєкт, реліз або особистий план, який пішов не так, як задумувалося (8–9 речень). Використай was / were going to, was about to, would після thought / knew / hoped, was due to і was supposed to. Наприкінці скажи, чим усе закінчилося.",
      80,
      "Last spring we were going to move our biggest client to a new platform. The migration was due to start on the first of April, and it was supposed to take three weeks. Everybody thought it would be simple, because we had done two similar projects before. We were just about to copy the first batch of data when the client's lawyer wrote that the new hosting contract had not been signed. We hoped the delay would be short, so we kept the team on the project. It wasn't: the contract was signed six weeks later. By then two developers had moved to another project, and the plan had to be rewritten from the beginning. In the end the migration took three months instead of three weeks, but it went smoothly.",
      "Намір — was going to. От-от — was about to. Прогноз у минулому — would. Розклад — was due to. Очікування — was supposed to.",
    ),
  ],
  cards: [
    c03(
      "fall-through",
      "fall through",
      "зірватися, не відбутися",
      "The deal may fall through if we raise the price.",
      "Угода може зірватися, якщо ми піднімемо ціну.",
      "Про плани й угоди. Fall – fell – fallen.",
    ),
    c03(
      "call-off",
      "call off",
      "скасувати",
      "They had to call off the launch because of the storm.",
      "Їм довелося скасувати запуск через шторм.",
    ),
    c03(
      "at-the-last-minute",
      "at the last minute",
      "в останню мить",
      "The client changed the text at the last minute.",
      "Клієнт змінив текст в останню мить.",
    ),
    c03(
      "change-of-plan",
      "change of plan",
      "зміна планів",
      "There has been a change of plan: we are meeting online.",
      "Плани змінилися: зустрічаємося онлайн.",
    ),
    c03(
      "back-to-square-one",
      "back to square one",
      "знову з нуля, до початку",
      "If the client says no, we are back to square one.",
      "Якщо клієнт відмовить, ми знову на початку.",
    ),
    c03(
      "scrap",
      "scrap",
      "відмовитися від, викинути (план, ідею)",
      "We decided to scrap the old design completely.",
      "Ми вирішили повністю відмовитися від старого дизайну.",
    ),
    c03(
      "shelve",
      "shelve",
      "відкласти в довгу шухляду",
      "The company had to shelve the project for lack of money.",
      "Компанії довелося відкласти проєкт через брак грошей.",
      "Від shelf — «покласти на полицю».",
    ),
    c03(
      "on-the-verge-of",
      "on the verge of",
      "на межі, за крок до",
      "The team was on the verge of giving up when the tests finally passed.",
      "Команда була за крок до того, щоб здатися, коли тести нарешті пройшли.",
      "Далі іменник або дієслово з -ing: on the verge of collapse.",
    ),
    c03(
      "have-second-thoughts",
      "have second thoughts",
      "засумніватися, почати вагатися",
      "I'm starting to have second thoughts about this framework.",
      "Я починаю сумніватися щодо цього фреймворку.",
    ),
    c03(
      "pull-the-plug",
      "pull the plug",
      "згорнути, припинити (проєкт, фінансування)",
      "The investors may pull the plug on the project.",
      "Інвестори можуть згорнути проєкт.",
      "Pull the plug on something.",
    ),
  ],
  reading: {
    title: "A quiet Friday",
    text: "It was supposed to be a quiet Friday. The new booking page was due to go live at noon, the client had approved everything, and I was going to leave early for a weekend in the mountains.\n\nAt 11:50 I was about to press the deploy button when Halyna from QA wrote: 'Wait. The prices are wrong in Safari.' I thought it would take ten minutes to fix. It didn't. The bug was in a library that we were supposed to replace months ago but never did.\n\nWe called the client. He was not happy: his marketing campaign was due to start at one o'clock, and the emails were about to go out to forty thousand people. Postponing the launch meant that all of them would land on the old page.\n\nIn the end we agreed on a change of plan: the page would go live at noon as promised, but without the discount block, which we would add on Monday.\n\nI was on the point of closing my laptop at six when the client wrote again: the campaign had been pushed back to Tuesday anyway. Nobody had told us.\n\nI did get to the mountains – a day later than I was supposed to.",
    glossary: [
      { en: "approve", uk: "затвердити, погодити" },
      { en: "land on a page", uk: "потрапити на сторінку" },
      { en: "as promised", uk: "як і обіцяли" },
    ],
    questions: [
      q(
        "r1",
        "What stopped the author from deploying at 11:50?",
        [
          "The client had not approved the page.",
          "A tester reported wrong prices in one browser.",
          "The marketing emails had already gone out.",
        ],
        1,
        "I was about to press the deploy button when Halyna from QA wrote: 'The prices are wrong in Safari.'",
      ),
      q(
        "r2",
        "Why was the client against postponing the launch?",
        [
          "Forty thousand people would land on the old page.",
          "He was going to leave for the weekend.",
          "The library was due to be replaced.",
        ],
        0,
        "Postponing the launch meant that all of them would land on the old page.",
      ),
      q(
        "r3",
        "What did they agree to do?",
        [
          "To move the whole launch to Monday.",
          "To start the campaign on Tuesday.",
          "To go live at noon without the discount block.",
        ],
        2,
        "The page would go live at noon as promised, but without the discount block, which we would add on Monday.",
      ),
    ],
  },
  speaking: {
    topic: "Плани, що змінилися: як мало бути і як вийшло",
    prompt: tutorPrompt({
      level: "b2",
      topic:
        "plans that changed: projects, releases and personal plans that did not go as expected",
      focus:
        "future in the past (was / were going to, was about to, would after thought / knew / hoped) and be about to, be due to, be supposed to in the present and the past",
      steps: [
        "Ask me about a project or a release that did not go according to plan. Ask follow-up questions: 'What were you going to do?', 'When was it due to be finished?', 'What did you think would happen?', 'What were you about to do when you found out?'",
        "Then ask me about the present: what is due to happen at my work in the next month, what I am supposed to do every day but sometimes don't, and what I am not supposed to do.",
        "Finally give me six prompts, ONE at a time (for example 'call the client / forget' or 'the meeting / start at ten / cancel'), and ask me to make a sentence about a plan that changed.",
      ],
      watch:
        "'would' for my own unfulfilled plan instead of 'was going to' ('I would call you but I forgot'), 'will' after a past verb ('I thought it will be easy'), a missing 'be' or missing '-d' in 'supposed to' ('I supposed to', 'I was suppose to'), 'about to' with a specific future time, and a missing 'to' after going, about and due",
      start:
        "Tell me about a plan at work that changed at the last minute. What was supposed to happen?",
    }),
    phrases: [
      { en: "I was just about to message you.", uk: "Я якраз збирався тобі написати." },
      {
        en: "We were going to release it last week, but QA found a bug.",
        uk: "Ми збиралися випустити це минулого тижня, але тестувальники знайшли баг.",
      },
      { en: "It was supposed to take two days.", uk: "Це мало зайняти два дні." },
      {
        en: "I had no idea it would be this complicated.",
        uk: "Я й гадки не мав, що це буде так складно.",
      },
      {
        en: "The new version is due to go out next Thursday.",
        uk: "Нова версія має вийти наступного четверга.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/future-forms-will-be-going-present-continuous",
      "Future forms: will, be going to and present continuous",
      "граматика",
      "Повтори три основні майбутні форми: саме вони зсуваються в минуле як would, was going to і was doing.",
    ),
    bc(
      "listening/b2/office-party-planning",
      "Office party planning",
      "аудіювання B2",
      "Колеги обговорюють плани: слухай, якими формами вони говорять про домовленості й наміри.",
    ),
  ],
};

export const b2Unit1: Lesson[] = [b2_01, b2_02, b2_03];
