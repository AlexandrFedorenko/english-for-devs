import { drills, type LessonExtras } from "../extras";
import { h, p, tip, warn } from "../kit";

const say = (speaker: string, en: string, uk: string) => ({ speaker, en, uk });

export const b2Extras: Record<string, LessonExtras> = {
  "b2-25": {
    addTheory: [
      warn(
        "Слова, які часто пишуть з помилкою: happy → **happiness** (y → i), explain → **explanation** (без i), pronounce → **pronunciation** (o зникає). Префікс нічого не «з'їдає»: **un** + necessary = **unnecessary**, **mis** + spell = **misspell**, **dis** + satisfied = **dissatisfied** — подвоєння на стику.",
      ),
    ],
    dialogue: {
      title: "Code review comment",
      setting: "Олена пише коментар до PR. Одне слово вона бере не тієї частини мови.",
      lines: [
        say(
          "Olena",
          'Tom, I left a comment: "The reliable of this function is low."',
          "Томе, я залишила коментар: «Надійність цієї функції низька».",
        ),
        say(
          "Tom",
          'The reliability, you mean? After "the" we need a noun.',
          "Reliability, ти мала на увазі? Після the потрібен іменник.",
        ),
        say(
          "Olena",
          "Yes, reliability. It fails when the input is invalid.",
          "Так, reliability. Вона падає, коли вхідні дані невалідні.",
        ),
        say(
          "Tom",
          "Fair. I'll make it more robust and readable.",
          "Слушно. Зроблю її надійнішою й читабельнішою.",
        ),
        say(
          "Olena",
          "Thanks. And maybe rename it — the current name is misleading.",
          "Дякую. І, може, перейменуй — поточна назва вводить в оману.",
        ),
      ],
      snag: "Олена написала ~~The reliable of this function~~. Після **the** потрібен **іменник**: **the reliability**. Reliable — прикметник: a reliable function, the function is reliable.",
    },
    summary: {
      points: [
        "Іменники: -tion, -ment, -ness, -ity, -er, -ance.",
        "Прикметники: -able, -ful, -less, -ive, -al.",
        "Префікси: un- / in- / im- (не), dis- (протилежне), mis- (неправильно), re- (знову), over- / under-.",
        "Частину мови визначає місце: after the — іменник, after be / very — прикметник.",
      ],
      bridge: "Далі — останній урок B2: **офіційний лист**.",
    },
    selfCheck: [
      {
        q: "Утвори іменник і заперечний прикметник від rely.",
        a: "**reliability**, **unreliable**.",
      },
      { q: "Що означає mis- у misconfigure?", a: "Неправильно." },
      {
        q: "Заперечення від possible, regular, logical?",
        a: "**impossible**, **irregular**, **illogical**.",
      },
      { q: "Яка частина мови після very?", a: "Прикметник: very **useful**." },
    ],
    drills: drills(
      "b2-25",
      "Після the — іменник, після be / very — прикметник; префікс змінює значення.",
      ["Надійність системи критична.", "The reliability of the system is critical"],
      [
        "Цей код важко підтримувати.",
        "This code is hard to maintain",
        "This code is not maintainable",
        "This code isn't maintainable",
      ],
      [
        "Хтось неправильно налаштував сервер.",
        "Someone misconfigured the server",
        "Somebody misconfigured the server",
      ],
      ["Ця назва вводить в оману.", "This name is misleading", "The name is misleading"],
      ["Перезапусти сервіс.", "Restart the service"],
    ),
  },
  "b2-26": {
    summary: {
      points: [
        "Dear Ms. / Mr. + прізвище + кома; Ms. — якщо невідомо, чи жінка заміжня.",
        "Мета — у першому реченні: I am writing to…",
        "Прохання: I would appreciate it if you could… / I was wondering whether…",
        "Завершення: I look forward to hearing from you. Best regards, / Sincerely,",
      ],
      bridge:
        "Це останній урок B2. Наступний крок — тест рівня B2, а потім C1 з номіналізацією: **The implementation of the change**.",
    },
    selfCheck: [
      { q: "Як звернутися до Anna Grant?", a: "**Dear Ms. Grant,**" },
      { q: "Де в листі мета?", a: "У першому реченні: **I am writing to…**" },
      {
        q: "Що пропущено: I would appreciate if you could reply.",
        a: "**it**: I would appreciate **it** if…",
      },
      { q: "Формальна заміна ASAP?", a: "**at your earliest convenience**" },
      {
        q: "Чим Sincerely відрізняється від Best regards?",
        a: "Sincerely — формальніше; Best regards — нейтральне й найпоширеніше.",
      },
    ],
    drills: drills(
      "b2-26",
      "Формальний лист: мета першою, непряме прохання, стандартні формули.",
      [
        "Пишу щодо вашого рахунку.",
        "I am writing regarding your invoice",
        "I'm writing regarding your invoice",
        "I am writing about your invoice",
      ],
      [
        "У вкладенні надсилаю підписаний договір.",
        "Please find attached the signed contract",
        "Please find the signed contract attached",
      ],
      [
        "Буду вдячний, якщо ви відповісте до п'ятниці.",
        "I would appreciate it if you could reply by Friday",
        "I'd appreciate it if you could reply by Friday",
        "I would appreciate it if you replied by Friday",
      ],
      [
        "Звертайтеся до мене без вагань.",
        "Please do not hesitate to contact me",
        "Please don't hesitate to contact me",
        "Do not hesitate to contact me",
      ],
      [
        "Пишу від імені нашого технічного директора.",
        "I am writing on behalf of our CTO",
        "I'm writing on behalf of our CTO",
      ],
    ),
  },
  "b2-01": {
    goals: [
      "розповідати складні історії всіма оповідними часами;",
      "вживати Past Perfect Continuous для тривалого процесу до події;",
      "писати хронологію інциденту.",
    ],
    dialogue: {
      title: "Incident timeline",
      setting:
        "Олена пише хронологію інциденту з Марком. Тривалий процес до події вона описує простим Past Perfect.",
      lines: [
        say(
          "Mark",
          "What happened before the alert fired?",
          "Що відбувалося до того, як спрацював алерт?",
        ),
        say(
          "Olena",
          "The queue had grown for three hours before anyone noticed.",
          "Черга росла три години, поки хтось помітив.",
        ),
        say(
          "Mark",
          "It had been growing for three hours — that shows the duration.",
          "Вона росла три години — так видно тривалість.",
        ),
        say(
          "Olena",
          "Right. By the time we noticed, the workers had stopped completely.",
          "Так. Коли ми помітили, воркери вже повністю зупинилися.",
        ),
        say(
          "Mark",
          "And while we were restarting them, the backlog kept growing.",
          "А поки ми їх перезапускали, черга далі росла.",
        ),
      ],
      snag: "Олена написала ~~had grown for three hours~~. Для **тривалого процесу** до минулої події природніше **Past Perfect Continuous**: **had been growing for three hours**. Had grown підкреслює результат, а не тривалість.",
    },
    rule: "Оповідні часи: **Past Simple** — події, **Past Continuous** — тло, **Past Perfect** — що сталося раніше, **Past Perfect Continuous** — що тривало до того.",
    trap: "Українська історія тримається на «вже», «до того», «тоді». Англійська передає послідовність часами. Без Past Perfect хронологія інциденту стає двозначною.",
    summary: {
      points: [
        "It had been raining for hours when we left.",
        "By the time we arrived, the meeting had started.",
        "While we were fixing it, more errors appeared.",
        "Тривалість до події — had been + -ing; результат до події — had + V3.",
      ],
      bridge: "Далі — майбутнє з результатом: **By Friday we will have shipped.**",
    },
    selfCheck: [
      {
        q: "Різниця: had worked / had been working for hours?",
        a: "Перше — результат, друге — тривалість процесу до моменту.",
      },
      {
        q: "Як сказати «Коли ми помітили, воркери вже зупинилися»?",
        a: "**By the time we noticed, the workers had stopped.**",
      },
      { q: "Яким часом описують тло історії?", a: "Past Continuous." },
      {
        q: "Як сказати «Черга росла три години, перш ніж хтось помітив»?",
        a: "**The queue had been growing for three hours before anyone noticed.**",
      },
    ],
    drills: drills(
      "b2-01",
      "Тло — Past Continuous, раніше — Past Perfect, тривало до — Past Perfect Continuous.",
      [
        "Черга росла три години, перш ніж хтось помітив.",
        "The queue had been growing for three hours before anyone noticed",
      ],
      [
        "Коли ми помітили, воркери вже зупинилися.",
        "By the time we noticed, the workers had stopped",
        "By the time we noticed, the workers had already stopped",
        "When we noticed, the workers had already stopped",
      ],
      [
        "Поки ми їх перезапускали, черга росла.",
        "While we were restarting them, the queue was growing",
        "While we were restarting them, the queue kept growing",
      ],
      [
        "Вона працювала над цим місяць, коли проєкт скасували.",
        "She had been working on it for a month when the project was canceled",
        "She had been working on it for a month when the project was canceled",
      ],
      [
        "Я ніколи раніше не бачив такого навантаження.",
        "I had never seen such a load before",
        "I'd never seen such a load before",
      ],
    ),
  },
  "b2-02": {
    goals: [
      "говорити про результат до моменту в майбутньому: **By Friday we will have shipped.**;",
      "вживати Future Perfect Continuous для тривалості;",
      "давати реалістичні оцінки й обіцянки.",
    ],
    dialogue: {
      title: "By Friday",
      setting: "Марк питає про терміни. Олена описує результат до дедлайну простим майбутнім.",
      lines: [
        say("Mark", "Where will we be by Friday?", "Де ми будемо до п'ятниці?"),
        say("Olena", "By Friday we will finish the migration.", "До п'ятниці закінчимо міграцію."),
        say(
          "Mark",
          "We'll have finished it by Friday? That's ambitious.",
          "До п'ятниці вже закінчимо? Амбітно.",
        ),
        say(
          "Olena",
          "Yes. And by then I'll have been working on it for a month.",
          "Так. І на той момент я працюватиму над нею вже місяць.",
        ),
        say("Mark", "Then you'll have earned a long weekend.", "Тоді ти заслужиш довгі вихідні."),
      ],
      snag: "Олена сказала ~~By Friday we will finish~~. З **by + момент** у майбутньому англійська підкреслює, що дію буде **завершено до** нього: **By Friday we will have finished the migration.**",
    },
    rule: "**will have + V3** — буде завершено до моменту в майбутньому (by Friday). **will have been + -ing** — скільки триватиме до того моменту.",
    trap: "Українське «до п'ятниці закінчимо» — просте майбутнє, і англійською will finish зрозуміють. Але **by Friday … will have finished** точніше передає «на п'ятницю вже буде готово».",
    summary: {
      points: [
        "By the end of the year, we'll have hired five people.",
        "By June I'll have been working here for two years.",
        "by + момент — головний сигнал.",
        "У запереченні: We won't have finished by then.",
      ],
      bridge: "Далі — майбутнє в минулому: **It was supposed to be easy.**",
    },
    selfCheck: [
      {
        q: "Як сказати «До кінця року ми наймемо п'ятьох людей» (результат)?",
        a: "**By the end of the year, we'll have hired five people.**",
      },
      {
        q: "Як сказати «У червні буде два роки, як я тут працюю»?",
        a: "**By June I'll have been working here for two years.**",
      },
      { q: "Яке слово сигналізує Future Perfect?", a: "**by** + момент у майбутньому." },
      {
        q: "Заперечення: «До того часу ми не закінчимо».",
        a: "**We won't have finished by then.**",
      },
    ],
    drills: drills(
      "b2-02",
      "by + момент: will have + V3 (результат), will have been + -ing (тривалість).",
      [
        "До п'ятниці ми закінчимо міграцію.",
        "By Friday we will have finished the migration",
        "By Friday we'll have finished the migration",
        "We'll have finished the migration by Friday",
      ],
      [
        "До кінця року ми наймемо п'ятьох людей.",
        "By the end of the year we'll have hired five people",
        "By the end of the year, we will have hired five people",
      ],
      [
        "У червні буде два роки, як я тут працюю.",
        "By June I'll have been working here for two years",
        "By June I will have been working here for two years",
      ],
      [
        "До того часу ми не закінчимо.",
        "We won't have finished by then",
        "We will not have finished by then",
      ],
      [
        "До релізу ми виправимо всі критичні баги.",
        "By the release we'll have fixed all critical bugs",
        "We'll have fixed all critical bugs by the release",
        "By the release, we will have fixed all the critical bugs",
      ],
    ),
  },
  "b2-03": {
    goals: [
      "говорити про очікування в минулому: **It was supposed to be easy.**;",
      "вживати be about to, be due to, was going to;",
      "пояснювати, чому план не спрацював.",
    ],
    dialogue: {
      title: "It was supposed to be easy",
      setting:
        "Олена пояснює Сарі, чому «проста» задача затягнулася. Вона вживає теперішній час для минулого очікування.",
      lines: [
        say("Sara", "How's the integration going?", "Як просувається інтеграція?"),
        say("Olena", "Badly. It is supposed to take two days.", "Погано. Це мало зайняти два дні."),
        say("Sara", "It was supposed to take two days? And now?", "Мало зайняти два дні? А тепер?"),
        say(
          "Olena",
          "A week. I was going to finish yesterday, but the API changed.",
          "Тиждень. Я збиралася закінчити вчора, але змінився API.",
        ),
        say("Sara", "Ouch. When is the demo due?", "Ой. Коли демо?"),
        say(
          "Olena",
          "It's due to start in ten minutes. I'm about to panic.",
          "Має початися за десять хвилин. Я ось-ось запанікую.",
        ),
      ],
      snag: "Олена сказала ~~It is supposed to take two days~~. Очікування, яке **не справдилося** в минулому, — **was supposed to**: **It was supposed to take two days.**",
    },
    rule: "**was / were supposed to** — мало бути (але ні). **was going to** — збирався (але не вийшло). **be about to** — ось-ось. **be due to** — за розкладом має.",
    trap: "Українське «мало зайняти» легко переплутати з must чи have to. Для невиконаного очікування — **was supposed to**, а не ~~had to~~ (had to = довелося).",
    summary: {
      points: [
        "The fix was supposed to be quick.",
        "I was going to call you, but I forgot.",
        "The train is about to leave.",
        "The report is due on Monday / due to be published.",
      ],
      bridge: "Далі — тонкощі Present Perfect: **It's the first time I've seen this.**",
    },
    selfCheck: [
      {
        q: "Різниця: It was supposed to work / It had to work?",
        a: "Мало працювати (але ні) / мусило працювати, не було вибору.",
      },
      {
        q: "Як сказати «Я збирався подзвонити, але забув»?",
        a: "**I was going to call, but I forgot.**",
      },
      { q: "Як сказати «Демо ось-ось почнеться»?", a: "**The demo is about to start.**" },
      {
        q: "Що означає The release is due next week?",
        a: "Реліз запланований на наступний тиждень.",
      },
    ],
    drills: drills(
      "b2-03",
      "was supposed to — мало бути; was going to — збирався; be about to — ось-ось; be due — за планом.",
      ["Це мало зайняти два дні.", "It was supposed to take two days"],
      ["Я збирався закінчити вчора.", "I was going to finish yesterday"],
      ["Демо ось-ось почнеться.", "The demo is about to start"],
      ["Звіт треба здати в понеділок.", "The report is due on Monday", "The report is due Monday"],
      ["Фікс мав бути швидким.", "The fix was supposed to be quick"],
    ),
  },
  "b2-04": {
    goals: [
      "вживати Present Perfect у конструкціях **It's the first time I've…**, **This is the best… I've ever…**;",
      "розрізняти «за цей період» (this week — Perfect) і «за завершений» (last week — Past);",
      "говорити про досвід точно.",
    ],
    dialogue: {
      title: "First time",
      setting:
        "Олена вперше виступає на конференції. Вона вживає теперішній час після It's the first time.",
      lines: [
        say("Priya", "Nervous?", "Хвилюєшся?"),
        say(
          "Olena",
          "Very. It's the first time I speak at a conference.",
          "Дуже. Це вперше, коли я виступаю на конференції.",
        ),
        say(
          "Priya",
          "It's the first time you've spoken at one? You'll be great.",
          "Уперше виступаєш? У тебе все вийде.",
        ),
        say(
          "Olena",
          "Thanks. It's the biggest audience I've ever had.",
          "Дякую. Це найбільша аудиторія, яка в мене була.",
        ),
        say(
          "Priya",
          "And this week you've already given two workshops!",
          "А цього тижня ти вже провела два воркшопи!",
        ),
      ],
      snag: "Олена сказала ~~It's the first time I speak~~. Після **It's the first / second time** англійська вимагає **Present Perfect**: **It's the first time I've spoken at a conference.**",
    },
    rule: "**It's the first time + Present Perfect**; **the best / worst … I've ever + V3**; **this week / today / so far** (період ще триває) — Present Perfect.",
    trap: "Українське «це вперше, коли я виступаю» — теперішній час, і так хочеться ~~It's the first time I speak~~. Англійська тут непохитна: **I've spoken**.",
    summary: {
      points: [
        "It's the first time I've used Rust.",
        "This is the best talk I've ever heard.",
        "I've had three calls today. / I had three calls yesterday.",
        "Про минуле: It was the first time I had seen it.",
      ],
      bridge: "Далі — звички в минулому: **would** і **used to**.",
    },
    selfCheck: [
      {
        q: "Виправ: It's the first time I visit London.",
        a: "**It's the first time I've visited London.**",
      },
      {
        q: "Perfect чи Past: I ___ (drink) three coffees today.",
        a: "**have drunk** — день ще триває.",
      },
      {
        q: "Як сказати «Це найкращий код, який я бачив»?",
        a: "**This is the best code I've ever seen.**",
      },
      { q: "Яка форма в минулому: It was the first time I ___ (see) it.", a: "**had seen**" },
    ],
    drills: drills(
      "b2-04",
      "It's the first time + Present Perfect; the best … I've ever + V3.",
      [
        "Це вперше, коли я виступаю на конференції.",
        "It's the first time I've spoken at a conference",
        "It is the first time I have spoken at a conference",
      ],
      [
        "Це найкращий доклад, який я чув.",
        "This is the best talk I've ever heard",
        "It's the best talk I've ever heard",
      ],
      [
        "Сьогодні в мене було три дзвінки.",
        "I've had three calls today",
        "I have had three calls today",
      ],
      [
        "Цього тижня ти вже провела два воркшопи.",
        "You've already given two workshops this week",
        "You have already given two workshops this week",
        "This week you've already given two workshops",
      ],
      [
        "Це було вперше, коли я це бачив.",
        "It was the first time I had seen it",
        "It was the first time I'd seen it",
      ],
    ),
  },
  "b2-05": {
    goals: [
      "згадувати минулі звички через **would** і **used to**;",
      "знати, що would не вживають зі станами;",
      "розповідати про «як було колись» у команді.",
    ],
    dialogue: {
      title: "Back in the day",
      setting: "Том згадує перший стартап. Олена вживає would зі станом.",
      lines: [
        say(
          "Tom",
          "In my first startup we would deploy by hand every Friday.",
          "У першому стартапі ми щоп'ятниці деплоїли вручну.",
        ),
        say(
          "Olena",
          "Really? And you would have a big office?",
          "Справді? І у вас був великий офіс?",
        ),
        say(
          "Tom",
          "We used to have a tiny office, actually. Above a bakery.",
          "Насправді в нас був крихітний офіс. Над пекарнею.",
        ),
        say(
          "Olena",
          "That sounds fun. Would you work at night?",
          "Звучить весело. Ви працювали ночами?",
        ),
        say(
          "Tom",
          "All the time. We'd order pizza and code till three.",
          "Постійно. Замовляли піцу й кодили до третьої.",
        ),
      ],
      snag: "Олена спитала ~~you would have a big office?~~ **Would** для минулого вживають лише з **повторюваними діями** (would deploy, would order). Для **станів** — have, be, live, like — тільки **used to**: **You used to have a big office?**",
    },
    rule: "Минулі звички-дії: **would** або **used to**. Минулі стани (be, have, live, like, know): тільки **used to**.",
    trap: "Українське «бувало, ми…» перекладається would, але «у нас був офіс» — це стан, і ~~would have~~ тут неможливе.",
    summary: {
      points: [
        "We would / used to meet every Monday.",
        "I used to live in Kharkiv. (не would live)",
        "would часто стоїть у розповіді після вступу з used to.",
        "be used to doing — звиклий (інша конструкція).",
      ],
      bridge: "Далі — складні запитання: до підмета, непрямі, заперечні.",
    },
    selfCheck: [
      { q: "Would чи used to: I ___ have long hair.", a: "**used to** — стан." },
      {
        q: "Would чи used to: Every summer we ___ go to the sea.",
        a: "Обидва можливі: **would / used to** — повторювана дія.",
      },
      { q: "Чому не We would live in Kyiv?", a: "Live тут — стан, тому **used to live**." },
      {
        q: "Як сказати «Ми замовляли піцу й кодили до третьої»?",
        a: "**We'd order pizza and code till three.**",
      },
    ],
    drills: drills(
      "b2-05",
      "Повторювані дії — would / used to; стани — тільки used to.",
      [
        "Ми щоп'ятниці деплоїли вручну.",
        "We would deploy by hand every Friday",
        "We used to deploy by hand every Friday",
        "We would deploy manually every Friday",
      ],
      ["У нас колись був крихітний офіс.", "We used to have a tiny office"],
      ["Я колись жив у Харкові.", "I used to live in Kharkiv"],
      [
        "Ми замовляли піцу й кодили до третьої.",
        "We would order pizza and code till three",
        "We'd order pizza and code till three",
        "We used to order pizza and code until three",
      ],
      ["Раніше він не любив тести.", "He didn't use to like tests", "He did not use to like tests"],
    ),
  },
  "b2-06": {
    goals: [
      "ставити запитання до підмета, непрямі й заперечні;",
      "вживати заперечні запитання для здивування: **Didn't you get my email?**;",
      "ввічливо розпитувати на співбесіді.",
    ],
    dialogue: {
      title: "Who approved this?",
      setting:
        "Марк з'ясовує, як неперевірений код потрапив у main. Олена ставить непряме запитання зі зворотним порядком.",
      lines: [
        say("Mark", "Who approved this merge?", "Хто погодив цей мердж?"),
        say(
          "Olena",
          "I don't know. Do you know who did approve it?",
          "Не знаю. Ти не знаєш, хто погодив?",
        ),
        say(
          "Mark",
          "Do I know who approved it? No, that's the problem.",
          "Чи знаю я, хто погодив? Ні, у цьому й проблема.",
        ),
        say("Olena", "Didn't the pipeline block it?", "Хіба пайплайн не заблокував?"),
        say(
          "Mark",
          "Apparently not. Could you find out what went wrong?",
          "Мабуть, ні. Можеш з'ясувати, що пішло не так?",
        ),
      ],
      snag: "Олена спитала ~~Do you know who did approve it?~~ Тут дві помилки в одній: **who** — підмет (без did), а в непрямому запитанні порядок прямий: **Do you know who approved it?**",
    },
    rule: "Запитання до підмета — без do: **Who approved it?** Непряме — прямий порядок: **Do you know who approved it?** Заперечне запитання — здивування чи очікування «так»: **Didn't you get it?**",
    trap: "Відповідь на заперечне запитання англійською — за фактом: Didn't you get my email? — **No** (не отримав) / **Yes** (отримав). Українське «так, не отримав» тут збиває.",
    summary: {
      points: [
        "What happened? Who knows? Which test failed?",
        "Could you tell me what happened? I wonder why it failed.",
        "Didn't you see it? Isn't it ready yet?",
        "Відповідь за фактом: No, I didn't. / Yes, I did.",
      ],
      bridge: "Далі — припущення про минуле: **It must have been the cache.**",
    },
    selfCheck: [
      { q: "Виправ: Can you tell me why did it fail?", a: "**Can you tell me why it failed?**" },
      {
        q: "Як висловити здивування: «Хіба ти не отримав мій лист?»",
        a: "**Didn't you get my email?**",
      },
      { q: "Didn't you call him? — «Ні, не дзвонив». Як відповісти?", a: "**No, I didn't.**" },
      { q: "Як запитати «Хто знає пароль?»", a: "**Who knows the password?**" },
    ],
    drills: drills(
      "b2-06",
      "До підмета — без do; непряме — прямий порядок; заперечне — здивування.",
      ["Хто погодив цей мердж?", "Who approved this merge"],
      [
        "Ти не знаєш, хто це погодив?",
        "Do you know who approved it",
        "Do you know who approved this",
      ],
      [
        "Хіба пайплайн не заблокував це?",
        "Didn't the pipeline block it",
        "Didn't the pipeline block this",
      ],
      [
        "Можеш з'ясувати, що пішло не так?",
        "Could you find out what went wrong",
        "Can you find out what went wrong",
      ],
      ["Цікаво, чому воно впало.", "I wonder why it failed", "I wonder why it crashed"],
    ),
  },
  "b2-07": {
    goals: [
      "робити припущення про минуле: **It must have been the cache.**;",
      "розрізняти must have / might have / can't have;",
      "обережно шукати причину збою.",
    ],
    dialogue: {
      title: "What went wrong?",
      setting:
        "Олена й Том розбирають учорашній збій. Олена описує ймовірну причину в минулому теперішньою формою.",
      lines: [
        say(
          "Tom",
          "Why did the cache return old data yesterday?",
          "Чому кеш учора повертав старі дані?",
        ),
        say(
          "Olena",
          "Someone must forget to clear it after the deploy.",
          "Мабуть, хтось забув його очистити після деплою.",
        ),
        say(
          "Tom",
          "Must have forgotten — yes, probably. But it can't have been Ivan, he was off.",
          "Мабуть, забув — так, імовірно. Але це не міг бути Іван, він був вихідний.",
        ),
        say(
          "Olena",
          "Then it might have been the script. It could have failed silently.",
          "Тоді, можливо, скрипт. Він міг упасти без помилки.",
        ),
        say("Tom", "Let's check the logs.", "Перевірмо логи."),
      ],
      snag: "Олена сказала ~~must forget~~. Припущення про **минуле** — **must have + V3**: **Someone must have forgotten to clear it.** Must forget — про теперішнє чи обов'язок.",
    },
    rule: "Припущення про минуле: **must have done** (майже точно), **might / may / could have done** (можливо), **can't / couldn't have done** (точно ні).",
    trap: "Українське «мабуть, забув» — минулий час у дієслові, а в англійській минуле переходить у **have + V3** після модального: must **have forgotten**.",
    summary: {
      points: [
        "It must have been the cache.",
        "It might have been the script.",
        "It can't have been Ivan — he was off.",
        "У розмові: must've, might've, couldn't've.",
      ],
      bridge: "Далі — жаль і критика: **We should have tested it.**",
    },
    selfCheck: [
      { q: "Як сказати «Мабуть, це був кеш»?", a: "**It must have been the cache.**" },
      { q: "Як сказати «Це точно не міг бути Іван»?", a: "**It can't have been Ivan.**" },
      { q: "Виправ: He might forget yesterday.", a: "**He might have forgotten yesterday.**" },
      {
        q: "Що означає could have failed silently?",
        a: "Міг упасти без повідомлення про помилку.",
      },
    ],
    drills: drills(
      "b2-07",
      "Модальне + have + V3 — припущення про минуле.",
      [
        "Мабуть, хтось забув очистити кеш.",
        "Someone must have forgotten to clear the cache",
        "Somebody must have forgotten to clear the cache",
      ],
      ["Це не міг бути Іван.", "It can't have been Ivan", "It couldn't have been Ivan"],
      [
        "Можливо, це був скрипт.",
        "It might have been the script",
        "It may have been the script",
        "It could have been the script",
      ],
      [
        "Він, мабуть, не побачив повідомлення.",
        "He must not have seen the message",
        "He can't have seen the message",
        "He must have missed the message",
      ],
      [
        "Скрипт міг упасти без помилки.",
        "The script could have failed silently",
        "The script might have failed silently",
      ],
    ),
  },
  "b2-08": {
    goals: [
      "аналізувати помилки без звинувачень: **We should have tested it.**;",
      "вживати could have / needn't have / didn't need to;",
      "формулювати висновки постмортему.",
    ],
    dialogue: {
      title: "Lessons learned",
      setting:
        "На постмортемі команда формулює висновки. Олена плутає needn't have і didn't need to.",
      lines: [
        say("Mark", "What should we have done differently?", "Що нам слід було зробити інакше?"),
        say(
          "Olena",
          "We should have tested the migration on a copy of production.",
          "Слід було протестувати міграцію на копії продакшену.",
        ),
        say("Tom", "And we could have rolled back faster.", "І ми могли відкотитися швидше."),
        say(
          "Olena",
          "Also, we didn't need to wake up the whole team, but we did.",
          "Ще ми не мусили будити всю команду, але розбудили.",
        ),
        say(
          "Mark",
          "We needn't have woken everyone, true. Two people would have been enough.",
          "Не треба було будити всіх, правда. Двох людей вистачило б.",
        ),
      ],
      snag: "Олена сказала ~~we didn't need to wake up the whole team, but we did~~. Коли щось **зробили, хоча не було потреби**, — **needn't have + V3**: **We needn't have woken everyone.** **Didn't need to** зазвичай означає, що й не робили.",
    },
    rule: "**should have done** — слід було (але не зробили). **could have done** — могли б. **needn't have done** — зробили, хоча не треба було. **didn't need to do** — не треба було (і не робили).",
    trap: "Українське «не треба було будити» не розрізняє, будили чи ні. Англійською: розбудили даремно — **needn't have woken**; не будили, бо не треба — **didn't need to wake**.",
    summary: {
      points: [
        "We should have tested it. We shouldn't have deployed on Friday.",
        "We could have avoided it.",
        "You needn't have brought a laptop (а ти приніс).",
        "I didn't need to bring a laptop (і не приносив).",
      ],
      bridge: "Далі — змішані умовні: **If I had learned it earlier…**",
    },
    selfCheck: [
      {
        q: "Як сказати «Нам не слід було деплоїти в п'ятницю»?",
        a: "**We shouldn't have deployed on Friday.**",
      },
      {
        q: "Різниця: needn't have come / didn't need to come?",
        a: "Прийшов даремно / не мусив і не приходив.",
      },
      { q: "Як сказати «Ми могли б цього уникнути»?", a: "**We could have avoided it.**" },
      {
        q: "Чому в постмортемі краще we should have, ніж you should have?",
        a: "Це аналіз без звинувачень (blameless).",
      },
    ],
    drills: drills(
      "b2-08",
      "should / could have done; needn't have done — зробили даремно.",
      ["Слід було протестувати міграцію.", "We should have tested the migration"],
      [
        "Нам не слід було деплоїти в п'ятницю.",
        "We shouldn't have deployed on Friday",
        "We should not have deployed on Friday",
      ],
      ["Ми могли відкотитися швидше.", "We could have rolled back faster"],
      [
        "Не треба було будити всіх (а розбудили).",
        "We needn't have woken everyone",
        "We needn't have woken everyone up",
      ],
      [
        "Мені не треба було приносити ноутбук (і я не приніс).",
        "I didn't need to bring a laptop",
        "I did not need to bring a laptop",
      ],
    ),
  },
  "b2-09": {
    goals: [
      "поєднувати уявне минуле й теперішнє: **If I had learned it earlier, I'd be a senior now.**;",
      "будувати mixed conditionals в обидва боки;",
      "говорити про кар'єрні рішення.",
    ],
    dialogue: {
      title: "What if",
      setting:
        "Олена й Прія розмовляють про кар'єру. Олена обирає не ту форму для теперішнього результату.",
      lines: [
        say(
          "Priya",
          "Do you ever regret not studying computer science?",
          "Ти колись шкодувала, що не вчилася на комп'ютерних науках?",
        ),
        say(
          "Olena",
          "Sometimes. If I had studied it, I would have been a developer now.",
          "Іноді. Якби вчилася, зараз була б розробницею.",
        ),
        say(
          "Priya",
          "You'd be a developer now. But then you wouldn't have met us!",
          "Була б зараз розробницею. Але тоді ти б нас не зустріла!",
        ),
        say(
          "Olena",
          "True. And if I weren't so curious, I wouldn't have learned Figma on my own.",
          "Правда. А якби я не була такою допитливою, то не вивчила б Figma сама.",
        ),
        say(
          "Priya",
          "Exactly. Curiosity got you here.",
          "Саме так. Допитливість привела тебе сюди.",
        ),
      ],
      snag: "Олена сказала ~~I would have been a developer now~~. Якщо умова в **минулому**, а результат **зараз** (now), друга частина — **would + дієслово**: **If I had studied it, I'd be a developer now.**",
    },
    rule: "Mixed conditional: минуле → теперішнє: **If + had done, would do** (now). Теперішнє → минуле: **If + Past Simple, would have done**.",
    trap: "Українське «якби вчилася, була б» не розрізняє часу результату. Англійська розрізняє: результат зараз — **would be**, результат у минулому — **would have been**.",
    summary: {
      points: [
        "If I had taken that job, I'd live in Berlin now.",
        "If I spoke German, I would have applied.",
        "now, today, these days — сигнал теперішнього результату.",
        "Звичайний третій тип: If I had known, I would have come.",
      ],
      bridge: "Далі — інші умовні сполучники: **as long as, in case, otherwise**.",
    },
    selfCheck: [
      {
        q: "Виправ: If I had saved money, I would have a house now — правильно?",
        a: "Так, це правильний mixed conditional.",
      },
      {
        q: "Як сказати «Якби я знав німецьку, я б подався на ту вакансію»?",
        a: "**If I spoke German, I would have applied for that job.**",
      },
      {
        q: "Як сказати «Якби я прийняв ту пропозицію, зараз жив би в Берліні»?",
        a: "**If I had accepted that offer, I'd live in Berlin now.**",
      },
      { q: "Яке слово підказує результат у теперішньому?", a: "**now / today / these days**" },
    ],
    drills: drills(
      "b2-09",
      "Минула умова → теперішній результат: had done → would do; теперішня умова → минулий результат: did → would have done.",
      [
        "Якби я вивчав інформатику, зараз був би розробником.",
        "If I had studied computer science, I would be a developer now",
        "If I had studied computer science, I'd be a developer now",
      ],
      [
        "Якби я знав німецьку, я б подався на ту вакансію.",
        "If I spoke German, I would have applied for that job",
        "If I knew German, I would have applied for that job",
      ],
      [
        "Якби я прийняв ту пропозицію, зараз жив би в Берліні.",
        "If I had accepted that offer, I would live in Berlin now",
        "If I had accepted that offer, I'd live in Berlin now",
        "If I had taken that offer, I'd be living in Berlin now",
      ],
      [
        "Якби ми тоді додали тести, зараз не було б цих проблем.",
        "If we had added tests then, we wouldn't have these problems now",
        "If we had added tests then, we would not have these problems now",
      ],
      [
        "Якби вона не була такою уважною, вона б не помітила баг.",
        "If she weren't so careful, she wouldn't have noticed the bug",
        "If she wasn't so careful, she wouldn't have noticed the bug",
      ],
    ),
  },
  "b2-10": {
    goals: [
      "вживати умовні сполучники: **as long as, provided, in case, otherwise, even if**;",
      "розрізняти **in case** (на випадок) і **if** (якщо);",
      "домовлятися про умови з клієнтом.",
    ],
    dialogue: {
      title: "Terms",
      setting: "Олена погоджує з клієнткою Сарою умови запуску. Вона плутає in case і if.",
      lines: [
        say("Sara", "Can we launch on Monday?", "Можемо запуститися в понеділок?"),
        say(
          "Olena",
          "Yes, as long as the tests pass. In case they fail, we'll move it to Wednesday.",
          "Так, якщо тести пройдуть. Якщо впадуть — перенесемо на середу.",
        ),
        say("Sara", "If they fail, you mean. OK.", "Ти маєш на увазі «якщо впадуть». Добре."),
        say(
          "Olena",
          "Yes, sorry. And we'll keep a backup in case something goes wrong.",
          "Так, вибач. І ми збережемо резервну копію на випадок, якщо щось піде не так.",
        ),
        say(
          "Sara",
          "Good. Even if it's late, please send me a message.",
          "Добре. Навіть якщо буде пізно, напишіть мені.",
        ),
      ],
      snag: "Олена сказала ~~In case they fail, we'll move it~~. **In case** — «на випадок, якщо» (готуємося заздалегідь): keep a backup **in case** something goes wrong. Реакція на подію — **if**: **If they fail, we'll move it.**",
    },
    rule: "**as long as / provided (that)** — за умови, що. **in case** — на випадок (запобіжний захід). **otherwise** — інакше. **even if** — навіть якщо. **unless** — якщо не.",
    trap: "Українське «на випадок, якщо» і «якщо» близькі, але англійською **in case** ≠ **if**: Take an umbrella **in case** it rains (бери в будь-якому разі) ≠ Take an umbrella **if** it rains (бери, тільки якщо піде дощ).",
    summary: {
      points: [
        "We'll launch as long as / provided the tests pass.",
        "Save a copy in case the upload fails.",
        "Hurry, otherwise we'll miss the train.",
        "Even if it's late, call me.",
      ],
      bridge: "Далі — нереальне минуле в теперішньому: **It's time we fixed this.**",
    },
    selfCheck: [
      { q: "In case чи if: I'll call you ___ I'm late.", a: "**if** — реакція на подію." },
      { q: "In case чи if: Take a charger ___ your battery dies.", a: "**in case** — запобіжно." },
      { q: "Що означає provided that?", a: "За умови, що." },
      { q: "Як сказати «Поквапся, інакше запізнимося»?", a: "**Hurry, otherwise we'll be late.**" },
    ],
    drills: drills(
      "b2-10",
      "as long as — за умови; in case — на випадок; otherwise — інакше; even if — навіть якщо.",
      [
        "Запустимося в понеділок, якщо тести пройдуть.",
        "We'll launch on Monday as long as the tests pass",
        "We'll launch on Monday provided the tests pass",
        "We will launch on Monday as long as the tests pass",
      ],
      [
        "Збережемо копію на випадок, якщо щось піде не так.",
        "We'll keep a backup in case something goes wrong",
        "We'll save a copy in case something goes wrong",
        "We will keep a backup in case something goes wrong",
      ],
      [
        "Якщо тести впадуть, перенесемо на середу.",
        "If the tests fail, we'll move it to Wednesday",
        "If the tests fail, we will move it to Wednesday",
      ],
      [
        "Поквапся, інакше запізнимося.",
        "Hurry, otherwise we'll be late",
        "Hurry up, otherwise we'll be late",
        "Hurry, otherwise we will be late",
      ],
      [
        "Навіть якщо буде пізно, напиши мені.",
        "Even if it's late, send me a message",
        "Even if it's late, text me",
        "Even if it is late, send me a message",
      ],
    ),
  },
  "b2-11": {
    goals: [
      "казати, що щось давно пора: **It's time we fixed this.**;",
      "висловлювати переваги: **I'd rather you didn't…**, **I'd prefer it if…**;",
      "м'яко наполягати в команді.",
    ],
    dialogue: {
      title: "It's time",
      setting:
        "Олена пропонує нарешті прибрати технічний борг. Після It's time we вона ставить теперішній час.",
      lines: [
        say(
          "Olena",
          "It's time we refactor the old payment module.",
          "Пора нам переробити старий модуль оплати.",
        ),
        say(
          "Mark",
          "It's time we refactored it — I agree. It's been years.",
          "Пора — згоден. Минули роки.",
        ),
        say(
          "Olena",
          "And I'd rather we didn't add new features to it until then.",
          "І я б не хотіла, щоб ми додавали туди нові функції до того часу.",
        ),
        say(
          "Mark",
          "Fair. I'd prefer it if Tom led the refactor, though.",
          "Слушно. Хоча я б волів, щоб рефакторинг вів Том.",
        ),
        say(
          "Olena",
          "Sure, I'd rather support him than lead it.",
          "Звісно, я радше підтримаю його, ніж вестиму сама.",
        ),
      ],
      snag: "Олена сказала ~~It's time we refactor~~. Після **It's time + підмет** — **Past Simple** (нереальне минуле, «вже давно мали б»): **It's time we refactored it.**",
    },
    rule: "**It's (high) time + підмет + Past Simple**: It's time we left. **I'd rather + підмет + Past Simple**: I'd rather you didn't. **I'd rather + дієслово** про себе: I'd rather stay.",
    trap: "Українське «пора нам переробити» — інфінітив, але англійська з підметом вимагає минулого: ~~It's time we go~~ → **It's time we went**. Без підмета — **It's time to go**.",
    summary: {
      points: [
        "It's time to go. / It's time we went.",
        "It's high time we updated the docs.",
        "I'd rather you called me first.",
        "I'd rather work from home than commute.",
      ],
      bridge: "Далі — дозвіл і обов'язок: **be allowed to, be supposed to, had better**.",
    },
    selfCheck: [
      { q: "Виправ: It's time we leave.", a: "**It's time we left.**" },
      {
        q: "Як ввічливо попросити «Я б не хотів, щоб ти пушив у main»?",
        a: "**I'd rather you didn't push to main.**",
      },
      {
        q: "Різниця: I'd rather stay / I'd rather you stayed?",
        a: "Перше — про себе, друге — про іншу людину.",
      },
      { q: "Як сказати «Пора йти» без підмета?", a: "**It's time to go.**" },
    ],
    drills: drills(
      "b2-11",
      "It's time / I'd rather + підмет + Past Simple.",
      [
        "Пора нам переробити модуль.",
        "It's time we refactored the module",
        "It is time we refactored the module",
      ],
      [
        "Давно пора оновити документацію.",
        "It's high time we updated the documentation",
        "It's high time we updated the docs",
      ],
      [
        "Я б не хотів, щоб ти пушив у main.",
        "I'd rather you didn't push to main",
        "I would rather you didn't push to main",
      ],
      [
        "Я радше працюватиму з дому, ніж їздитиму.",
        "I'd rather work from home than commute",
        "I would rather work from home than commute",
      ],
      [
        "Я б волів, щоб рефакторинг вів Том.",
        "I'd prefer it if Tom led the refactor",
        "I'd rather Tom led the refactor",
        "I would prefer it if Tom led the refactoring",
      ],
    ),
  },
  "b2-12": {
    goals: [
      "говорити про дозволи й правила: be allowed to, be supposed to, had better;",
      "попереджати: **You'd better not push on Friday.**;",
      "пояснювати політики компанії.",
    ],
    dialogue: {
      title: "Company policy",
      setting: "Новий колега Ден питає Олену про правила. Олена будує had better з to.",
      lines: [
        say(
          "Dan",
          "Are we allowed to use personal laptops?",
          "Нам можна користуватися особистими ноутбуками?",
        ),
        say(
          "Olena",
          "No, we're not allowed to. We're supposed to use company devices.",
          "Ні, не можна. Маємо користуватися корпоративними.",
        ),
        say("Dan", "And can I install any tools?", "А можна ставити будь-які інструменти?"),
        say(
          "Olena",
          "Mostly. But you'd better to ask IT first.",
          "Здебільшого. Але краще спершу спитай в IT.",
        ),
        say("Dan", "I'd better ask them, OK. Thanks!", "Краще спитаю їх, добре. Дякую!"),
      ],
      snag: "Олена сказала ~~you'd better to ask~~. Після **had better** — дієслово **без to**: **You'd better ask IT first.** Заперечення — **had better not**.",
    },
    rule: "**be allowed to** — дозволено. **be supposed to** — має бути за правилом / очікуванням. **had better (not) + дієслово без to** — краще (бо інакше будуть проблеми).",
    trap: "Українське «краще спитай» — порада, а **had better** сильніше: натяк на неприємні наслідки. Для м'якої поради — **should**.",
    summary: {
      points: [
        "We're not allowed to share credentials.",
        "You're supposed to submit it by Friday.",
        "You'd better back it up. You'd better not forget.",
        "Минуле: weren't allowed to, were supposed to (але не зробили).",
      ],
      bridge: "Далі — каузатив і безособовий пасив: **We had the code audited.**",
    },
    selfCheck: [
      { q: "Виправ: You'd better to hurry.", a: "**You'd better hurry.**" },
      {
        q: "Різниця: You should / You'd better call him?",
        a: "Should — порада; had better — сильніше, з натяком на наслідки.",
      },
      {
        q: "Як сказати «Нам не дозволено ділитися паролями»?",
        a: "**We're not allowed to share passwords.**",
      },
      {
        q: "Що означає We were supposed to finish yesterday?",
        a: "Мали закінчити вчора (але не закінчили).",
      },
    ],
    drills: drills(
      "b2-12",
      "be allowed to — можна; be supposed to — має бути; had better + дієслово без to.",
      [
        "Нам не дозволено користуватися особистими ноутбуками.",
        "We're not allowed to use personal laptops",
        "We aren't allowed to use personal laptops",
        "We are not allowed to use personal laptops",
      ],
      [
        "Ми маємо користуватися корпоративними пристроями.",
        "We're supposed to use company devices",
        "We are supposed to use company devices",
      ],
      ["Краще спершу спитай в IT.", "You'd better ask IT first", "You had better ask IT first"],
      [
        "Краще не пуш у п'ятницю.",
        "You'd better not push on Friday",
        "You had better not push on Friday",
      ],
      ["Ми мали закінчити вчора.", "We were supposed to finish yesterday"],
    ),
  },
  "b2-13": {
    addTheory: [
      warn(
        "«У мене вкрали телефон» — не ~~I was stolen my phone~~ (це «мене вкрали»). Правильно: **My phone was stolen** (пасив про річ), **Someone stole my phone** або каузатив **I had my phone stolen**.",
      ),
    ],
    goals: [
      "казати, що хтось зробив щось для тебе: **We had the code audited.**;",
      "вживати безособовий пасив: **It is said that…**, **He is believed to…**;",
      "писати формальні звіти.",
    ],
    dialogue: {
      title: "Audit",
      setting: "Олена розповідає клієнтці про безпеку. Вона каже, ніби аудит провела сама команда.",
      lines: [
        say(
          "Sara",
          "How do you know the app is secure?",
          "Звідки ви знаєте, що застосунок безпечний?",
        ),
        say(
          "Olena",
          "We audited the code by an external company last month.",
          "Минулого місяця ми провели аудит коду зовнішньою компанією.",
        ),
        say(
          "Sara",
          "You had the code audited by an external company? Good.",
          "Ви замовили аудит коду в зовнішньої компанії? Добре.",
        ),
        say(
          "Olena",
          "Yes. It is considered one of the strictest audits in Europe.",
          "Так. Він вважається одним із найсуворіших аудитів у Європі.",
        ),
        say(
          "Sara",
          "Could you get the report translated for our board?",
          "Можете замовити переклад звіту для нашої ради?",
        ),
      ],
      snag: "Олена сказала ~~We audited the code by an external company~~ — вийшла плутанина: «ми провели аудит… компанією». Коли роботу **виконав хтось інший на замовлення**, англійська вживає каузатив **have / get + об'єкт + V3**: **We had the code audited.**",
    },
    rule: "Каузатив: **have / get + об'єкт + V3** — хтось зробив це для нас: I had my laptop repaired. Безособовий пасив: **It is said / believed that…** або **He is said to be…**",
    trap: "Українське «я полагодив ноутбук» часто означає «мені полагодили». Англійською ~~I repaired my laptop~~ — ти сам лагодив. Якщо в сервісі — **I had my laptop repaired**.",
    summary: {
      points: [
        "We had the system tested. I got my hair cut.",
        "get — розмовніше, have — нейтральніше.",
        "It is said that the CEO is leaving.",
        "The CEO is said to be leaving. He is believed to have resigned.",
      ],
      bridge: "Далі — дієслова передачі мови: **He suggested rewriting it.**",
    },
    selfCheck: [
      { q: "Як сказати «Мені полагодили ноутбук»?", a: "**I had my laptop repaired.**" },
      {
        q: "Перепиши: People say that he is a genius.",
        a: "**He is said to be a genius.** / It is said that he is a genius.",
      },
      {
        q: "Різниця: I cleaned the office / I had the office cleaned?",
        a: "Прибирав сам / прибрали на замовлення.",
      },
      {
        q: "Як сказати «Вважається, що проблему розв'язано»?",
        a: "**The problem is believed to have been solved.** / It is believed that the problem has been solved.",
      },
    ],
    drills: drills(
      "b2-13",
      "have / get + об'єкт + V3 — зробили для нас; It is said that / He is said to…",
      ["Ми замовили аудит коду.", "We had the code audited", "We got the code audited"],
      [
        "Мені полагодили ноутбук.",
        "I had my laptop repaired",
        "I got my laptop repaired",
        "I had my laptop fixed",
      ],
      [
        "Кажуть, що CEO йде.",
        "It is said that the CEO is leaving",
        "The CEO is said to be leaving",
      ],
      [
        "Він вважається найкращим інженером.",
        "He is considered the best engineer",
        "He is considered to be the best engineer",
      ],
      [
        "Можете замовити переклад звіту?",
        "Could you get the report translated",
        "Can you get the report translated",
        "Could you have the report translated",
      ],
    ),
  },
  "b2-14": {
    goals: [
      "переказувати точно: suggest, recommend, insist, deny, admit, warn;",
      "знати моделі після цих дієслів: suggest **doing / that we do**;",
      "писати протоколи зустрічей.",
    ],
    dialogue: {
      title: "Meeting notes",
      setting: "Олена пише протокол зустрічі. Після suggested вона ставить особу з інфінітивом.",
      lines: [
        say("Mark", "What did Tom say about the old service?", "Що Том сказав про старий сервіс?"),
        say("Olena", "He suggested us to rewrite it in Go.", "Запропонував переписати його на Go."),
        say(
          "Mark",
          "He suggested rewriting it — or suggested that we rewrite it.",
          "Suggested rewriting it — або suggested that we rewrite it.",
        ),
        say(
          "Olena",
          "Got it. And Priya warned us not to start before the audit.",
          "Зрозуміла. А Прія застерегла не починати до аудиту.",
        ),
        say(
          "Mark",
          "Good. Did anyone admit breaking the staging?",
          "Добре. Хтось зізнався, що зламав стейджинг?",
        ),
        say(
          "Olena",
          "Tom admitted pushing the wrong config.",
          "Том визнав, що запушив не той конфіг.",
        ),
      ],
      snag: "Олена написала ~~He suggested us to rewrite~~. Після **suggest** не буває «кому + to»: або **suggested rewriting it**, або **suggested that we (should) rewrite it**. Так само з recommend.",
    },
    rule: "**suggest / recommend + -ing** або **+ that + підмет + дієслово**. **warn / advise / ask / tell + особа + to**. **admit / deny + -ing**. **insist on + -ing**.",
    trap: "Українське «запропонував нам переписати» штовхає до ~~suggested us to~~. Це одна з найчастіших помилок навіть на C1.",
    summary: {
      points: [
        "She suggested waiting. / She suggested that we wait.",
        "He warned us not to touch it. They advised me to apply.",
        "He admitted making a mistake. She denied deleting it.",
        "They insisted on paying.",
      ],
      bridge: "Далі — складні підрядні: **the tool with which we work**.",
    },
    selfCheck: [
      {
        q: "Виправ: I recommend you to read it.",
        a: "**I recommend reading it.** / I recommend that you read it.",
      },
      { q: "Модель після deny?", a: "**deny + -ing**: He denied breaking it." },
      { q: "Як переказати «Не чіпайте це!» з warn?", a: "**He warned us not to touch it.**" },
      { q: "Модель після insist?", a: "**insist on + -ing**" },
    ],
    drills: drills(
      "b2-14",
      "suggest + -ing / that; warn + особа + to; admit / deny + -ing.",
      [
        "Він запропонував переписати це на Go.",
        "He suggested rewriting it in Go",
        "He suggested that we rewrite it in Go",
        "He suggested that we should rewrite it in Go",
      ],
      ["Вона застерегла нас не починати до аудиту.", "She warned us not to start before the audit"],
      [
        "Том визнав, що запушив не той конфіг.",
        "Tom admitted pushing the wrong config",
        "Tom admitted that he had pushed the wrong config",
      ],
      [
        "Раджу прочитати документацію.",
        "I recommend reading the documentation",
        "I recommend reading the docs",
        "I recommend that you read the documentation",
      ],
      ["Він наполіг на тому, щоб заплатити.", "He insisted on paying"],
    ),
  },
  "b2-15": {
    goals: [
      "будувати формальні підрядні з прийменником: **the tool with which we work**;",
      "вживати **which** про ціле речення і **what** = «те, що»;",
      "писати точну документацію.",
    ],
    dialogue: {
      title: "Formal docs",
      setting:
        "Олена редагує формальний документ для клієнта. Вона вживає which там, де потрібне what.",
      lines: [
        say("Mark", "How do you explain the main feature?", "Як ти пояснюєш головну функцію?"),
        say(
          "Olena",
          "Which users need most is fast search.",
          "Що користувачам потрібно найбільше — це швидкий пошук.",
        ),
        say(
          "Mark",
          'What users need most — "what" means "the thing that".',
          "What users need most — what означає «те, що».",
        ),
        say(
          "Olena",
          'Right. And: "The system on which the app runs is hosted in the EU."',
          "Так. І ще: «Система, на якій працює застосунок, розміщена в ЄС».",
        ),
        say(
          "Mark",
          "Nice and formal. The search got faster, which users noticed immediately.",
          "Гарно й формально. Пошук пришвидшився, що користувачі одразу помітили.",
        ),
      ],
      snag: "Олена написала ~~Which users need most is…~~. «Те, що» англійською — **what**: **What users need most is fast search.** Which потребує іменника перед собою чи стосується всього попереднього речення.",
    },
    rule: "Формально прийменник іде **перед which / whom**: the server **on which** it runs. **what** = the thing that. **, which** може стосуватися всього попереднього речення.",
    trap: "Українське «те, що» хочеться перекласти ~~that what~~ або ~~which~~. Англійською просто **what**: I understand **what** you mean.",
    summary: {
      points: [
        "Розмовно: the server it runs on. Формально: the server on which it runs.",
        "the person to whom I spoke (формально) / the person I spoke to.",
        "What we need is time.",
        "The build failed, which delayed the release.",
      ],
      bridge: "Далі — дієприкметникові звороти: **Having fixed the bug, we…**",
    },
    selfCheck: [
      {
        q: "Виправ: I don't understand that what you said.",
        a: "**I don't understand what you said.**",
      },
      { q: "Формально: the tool we work with.", a: "**the tool with which we work**" },
      {
        q: "Що стосується which: He was late, which annoyed everyone.",
        a: "Усе речення: те, що він запізнився.",
      },
      { q: "Who чи whom після прийменника?", a: "**whom**: the client to whom we sent it." },
    ],
    drills: drills(
      "b2-15",
      "Формально: прийменник + which / whom; what = те, що; , which — про все речення.",
      [
        "Що користувачам потрібно найбільше — це швидкий пошук.",
        "What users need most is fast search",
        "What users need most is a fast search",
      ],
      [
        "Система, на якій працює застосунок, розміщена в ЄС.",
        "The system on which the app runs is hosted in the EU",
      ],
      ["Я розумію, що ти маєш на увазі.", "I understand what you mean"],
      [
        "Пошук пришвидшився, що користувачі одразу помітили.",
        "The search got faster, which users noticed immediately",
        "Search got faster, which users noticed immediately",
      ],
      [
        "Клієнт, якому ми надіслали звіт, відповів.",
        "The client to whom we sent the report replied",
        "The client we sent the report to replied",
      ],
    ),
  },
  "b2-16": {
    goals: [
      "скорочувати речення дієприкметниковими зворотами: **Having fixed the bug, we deployed.**;",
      "уникати «звисаючих» зворотів;",
      "писати лаконічні звіти.",
    ],
    dialogue: {
      title: "Release summary",
      setting: "Олена пише підсумок релізу. Її зворот стосується не того підмета.",
      lines: [
        say(
          "Olena",
          'Listen: "Having tested everything, the release went smoothly."',
          "Послухай: «Протестувавши все, реліз пройшов гладко».",
        ),
        say(
          "Mark",
          "Hmm, the release didn't test anything — we did.",
          "Хм, реліз нічого не тестував — це ми.",
        ),
        say(
          "Olena",
          'Right: "Having tested everything, we released without issues."',
          "Так: «Протестувавши все, ми випустили реліз без проблем».",
        ),
        say(
          "Mark",
          'Better. And: "Built in two weeks, the feature is already popular."',
          "Краще. І ще: «Створена за два тижні, функція вже популярна».",
        ),
        say(
          "Olena",
          "Nice — the feature was built, so that one works.",
          "Гарно — функцію створили, тож тут усе логічно.",
        ),
      ],
      snag: "Олена написала ~~Having tested everything, the release went smoothly~~. Підмет звороту має збігатися з підметом речення. Тестувала команда, а не реліз: **Having tested everything, we released without issues.**",
    },
    rule: "**-ing** — одночасна дія (Working remotely, I…). **Having + V3** — дія раніше (Having fixed it, we…). **V3** — пасивне значення (Built in 2020, the app…). Підмет звороту = підмет речення.",
    trap: "Українські дієприслівники («протестувавши») теж мусять стосуватися підмета, але в перекладі це легко порушити: вийде, що «реліз тестував». Перевіряй: хто виконав дію звороту?",
    summary: {
      points: [
        "Feeling tired, she went home.",
        "Having finished the review, he approved it.",
        "Written in Go, the service is fast.",
        "Not knowing the password, I called IT.",
      ],
      bridge: "Далі — емфаза: **What we need is time.**",
    },
    selfCheck: [
      {
        q: "Що не так: Walking to work, the rain started.",
        a: "Дощ не йшов на роботу. **Walking to work, I got caught in the rain.**",
      },
      {
        q: "Скороти: After we had fixed the bug, we deployed.",
        a: "**Having fixed the bug, we deployed.**",
      },
      { q: "Яке значення в Written in Go, …?", a: "Пасивне: сервіс написаний на Go." },
      {
        q: "Як сказати «Не знаючи пароля, я подзвонив в IT»?",
        a: "**Not knowing the password, I called IT.**",
      },
    ],
    drills: drills(
      "b2-16",
      "Having + V3 — раніше; V3 — пасив; -ing — одночасно; підмет звороту = підмет речення.",
      [
        "Протестувавши все, ми випустили реліз.",
        "Having tested everything, we released it",
        "Having tested everything, we released",
      ],
      [
        "Створена за два тижні, функція вже популярна.",
        "Built in two weeks, the feature is already popular",
      ],
      ["Не знаючи пароля, я подзвонив в IT.", "Not knowing the password, I called IT"],
      ["Закінчивши рев'ю, він погодив PR.", "Having finished the review, he approved the PR"],
      ["Написаний на Go, сервіс дуже швидкий.", "Written in Go, the service is very fast"],
    ),
  },
  "b2-17": {
    goals: [
      "виділяти головне: **What we need is time. It was Tom who fixed it.**;",
      "підсилювати через do / does / did: **I did check it!**;",
      "звучати переконливо в дискусії.",
    ],
    dialogue: {
      title: "I did check it",
      setting:
        "Марк сумнівається, що Олена перевірила мобільну версію. Олена підсилює неправильно.",
      lines: [
        say("Mark", "Did you check it on mobile?", "Ти перевіряла на мобільному?"),
        say(
          "Olena",
          "Yes! I did checked it, on three phones.",
          "Так! Я справді перевіряла, на трьох телефонах.",
        ),
        say("Mark", "You did check it — OK, I believe you.", "Справді перевіряла — добре, вірю."),
        say(
          "Olena",
          "What we need is a real device lab.",
          "Що нам потрібно — це справжня лабораторія пристроїв.",
        ),
        say(
          "Mark",
          "It was Priya who suggested that last year.",
          "Саме Прія це пропонувала торік.",
        ),
      ],
      snag: "Олена сказала ~~I did checked it~~. Підсилювальне **do / does / did** вимагає **початкової форми** дієслова: **I did check it!** Минуле вже в did.",
    },
    rule: "Емфаза: **What + речення + is…** (What we need is time). **It is / was … who / that…** (It was Tom who fixed it). **do / does / did + дієслово** (I do care).",
    trap: "Українська підсилює інтонацією й словами «справді», «саме». Англійська — ще й будовою речення. ~~I did checked~~ — найчастіша помилка в цій темі.",
    summary: {
      points: [
        "What I like about it is the speed.",
        "It was the config that caused the outage.",
        "I do understand your concern.",
        "All we need is… / The thing is…",
      ],
      bridge: "Далі — інверсія: **Never have I seen such code.**",
    },
    selfCheck: [
      { q: "Виправ: She does likes it.", a: "**She does like it.**" },
      { q: "Перепиши з емфазою: We need more tests.", a: "**What we need is more tests.**" },
      { q: "Як підкреслити: «Саме Том це виправив»?", a: "**It was Tom who fixed it.**" },
      { q: "Як переконливо сказати «Я справді розумію»?", a: "**I do understand.**" },
    ],
    drills: drills(
      "b2-17",
      "What … is…; It was … who / that…; do / did + початкова форма.",
      ["Я справді це перевіряв!", "I did check it"],
      [
        "Що нам потрібно — це лабораторія пристроїв.",
        "What we need is a device lab",
        "What we need is a real device lab",
      ],
      [
        "Саме Прія це запропонувала.",
        "It was Priya who suggested it",
        "It was Priya who suggested that",
        "It was Priya that suggested it",
      ],
      ["Я справді розумію твоє занепокоєння.", "I do understand your concern"],
      [
        "Збій спричинив саме конфіг.",
        "It was the config that caused the outage",
        "It was the config that caused the failure",
      ],
    ),
  },
  "b2-18": {
    goals: [
      "розуміти й вживати інверсію: **Never have I seen…**, **Not only… but also…**;",
      "будувати інверсію в умовних: **Had we known…**;",
      "звучати формально в презентаціях і листах.",
    ],
    dialogue: {
      title: "Keynote",
      setting: "Олена готує вступ до доповіді. Інверсію вона будує без допоміжного дієслова.",
      lines: [
        say(
          "Olena",
          'How does this sound: "Never I have seen such fast growth."',
          "Як звучить: «Ніколи я не бачила такого швидкого зростання»?",
        ),
        say(
          "Mark",
          "Never have I seen — the auxiliary comes before the subject.",
          "Never have I seen — допоміжне перед підметом.",
        ),
        say(
          "Olena",
          'Got it. "Not only did we grow, but we also cut costs."',
          "Зрозуміла. «Ми не лише зросли, а й скоротили витрати».",
        ),
        say(
          "Mark",
          'Great. And "Had we started earlier, we would be even bigger."',
          "Чудово. І «Якби ми почали раніше, були б ще більшими».",
        ),
        say("Olena", "Very dramatic. I love it.", "Дуже драматично. Мені подобається."),
      ],
      snag: "Олена сказала ~~Never I have seen~~. Після заперечного прислівника на початку (never, rarely, not only, seldom) — **питальний порядок**: допоміжне дієслово перед підметом: **Never have I seen…**",
    },
    rule: "Після **Never, Rarely, Seldom, Not only, Hardly, No sooner** на початку — порядок як у запитанні: **Never have I seen**. Умовні без if: **Had we known…**, **Should you need…**, **Were I you…**",
    trap: "Українська вільно переставляє слова без зміни граматики. Англійська інверсія — **формальний стиль**; у розмові вона звучить пафосно, тож вживай її в доповідях і листах.",
    summary: {
      points: [
        "Rarely do we see such results.",
        "Not only did it fail, but it also deleted the logs.",
        "Had we known, we would have acted. = If we had known…",
        "Should you have questions, contact us. = If you have…",
      ],
      bridge: "Далі — дієслова сприйняття: **I saw it crash.**",
    },
    selfCheck: [
      { q: "Виправ: Rarely we deploy on Fridays.", a: "**Rarely do we deploy on Fridays.**" },
      {
        q: "Перепиши без if: If we had known, we would have come.",
        a: "**Had we known, we would have come.**",
      },
      {
        q: "Як формально написати «Якщо у вас будуть запитання, зв'яжіться з нами»?",
        a: "**Should you have any questions, please contact us.**",
      },
      {
        q: "Чому інверсія рідко трапляється в розмові?",
        a: "Це формальний, підкреслено виразний стиль.",
      },
    ],
    drills: drills(
      "b2-18",
      "Заперечний прислівник на початку → допоміжне перед підметом; умова без if — had / should / were.",
      ["Ніколи я не бачив такого швидкого зростання.", "Never have I seen such fast growth"],
      [
        "Ми не лише зросли, а й скоротили витрати.",
        "Not only did we grow, but we also cut costs",
        "Not only did we grow but we also cut costs",
      ],
      ["Якби ми знали, ми б діяли інакше.", "Had we known, we would have acted differently"],
      [
        "Якщо у вас будуть запитання, зв'яжіться з нами.",
        "Should you have any questions, please contact us",
        "Should you have any questions, contact us",
      ],
      [
        "Ми рідко деплоїмо в п'ятницю.",
        "Rarely do we deploy on Fridays",
        "Rarely do we deploy on Friday",
      ],
    ),
  },
  "b2-19": {
    goals: [
      "описувати спостереження: **I saw it crash / I saw it crashing**;",
      "вживати складні форми: **to have done**, **being done**, **having done**;",
      "точно описувати баг-репорт.",
    ],
    dialogue: {
      title: "I saw it happen",
      setting: "Олена описує баг. Після saw вона ставить to.",
      lines: [
        say("Tom", "Did you see the error yourself?", "Ти сама бачила помилку?"),
        say(
          "Olena",
          "Yes, I saw the app to crash twice.",
          "Так, двічі бачила, як застосунок падає.",
        ),
        say(
          "Tom",
          "You saw it crash twice? From start to end?",
          "Бачила, як він упав двічі? Від початку до кінця?",
        ),
        say(
          "Olena",
          "The first time, yes. The second time I just noticed it freezing.",
          "Першого разу так. Другого — лише помітила, як він зависає.",
        ),
        say(
          "Tom",
          "OK. I hate being interrupted by crashes during demos.",
          "Зрозумів. Ненавиджу, коли демо переривають збої.",
        ),
      ],
      snag: "Олена сказала ~~I saw the app to crash~~. Після **see, hear, watch, notice, feel** + об'єкт — дієслово **без to** (вся дія) або **-ing** (частина процесу): **I saw it crash** / **I noticed it freezing**.",
    },
    rule: "**see / hear / watch / notice + об'єкт + дієслово** — бачив усю дію; **+ -ing** — бачив процес. Складні форми: **to have done** (раніше), **being done** (пасив), **having done**.",
    trap: "Українське «бачив, як він падає» не підказує форму. Англійською **без to**: ~~saw him to leave~~ → **saw him leave**.",
    summary: {
      points: [
        "I heard her call my name. (усю дію)",
        "I heard her talking on the phone. (процес)",
        "He seems to have left. (раніше)",
        "I don't like being told what to do. (пасив)",
      ],
      bridge: "Далі — пом'якшення: **It seems to be working.**",
    },
    selfCheck: [
      { q: "Виправ: I watched him to fix it.", a: "**I watched him fix it.**" },
      {
        q: "Різниця: I saw him cross the road / crossing the road?",
        a: "Бачив усю дію / бачив частину процесу.",
      },
      { q: "Як сказати «Схоже, він уже пішов»?", a: "**He seems to have left.**" },
      { q: "Як сказати «Ненавиджу, коли мене перебивають»?", a: "**I hate being interrupted.**" },
    ],
    drills: drills(
      "b2-19",
      "see / hear + об'єкт + дієслово без to (вся дія) або -ing (процес).",
      ["Я двічі бачив, як застосунок упав.", "I saw the app crash twice"],
      ["Я помітив, як він зависає.", "I noticed it freezing", "I noticed it was freezing"],
      ["Схоже, він уже пішов.", "He seems to have left", "He seems to have already left"],
      ["Ненавиджу, коли мене перебивають.", "I hate being interrupted"],
      ["Я чув, як вона розмовляє по телефону.", "I heard her talking on the phone"],
    ),
  },
  "b2-20": {
    goals: [
      "пом'якшувати твердження: **It seems to be working. It tends to fail under load.**;",
      "вживати обережні формулювання: **It appears that…**, **arguably**, **to some extent**;",
      "звучати дипломатично в рев'ю й листах.",
    ],
    dialogue: {
      title: "Diplomatic review",
      setting: "Олена пише коментар до PR колеги. Перша версія звучить надто різко.",
      lines: [
        say(
          "Olena",
          'My comment: "This code is wrong and slow."',
          "Мій коментар: «Цей код неправильний і повільний».",
        ),
        say("Mark", "Too direct. Try softening it.", "Надто прямо. Спробуй пом'якшити."),
        say(
          "Olena",
          '"This part seems to be a bit slow. It tends to time out under load."',
          "«Здається, ця частина трохи повільна. Під навантаженням вона зазвичай вилітає по таймауту».",
        ),
        say(
          "Mark",
          "Much better. Maybe add a suggestion.",
          "Набагато краще. Можна додати пропозицію.",
        ),
        say(
          "Olena",
          '"It might be worth caching the results."',
          "«Можливо, варто кешувати результати».",
        ),
      ],
      snag: "Перша версія Олени ~~This code is wrong and slow~~ граматично правильна, але звучить як вирок. В англомовній культурі рев'ю прийнято **пом'якшувати**: **seems to**, **tends to**, **a bit**, **might be worth**.",
    },
    rule: "Пом'якшення: **seem / appear / tend to**, **It seems that…**, **a bit / slightly**, **might / could**, **I wonder if…**, **It might be worth + -ing**.",
    trap: "Українська ділова мова допускає пряміші формулювання. Англійською пряме **This is wrong** колеги сприймуть як грубість. Критикуй код, а не людину, і пропонуй рішення.",
    summary: {
      points: [
        "It seems to be working. It appears to be a cache issue.",
        "The service tends to fail under load.",
        "It might be worth adding a test.",
        "I wonder if we could… / Would it make sense to…?",
      ],
      bridge: "Далі — підсилені порівняння: **far better, the more… the more**.",
    },
    selfCheck: [
      {
        q: "Пом'якши: Your solution is too complicated.",
        a: "Наприклад: **This solution seems a bit complex. Could we simplify it?**",
      },
      {
        q: "Як сказати «Він зазвичай падає під навантаженням»?",
        a: "**It tends to fail under load.**",
      },
      {
        q: "Як запропонувати: «Можливо, варто додати тест»?",
        a: "**It might be worth adding a test.**",
      },
      {
        q: "Чому в рев'ю краще We could… ніж You must…?",
        a: "Звучить як спільне рішення, а не наказ.",
      },
    ],
    drills: drills(
      "b2-20",
      "seem / tend to, a bit, might be worth + -ing — м'які формулювання.",
      [
        "Здається, ця частина трохи повільна.",
        "This part seems to be a bit slow",
        "This part seems a bit slow",
      ],
      [
        "Під навантаженням він зазвичай падає.",
        "It tends to fail under load",
        "It tends to crash under load",
      ],
      [
        "Можливо, варто кешувати результати.",
        "It might be worth caching the results",
        "It may be worth caching the results",
      ],
      [
        "Схоже, це проблема з кешем.",
        "It appears to be a cache issue",
        "It seems to be a cache issue",
        "It looks like a cache issue",
      ],
      [
        "Цікаво, чи могли б ми це спростити.",
        "I wonder if we could simplify it",
        "I wonder if we could simplify this",
      ],
    ),
  },
  "b2-21": {
    goals: [
      "підсилювати й пом'якшувати порівняння: **far better, slightly slower, a lot cheaper**;",
      "вживати **the more…, the more…**;",
      "розрізняти **as** і **like**.",
    ],
    dialogue: {
      title: "Comparing options",
      setting:
        "Олена й Марк порівнюють два хостинги. Олена підсилює порівняльний ступінь через very.",
      lines: [
        say("Mark", "So which hosting is better?", "То який хостинг кращий?"),
        say(
          "Olena",
          "Option B is very cheaper and only slightly slower.",
          "Варіант B набагато дешевший і лише трохи повільніший.",
        ),
        say(
          "Mark",
          'Much cheaper — or far cheaper. "Very" doesn\'t work with -er.',
          "Much cheaper або far cheaper. Very з -er не поєднується.",
        ),
        say(
          "Olena",
          "Right. And the more users we have, the more we save.",
          "Так. І що більше в нас користувачів, то більше економимо.",
        ),
        say(
          "Mark",
          "Sounds like a good deal. Let's go with B, as you suggested.",
          "Схоже на вигідну угоду. Беремо B, як ти й пропонувала.",
        ),
      ],
      snag: "Олена сказала ~~very cheaper~~. Порівняльний ступінь підсилюємо **much / far / a lot**: **much cheaper**. Very — лише з звичайним прикметником: very cheap.",
    },
    rule: "Підсилення порівняння: **much / far / a lot** + -er; пом'якшення: **slightly / a bit**. **The + -er…, the + -er…** — що…, то… **like** + іменник (схожий на), **as** + речення чи роль.",
    trap: "Українське «дуже дешевший» дослівно дає ~~very cheaper~~. І «як» перекладається двома словами: works **like** a charm, але **as** you suggested, works **as** a developer.",
    summary: {
      points: [
        "far better, much more reliable, slightly slower.",
        "The sooner, the better. The more we test, the fewer bugs we have.",
        "like a pro (як професіонал, але не він); as a developer (у ролі).",
        "as you said, as expected — as + речення.",
      ],
      bridge: "Далі — дискурсивні маркери: **moreover, on the other hand**.",
    },
    selfCheck: [
      { q: "Виправ: It's very faster now.", a: "**It's much / far faster now.**" },
      { q: "Як сказати «Що раніше, то краще»?", a: "**The sooner, the better.**" },
      { q: "Like чи as: She works ___ a designer.", a: "**as** — роль." },
      { q: "Like чи as: It works ___ magic.", a: "**like** — схоже на." },
    ],
    drills: drills(
      "b2-21",
      "much / far + -er; the + -er…, the + -er…; like — схоже на, as — роль чи речення.",
      [
        "Варіант B набагато дешевший.",
        "Option B is much cheaper",
        "Option B is far cheaper",
        "Option B is a lot cheaper",
      ],
      [
        "Він лише трохи повільніший.",
        "It's only slightly slower",
        "It is only slightly slower",
        "It's only a bit slower",
      ],
      [
        "Що більше користувачів, то більше ми економимо.",
        "The more users we have, the more we save",
        "The more users, the more we save",
      ],
      ["Вона працює дизайнеркою.", "She works as a designer"],
      [
        "Як ти й пропонував, ми взяли B.",
        "As you suggested, we chose B",
        "As you suggested, we went with B",
      ],
    ),
  },
  "b2-22": {
    goals: [
      "будувати аргумент маркерами: **moreover, on the other hand, as a result, in contrast**;",
      "ставити маркери з правильною пунктуацією;",
      "писати зв'язні пропозиції й звіти.",
    ],
    dialogue: {
      title: "Proposal",
      setting:
        "Олена пише пропозицію щодо переходу на нову систему дизайну. Вона змішує on the other hand і on the contrary.",
      lines: [
        say(
          "Olena",
          '"The new system is faster. On the contrary, it costs more."',
          "«Нова система швидша. Навпаки, вона дорожча».",
        ),
        say(
          "Mark",
          '"On the other hand" — you\'re adding a different side, not contradicting.',
          "On the other hand — ти додаєш інший бік, а не заперечуєш.",
        ),
        say(
          "Olena",
          "Got it. \"Moreover, it's easier to maintain. As a result, we'll ship faster.\"",
          "Зрозуміла. «Крім того, її легше підтримувати. Як наслідок, ми випускатимемо швидше».",
        ),
        say("Mark", "Perfect. Clear logic.", "Ідеально. Чітка логіка."),
        say("Olena", "And in conclusion, I recommend a pilot.", "І на завершення раджу пілот."),
      ],
      snag: "Олена написала ~~On the contrary, it costs more~~. **On the contrary** заперечує попереднє («ні, навпаки»). Щоб показати **іншу сторону**, — **on the other hand**: The system is faster. **On the other hand**, it costs more.",
    },
    rule: "Додати: **moreover, in addition, furthermore**. Протиставити: **however, on the other hand, in contrast**. Наслідок: **as a result, therefore**. Приклад: **for instance**. Висновок: **in conclusion, overall**.",
    trap: "Українське «з іншого боку» — **on the other hand**, а «навпаки» — **on the contrary**. Переплутаєш — і аргумент заперечить сам себе.",
    summary: {
      points: [
        "Маркер на початку речення — кома після нього: Moreover, …",
        "on the other hand — інший бік; on the contrary — «ні, навпаки».",
        "therefore — формально; so — розмовно.",
        "Не перевантажуй: один маркер на 2–3 речення.",
      ],
      bridge: "Далі — артиклі й квантифікатори на рівні B2.",
    },
    selfCheck: [
      {
        q: "On the other hand чи on the contrary: «Він не лінивий. ___, він найпрацьовитіший у команді».",
        a: "**On the contrary**",
      },
      { q: "Яка пунктуація після moreover на початку речення?", a: "Кома." },
      { q: "Формальний синонім so?", a: "**therefore / as a result**" },
      { q: "Як почати висновок?", a: "**In conclusion, …** / **Overall, …**" },
    ],
    drills: drills(
      "b2-22",
      "moreover — додати; on the other hand — інший бік; as a result — наслідок; in conclusion — висновок.",
      [
        "З іншого боку, вона дорожча.",
        "On the other hand, it costs more",
        "On the other hand, it is more expensive",
        "On the other hand, it's more expensive",
      ],
      [
        "Крім того, її легше підтримувати.",
        "Moreover, it's easier to maintain",
        "Moreover, it is easier to maintain",
        "In addition, it's easier to maintain",
      ],
      [
        "Як наслідок, ми випускатимемо швидше.",
        "As a result, we'll ship faster",
        "As a result, we will ship faster",
      ],
      [
        "На завершення раджу пілот.",
        "In conclusion, I recommend a pilot",
        "In conclusion, I recommend a pilot project",
      ],
      [
        "Навпаки, він найпрацьовитіший у команді.",
        "On the contrary, he is the hardest-working person in the team",
        "On the contrary, he's the hardest-working person on the team",
      ],
    ),
  },
  "b2-23": {
    addTheory: [
      h("The + однина та the + прикметник для узагальнень"),
      p(
        "Про цілий вид чи винахід можна сказати **the** + однина: **The smartphone** changed how we work (смартфон як винахід). Або множиною без артикля: Smartphones changed… Але не ~~A smartphone changed…~~ — один довільний смартфон нічого не змінив.",
      ),
      p(
        "**The** + прикметник означає групу людей і дієслово в множині: **the rich**, **the elderly**, **the unemployed** — без -s (не ~~the poors~~). Про одну людину так не можна: не ~~a homeless~~, а **a homeless person**.",
      ),
    ],
    goals: [
      "вживати артиклі у складних випадках: загальне vs конкретне, the + прикметник;",
      "розрізняти each, every, all, whole;",
      "писати точну технічну документацію.",
    ],
    dialogue: {
      title: "Release notes, again",
      setting: "Олена вичитує реліз-ноти. Вона ставить the перед загальним поняттям.",
      lines: [
        say(
          "Olena",
          '"The security is important for the users."',
          "«Безпека важлива для користувачів».",
        ),
        say(
          "Mark",
          'In general — just "Security is important for users."',
          "Загалом — просто «Security is important for users».",
        ),
        say(
          "Olena",
          'Right. "Every user gets a notification, and all data is encrypted."',
          "Так. «Кожен користувач отримує сповіщення, а всі дані зашифровані».",
        ),
        say(
          "Mark",
          'Good. And "the whole system was tested".',
          "Добре. І «the whole system was tested».",
        ),
        say(
          "Olena",
          "Each module was tested separately too.",
          "Кожен модуль ще й тестували окремо.",
        ),
      ],
      snag: "Олена написала ~~The security is important for the users~~. Про **загальне поняття** (безпека взагалі, користувачі взагалі) артикль не ставимо: **Security is important for users.** The — коли йдеться про конкретне: the security of our app.",
    },
    rule: "Загальне — **без артикля** (Security matters. Users hate bugs). Конкретне — **the** (the security of this app). **every / each** + однина; **all** + множина чи незлічуване; **the whole** + однина.",
    trap: "Без артиклів в українській важко відчути різницю між «безпека взагалі» і «безпека нашого застосунку». Питай: це про все на світі чи про конкретне, зрозуміле з контексту?",
    summary: {
      points: [
        "Life is short. — загальне. The life of a developer… — конкретне.",
        "the rich, the elderly — the + прикметник = група людей.",
        "each (кожен окремо) / every (усі без винятку) + однина.",
        "all day vs the whole day; all the users vs every user.",
      ],
      bridge: "Останній урок основного B2 — структура технічної пропозиції.",
    },
    selfCheck: [
      { q: "Виправ: The time is money.", a: "**Time is money.**" },
      {
        q: "Each чи every: ___ of the modules was tested.",
        a: "**Each** (each of…, every of неможливе).",
      },
      { q: "Як сказати «уся система»?", a: "**the whole system** / all of the system." },
      { q: "Що означає the unemployed?", a: "Безробітні як група." },
    ],
    drills: drills(
      "b2-23",
      "Загальне — без артикля; конкретне — the; every / each + однина; the whole + однина.",
      [
        "Безпека важлива для користувачів.",
        "Security is important for users",
        "Security is important to users",
      ],
      [
        "Кожен користувач отримує сповіщення.",
        "Every user gets a notification",
        "Each user gets a notification",
        "Every user receives a notification",
      ],
      ["Усі дані зашифровані.", "All data is encrypted", "All the data is encrypted"],
      ["Усю систему протестували.", "The whole system was tested", "The entire system was tested"],
      ["Кожен модуль тестували окремо.", "Each module was tested separately"],
    ),
  },
  "b2-24": {
    goals: [
      "побудувати технічну пропозицію: проблема, рішення, ризики, наступні кроки;",
      "аргументувати рішення перед керівництвом;",
      "підсумувати рівень B2.",
    ],
    dialogue: {
      title: "Pitching the idea",
      setting:
        "Олена презентує Марку пропозицію. Перша версія починається з історії, а не з рекомендації.",
      lines: [
        say(
          "Olena",
          "So, three years ago we built the first version, and then…",
          "Отже, три роки тому ми зробили першу версію, а потім…",
        ),
        say(
          "Mark",
          "Can you start with what you're proposing?",
          "Можеш почати з того, що пропонуєш?",
        ),
        say(
          "Olena",
          "Sure. I propose migrating to the new design system by Q3.",
          "Звісно. Пропоную перейти на нову дизайн-систему до третього кварталу.",
        ),
        say(
          "Olena",
          "It would cut UI bugs by half. The main risk is time, so I suggest a two-week pilot.",
          "Це вдвічі скоротить баги інтерфейсу. Головний ризик — час, тож пропоную двотижневий пілот.",
        ),
        say("Mark", "Clear. What do you need from me?", "Зрозуміло. Що тобі від мене потрібно?"),
        say(
          "Olena",
          "Approval for the pilot and one developer.",
          "Погодження пілоту й одного розробника.",
        ),
      ],
      snag: "Олена почала з історії проєкту. Англомовна ділова пропозиція починається з **рекомендації**: **I propose migrating to the new design system by Q3.** Далі — вигода, ризики, конкретне прохання.",
    },
    rule: "Пропозиція: **рекомендація → вигода з цифрами → ризики й як їх зменшити → конкретне прохання**. I propose / recommend + -ing; It would…; The main risk is…; What I need is…",
    trap: "Українська презентація часто йде від контексту до висновку. Англомовний керівник хоче висновок у першому реченні — інакше може не дослухати.",
    summary: {
      points: [
        "I propose / recommend + -ing.",
        "It would cut costs by 20% / save two hours a week.",
        "The main risk is… To mitigate it, we…",
        "B2 пройдено: усі часи, складні умовні, модальні в минулому, емфаза, інверсія, стиль.",
      ],
      bridge: "Далі ще два уроки B2: **словотворення** й **офіційний лист**, а потім тест рівня.",
    },
    selfCheck: [
      { q: "З чого починається пропозиція?", a: "З рекомендації." },
      {
        q: "Як сказати «Пропоную провести пілот»?",
        a: "**I propose running a pilot.** / I suggest a pilot.",
      },
      {
        q: "Як назвати ризик і спосіб його зменшити?",
        a: "**The main risk is… To mitigate it, we…**",
      },
      {
        q: "Як закінчити пропозицію?",
        a: "Конкретним проханням: **What I need is approval for…**",
      },
    ],
    drills: drills(
      "b2-24",
      "Рекомендація першою; propose / recommend + -ing; конкретне прохання наприкінці.",
      [
        "Пропоную перейти на нову дизайн-систему.",
        "I propose migrating to the new design system",
        "I propose moving to the new design system",
        "I recommend migrating to the new design system",
      ],
      [
        "Це вдвічі скоротить кількість багів.",
        "It would cut the number of bugs by half",
        "It would halve the number of bugs",
        "It would cut bugs by half",
      ],
      ["Головний ризик — час.", "The main risk is time"],
      [
        "Щоб його зменшити, пропоную двотижневий пілот.",
        "To mitigate it, I suggest a two-week pilot",
        "To reduce it, I suggest a two-week pilot",
        "To mitigate it, I propose a two-week pilot",
      ],
      [
        "Мені потрібне погодження пілоту.",
        "I need approval for the pilot",
        "What I need is approval for the pilot",
      ],
    ),
  },
};
