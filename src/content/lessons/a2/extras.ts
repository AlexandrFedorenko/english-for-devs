import { drills, type LessonExtras } from "../extras";
import { h, p, tip, warn } from "../kit";

const say = (speaker: string, en: string, uk: string) => ({ speaker, en, uk });

export const a2Extras: Record<string, LessonExtras> = {
  "a2-01": {
    goals: [
      "розповісти про минулий спринт у Past Simple;",
      "вживати маркери **ago, last, in 2024, yesterday**;",
      "не ставити the перед last week і in перед last.",
    ],
    dialogue: {
      title: "Sprint review",
      setting:
        "На ретро Олена підсумовує минулий спринт. Один маркер часу вона будує за українською логікою.",
      lines: [
        say("Mark", "So, how was the last sprint?", "Отже, як пройшов минулий спринт?"),
        say(
          "Olena",
          "Good. In last week we finished the new menu.",
          "Добре. Минулого тижня ми закінчили нове меню.",
        ),
        say(
          "Mark",
          "Last week, right. And the bug from Monday?",
          "Минулого тижня, так. А баг із понеділка?",
        ),
        say("Olena", "Tom fixed it two days ago.", "Том виправив його два дні тому."),
        say(
          "Mark",
          "Great. We started this project in March.",
          "Чудово. Ми почали цей проєкт у березні.",
        ),
      ],
      snag: "Олена сказала ~~In last week~~. Перед **last**, **next**, **this**, **ago** прийменник не ставимо: **last week**, two days **ago**. А з місяцями й роками — **in**: in March, in 2024.",
    },
    rule: "Past Simple — завершена дія з конкретним минулим часом. Маркери: **yesterday, last week, two days ago, in 2024** — без прийменника перед last і ago.",
    trap: "Українське «тиждень тому» має «тому» в кінці, і англійське **ago** теж стоїть **після** відрізку часу: two days ago, не ~~ago two days~~.",
    summary: {
      points: [
        "yesterday, last Monday, last year — без in / on.",
        "two hours ago — ago після часу.",
        "in March, in 2024, on May 5th — з прийменником.",
        "Розповідь про минуле — Past Simple від початку до кінця.",
      ],
      bridge: "Далі — ще 40 неправильних дієслів.",
    },
    selfCheck: [
      { q: "Виправ: I saw him in last Friday.", a: "**I saw him last Friday.**" },
      { q: "Як сказати «три тижні тому»?", a: "**three weeks ago**" },
      {
        q: "Прийменник: ___ 2024, ___ March, ___ Monday.",
        a: "**in** 2024, **in** March, **on** Monday.",
      },
      { q: "Як запитати «Коли ти почав?»", a: "**When did you start?**" },
    ],
    drills: drills(
      "a2-01",
      "Past Simple + маркер часу: last, ago, in, yesterday.",
      [
        "Минулого тижня ми закінчили меню.",
        "We finished the menu last week",
        "Last week we finished the menu",
      ],
      ["Том виправив це два дні тому.", "Tom fixed it two days ago"],
      ["Ми почали проєкт у березні.", "We started the project in March"],
      [
        "Учора я не працював.",
        "I didn't work yesterday",
        "Yesterday I didn't work",
        "I did not work yesterday",
      ],
      ["Коли ви запустили застосунок?", "When did you launch the app"],
    ),
  },
  "a2-02": {
    goals: [
      "вживати ще 40 неправильних дієслів у минулому;",
      "розповідати історію з кількома діями підряд;",
      "запам'ятовувати дієслова групами за схожістю.",
    ],
    dialogue: {
      title: "A long day",
      setting:
        "Олена розповідає Сарі про складний день. Одне неправильне дієслово вона утворює за правилом.",
      lines: [
        say("Sara", "You look tired. What happened?", "Виглядаєш утомленою. Що сталося?"),
        say(
          "Olena",
          "The server fell down and I spended three hours on it.",
          "Сервер упав, і я витратила на нього три години.",
        ),
        say(
          "Sara",
          "You spent three hours? Did you find the problem?",
          "Три години? Знайшла проблему?",
        ),
        say(
          "Olena",
          "Yes, Tom found a bad config. We forgot to update it.",
          "Так, Том знайшов поганий конфіг. Ми забули його оновити.",
        ),
        say(
          "Sara",
          "Then you deserve a coffee. I'll buy it — I bought cookies too.",
          "Тоді ти заслужила каву. Я пригощаю — і печиво купила.",
        ),
      ],
      snag: "Олена сказала ~~spended~~. **Spend** — неправильне: **spent**. Так само send → sent, build → built, lend → lent. Учи їх разом — це одна група.",
    },
    rule: "Неправильні дієслова групуй за звучанням: **spend–spent, send–sent, build–built**; **buy–bought, think–thought, bring–brought**; **know–knew, grow–grew, throw–threw**.",
    trap: "Дієслово «працює» в теперішньому часі звичайно, тому -ed здається логічним. Але найчастіші дієслова мови здебільшого неправильні: ~~catched~~ → **caught**, ~~teached~~ → **taught**.",
    summary: {
      points: [
        "-end → -ent: send/sent, spend/spent.",
        "-ought / -aught: buy/bought, think/thought, catch/caught, teach/taught.",
        "-ew: know/knew, grow/grew, fly/flew.",
        "Незмінні: put, cut, set, let, hit — однакові в усіх формах.",
      ],
      bridge: "Далі — хто це зробив: **Who wrote this?** — запитання до підмета.",
    },
    selfCheck: [
      { q: "Past від catch, teach, bring?", a: "**caught**, **taught**, **brought**." },
      { q: "Past від put і set?", a: "**put**, **set** — не змінюються." },
      { q: "Виправ: She choosed React.", a: "**She chose React.**" },
      { q: "Past від forget і understand?", a: "**forgot**, **understood**." },
    ],
    drills: drills(
      "a2-02",
      "Неправильні дієслова — власна форма минулого.",
      ["Я витратив три години.", "I spent three hours"],
      ["Ми забули оновити конфіг.", "We forgot to update the config"],
      ["Вона обрала React.", "She chose React"],
      ["Він приніс ноутбук.", "He brought the laptop", "He brought a laptop"],
      ["Я зрозумів проблему.", "I understood the problem"],
    ),
  },
  "a2-03": {
    goals: [
      "питати про того, хто виконав дію: **Who wrote this? What happened?**;",
      "розрізняти Who called you? і Who did you call?;",
      "ставити прийменник у кінці запитання: **Who are you working with?**",
    ],
    dialogue: {
      title: "Who broke it?",
      setting: "Збірка впала, і Марк з'ясовує, що сталося. Олена додає did у запитання до підмета.",
      lines: [
        say("Mark", "The build is red. What happened?", "Збірка червона. Що сталося?"),
        say("Olena", "I don't know. Who did change the config?", "Не знаю. Хто змінив конфіг?"),
        say("Mark", "Who changed it? Let me check… Tom did.", "Хто змінив? Зараз гляну… Том."),
        say("Olena", "Who is he working with on this?", "З ким він над цим працює?"),
        say("Mark", "With Ivan. Let's ask them.", "З Іваном. Спитаймо їх."),
      ],
      snag: "Олена спитала ~~Who did change~~. Коли **who / what** — це той, хто виконує дію (підмет), помічник did не потрібен: **Who changed the config?** **What happened?** Did потрібен, коли питаємо про об'єкт: **Who did you call?**",
    },
    rule: "Запитання до підмета — **без do / did**: **Who wrote** this? **What happened**? Запитання до об'єкта — з помічником: **Who did** you **call**?",
    trap: "Українське «Хто зламав?» і «Кого ти бачив?» відрізняються відмінком, а англійське — наявністю did: **Who saw you?** (хто бачив тебе) ≠ **Who did you see?** (кого бачив ти).",
    summary: {
      points: [
        "Who called? What broke? Which test failed? — без did.",
        "Who did you call? What did you break? — з did.",
        "Прийменник — у кінці: Who are you talking to? What is it about?",
        "Who + дієслово в однині: Who knows? Who has the key?",
      ],
      bridge: "Далі — що тривало в минулому: **I was debugging when…**",
    },
    selfCheck: [
      { q: "Як запитати «Що сталося?»", a: "**What happened?**" },
      {
        q: "Різниця: Who called Tom? / Who did Tom call?",
        a: "Перше — хто дзвонив Тому; друге — кому дзвонив Том.",
      },
      { q: "Як запитати «З ким ти працюєш?»", a: "**Who do you work with?**" },
      { q: "Виправ: Who did write this code?", a: "**Who wrote this code?**" },
    ],
    drills: drills(
      "a2-03",
      "Запитання до підмета — без did; прийменник — у кінці.",
      ["Хто написав цей код?", "Who wrote this code"],
      ["Що сталося?", "What happened"],
      ["Який тест упав?", "Which test failed"],
      ["Кому ти дзвонив?", "Who did you call"],
      ["З ким ти працюєш?", "Who do you work with", "Who are you working with"],
    ),
  },
  "a2-04": {
    goals: [
      "описувати процес у минулому: **I was debugging at ten.**;",
      "будувати Past Continuous: was / were + -ing;",
      "створювати тло для історії.",
    ],
    dialogue: {
      title: "At ten last night",
      setting:
        "Марк питає, хто що робив, коли впав сервер. Олена обирає неправильну форму was / were.",
      lines: [
        say(
          "Mark",
          "What were you doing at ten last night?",
          "Що ти робила вчора о десятій вечора?",
        ),
        say("Olena", "I were watching a film.", "Дивилася фільм."),
        say(
          "Mark",
          "You were watching a film? Lucky. I was fixing the server.",
          "Дивилася фільм? Щастить. А я лагодив сервер.",
        ),
        say("Olena", "Was Tom working too?", "Том теж працював?"),
        say("Mark", "Yes, he was reading the logs with me.", "Так, він читав логи разом зі мною."),
      ],
      snag: "Олена сказала ~~I were watching~~. З **I** — тільки **was**: **I was watching a film.** Were — для you / we / they.",
    },
    rule: "Past Continuous = **was / were + -ing**: дія, що **тривала** в певний момент минулого. I was working at ten.",
    trap: "Українське «я працював» — і «тривало», і «зробив». Англійською процес у момент минулого — **was working**, завершена дія — **worked**.",
    summary: {
      points: [
        "I / he / she / it was working; you / we / they were working.",
        "Момент: at ten, at that moment, all day yesterday.",
        "Запитання: What were you doing? Was it raining?",
        "Дієслова стану не ставимо в Continuous: I knew, не ~~I was knowing~~.",
      ],
      bridge: "Далі — коли одна дія перервала іншу: **While I was testing, it crashed.**",
    },
    selfCheck: [
      { q: "Як запитати «Що ти робив о дев'ятій?»", a: "**What were you doing at nine?**" },
      { q: "Was чи were: They ___ waiting.", a: "**were**" },
      { q: "Чому не I was knowing?", a: "Know — дієслово стану: **I knew**." },
      { q: "Як сказати «Ми весь день тестували»?", a: "**We were testing all day.**" },
    ],
    drills: drills(
      "a2-04",
      "was / were + -ing — процес у момент минулого.",
      [
        "О десятій я лагодив сервер.",
        "At ten I was fixing the server",
        "I was fixing the server at ten",
      ],
      [
        "Що ти робив учора о дев'ятій?",
        "What were you doing at nine yesterday",
        "What were you doing yesterday at nine",
      ],
      ["Вони чекали на клієнта.", "They were waiting for the client"],
      ["Вона читала логи.", "She was reading the logs"],
      ["Ми весь день тестували.", "We were testing all day"],
    ),
  },
  "a2-05": {
    goals: [
      "розповідати історію з тлом і подією: **While I was testing, it crashed.**;",
      "обирати when чи while;",
      "розрізняти was doing і did.",
    ],
    dialogue: {
      title: "It crashed",
      setting:
        "Олена розповідає, як упав застосунок під час демо. Обидві дії вона ставить у Continuous.",
      lines: [
        say("Priya", "How did the demo go?", "Як пройшло демо?"),
        say(
          "Olena",
          "Badly. I was showing the dashboard when it was crashing.",
          "Погано. Я показувала дашборд, коли він упав.",
        ),
        say("Priya", "Oh no, it crashed during the demo?", "Ой ні, він упав під час демо?"),
        say(
          "Olena",
          "Yes. While I was restarting it, the client asked questions.",
          "Так. Поки я його перезапускала, клієнт ставив запитання.",
        ),
        say("Priya", "At least they were patient.", "Принаймні вони були терплячі."),
      ],
      snag: "Олена сказала ~~when it was crashing~~. Падіння — коротка подія, яка **перервала** процес, тому Past Simple: **I was showing the dashboard when it crashed.** Continuous — лише для тла.",
    },
    rule: "Тло — **Past Continuous** (I was testing), коротка подія — **Past Simple** (it crashed). **while** + процес, **when** + подія.",
    trap: "Українська оповідь обходиться без цієї різниці. Питай себе: **що тривало** (was doing), а **що сталося раптом** (did)?",
    summary: {
      points: [
        "I was testing when it crashed.",
        "While I was testing, it crashed.",
        "Дві послідовні дії — обидві Past Simple: It crashed and I restarted it.",
        "Дві паралельні — обидві Continuous: I was coding while he was testing.",
      ],
      bridge: "Далі — ще про порівняння: **as fast as**, **less than**.",
    },
    selfCheck: [
      { q: "Постав форми: I ___ (cook) when he ___ (call).", a: "**was cooking**, **called**." },
      { q: "When чи while: ___ I was reading, the light went out.", a: "**While**" },
      {
        q: "Чому It crashed and I restarted it — обидва Past Simple?",
        a: "Дві послідовні завершені події.",
      },
      {
        q: "Як сказати «Поки я кодив, він тестував»?",
        a: "**While I was coding, he was testing.**",
      },
    ],
    drills: drills(
      "a2-05",
      "Тло — Past Continuous, подія — Past Simple; while — процес, when — подія.",
      ["Я тестував, коли він упав.", "I was testing when it crashed"],
      [
        "Поки я перезапускав сервер, клієнт чекав.",
        "While I was restarting the server, the client was waiting",
        "While I was restarting the server the client was waiting",
      ],
      [
        "Він подзвонив, коли я обідав.",
        "He called when I was having lunch",
        "He called while I was having lunch",
      ],
      ["Що ти робив, коли це сталося?", "What were you doing when it happened"],
      ["Світло зникло, поки ми працювали.", "The light went out while we were working"],
    ),
  },
  "a2-06": {
    goals: [
      "порівнювати рівні: **as fast as**, **not as expensive as**;",
      "казати «менше»: **less expensive, less than**;",
      "порівнювати дії: **She types faster than me.**",
    ],
    dialogue: {
      title: "Two frameworks",
      setting:
        "Олена й Ден порівнюють два фреймворки. Олена бере зі шкільної пам'яті неправильну конструкцію.",
      lines: [
        say("Dan", "Is Svelte faster than React?", "Svelte швидший за React?"),
        say(
          "Olena",
          "A bit. But React is so popular as Vue.",
          "Трохи. Але React такий же популярний, як Vue.",
        ),
        say(
          "Dan",
          "As popular as Vue? I think it's more popular.",
          "Такий же популярний, як Vue? Як на мене, популярніший.",
        ),
        say(
          "Olena",
          "Maybe. Svelte is less popular, but it's easier.",
          "Можливо. Svelte менш популярний, але простіший.",
        ),
        say("Dan", "And it builds much faster.", "І збирається набагато швидше."),
      ],
      snag: "Олена сказала ~~so popular as~~. Рівність передаємо **as … as**: **as popular as Vue**. Not so … as можна почути, але стандарт — **not as … as**.",
    },
    rule: "Рівність — **as + прикметник + as** (as fast as). Нерівність — **not as … as** або **less** + прикметник (less popular). Підсилення — **much / a bit** faster.",
    trap: "Українське «такий самий … як» підштовхує до ~~the same fast as~~ чи ~~so … as~~. Англійська: **as fast as**.",
    summary: {
      points: [
        "as fast as, as good as, not as cheap as.",
        "less + прикметник: less expensive; less + незлічуване: less time.",
        "much faster (набагато), a bit / slightly faster (трохи).",
        "Прислівники порівнюємо так само: works faster, speaks more clearly.",
      ],
      bridge: "Далі — майбутнє: **I'll check it**.",
    },
    selfCheck: [
      { q: "Як сказати «такий же швидкий, як»?", a: "**as fast as**" },
      { q: "Як сказати «набагато дешевший»?", a: "**much cheaper**" },
      {
        q: "Less чи fewer: ___ bugs?",
        a: "Стандартно **fewer bugs** (злічувані); less — з незлічуваними: less code.",
      },
      { q: "Як сказати «Не такий дорогий, як Mac»?", a: "**not as expensive as a Mac**" },
    ],
    drills: drills(
      "a2-06",
      "as … as — рівність, not as … as / less — менше, much — набагато.",
      ["React такий же популярний, як Vue.", "React is as popular as Vue"],
      [
        "Цей сервер не такий швидкий, як той.",
        "This server is not as fast as that one",
        "This server isn't as fast as that one",
      ],
      ["Svelte набагато простіший.", "Svelte is much easier", "Svelte is much simpler"],
      ["Новий план менш дорогий.", "The new plan is less expensive"],
      ["Вона друкує швидше за мене.", "She types faster than me", "She types faster than I do"],
    ),
  },
  "a2-07": {
    addTheory: [
      h("Might чи can: «може» буває різне"),
      p(
        "Про те, що **можливо станеться**, — **might / may**: It **might** rain tomorrow. **Can** — уміння, дозвіл або те, що буває загалом: It **can** be cold here in April (тут у квітні буває холодно). Тому «Завтра, може, буде дощ» — не ~~It can rain tomorrow~~, а **It might rain tomorrow**.",
      ),
      warn(
        "Стеж за вимовою: **won't** [woʊnt] — «не буду», **want** [wɑːnt] — «хочу». **I won't go** і **I want to go** кажуть протилежне.",
      ),
    ],
    goals: [
      "вирішувати на ходу й обіцяти: **I'll check it.**;",
      "прогнозувати: **It will be ready soon. It might rain.**;",
      "відмовлятися: **I won't forget.**",
    ],
    dialogue: {
      title: "I'll check it",
      setting:
        "Клієнт повідомляє про проблему, і Олена реагує одразу. В одній фразі вона вживає Present Simple замість will.",
      lines: [
        say(
          "Mark",
          "The client says the export button doesn't work.",
          "Клієнт каже, що кнопка експорту не працює.",
        ),
        say("Olena", "Oh, I check it now.", "О, зараз перевірю."),
        say("Mark", "You'll check it? Thanks.", "Перевіриш? Дякую."),
        say(
          "Olena",
          "Sure. I think it will be a small fix. I won't be long.",
          "Звісно. Думаю, це буде дрібний фікс. Я недовго.",
        ),
        say(
          "Mark",
          "Great. It might take more time, so tell me.",
          "Чудово. Може зайняти більше часу, тож скажи мені.",
        ),
      ],
      snag: "Олена сказала ~~I check it now~~ — так українською звучить «зараз перевірю». Рішення, прийняте **цієї миті**, англійською — **will**: **I'll check it.**",
    },
    rule: "**will + дієслово** — рішення в момент мовлення, обіцянка, прогноз-думка. **won't** = will not. **might** — можливо.",
    trap: "Українське «зараз гляну» — теперішній час, але про майбутню дію. Англійська тут вимагає **I'll**: I'll have a look.",
    summary: {
      points: [
        "I'll do it — вирішив зараз.",
        "I'll send it tomorrow, I promise — обіцянка.",
        "I think it will rain. It'll probably work — прогноз.",
        "might — менш упевнено: It might fail.",
      ],
      bridge: "Далі — коли will, а коли going to.",
    },
    selfCheck: [
      { q: "Як відповісти «Зараз допоможу»?", a: "**I'll help you.**" },
      { q: "Як сказати «Я не забуду»?", a: "**I won't forget.**" },
      { q: "Як сказати «Можливо, це займе більше часу»?", a: "**It might take more time.**" },
      { q: "Виправ: I will to call you.", a: "**I'll call you.**" },
    ],
    drills: drills(
      "a2-07",
      "will + дієслово — рішення зараз, обіцянка, прогноз; might — можливо.",
      ["Я це перевірю.", "I'll check it", "I will check it"],
      ["Я не забуду.", "I won't forget", "I will not forget"],
      [
        "Думаю, це буде дрібний фікс.",
        "I think it will be a small fix",
        "I think it'll be a small fix",
      ],
      ["Це може зайняти більше часу.", "It might take more time", "It may take more time"],
      ["Я надішлю це завтра.", "I'll send it tomorrow", "I will send it tomorrow"],
    ),
  },
  "a2-08": {
    goals: [
      "обирати **will** (рішення зараз) чи **going to** (план);",
      "робити прогноз за ознаками з going to;",
      "розповідати про плани на тиждень.",
    ],
    dialogue: {
      title: "Plans and decisions",
      setting: "Марк питає про плани на завтра. Олена про давно вирішений план каже з will.",
      lines: [
        say("Mark", "What are your plans for tomorrow?", "Які плани на завтра?"),
        say(
          "Olena",
          "I will meet the client at ten. We planned it last week.",
          "Я зустрічаюся з клієнтом о десятій. Ми домовилися минулого тижня.",
        ),
        say(
          "Mark",
          "So you're going to meet them. Do you need the slides?",
          "Тобто ти з ними зустрінешся. Тобі потрібні слайди?",
        ),
        say("Olena", "Oh, yes! I'll prepare them tonight.", "О, так! Підготую сьогодні ввечері."),
        say(
          "Mark",
          "Look at your calendar — it's going to be a busy day.",
          "Глянь у календар — день буде насичений.",
        ),
      ],
      snag: "Олена сказала про давно вирішену зустріч ~~I will meet~~. Для плану, вирішеного **заздалегідь**, природніше **I'm going to meet** (або I'm meeting). А **I'll prepare them** — правильно: вона вирішила це щойно.",
    },
    rule: "Вирішив **щойно** — **will**. Вирішив **раніше** — **going to**. Прогноз за ознаками — going to, прогноз-думка — will.",
    trap: "Українське майбутнє одне («зустрінуся»), а англійська розрізняє, **коли** ти вирішив. Питай себе: це план чи рішення зараз?",
    summary: {
      points: [
        "A: The printer is broken. B: I'll fix it. — рішення зараз.",
        "I'm going to fix it tomorrow — план.",
        "Look at the CPU — it's going to crash — є ознаки.",
        "I think the users will like it — думка.",
      ],
      bridge: "Далі — домовленості з Present Continuous: **We're meeting on Friday.**",
    },
    selfCheck: [
      {
        q: "Will чи going to: «Телефон дзвонить!» — «Я візьму».",
        a: "**I'll get it.** — рішення зараз.",
      },
      { q: "Will чи going to: план, вирішений учора.", a: "**going to**" },
      { q: "Прогноз за ознаками: «Збірка точно впаде».", a: "**The build is going to fail.**" },
      { q: "Як сказати «Думаю, їм сподобається»?", a: "**I think they'll like it.**" },
    ],
    drills: drills(
      "a2-08",
      "Рішення щойно — will; план — going to; ознаки — going to.",
      ["(Телефон дзвонить) Я візьму.", "I'll get it", "I'll answer it", "I will get it"],
      [
        "Завтра я збираюся зустрітися з клієнтом.",
        "I'm going to meet the client tomorrow",
        "Tomorrow I'm going to meet the client",
        "I am going to meet the client tomorrow",
      ],
      [
        "Глянь на процесор — він зараз впаде.",
        "Look at the CPU, it's going to crash",
        "Look at the CPU it's going to crash",
        "Look at the CPU, it is going to crash",
      ],
      ["Думаю, їм сподобається.", "I think they'll like it", "I think they will like it"],
      [
        "Я підготую слайди сьогодні ввечері.",
        "I'll prepare the slides tonight",
        "I will prepare the slides tonight",
      ],
    ),
  },
  "a2-09": {
    goals: [
      "говорити про домовленості: **We're meeting on Friday.**;",
      "питати про плани: **What are you doing tonight?**;",
      "розрізняти домовленість і розклад.",
    ],
    dialogue: {
      title: "This weekend",
      setting: "Сара питає Олену про вихідні. Про домовлену зустріч Олена каже в Present Simple.",
      lines: [
        say("Sara", "What are you doing this weekend?", "Що робиш на вихідних?"),
        say(
          "Olena",
          "On Saturday I meet my friends from university.",
          "У суботу зустрічаюся з друзями з університету.",
        ),
        say("Sara", "Oh, you're meeting your friends? Nice.", "О, зустрічаєшся з друзями? Клас."),
        say("Olena", "Yes, and on Sunday I'm flying to Lviv.", "Так, а в неділю лечу до Львова."),
        say("Sara", "When does your flight leave?", "О котрій виліт?"),
        say("Olena", "It leaves at seven in the morning.", "О сьомій ранку."),
      ],
      snag: "Олена сказала про домовлену зустріч ~~On Saturday I meet~~. Особисті домовленості на майбутнє — **Present Continuous**: **I'm meeting my friends.** А розклад (рейс, поїзд) — Present Simple: **It leaves at seven** — тут вона права.",
    },
    rule: "Домовленість (є час і людина) — **Present Continuous**: I'm meeting Tom at five. Розклад — **Present Simple**: The train leaves at six.",
    trap: "Українське «у суботу зустрічаюся» — теперішній час, і англійською теж, але **Continuous**, не Simple.",
    summary: {
      points: [
        "We're having a call at three — домовлено.",
        "What are you doing tonight? — про плани.",
        "The meeting starts at 10 — розклад, календар.",
        "going to теж можна для планів, але Continuous звучить «вже в календарі».",
      ],
      bridge: "Далі — обов'язки: **You have to log in.**",
    },
    selfCheck: [
      {
        q: "Як запитати «Що ти робиш у п'ятницю?» про плани?",
        a: "**What are you doing on Friday?**",
      },
      { q: "Simple чи Continuous: The film ___ at 8 (start).", a: "**starts** — розклад." },
      {
        q: "Як сказати «Ми зустрічаємося з клієнтом завтра»?",
        a: "**We're meeting the client tomorrow.**",
      },
      {
        q: "Чому не I meet Tom tomorrow про домовленість?",
        a: "Для особистих домовленостей природніше **I'm meeting Tom tomorrow.**",
      },
    ],
    drills: drills(
      "a2-09",
      "Домовленість — Present Continuous; розклад — Present Simple.",
      [
        "У суботу я зустрічаюся з друзями.",
        "I'm meeting my friends on Saturday",
        "On Saturday I'm meeting my friends",
        "I am meeting my friends on Saturday",
      ],
      [
        "Що ти робиш сьогодні ввечері?",
        "What are you doing tonight",
        "What are you doing this evening",
      ],
      [
        "Ми маємо дзвінок о третій.",
        "We're having a call at three",
        "We are having a call at three",
        "We're having a call at 3",
      ],
      ["Поїзд відправляється о шостій.", "The train leaves at six", "The train leaves at 6"],
      [
        "Завтра я лечу до Львова.",
        "I'm flying to Lviv tomorrow",
        "Tomorrow I'm flying to Lviv",
        "I am flying to Lviv tomorrow",
      ],
    ),
  },
  "a2-10": {
    goals: [
      "говорити про обов'язки: **You have to log in.**;",
      "казати, що щось необов'язкове: **You don't have to come.**;",
      "питати: **Do I have to…?**",
    ],
    dialogue: {
      title: "Office rules",
      setting: "Олена вперше в офісі й питає Марка про правила. Одне запитання вона будує без do.",
      lines: [
        say("Olena", "Have I to wear a badge?", "Мені треба носити бейдж?"),
        say(
          "Mark",
          "Do you have to? Yes, you have to wear it here.",
          "Чи треба? Так, тут його треба носити.",
        ),
        say("Olena", "And do I have to come every day?", "А приходити щодня треба?"),
        say(
          "Mark",
          "No, you don't have to. Two days a week is fine.",
          "Ні, не обов'язково. Двох днів на тиждень досить.",
        ),
        say(
          "Olena",
          "Great. Tom has to come every day, right?",
          "Чудово. А Том мусить приходити щодня, так?",
        ),
      ],
      snag: "Олена спитала ~~Have I to…?~~ Have to — звичайне дієслово, тому запитання через **do**: **Do I have to wear a badge?** Заперечення — **don't have to**.",
    },
    rule: "**have to** — обов'язок (правила, обставини). **don't have to** — не обов'язково. Запитання — **Do I have to…?**; he / she — **has to**.",
    trap: "**don't have to** ≠ «не можна». You don't have to come = можеш не приходити. Заборона — **mustn't** (буде в уроці a2-12).",
    summary: {
      points: [
        "I have to, she has to, we had to (минуле), we'll have to (майбутнє).",
        "Do I have to…? Does she have to…?",
        "don't have to — необов'язково.",
        "У розмові: have got to, gotta — британський і розмовний варіант.",
      ],
      bridge: "Далі — поради: **You should add tests.**",
    },
    selfCheck: [
      { q: "Як запитати «Мені треба логінитися?»", a: "**Do I have to log in?**" },
      { q: "Що означає You don't have to wait?", a: "Можна не чекати; це не обов'язково." },
      { q: "Have to в минулому?", a: "**had to**: We had to restart it." },
      { q: "Have чи has: She ___ to work late.", a: "**has**" },
    ],
    drills: drills(
      "a2-10",
      "have / has to — обов'язок; don't have to — не обов'язково; запитання через do.",
      ["Тобі треба залогінитися.", "You have to log in"],
      ["Тобі не обов'язково приходити.", "You don't have to come", "You do not have to come"],
      ["Мені треба носити бейдж?", "Do I have to wear a badge"],
      ["Вона мусить працювати допізна.", "She has to work late"],
      [
        "Учора нам довелося перезапустити сервер.",
        "We had to restart the server yesterday",
        "Yesterday we had to restart the server",
      ],
    ),
  },
  "a2-11": {
    goals: [
      "давати поради: **You should add tests.**;",
      "м'яко заперечувати: **You shouldn't push on Friday.**;",
      "питати пораду: **What should I do?**",
    ],
    dialogue: {
      title: "Advice from Tom",
      setting: "Олена радиться з Томом перед першим код-рев'ю. Після should вона ставить to.",
      lines: [
        say("Olena", "What should I do before the review?", "Що мені зробити перед рев'ю?"),
        say("Tom", "You should run the tests first.", "Спершу варто прогнати тести."),
        say("Olena", "OK. Should I to write comments too?", "Добре. А коментарі теж писати?"),
        say(
          "Tom",
          "Should you write comments? Only where the code isn't clear.",
          "Чи писати коментарі? Лише там, де код незрозумілий.",
        ),
        say(
          "Tom",
          "And you shouldn't push on Friday evening.",
          "І не варто пушити в п'ятницю ввечері.",
        ),
      ],
      snag: "Олена сказала ~~Should I to write~~. Should — модальне дієслово, як can: після нього **без to**: **Should I write comments?**",
    },
    rule: "**should + дієслово без to** — порада, «варто». **shouldn't** — «не варто». Запитання: **Should I…?**",
    trap: "Українське «тобі варто / ти маєш» перекладають то як must, то як have to. Для **поради** — **should**; must звучить як наказ.",
    summary: {
      points: [
        "You should rest. You shouldn't work so late.",
        "What should I do? Should we wait?",
        "I think you should… — м'якша порада.",
        "Сильніше: You'd better… (краще б тобі).",
      ],
      bridge: "Далі — заборона й сильний обов'язок: **You mustn't push to main.**",
    },
    selfCheck: [
      { q: "Виправ: You should to ask Mark.", a: "**You should ask Mark.**" },
      { q: "Як запитати «Що мені робити?»", a: "**What should I do?**" },
      { q: "Як м'яко порадити відпочити?", a: "**I think you should take a break.**" },
      {
        q: "Як сказати «Тобі не варто деплоїти в п'ятницю»?",
        a: "**You shouldn't deploy on Friday.**",
      },
    ],
    drills: drills(
      "a2-11",
      "should / shouldn't + дієслово без to.",
      ["Тобі варто додати тести.", "You should add tests"],
      [
        "Тобі не варто пушити в п'ятницю.",
        "You shouldn't push on Friday",
        "You should not push on Friday",
      ],
      ["Що мені робити?", "What should I do"],
      ["Нам варто почекати?", "Should we wait"],
      [
        "Думаю, тобі варто відпочити.",
        "I think you should rest",
        "I think you should take a break",
      ],
    ),
  },
  "a2-12": {
    goals: [
      "забороняти: **You mustn't push to main.**;",
      "розрізняти **mustn't** (не можна) і **don't have to** (не обов'язково);",
      "пояснити правила команди.",
    ],
    dialogue: {
      title: "Team rules",
      setting:
        "Марк пояснює новому розробнику Дену правила репозиторію. Олена плутає mustn't і don't have to.",
      lines: [
        say(
          "Mark",
          "Dan, you mustn't push directly to main.",
          "Дене, не можна пушити напряму в main.",
        ),
        say(
          "Olena",
          "And you mustn't write tests for small fixes.",
          "І для дрібних фіксів писати тести не обов'язково.",
        ),
        say(
          "Mark",
          "You don't have to, you mean. Tests are optional there.",
          "Ти маєш на увазі «не обов'язково». Там тести за бажанням.",
        ),
        say(
          "Olena",
          "Right, sorry. But you must get one approval.",
          "Так, вибач. Але одне погодження отримати потрібно.",
        ),
        say(
          "Dan",
          "Got it. No pushes to main, one approval.",
          "Зрозумів. Ніяких пушів у main, одне погодження.",
        ),
      ],
      snag: "Олена сказала ~~you mustn't write tests~~, маючи на увазі «не обов'язково». Але **mustn't** — це **заборона** («не можна»). «Не обов'язково» — **don't have to**: You **don't have to** write tests for small fixes.",
    },
    rule: "**must** — сильний обов'язок, **mustn't** — заборона. **don't have to** — не обов'язково. mustn't ≠ don't have to!",
    trap: "Українське «не мусиш» ближче до don't have to, а «не можна» — до mustn't. Переплутаєш — і команда зрозуміє протилежне.",
    summary: {
      points: [
        "You must log in — обов'язково (часто правило від того, хто говорить).",
        "You mustn't share passwords — заборонено.",
        "You don't have to come — можна не приходити.",
        "У минулому must → **had to**.",
      ],
      bridge: "Далі — новий час: **Have you ever used Docker?**",
    },
    selfCheck: [
      { q: "Mustn't чи don't have to: You ___ share your password.", a: "**mustn't** — заборона." },
      { q: "Mustn't чи don't have to: It's Saturday, you ___ work.", a: "**don't have to**" },
      { q: "Must у минулому?", a: "**had to**" },
      { q: "Як сказати «Не можна пушити в main»?", a: "**You mustn't push to main.**" },
    ],
    drills: drills(
      "a2-12",
      "mustn't — заборона; don't have to — не обов'язково.",
      ["Не можна пушити в main.", "You mustn't push to main", "You must not push to main"],
      [
        "Не обов'язково писати тести.",
        "You don't have to write tests",
        "You do not have to write tests",
      ],
      [
        "Ти мусиш отримати одне погодження.",
        "You must get one approval",
        "You have to get one approval",
      ],
      [
        "Не можна ділитися паролями.",
        "You mustn't share passwords",
        "You must not share passwords",
      ],
      [
        "Учора мені довелося працювати допізна.",
        "I had to work late yesterday",
        "Yesterday I had to work late",
      ],
    ),
  },
  "a2-13": {
    goals: [
      "питати про досвід: **Have you ever used Docker?**;",
      "відповідати: **I've never worked with Go.**;",
      "утворювати третю форму дієслова.",
    ],
    dialogue: {
      title: "Have you ever…?",
      setting:
        "На співбесіді Марк розпитує кандидата Дена про досвід. Ден називає конкретний час у Present Perfect.",
      lines: [
        say("Mark", "Have you ever used Kubernetes?", "Ви колись користувалися Kubernetes?"),
        say(
          "Dan",
          "Yes, I have. I've used it in two projects.",
          "Так. Я використовував його у двох проєктах.",
        ),
        say("Mark", "And have you ever worked with Go?", "А з Go колись працювали?"),
        say("Dan", "Yes, I've worked with Go in 2022.", "Так, я працював з Go у 2022 році."),
        say(
          "Mark",
          "So you worked with it in 2022. OK.",
          "Тобто ви працювали з ним у 2022. Зрозуміло.",
        ),
      ],
      snag: "Ден сказав ~~I've worked with Go in 2022~~. Коли називаєш **конкретний час** у минулому, потрібен **Past Simple**: **I worked with Go in 2022.** Present Perfect — про досвід **без** часу: I've used it in two projects.",
    },
    rule: "Present Perfect = **have / has + третя форма**. Він про досвід **без конкретного часу**: Have you ever…? I've never…",
    trap: "В українській немає окремого часу для «досвіду», тому хочеться ~~Did you ever use…?~~ чи додати дату. Досвід за все життя — **Have you ever used…?**; щойно з'являється дата — Past Simple.",
    summary: {
      points: [
        "I have (I've) used, she has (she's) worked.",
        "Have you ever…? — Yes, I have. / No, I haven't.",
        "I've never seen it. — never без not.",
        "Третя форма: правильні = -ed, неправильні — третя колонка (done, seen, written).",
      ],
      bridge: "Далі — just, already, yet: **I've just pushed it.**",
    },
    selfCheck: [
      { q: "Як запитати «Ти колись був у Лондоні?»", a: "**Have you ever been to London?**" },
      { q: "Виправ: I've seen him yesterday.", a: "**I saw him yesterday.** — є конкретний час." },
      { q: "Третя форма від write, see, do?", a: "**written**, **seen**, **done**." },
      { q: "Як сказати «Я ніколи не працював з Go»?", a: "**I've never worked with Go.**" },
    ],
    drills: drills(
      "a2-13",
      "have / has + третя форма — досвід без конкретного часу.",
      ["Ти колись користувався Docker?", "Have you ever used Docker"],
      ["Я ніколи не працював з Go.", "I've never worked with Go", "I have never worked with Go"],
      ["Вона була в Лондоні.", "She has been to London", "She's been to London"],
      [
        "Ми використовували його у двох проєктах.",
        "We've used it in two projects",
        "We have used it in two projects",
      ],
      ["Я працював з Go у 2022 році.", "I worked with Go in 2022"],
    ),
  },
  "a2-14": {
    goals: [
      "казати про щойно зроблене: **I've just pushed it.**;",
      "вживати already і yet;",
      "звітувати про прогрес на стендапі.",
    ],
    dialogue: {
      title: "Is it done yet?",
      setting: "Марк перевіряє статус задач. Олена ставить yet у ствердження.",
      lines: [
        say("Mark", "Have you finished the form yet?", "Ти вже закінчила форму?"),
        say("Olena", "Yes, I've finished it yet.", "Так, уже закінчила."),
        say("Mark", "You've already finished it? Great!", "Уже закінчила? Чудово!"),
        say(
          "Olena",
          "I've just pushed the code. Tom hasn't reviewed it yet.",
          "Щойно запушила код. Том ще не переглянув.",
        ),
        say("Mark", "OK, I'll remind him.", "Добре, нагадаю йому."),
      ],
      snag: "Олена сказала ~~I've finished it yet~~. **Yet** — лише в запитаннях і запереченнях (вже? / ще не). У ствердженні «вже» — **already**: **I've already finished it.**",
    },
    rule: "**just** — щойно, **already** — вже (ствердження), **yet** — вже? / ще не (запитання й заперечення, у кінці речення).",
    trap: "Українське «вже» перекладається двома словами: «вже зробив» — **already**, «вже зробив?» — **yet**. А «ще не» — **not … yet**.",
    summary: {
      points: [
        "I've just finished. — щойно.",
        "I've already sent it. — вже.",
        "Have you finished yet? I haven't finished yet. — yet у кінці.",
        "just і already — між have і третьою формою.",
      ],
      bridge: "Далі — скільки триває: **I've worked here for five years.**",
    },
    selfCheck: [
      { q: "Already чи yet: Have you called him ___?", a: "**yet**" },
      { q: "Як сказати «Я щойно запушив»?", a: "**I've just pushed it.**" },
      { q: "Як сказати «Він ще не відповів»?", a: "**He hasn't replied yet.**" },
      { q: "Де стоїть already?", a: "Між have і третьою формою: I've **already** done it." },
    ],
    drills: drills(
      "a2-14",
      "just / already — у середині, yet — у кінці запитань і заперечень.",
      ["Я щойно запушив код.", "I've just pushed the code", "I have just pushed the code"],
      ["Я вже закінчив.", "I've already finished", "I have already finished"],
      ["Ти вже закінчив?", "Have you finished yet"],
      ["Том ще не переглянув.", "Tom hasn't reviewed it yet", "Tom has not reviewed it yet"],
      [
        "Вона вже надіслала звіт.",
        "She has already sent the report",
        "She's already sent the report",
      ],
    ),
  },
  "a2-15": {
    goals: [
      "казати, скільки щось триває: **I've worked here for five years.**;",
      "розрізняти **for** (відрізок) і **since** (момент);",
      "запитати **How long have you…?**",
    ],
    dialogue: {
      title: "How long?",
      setting:
        "Прія розпитує Олену про роботу. Олена вживає теперішній час для того, що триває досі.",
      lines: [
        say("Priya", "How long have you worked here?", "Скільки ти тут працюєш?"),
        say("Olena", "I work here since 2023.", "Я тут працюю з 2023 року."),
        say(
          "Priya",
          "Oh, you've worked here since 2023? That's three years!",
          "О, з 2023-го? Це вже три роки!",
        ),
        say(
          "Olena",
          "Yes. And I've known Mark for ten years.",
          "Так. А Марка я знаю десять років.",
        ),
        say("Priya", "Wow, since university?", "Ого, з університету?"),
      ],
      snag: "Олена сказала ~~I work here since 2023~~ — як українською «працюю з 2023». Для дії, що почалася в минулому й **триває досі**, англійська бере **Present Perfect**: **I've worked here since 2023.**",
    },
    rule: "Почалося в минулому й триває досі — **Present Perfect** + **for** (відрізок: for five years) або **since** (точка: since 2023).",
    trap: "Українське «працюю тут три роки» — теперішній час. Англійською ~~I work here for three years~~ — помилка; треба **I've worked here for three years**.",
    summary: {
      points: [
        "for + відрізок: for two weeks, for ages.",
        "since + момент: since Monday, since 2020, since I joined.",
        "How long have you known…? — скільки часу.",
        "Дієслова стану: I've known him for years (не ~~I know him for~~).",
      ],
      bridge: "Далі — головне розрізнення: **I've done it vs I did it**.",
    },
    selfCheck: [
      { q: "For чи since: ___ Monday, ___ two days.", a: "**since** Monday, **for** two days." },
      { q: "Виправ: I know her for five years.", a: "**I've known her for five years.**" },
      { q: "Як запитати «Скільки ти тут живеш?»", a: "**How long have you lived here?**" },
      {
        q: "Чому since 2023, а не from 2023?",
        a: "З Present Perfect для «з якого моменту і досі» — **since**.",
      },
    ],
    drills: drills(
      "a2-15",
      "Present Perfect + for (відрізок) / since (момент) — триває досі.",
      ["Я працюю тут з 2023 року.", "I've worked here since 2023", "I have worked here since 2023"],
      [
        "Я знаю Марка десять років.",
        "I've known Mark for ten years",
        "I have known Mark for ten years",
      ],
      ["Скільки ти тут працюєш?", "How long have you worked here"],
      [
        "Ми використовуємо React два роки.",
        "We've used React for two years",
        "We have used React for two years",
      ],
      [
        "Вона живе у Львові з дитинства.",
        "She has lived in Lviv since childhood",
        "She's lived in Lviv since childhood",
      ],
    ),
  },
  "a2-16": {
    goals: [
      "обирати **I've done** (результат зараз, без часу) чи **I did** (конкретне минуле);",
      "звітувати про роботу правильними часами;",
      "переходити від новини до деталей: **I've fixed it. I fixed it this morning.**",
    ],
    dialogue: {
      title: "Status update",
      setting:
        "Олена повідомляє Марку новину, а потім деталі. У деталях вона лишається в Present Perfect.",
      lines: [
        say(
          "Olena",
          "Good news! I've fixed the login bug.",
          "Гарна новина! Я виправила баг із логіном.",
        ),
        say("Mark", "Great! When did you fix it?", "Чудово! Коли виправила?"),
        say("Olena", "I've fixed it this morning, at nine.", "Сьогодні вранці, о дев'ятій."),
        say(
          "Mark",
          "You fixed it at nine — so it's on staging now?",
          "Виправила о дев'ятій — тож воно вже на стейджингу?",
        ),
        say("Olena", "Yes, Tom deployed it an hour ago.", "Так, Том задеплоїв годину тому."),
      ],
      snag: "Новину Олена подала правильно: **I've fixed** (результат важливий зараз, час неважливий). Але потім назвала час — **at nine** — і сказала ~~I've fixed it this morning, at nine~~. З конкретним часом — **Past Simple**: **I fixed it at nine.**",
    },
    rule: "Результат зараз, **без часу** → **Present Perfect** (I've fixed it). Є **конкретний час** чи запитання when → **Past Simple** (I fixed it at nine).",
    trap: "Новини англійською часто починаються з Present Perfect, а деталі йдуть у Past Simple. Українською обидві фрази в минулому часі — і різницю легко загубити.",
    summary: {
      points: [
        "I've lost my keys (досі не знайшов) vs I lost my keys yesterday.",
        "When…? — завжди Past Simple.",
        "ago, yesterday, last week, in 2020 — Past Simple.",
        "ever, never, just, already, yet, so far — Present Perfect.",
      ],
      bridge: "Далі — системний огляд артиклів: **the, a чи нічого**.",
    },
    selfCheck: [
      { q: "Виправ: When have you sent it?", a: "**When did you send it?**" },
      {
        q: "Perfect чи Simple: I ___ (lose) my phone — can you call it?",
        a: "**I've lost** — результат зараз.",
      },
      { q: "Perfect чи Simple: She ___ (call) an hour ago.", a: "**called** — є ago." },
      { q: "Як повідомити новину «Ми запустили застосунок!»?", a: "**We've launched the app!**" },
    ],
    drills: drills(
      "a2-16",
      "Результат без часу — Present Perfect; конкретний час — Past Simple.",
      ["Я виправив баг!", "I've fixed the bug", "I have fixed the bug"],
      ["Я виправив його о дев'ятій.", "I fixed it at nine", "I fixed it at 9"],
      ["Коли ти це надіслав?", "When did you send it"],
      ["Ми запустили застосунок!", "We've launched the app", "We have launched the app"],
      ["Том задеплоїв годину тому.", "Tom deployed it an hour ago"],
    ),
  },
  "a2-17": {
    goals: [
      "обирати **a / an**, **the** чи нічого;",
      "вживати the з тим, що вже згадували або єдине у своєму роді;",
      "не ставити артикль із загальними поняттями: **I like coffee.**",
    ],
    dialogue: {
      title: "The bug",
      setting: "Олена розповідає Тому про проблему. Двічі вона пропускає артиклі.",
      lines: [
        say("Olena", "I found bug in login page.", "Я знайшла баг на сторінці логіну."),
        say(
          "Tom",
          "You found a bug on the login page? What does the bug do?",
          "Знайшла баг на сторінці логіну? Що робить цей баг?",
        ),
        say("Olena", "The button doesn't work on mobile.", "Кнопка не працює на мобільному."),
        say(
          "Tom",
          "Mobile bugs are the worst. Can you send me a screenshot?",
          "Мобільні баги — найгірші. Скинеш скриншот?",
        ),
        say("Olena", "Sure, I'll send it to the team chat.", "Звісно, надішлю в командний чат."),
      ],
      snag: "Олена сказала ~~I found bug in login page~~ без артиклів. Баг згадується вперше й він один із багатьох — **a bug**. Сторінка конкретна, обидва розуміють яка — **the login page**. Том повторив правильно, а далі вже **the bug** — бо його вже згадали.",
    },
    rule: "**a / an** — один із багатьох, уперше. **the** — конкретний, уже відомий або єдиний. **Без артикля** — множина чи незлічуване в загальному сенсі: Bugs are annoying.",
    trap: "В українській артиклів немає, тому найчастіша помилка — пропустити їх зовсім. Правило-страховка: **злічуваний іменник в однині не буває «голим»** — перед ним a, the, my, this тощо.",
    summary: {
      points: [
        "a bug → the bug (перша згадка → повторна).",
        "the sun, the internet, the CEO — єдине.",
        "I like coffee. Users hate bugs. — загальне, без артикля.",
        "Імена, більшість країн, мови — без артикля: Ukraine, English; але the USA, the UK.",
      ],
      bridge: "Далі — too і enough: **too slow, not fast enough**.",
    },
    selfCheck: [
      {
        q: "Артикль: I have ___ idea. ___ idea is simple.",
        a: "**an** idea. **The** idea is simple.",
      },
      {
        q: "Чому I like music без артикля?",
        a: "Музика взагалі — незлічуване в загальному сенсі.",
      },
      { q: "The чи нічого: ___ USA, ___ Ukraine?", a: "**the** USA, Ukraine без артикля." },
      { q: "Що не так: She is developer.", a: "Пропущено a: **She is a developer.**" },
    ],
    drills: drills(
      "a2-17",
      "a — один із багатьох, the — конкретний чи вже згаданий, без артикля — загальне.",
      ["Я знайшов баг на сторінці логіну.", "I found a bug on the login page"],
      ["Баг дуже дивний.", "The bug is very strange"],
      ["Я люблю каву.", "I like coffee", "I love coffee"],
      ["Користувачі ненавидять баги.", "Users hate bugs"],
      ["Вона розробниця в США.", "She is a developer in the USA", "She's a developer in the USA"],
    ),
  },
  "a2-18": {
    goals: [
      "казати, що чогось забагато чи замало: **too slow, not fast enough**;",
      "ставити enough на правильне місце;",
      "вживати a few і a little.",
    ],
    dialogue: {
      title: "Not fast enough",
      setting: "Команда обговорює продуктивність сторінки. Олена ставить enough не на те місце.",
      lines: [
        say(
          "Mark",
          "The page loads in five seconds. It's too slow.",
          "Сторінка вантажиться п'ять секунд. Надто повільно.",
        ),
        say(
          "Olena",
          "Yes, it isn't enough fast for mobile users.",
          "Так, для мобільних користувачів недостатньо швидко.",
        ),
        say(
          "Mark",
          "Not fast enough, right. Do we have enough time to fix it?",
          "Недостатньо швидко, так. У нас є достатньо часу, щоб це виправити?",
        ),
        say(
          "Olena",
          "We have a few days. I need a little help with caching.",
          "Є кілька днів. Мені потрібна невелика допомога з кешуванням.",
        ),
        say("Mark", "Tom can help you.", "Том може допомогти."),
      ],
      snag: "Олена сказала ~~enough fast~~. З прикметником **enough** стоїть **після** нього: **fast enough**, good enough. А з іменником — **перед**: **enough time**.",
    },
    rule: "**too** + прикметник — надто (too slow). Прикметник + **enough** — достатньо (fast enough), **enough** + іменник (enough time).",
    trap: "Українське «достатньо швидкий» ставить «достатньо» спереду, а англійське **enough** з прикметником — ззаду: fast enough.",
    summary: {
      points: [
        "too big, too late — надто, проблема.",
        "big enough, not fast enough — достатньо / недостатньо.",
        "enough money, enough tests — перед іменником.",
        "a few + злічувані (a few days), a little + незлічувані (a little help).",
      ],
      bridge: "Далі — дієслово + to чи + -ing: **I decided to rewrite it.**",
    },
    selfCheck: [
      { q: "Постав enough: It isn't good.", a: "**It isn't good enough.**" },
      { q: "Too чи enough: The box is ___ heavy, I can't lift it.", a: "**too**" },
      {
        q: "A few чи a little: ___ questions, ___ time.",
        a: "**a few** questions, **a little** time.",
      },
      { q: "Як сказати «У нас недостатньо часу»?", a: "**We don't have enough time.**" },
    ],
    drills: drills(
      "a2-18",
      "too + прикметник; прикметник + enough; enough + іменник.",
      ["Сторінка надто повільна.", "The page is too slow"],
      [
        "Це недостатньо швидко.",
        "It isn't fast enough",
        "It is not fast enough",
        "It's not fast enough",
      ],
      ["У нас недостатньо часу.", "We don't have enough time", "We do not have enough time"],
      ["У мене є кілька запитань.", "I have a few questions"],
      ["Мені потрібна невелика допомога.", "I need a little help"],
    ),
  },
  "a2-19": {
    goals: [
      "обирати форму після дієслова: **decide to do**, **finish doing**;",
      "запам'ятати найчастіші дієслова з to і з -ing;",
      "розповідати про рішення й плани.",
    ],
    dialogue: {
      title: "Rewrite or fix?",
      setting: "Олена розповідає про рішення щодо старого коду. Після finish вона ставить to.",
      lines: [
        say(
          "Mark",
          "What did you decide about the old module?",
          "Що ви вирішили зі старим модулем?",
        ),
        say(
          "Olena",
          "We decided to rewrite it. I finished to read the old code yesterday.",
          "Вирішили переписати. Учора я закінчила читати старий код.",
        ),
        say("Mark", "You finished reading it? Was it bad?", "Дочитала? Погано все?"),
        say("Olena", "Very. I avoid touching it.", "Дуже. Я намагаюся його не чіпати."),
        say(
          "Mark",
          "OK. I hope to see the new version next week.",
          "Добре. Сподіваюся побачити нову версію наступного тижня.",
        ),
      ],
      snag: "Олена сказала ~~finished to read~~. Після **finish** — тільки **-ing**: **I finished reading.** А після **decide** — to: **We decided to rewrite it.** Ці пари доводиться запам'ятовувати.",
    },
    rule: "Після **want, decide, plan, hope, need, agree, promise** — **to + дієслово**. Після **enjoy, finish, avoid, suggest, mind, keep** — **-ing**.",
    trap: "Українська після дієслів майже завжди бере інфінітив («закінчив читати»), тому -ing забувають: ~~finish to read~~, ~~avoid to touch~~.",
    summary: {
      points: [
        "decide / want / plan / hope / need + to do.",
        "enjoy / finish / avoid / suggest / mind / keep + doing.",
        "like / love / hate / start / begin — обидва варіанти.",
        "Після прийменника — завжди -ing: good at testing, before leaving.",
      ],
      bridge: "Далі — умови: **If it fails, I'll roll back.**",
    },
    selfCheck: [
      { q: "To чи -ing: I enjoy ___ (work) here.", a: "**working**" },
      { q: "To чи -ing: We plan ___ (launch) in May.", a: "**to launch**" },
      { q: "Виправ: He suggested to wait.", a: "**He suggested waiting.**" },
      { q: "Що після прийменника: thanks for ___ (help)?", a: "**helping**" },
    ],
    drills: drills(
      "a2-19",
      "decide / plan / want + to; finish / avoid / enjoy + -ing.",
      ["Ми вирішили переписати модуль.", "We decided to rewrite the module"],
      ["Я закінчив читати код.", "I finished reading the code"],
      ["Вона уникає дзвінків.", "She avoids calls", "She avoids calling"],
      ["Ми плануємо запуститися в травні.", "We plan to launch in May"],
      ["Дякую, що допоміг.", "Thanks for helping", "Thank you for helping", "Thanks for your help"],
    ),
  },
  "a2-20": {
    goals: [
      "говорити про реальні умови: **If it fails, I'll roll back.**;",
      "вживати when / as soon as про майбутнє;",
      "не ставити will після if.",
    ],
    dialogue: {
      title: "Release plan",
      setting: "Марк і Олена обговорюють план релізу. Олена ставить will в умову.",
      lines: [
        say("Mark", "What if the release fails?", "А якщо реліз провалиться?"),
        say("Olena", "If it will fail, we'll roll back.", "Якщо провалиться, відкотимося."),
        say(
          "Mark",
          "If it fails, we'll roll back — good plan.",
          "Якщо провалиться — відкотимося. Добрий план.",
        ),
        say(
          "Olena",
          "And I'll write to the client as soon as it's live.",
          "А клієнту напишу, щойно все запрацює.",
        ),
        say("Mark", "Perfect. Call me when you finish.", "Ідеально. Подзвони, коли закінчиш."),
      ],
      snag: "Олена сказала ~~If it will fail~~. Після **if, when, as soon as** про майбутнє — **Present Simple**: **If it fails, we'll roll back.** Will лише в головній частині.",
    },
    rule: "First Conditional: **If + Present Simple, will + дієслово**. Так само після **when, as soon as, before, after, until**.",
    trap: "Українське «якщо провалиться» — майбутній час, і рука тягнеться до will: ~~If it will fail~~. В умові англійська бере **теперішній** час.",
    summary: {
      points: [
        "If you click it, it will open.",
        "We'll start when everyone joins.",
        "I'll call you as soon as I finish.",
        "unless = if not: We won't ship unless the tests pass.",
      ],
      bridge: "Далі — як саме: **slowly чи slow**, прислівники способу дії.",
    },
    selfCheck: [
      { q: "Виправ: If it will rain, we'll stay home.", a: "**If it rains, we'll stay home.**" },
      {
        q: "Постав форми: I ___ (call) you when I ___ (arrive).",
        a: "**I'll call** you when I **arrive**.",
      },
      { q: "Що означає unless?", a: "**якщо не**: unless you hurry = if you don't hurry." },
      { q: "Як сказати «Щойно закінчу, напишу»?", a: "**I'll write as soon as I finish.**" },
    ],
    drills: drills(
      "a2-20",
      "If / when + Present Simple, will + дієслово.",
      [
        "Якщо реліз провалиться, ми відкотимося.",
        "If the release fails, we'll roll back",
        "If the release fails we'll roll back",
        "If the release fails, we will roll back",
      ],
      [
        "Я подзвоню, коли закінчу.",
        "I'll call when I finish",
        "I'll call you when I finish",
        "I will call you when I finish",
      ],
      [
        "Щойно все запрацює, я напишу клієнту.",
        "As soon as it's live, I'll write to the client",
        "I'll write to the client as soon as it's live",
      ],
      [
        "Якщо ти натиснеш, воно відкриється.",
        "If you click, it will open",
        "If you click it, it will open",
        "If you click it, it'll open",
      ],
      [
        "Ми не випустимо, якщо тести не пройдуть.",
        "We won't ship unless the tests pass",
        "We won't ship if the tests don't pass",
      ],
    ),
  },
  "a2-21": {
    addTheory: [
      warn(
        "**Very** не підсилює дієслово напряму: ~~I very like coffee~~. Правильно **I really like coffee** або **I like coffee very much** (very much — у кінці, не між дієсловом і об'єктом: не ~~I like very much coffee~~).",
      ),
    ],
    goals: [
      "описувати, як виконується дія: **It works perfectly.**;",
      "утворювати прислівники: slow → slowly, good → well;",
      "не плутати прикметник і прислівник.",
    ],
    dialogue: {
      title: "It works well",
      setting:
        "Після релізу Марк питає, як працює нова функція. Олена вживає прикметник замість прислівника.",
      lines: [
        say("Mark", "How does the new search work?", "Як працює новий пошук?"),
        say(
          "Olena",
          "It works good. Users find things quick.",
          "Добре працює. Користувачі швидко все знаходять.",
        ),
        say(
          "Mark",
          "It works well and they find things quickly? Great.",
          "Працює добре й вони швидко знаходять? Чудово.",
        ),
        say(
          "Olena",
          "Yes. But it loads slowly on old phones.",
          "Так. Але на старих телефонах вантажиться повільно.",
        ),
        say(
          "Mark",
          "We'll look at it carefully next sprint.",
          "Уважно подивимося наступного спринту.",
        ),
      ],
      snag: "Олена сказала ~~works good~~ і ~~find things quick~~. Дію описує **прислівник**: works **well**, find things **quickly**. Good і quick — прикметники для іменників: a good search, a quick fix.",
    },
    rule: "Прикметник описує **іменник** (a slow page), прислівник — **дію** (it loads slowly). Зазвичай +**ly**; good → **well**, fast → **fast**, hard → **hard**.",
    trap: "Українське «добре» — і «добрий», і «добре». Англійською: **a good tool**, але **it works well**. ~~It works good~~ — типова помилка.",
    summary: {
      points: [
        "quick → quickly, careful → carefully, easy → easily.",
        "good → well; fast, hard, late, early — без змін.",
        "hardly = ледве, lately = останнім часом — інше значення!",
        "Після to be, look, feel, seem — прикметник: It looks good.",
      ],
      bridge: "Далі — означальні речення: **the user who reported the bug**.",
    },
    selfCheck: [
      { q: "Виправ: She speaks English very good.", a: "**She speaks English very well.**" },
      { q: "Прислівник від fast і hard?", a: "**fast**, **hard** — без змін." },
      { q: "Чому It looks good, а не well?", a: "Після look (вигляд) — прикметник." },
      { q: "Що означає hardly?", a: "**ледве**: I can hardly hear you." },
    ],
    drills: drills(
      "a2-21",
      "Дію описує прислівник: -ly, good → well.",
      ["Він працює добре.", "It works well"],
      [
        "Користувачі швидко знаходять речі.",
        "Users find things quickly",
        "Users quickly find things",
      ],
      ["Сторінка повільно завантажується.", "The page loads slowly"],
      ["Перевір код уважно.", "Check the code carefully"],
      ["Вона добре говорить англійською.", "She speaks English well"],
    ),
  },
  "a2-22": {
    addTheory: [
      warn(
        "Три типові помилки: ~~the office where we visited~~ — visit уже має об'єкт, тож **the office we visited** (where — лише коли «де»: the office where we work). ~~the city where I live there~~ — where вже означає «там», there зайве. ~~Everything what you need~~ — після everything, all, the only thing ставимо **that** або нічого: **Everything (that) you need is here.**",
      ),
    ],
    goals: [
      "уточнювати, про кого чи що йдеться: **the user who reported the bug**;",
      "обирати who, which, that, where;",
      "з'єднувати два речення в одне.",
    ],
    dialogue: {
      title: "Which ticket?",
      setting: "Олена й Марк розбираються, про який тікет ідеться. Олена вживає which про людину.",
      lines: [
        say(
          "Mark",
          "Did you talk to the user which reported the bug?",
          "Ти поговорила з користувачем, який повідомив про баг?",
        ),
        say(
          "Olena",
          "The user who reported it? Yes, this morning.",
          "З тим, хто повідомив? Так, сьогодні вранці.",
        ),
        say(
          "Mark",
          "Good. And the ticket that he created — is it closed?",
          "Добре. А тікет, який він створив, закритий?",
        ),
        say(
          "Olena",
          "Not yet. It's in the column where we keep urgent tasks.",
          "Ще ні. Він у колонці, де ми тримаємо термінові задачі.",
        ),
        say("Mark", "OK, thanks.", "Добре, дякую."),
      ],
      snag: "Тут помилився Марк — так буває й у носіїв: ~~the user which reported~~. Про людей — **who** (або that): **the user who reported the bug**. **Which** — про речі: the ticket which he created.",
    },
    rule: "**who** — про людей, **which** — про речі, **that** — про обох (у розмові), **where** — про місце.",
    trap: "Українське «який» одне для людей і речей. Англійською **the user who…**, але **the tool which…**.",
    summary: {
      points: [
        "the developer who wrote it.",
        "the library which / that we use.",
        "the office where I work.",
        "Якщо слово — об'єкт, його можна пропустити: the tool (that) we use.",
      ],
      bridge: "Далі — something, anything, nothing і mine, yours.",
    },
    selfCheck: [
      { q: "Who чи which: the server ___ crashed.", a: "**which** (або that)." },
      { q: "З'єднай: This is the café. I work there.", a: "**This is the café where I work.**" },
      {
        q: "Чи можна пропустити that: the book that I read?",
        a: "Так: **the book I read** — слово тут об'єкт.",
      },
      { q: "Як сказати «людина, яка написала цей код»?", a: "**the person who wrote this code**" },
    ],
    drills: drills(
      "a2-22",
      "who — люди, which — речі, that — обидва, where — місце.",
      [
        "Користувач, який повідомив про баг.",
        "The user who reported the bug",
        "The user that reported the bug",
      ],
      [
        "Бібліотека, яку ми використовуємо.",
        "The library which we use",
        "The library that we use",
        "The library we use",
      ],
      ["Офіс, де я працюю.", "The office where I work"],
      [
        "Розробник, який написав цей код.",
        "The developer who wrote this code",
        "The developer that wrote this code",
      ],
      [
        "Тікет, який він створив, ще відкритий.",
        "The ticket which he created is still open",
        "The ticket that he created is still open",
        "The ticket he created is still open",
      ],
    ),
  },
  "a2-23": {
    goals: [
      "вживати something, anything, nothing, someone, everyone;",
      "не будувати подвійне заперечення;",
      "казати чиє: **mine, yours, ours**.",
    ],
    dialogue: {
      title: "Nothing changed",
      setting: "Олена шукає причину бага. Вона будує подвійне заперечення, як українською.",
      lines: [
        say("Mark", "Did anyone change the config?", "Хтось змінював конфіг?"),
        say("Olena", "No, I didn't change nothing.", "Ні, я нічого не змінювала."),
        say(
          "Mark",
          "You didn't change anything? Then someone else did.",
          "Нічого не змінювала? Тоді хтось інший.",
        ),
        say("Olena", "Maybe. Is this laptop yours?", "Можливо. Це твій ноутбук?"),
        say("Mark", "No, it's not mine. It's Tom's.", "Ні, не мій. Тома."),
      ],
      snag: "Олена сказала ~~I didn't change nothing~~ — як «я нічого не змінювала». В англійській **одне** заперечення на речення: **I didn't change anything** або **I changed nothing**.",
    },
    rule: "**some-** — ствердження, **any-** — запитання й заперечення з not, **no-** — заперечення без not. В одному реченні — одне заперечення.",
    trap: "Українське «ніхто нічого не робив» має три заперечення. Англійською лише одне: **Nobody did anything.** ~~Nobody didn't do nothing~~ — помилка.",
    summary: {
      points: [
        "something / someone / somewhere — у ствердженні.",
        "anything / anyone — у запитанні й з not.",
        "nothing / nobody / nowhere — замість not + any.",
        "mine, yours, his, hers, ours, theirs — без іменника після: It's mine.",
      ],
      bridge: "Далі — рух: **go to, through, into** і to для мети.",
    },
    selfCheck: [
      { q: "Виправ: Nobody didn't call.", a: "**Nobody called.**" },
      { q: "Some чи any: Is there ___ coffee?", a: "**any**" },
      { q: "Як сказати «Це не мій, а твій»?", a: "**It's not mine, it's yours.**" },
      { q: "Як сказати «Я нікого не бачив»?", a: "**I didn't see anyone.** / I saw nobody." },
    ],
    drills: drills(
      "a2-23",
      "Одне заперечення на речення: not + any- або no-.",
      [
        "Я нічого не змінював.",
        "I didn't change anything",
        "I changed nothing",
        "I did not change anything",
      ],
      ["Хтось змінив конфіг.", "Someone changed the config", "Somebody changed the config"],
      ["Ніхто не дзвонив.", "Nobody called", "No one called"],
      ["Це не мій ноутбук.", "It's not my laptop", "This is not my laptop", "It isn't my laptop"],
      ["Цей ноутбук твій?", "Is this laptop yours"],
    ),
  },
  "a2-24": {
    addTheory: [
      tip(
        "Про майбутнє «через п'ять хвилин» від цього моменту — **in five minutes**: I'll call you **in** ten minutes. **After** ten minutes означає «через десять хвилин після іншої події»: **After** ten minutes, the server restarted.",
      ),
    ],
    goals: [
      "описувати рух: **go into the room, through the door**;",
      "пояснювати мету через **to**: I came here **to learn**;",
      "показати дорогу в офісі.",
    ],
    dialogue: {
      title: "Where's the meeting room?",
      setting: "Новий колега Ден шукає переговорну. Олена пояснює мету через for.",
      lines: [
        say("Dan", "Excuse me, where's the meeting room?", "Перепрошую, де переговорна?"),
        say(
          "Olena",
          "Go through that door and into the hall. Then up the stairs.",
          "Пройди через ті двері в хол. Потім нагору сходами.",
        ),
        say(
          "Dan",
          "Thanks. I came here for meet Mark.",
          "Дякую. Я прийшов, щоб зустрітися з Марком.",
        ),
        say(
          "Olena",
          "You came to meet Mark? He's already there.",
          "Прийшов зустрітися з Марком? Він уже там.",
        ),
        say(
          "Dan",
          "Great, I'll go to the second floor then.",
          "Чудово, тоді піду на другий поверх.",
        ),
      ],
      snag: "Ден сказав ~~for meet Mark~~. Мету дії англійською передає **to + дієслово**: **I came here to meet Mark.** For — з іменником: for a meeting.",
    },
    rule: "Мета — **to + дієслово** (I came **to learn**). Рух: **to** (куди), **into** (всередину), **out of** (назовні), **through** (крізь), **up / down**, **across**.",
    trap: "Українське «щоб / для того щоб» хочеться перекласти як for: ~~for learn~~. З дієсловом — **to learn**; for — лише з іменником: for coffee.",
    summary: {
      points: [
        "I went out to buy coffee. — мета.",
        "I went out for coffee. — for + іменник.",
        "into the room, out of the building, through the tunnel.",
        "go home, go there — без to.",
      ],
      bridge: "Далі — сталі сполучення: **do, make, get**.",
    },
    selfCheck: [
      {
        q: "Виправ: I study English for get a better job.",
        a: "**I study English to get a better job.**",
      },
      { q: "Into чи in: He walked ___ the room.", a: "**into** — рух усередину." },
      { q: "Чи потрібне to: go ___ home?", a: "Ні: **go home**." },
      { q: "Як сказати «пройди через двері»?", a: "**Go through the door.**" },
    ],
    drills: drills(
      "a2-24",
      "Мета — to + дієслово; рух — into, through, out of.",
      ["Я прийшов, щоб зустрітися з Марком.", "I came to meet Mark", "I came here to meet Mark"],
      ["Пройди через ті двері.", "Go through that door"],
      ["Він зайшов у кімнату.", "He went into the room", "He walked into the room"],
      [
        "Я вивчаю англійську, щоб отримати кращу роботу.",
        "I study English to get a better job",
        "I'm learning English to get a better job",
      ],
      ["Ходімо по каву.", "Let's go for coffee", "Let's go for a coffee", "Let's get coffee"],
    ),
  },
  "a2-25": {
    goals: [
      "вживати сталі сполучення з do, make, get;",
      "не перекладати «робити» завжди як do;",
      "говорити про роботу природними фразами.",
    ],
    dialogue: {
      title: "Mistakes happen",
      setting: "Олена зізнається Марку в помилці. Вона бере не те дієслово для «зробити помилку».",
      lines: [
        say("Olena", "Mark, I did a mistake in the config.", "Марку, я зробила помилку в конфігу."),
        say(
          "Mark",
          "You made a mistake? It happens. Can you do a quick fix?",
          "Помилилася? Буває. Можеш швидко виправити?",
        ),
        say("Olena", "Yes, I'll make the changes now.", "Так, зараз внесу зміни."),
        say(
          "Mark",
          "Thanks. Did you get my message about the call?",
          "Дякую. Ти отримала моє повідомлення про дзвінок?",
        ),
        say("Olena", "Yes, I'll do my best to be on time.", "Так, зроблю все, щоб бути вчасно."),
      ],
      snag: "Олена сказала ~~did a mistake~~. Англійською помилку **make**: **make a mistake**. Загальна підказка: **make** — створити, виготовити (a decision, a plan, changes); **do** — виконувати діяльність (homework, a task, a review).",
    },
    rule: "**make** — створювати результат (a mistake, a decision, changes, money). **do** — виконувати роботу чи діяльність (a task, a review, your best). **get** — отримати, стати, дістатися.",
    trap: "Українське «робити» одне, а англійською два дієслова. ~~do a decision~~, ~~make homework~~ — типові помилки. Запам'ятовуй цілі фрази.",
    summary: {
      points: [
        "make a mistake / a decision / a call / changes / progress.",
        "do a task / a review / research / your best / the dishes.",
        "get an email (отримати), get better (стати), get to work (дістатися).",
        "get it = зрозуміти: I don't get it.",
      ],
      bridge: "Останній урок A2 — базові фразові дієслова: **set up, log in, roll back**.",
    },
    selfCheck: [
      { q: "Do чи make: ___ a decision.", a: "**make**" },
      { q: "Do чи make: ___ a code review.", a: "**do**" },
      { q: "Що означає I don't get it?", a: "Я не розумію." },
      { q: "Як сказати «Ми досягаємо прогресу»?", a: "**We're making progress.**" },
    ],
    drills: drills(
      "a2-25",
      "make — результат, do — діяльність, get — отримати / стати.",
      ["Я зробив помилку.", "I made a mistake"],
      ["Нам треба ухвалити рішення.", "We need to make a decision", "We have to make a decision"],
      ["Я роблю код-рев'ю.", "I'm doing a code review", "I am doing a code review"],
      ["Ти отримав моє повідомлення?", "Did you get my message"],
      ["Я не розумію.", "I don't get it", "I do not get it", "I don't understand"],
    ),
  },
  "a2-26": {
    goals: [
      "вживати базові фразові дієслова: set up, log in, roll back, look into, find out;",
      "правильно ставити займенник: **set it up**, а не ~~set up it~~;",
      "підсумувати рівень A2.",
    ],
    dialogue: {
      title: "Setting up",
      setting:
        "Олена допомагає Дену налаштувати робоче середовище. Займенник вона ставить після частки.",
      lines: [
        say("Dan", "How do I log in to the VPN?", "Як залогінитися у VPN?"),
        say(
          "Olena",
          "First you need to set up the app. I can set up it for you.",
          "Спершу треба налаштувати застосунок. Можу налаштувати за тебе.",
        ),
        say("Dan", "You can set it up? Thanks!", "Налаштуєш? Дякую!"),
        say(
          "Olena",
          "No problem. If something breaks, we can roll it back.",
          "Без проблем. Якщо щось зламається, відкотимо.",
        ),
        say(
          "Dan",
          "Great. I'll find out my password from Mark.",
          "Чудово. Пароль дізнаюся в Марка.",
        ),
      ],
      snag: "Олена сказала ~~set up it~~. Коли об'єкт — займенник (it, them, him), він стає **між** дієсловом і часткою: **set it up**, roll it back, turn it off.",
    },
    rule: "Фразове дієслово = дієслово + частка з новим значенням. Займенник — **між** ними: **set it up**; іменник — де завгодно: set up the app / set the app up.",
    trap: "Українська не має фразових дієслів, і значення не завжди виводиться зі слів: **look into** = розібратися, а не «подивитися всередину». Учи як окремі слова.",
    summary: {
      points: [
        "set up — налаштувати, log in / out — увійти / вийти, roll back — відкотити.",
        "look into — розібратися, find out — дізнатися, turn on / off — увімкнути / вимкнути.",
        "Займенник — посередині: turn it off.",
        "A2 пройдено: минулі часи, майбутнє, модальні, Present Perfect, артиклі, умови.",
      ],
      bridge: "Наступний крок — тест рівня A2. Потім B1 починається з огляду теперішніх часів.",
    },
    selfCheck: [
      { q: "Виправ: Please turn off it.", a: "**Please turn it off.**" },
      { q: "Що означає look into the issue?", a: "Розібратися з проблемою." },
      { q: "Як сказати «Відкоти це»?", a: "**Roll it back.**" },
      { q: "Як сказати «Я дізнаюся»?", a: "**I'll find out.**" },
    ],
    drills: drills(
      "a2-26",
      "Фразове дієслово: займенник — між дієсловом і часткою.",
      ["Я можу налаштувати це.", "I can set it up"],
      ["Відкоти це, будь ласка.", "Roll it back, please", "Please roll it back"],
      [
        "Я розберуся з цією проблемою.",
        "I'll look into this problem",
        "I'll look into this issue",
        "I will look into this issue",
      ],
      ["Я дізнаюся пароль.", "I'll find out the password", "I will find out the password"],
      ["Вимкни це.", "Turn it off", "Switch it off"],
    ),
  },
};
