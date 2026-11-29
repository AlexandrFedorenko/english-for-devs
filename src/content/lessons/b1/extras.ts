import { drills, type LessonExtras } from "../extras";
import { tip, warn } from "../kit";

const say = (speaker: string, en: string, uk: string) => ({ speaker, en, uk });

export const b1Extras: Record<string, LessonExtras> = {
  "b1-01": {
    goals: [
      "вільно обирати між Present Simple і Continuous у робочій розмові;",
      "вживати дієслова стану в обох значеннях: **I think** vs **I'm thinking**;",
      "описати свою роль і поточний проєкт.",
    ],
    dialogue: {
      title: "What are you working on?",
      setting:
        "На нетворкінгу інженерка Прія розпитує Олену про роботу. Одне дієслово стану Олена ставить у Continuous.",
      lines: [
        say("Priya", "So what do you do?", "То чим ти займаєшся?"),
        say(
          "Olena",
          "I'm a product designer. I work for a fintech startup.",
          "Я продуктова дизайнерка. Працюю у фінтех-стартапі.",
        ),
        say(
          "Priya",
          "Nice. What are you working on at the moment?",
          "Клас. Над чим зараз працюєш?",
        ),
        say(
          "Olena",
          "A new onboarding flow. I'm thinking it's our biggest project.",
          "Над новим онбордингом. Думаю, це наш найбільший проєкт.",
        ),
        say("Priya", "You think it's the biggest? Why?", "Вважаєш, найбільший? Чому?"),
        say(
          "Olena",
          "Because it touches every screen. We're also testing it with real users this month.",
          "Бо він зачіпає кожен екран. І цього місяця ми тестуємо його з реальними користувачами.",
        ),
      ],
      snag: "Олена сказала ~~I'm thinking it's our biggest project~~. Коли think означає **думку, переконання** — це стан, тому Simple: **I think it's…** Continuous можливий лише для процесу обмірковування: **I'm thinking about changing jobs.**",
    },
    rule: "Simple — постійне, звичне, переконання (I work, I think). Continuous — зараз чи тимчасово, процес (I'm working, I'm thinking about it).",
    trap: "Деякі дієслова змінюють значення: **I have a car** (маю) / **I'm having lunch** (обідаю); **I think so** (вважаю) / **I'm thinking about it** (обмірковую); **It tastes good** / **I'm tasting it**.",
    summary: {
      points: [
        "What do you do? — про професію; What are you doing? — зараз.",
        "this month, these days, currently — тимчасове → Continuous.",
        "think, have, see, taste — стан у Simple, дія в Continuous.",
        "always + Continuous — роздратування: He's always interrupting.",
      ],
      bridge: "Далі — як розповідати історію: Past Simple і Past Continuous разом.",
    },
    selfCheck: [
      {
        q: "Різниця: I think vs I'm thinking about it?",
        a: "Перше — думка; друге — процес обмірковування.",
      },
      {
        q: "Чому She's always complaining звучить роздратовано?",
        a: "always + Continuous виражає роздратування від повторюваної дії.",
      },
      { q: "Як сказати «Цього тижня я працюю з дому»?", a: "**I'm working from home this week.**" },
      {
        q: "Simple чи Continuous: I ___ (see) what you mean.",
        a: "**see** — тут «розумію», стан.",
      },
    ],
    drills: drills(
      "b1-01",
      "Постійне й переконання — Simple; зараз, тимчасово, процес — Continuous.",
      [
        "Я працюю у фінтех-стартапі.",
        "I work for a fintech startup",
        "I work at a fintech startup",
        "I work in a fintech startup",
      ],
      [
        "Цього місяця ми тестуємо онбординг.",
        "We're testing the onboarding this month",
        "This month we're testing the onboarding",
        "We are testing the onboarding this month",
      ],
      ["Думаю, це хороша ідея.", "I think it's a good idea", "I think it is a good idea"],
      [
        "Я обмірковую зміну роботи.",
        "I'm thinking about changing jobs",
        "I am thinking about changing jobs",
      ],
      ["Він постійно перебиває.", "He's always interrupting", "He is always interrupting"],
    ),
  },
  "b1-02": {
    goals: [
      "розповідати історію: тло — Past Continuous, події — Past Simple;",
      "вживати зв'язки first, then, after that, suddenly, in the end;",
      "розповісти про інцидент на роботі за хвилину.",
    ],
    dialogue: {
      title: "The night of the outage",
      setting:
        "Олена розповідає Прії, як минула ніч інциденту. Події історії вона ставить у Continuous.",
      lines: [
        say("Priya", "I heard there was an outage. What happened?", "Чула, був збій. Що сталося?"),
        say(
          "Olena",
          "It was midnight and I was reading in bed. Suddenly my phone was ringing.",
          "Була північ, я читала в ліжку. Раптом задзвонив телефон.",
        ),
        say("Priya", "Your phone rang? Who was it?", "Задзвонив телефон? Хто це був?"),
        say(
          "Olena",
          "Mark. The database was down. So I got up, opened my laptop and joined the call.",
          "Марк. Лежала база. Тож я встала, відкрила ноутбук і підключилася до дзвінка.",
        ),
        say("Priya", "And how long did it take?", "І скільки це тривало?"),
        say(
          "Olena",
          "Two hours. In the end, we found a full disk.",
          "Дві години. Зрештою знайшли переповнений диск.",
        ),
      ],
      snag: "Олена сказала ~~Suddenly my phone was ringing~~. «Раптом» — сигнал короткої події, яка перериває тло, тому **Past Simple**: **Suddenly my phone rang.** А тло — **I was reading in bed** — правильно в Continuous.",
    },
    rule: "В історії тло й процеси — **Past Continuous**, ланцюжок подій — **Past Simple**. Suddenly, then, after that зазвичай вводять події.",
    trap: "Українська розповідь часто перескакує в теперішній час («І тут він дзвонить…»). В англійській письмовій історії тримай Past; Continuous лише для тла.",
    summary: {
      points: [
        "Тло: It was raining, people were leaving.",
        "Події: Suddenly the lights went out. I called Mark.",
        "Зв'язки: first, then, after that, meanwhile, eventually, in the end.",
        "Кінцівка: In the end, … / Luckily, …",
      ],
      bridge: "Далі — що сталося ще раніше: **It had already failed.**",
    },
    selfCheck: [
      {
        q: "Яка форма після suddenly зазвичай?",
        a: "Past Simple: **Suddenly the server crashed.**",
      },
      {
        q: "Як почати історію з тлом?",
        a: "Наприклад: **It was late and I was working on a bug when…**",
      },
      {
        q: "In the end чи at the end: ___ we fixed it.",
        a: "**In the end** — зрештою; at the end of — наприкінці чогось.",
      },
      {
        q: "Як сказати «Поки ми шукали проблему, клієнт чекав»?",
        a: "**While we were looking for the problem, the client was waiting.**",
      },
    ],
    drills: drills(
      "b1-02",
      "Тло — Past Continuous, події — Past Simple.",
      ["Була північ, і я читав.", "It was midnight and I was reading"],
      ["Раптом задзвонив телефон.", "Suddenly the phone rang", "Suddenly my phone rang"],
      [
        "Я встав і відкрив ноутбук.",
        "I got up and opened the laptop",
        "I got up and opened my laptop",
      ],
      [
        "Зрештою ми знайшли проблему.",
        "In the end we found the problem",
        "In the end, we found the problem",
        "Eventually we found the problem",
      ],
      [
        "Поки ми шукали баг, клієнт чекав.",
        "While we were looking for the bug, the client was waiting",
        "While we were looking for the bug the client was waiting",
      ],
    ),
  },
  "b1-03": {
    goals: [
      "показувати, що одна подія сталася раніше за іншу: **It had already failed when…**;",
      "будувати Past Perfect: had + третя форма;",
      "пояснювати причини інциденту в постмортемі.",
    ],
    dialogue: {
      title: "Too late",
      setting:
        "Олена пояснює, чому не встигла на дзвінок із клієнтом. Порядок подій вона передає лише Past Simple.",
      lines: [
        say(
          "Mark",
          "Why weren't you on the client call?",
          "Чому тебе не було на дзвінку з клієнтом?",
        ),
        say(
          "Olena",
          "When I joined, the call already finished.",
          "Коли я підключилася, дзвінок уже закінчився.",
        ),
        say(
          "Mark",
          "It had already finished? It was short then.",
          "Уже закінчився? Значить, був короткий.",
        ),
        say(
          "Olena",
          "Yes. They had decided everything in ten minutes.",
          "Так. Вони все вирішили за десять хвилин.",
        ),
        say("Mark", "OK. I'll send you the notes.", "Добре. Надішлю тобі нотатки."),
      ],
      snag: "Олена сказала ~~the call already finished~~. Дзвінок закінчився **до** того, як вона підключилася, тому **Past Perfect**: **the call had already finished.** Інакше незрозуміло, що було раніше.",
    },
    rule: "Past Perfect = **had + третя форма** — «минуле в минулому»: подія, що сталася **до** іншої минулої події.",
    trap: "Українська передає послідовність словами «вже», «до того». Англійська — ще й часом: **When I arrived, they had left** (пішли до мого приходу) ≠ **When I arrived, they left** (пішли, коли я прийшов).",
    summary: {
      points: [
        "I had (I'd) seen it before.",
        "When I arrived, the meeting had started.",
        "by the time, already, before, never … before — часті сигнали.",
        "Якщо порядок ясний із before / after, можна Past Simple: I left after he called.",
      ],
      bridge: "Далі — звички в минулому: **We used to deploy manually.**",
    },
    selfCheck: [
      {
        q: "Різниця: When I came, they left / had left.",
        a: "Left — пішли, коли я прийшов; had left — пішли до мого приходу.",
      },
      {
        q: "Як сказати «Я ніколи раніше не бачив такої помилки»?",
        a: "**I had never seen such an error before.**",
      },
      { q: "Утвори Past Perfect від write для she.", a: "**she had written**" },
      {
        q: "Як сказати «Коли ми помітили, сервер уже впав»?",
        a: "**When we noticed, the server had already crashed.**",
      },
    ],
    drills: drills(
      "b1-03",
      "had + третя форма — подія до іншої минулої події.",
      [
        "Коли я підключився, дзвінок уже закінчився.",
        "When I joined, the call had already finished",
        "When I joined the call had already finished",
      ],
      [
        "Вони все вирішили до мого приходу.",
        "They had decided everything before I came",
        "They had decided everything before I arrived",
      ],
      [
        "Я ніколи раніше не бачив такої помилки.",
        "I had never seen such an error before",
        "I'd never seen such an error before",
      ],
      [
        "Коли ми помітили, сервер уже впав.",
        "When we noticed, the server had already crashed",
        "When we noticed the server had already crashed",
      ],
      ["Вона вже пішла.", "She had already left", "She'd already left"],
    ),
  },
  "b1-04": {
    goals: [
      "розповідати про колишні звички: **We used to deploy manually.**;",
      "розрізняти **used to do**, **be used to doing**, **get used to doing**;",
      "порівняти, як було і як стало.",
    ],
    dialogue: {
      title: "The old days",
      setting: "Олена й Том згадують, як працювали раніше. Олена плутає used to і be used to.",
      lines: [
        say(
          "Tom",
          "We used to deploy manually every Friday night.",
          "Раніше ми деплоїли вручну щоп'ятниці вночі.",
        ),
        say(
          "Olena",
          "I remember! Now I used to automatic deploys.",
          "Пам'ятаю! А тепер я звикла до автоматичних деплоїв.",
        ),
        say(
          "Tom",
          "You're used to them? Me too. It took a while to get used to it.",
          "Звикла? Я теж. Щоб звикнути, знадобився час.",
        ),
        say(
          "Olena",
          "True. I didn't use to trust the pipeline.",
          "Правда. Раніше я не довіряла пайплайну.",
        ),
        say(
          "Tom",
          "And now you can't imagine working without it.",
          "А тепер не уявляєш роботи без нього.",
        ),
      ],
      snag: "Олена сказала ~~Now I used to automatic deploys~~. «Звикла» — це **be used to** + іменник / -ing: **I'm used to automatic deploys.** А **used to do** — «колись робила, тепер ні».",
    },
    rule: "**used to + дієслово** — колишня звичка (зараз ні). **be used to + -ing / іменник** — звиклий. **get used to + -ing** — звикати.",
    trap: "Українське «звик» і «раніше робив» — різні слова, а англійською обидва з used. Перевіряй: є **be / get** перед used? Тоді це «звиклий», і далі **-ing**: I'm used to work**ing** late.",
    summary: {
      points: [
        "I used to work in an office. (раніше)",
        "I didn't use to… / Did you use to…? — без -d.",
        "I'm used to working remotely. (звик)",
        "I'm getting used to the new IDE. (звикаю)",
      ],
      bridge: "Далі — дія, що триває досі: **I've been working on it.**",
    },
    selfCheck: [
      { q: "Виправ: I'm used to work late.", a: "**I'm used to working late.**" },
      { q: "Як сказати «Раніше я жив у Києві»?", a: "**I used to live in Kyiv.**" },
      { q: "Чому Did you use to…, а не used to?", a: "Після did — початкова форма: **use**." },
      {
        q: "Як сказати «Я звикаю до нового редактора»?",
        a: "**I'm getting used to the new editor.**",
      },
    ],
    drills: drills(
      "b1-04",
      "used to do — раніше; be used to doing — звик; get used to — звикати.",
      ["Раніше ми деплоїли вручну.", "We used to deploy manually"],
      ["Я звик працювати допізна.", "I'm used to working late", "I am used to working late"],
      [
        "Я звикаю до нового редактора.",
        "I'm getting used to the new editor",
        "I am getting used to the new editor",
      ],
      [
        "Раніше я не довіряв пайплайну.",
        "I didn't use to trust the pipeline",
        "I did not use to trust the pipeline",
      ],
      ["Ти раніше працював в офісі?", "Did you use to work in an office"],
    ),
  },
  "b1-05": {
    goals: [
      "казати, як довго триває процес: **I've been working on it since Monday.**;",
      "будувати Present Perfect Continuous;",
      "пояснювати видимі наслідки: **You look tired — have you been coding all night?**",
    ],
    dialogue: {
      title: "Still on it",
      setting: "Марк питає, скільки Олена вже бореться з багом. Вона вживає теперішній час.",
      lines: [
        say(
          "Mark",
          "How long have you been working on this bug?",
          "Скільки ти вже працюєш над цим багом?",
        ),
        say("Olena", "I'm working on it since Monday.", "З понеділка."),
        say(
          "Mark",
          "You've been working on it since Monday? That's three days!",
          "З понеділка? Це ж три дні!",
        ),
        say("Olena", "I know. I've been reading logs all morning.", "Знаю. Усе ранок читала логи."),
        say("Mark", "Let's pair on it after lunch.", "Попрацюймо над ним у парі після обіду."),
      ],
      snag: "Олена сказала ~~I'm working on it since Monday~~. Процес, що почався в минулому й **досі триває**, з **since / for** — **Present Perfect Continuous**: **I've been working on it since Monday.**",
    },
    rule: "Present Perfect Continuous = **have / has been + -ing** — процес почався в минулому й триває досі (або щойно скінчився й видно наслідки).",
    trap: "Українське «працюю над цим з понеділка» — теперішній час. Англійською ~~I work / I'm working since Monday~~ — помилка: з since / for — **have been working**.",
    summary: {
      points: [
        "I've been waiting for an hour.",
        "How long have you been learning English?",
        "Видимі наслідки: Your eyes are red — have you been crying?",
        "Дієслова стану — Present Perfect Simple: I've known him for years.",
      ],
      bridge: "Далі — коли **I've fixed**, а коли **I've been fixing**.",
    },
    selfCheck: [
      { q: "Як запитати «Скільки ти вже чекаєш?»", a: "**How long have you been waiting?**" },
      {
        q: "Виправ: I'm learning English for two years.",
        a: "**I've been learning English for two years.**",
      },
      { q: "Чому I've known him, а не I've been knowing?", a: "Know — дієслово стану." },
      {
        q: "Як сказати «Ти виглядаєш утомленим — ти всю ніч кодив?»",
        a: "**You look tired — have you been coding all night?**",
      },
    ],
    drills: drills(
      "b1-05",
      "have / has been + -ing — процес триває досі.",
      [
        "Я працюю над цим з понеділка.",
        "I've been working on it since Monday",
        "I have been working on it since Monday",
      ],
      ["Скільки ти вже чекаєш?", "How long have you been waiting"],
      [
        "Вона вивчає англійську два роки.",
        "She has been learning English for two years",
        "She's been learning English for two years",
      ],
      [
        "Я весь ранок читав логи.",
        "I've been reading logs all morning",
        "I have been reading logs all morning",
        "I've been reading the logs all morning",
      ],
      [
        "Ми тестуємо це тиждень.",
        "We've been testing it for a week",
        "We have been testing it for a week",
      ],
    ),
  },
  "b1-06": {
    goals: [
      "розрізняти результат (**I've fixed three bugs**) і процес (**I've been fixing bugs all day**);",
      "обирати час для звіту на стендапі;",
      "казати «скільки зроблено» і «скільки часу витрачено».",
    ],
    dialogue: {
      title: "Standup",
      setting:
        "На стендапі Олена звітує про вчорашній день. Кількість результатів вона описує як процес.",
      lines: [
        say("Mark", "What have you done since yesterday?", "Що ти зробила з учорашнього дня?"),
        say("Olena", "I've been fixing four bugs.", "Я виправила чотири баги."),
        say("Mark", "You've fixed four? Nice.", "Виправила чотири? Клас."),
        say(
          "Olena",
          "Yes, and I've been reviewing Tom's PR all morning. It's huge.",
          "Так, і весь ранок переглядаю PR Тома. Він величезний.",
        ),
        say("Mark", "Have you finished the review?", "Закінчила рев'ю?"),
        say("Olena", "Not yet — I've read about half.", "Ще ні — прочитала приблизно половину."),
      ],
      snag: "Олена сказала ~~I've been fixing four bugs~~. Коли є **кількість** чи завершений результат — **Present Perfect Simple**: **I've fixed four bugs.** Continuous — про процес і тривалість: I've been reviewing all morning.",
    },
    rule: "Скільки **зроблено** (результат, кількість) — **have done**. Скільки **часу** (процес) — **have been doing**.",
    trap: "Українське «я виправляв / виправив» підказує вид, але в англійській сигнал інший: є число чи «закінчив» — Simple; є «весь ранок», «скільки часу» — Continuous.",
    summary: {
      points: [
        "I've written three emails. — результат.",
        "I've been writing emails all morning. — процес.",
        "How many…? — Simple; How long…? — зазвичай Continuous.",
        "Незавершене: I've been reading the book (ще читаю); завершене: I've read the book.",
      ],
      bridge: "Далі — огляд майбутніх форм.",
    },
    selfCheck: [
      {
        q: "Simple чи Continuous: I ___ (call) five clients today.",
        a: "**have called** — кількість.",
      },
      {
        q: "Simple чи Continuous: She ___ (work) here all day.",
        a: "**has been working** — процес.",
      },
      {
        q: "Різниця: I've read the book / I've been reading the book?",
        a: "Перше — дочитав; друге — читаю, ще не закінчив.",
      },
      { q: "How many чи how long + Continuous?", a: "**How long** — тривалість процесу." },
    ],
    drills: drills(
      "b1-06",
      "Результат і кількість — have done; тривалість процесу — have been doing.",
      ["Я виправив чотири баги.", "I've fixed four bugs", "I have fixed four bugs"],
      [
        "Я весь ранок переглядаю PR.",
        "I've been reviewing the PR all morning",
        "I have been reviewing the PR all morning",
      ],
      ["Скільки листів ти написав?", "How many emails have you written"],
      ["Скільки часу ти пишеш цей лист?", "How long have you been writing this email"],
      ["Я прочитав половину.", "I've read half", "I have read half", "I've read about half"],
    ),
  },
  "b1-07": {
    goals: [
      "обирати форму майбутнього: will, going to, Present Continuous, Present Simple;",
      "говорити про розклад, плани, домовленості й прогнози;",
      "розповісти про плани на квартал.",
    ],
    dialogue: {
      title: "Next quarter",
      setting: "Марк і Олена обговорюють плани. Про розклад конференції Олена каже з will.",
      lines: [
        say("Mark", "What are your plans for next quarter?", "Які плани на наступний квартал?"),
        say(
          "Olena",
          "I'm going to redesign the dashboard. We're meeting the client next Tuesday.",
          "Збираюся переробити дашборд. Із клієнтом зустрічаємося наступного вівторка.",
        ),
        say("Mark", "Great. And the design conference?", "Чудово. А дизайн-конференція?"),
        say("Olena", "It will start on May 12th.", "Вона почнеться 12 травня."),
        say(
          "Mark",
          "It starts on the 12th — OK. I think you'll love it.",
          "Починається дванадцятого — добре. Думаю, тобі сподобається.",
        ),
      ],
      snag: "Олена сказала ~~It will start on May 12th~~. Офіційний **розклад** (конференції, рейси, поїзди) — **Present Simple**: **It starts on May 12th.** Will тут не помилка, але звучить менш природно.",
    },
    rule: "**Present Simple** — розклад. **Present Continuous** — домовленість. **going to** — план чи прогноз за ознаками. **will** — рішення зараз, обіцянка, прогноз-думка.",
    trap: "Українська має одне майбутнє, і все хочеться перекласти через will. Носії рідко кажуть ~~I will meet the client tomorrow~~ про домовлену зустріч — природно **I'm meeting the client tomorrow**.",
    summary: {
      points: [
        "The flight leaves at 6. — розклад.",
        "I'm seeing the dentist on Friday. — домовленість.",
        "I'm going to learn Rust. — план.",
        "I'll help you. / It'll be fine. — рішення, думка.",
      ],
      bridge: "Далі — умови: **If you click, it opens.**",
    },
    selfCheck: [
      { q: "Форма: Our flight ___ (leave) at 7 a.m.", a: "**leaves** — розклад." },
      {
        q: "Форма: I ___ (have) lunch with Anna tomorrow — we agreed.",
        a: "**I'm having** — домовленість.",
      },
      { q: "Форма: «Важко? Я допоможу!»", a: "**I'll help!** — рішення зараз." },
      { q: "Форма: Look at those clouds! It ___ (rain).", a: "**is going to rain** — ознаки." },
    ],
    drills: drills(
      "b1-07",
      "Розклад — Present Simple; домовленість — Continuous; план — going to; рішення — will.",
      [
        "Конференція починається 12 травня.",
        "The conference starts on May 12th",
        "The conference starts on May 12",
        "The conference starts on 12 May",
      ],
      [
        "Наступного вівторка ми зустрічаємося з клієнтом.",
        "We're meeting the client next Tuesday",
        "Next Tuesday we're meeting the client",
        "We are meeting the client next Tuesday",
      ],
      [
        "Я збираюся переробити дашборд.",
        "I'm going to redesign the dashboard",
        "I am going to redesign the dashboard",
      ],
      [
        "Думаю, тобі сподобається.",
        "I think you'll love it",
        "I think you'll like it",
        "I think you will like it",
      ],
      [
        "Рейс о шостій ранку.",
        "The flight leaves at six in the morning",
        "The flight is at six in the morning",
        "The flight leaves at 6 a.m.",
      ],
    ),
  },
  "b1-08": {
    goals: [
      "описувати правила системи: **If you click, it opens.** (zero conditional);",
      "говорити про реальні майбутні умови (first conditional);",
      "вживати **unless**, **as long as**.",
    ],
    dialogue: {
      title: "How it works",
      setting: "Олена пояснює Дену логіку нової функції. В умові вона вживає will.",
      lines: [
        say(
          "Dan",
          "What happens if a user forgets the password?",
          "Що буде, якщо користувач забуде пароль?",
        ),
        say(
          "Olena",
          'If the user clicks "Forgot password", the app sends an email.',
          "Якщо натиснути «Забули пароль», застосунок надсилає лист.",
        ),
        say("Dan", "And if the email doesn't arrive?", "А якщо лист не прийде?"),
        say(
          "Olena",
          "If they will wait five minutes, they can request a new one.",
          "Якщо зачекати п'ять хвилин, можна запросити новий.",
        ),
        say(
          "Dan",
          "If they wait five minutes — OK. Unless they're blocked, right?",
          "Якщо зачекають п'ять хвилин — зрозуміло. Якщо їх не заблоковано, так?",
        ),
      ],
      snag: "Олена сказала ~~If they will wait~~. Після **if** — Present Simple навіть про майбутнє: **If they wait five minutes, they can request a new one.**",
    },
    rule: "Zero conditional (**If + Present, Present**) — завжди так, правило системи. First conditional (**If + Present, will**) — реальна майбутня ситуація. **unless** = if not.",
    trap: "Не став will після if: ~~If it will fail~~. Виняток — ввічливе прохання: **If you will wait here, I'll get Mark** (якщо ви не проти зачекати).",
    summary: {
      points: [
        "If you heat ice, it melts. If you click, it opens.",
        "If the tests pass, we'll deploy.",
        "unless = if not: We'll deploy unless the tests fail.",
        "as long as / provided (that) = за умови, що.",
      ],
      bridge: "Далі — уявні ситуації: **If I had more time…**",
    },
    selfCheck: [
      {
        q: "Zero чи first: If you press Ctrl+S, it ___ (save).",
        a: "Zero: **saves** — завжди так.",
      },
      {
        q: "Перепиши з unless: If you don't hurry, you'll be late.",
        a: "**Unless you hurry, you'll be late.**",
      },
      { q: "Виправ: If it will rain, we'll stay in.", a: "**If it rains, we'll stay in.**" },
      { q: "Що означає as long as?", a: "За умови, що: You can go as long as you finish." },
    ],
    drills: drills(
      "b1-08",
      "If + Present Simple; результат — Present (завжди) або will (майбутнє); unless = if not.",
      [
        "Якщо натиснути кнопку, відкривається форма.",
        "If you click the button, the form opens",
        "If you click the button the form opens",
      ],
      [
        "Якщо тести пройдуть, ми задеплоїмо.",
        "If the tests pass, we'll deploy",
        "If the tests pass we'll deploy",
        "If the tests pass, we will deploy",
      ],
      [
        "Ми задеплоїмо, якщо тести не впадуть.",
        "We'll deploy unless the tests fail",
        "We will deploy unless the tests fail",
        "We'll deploy if the tests don't fail",
      ],
      [
        "Можеш піти, якщо закінчиш.",
        "You can go as long as you finish",
        "You can go if you finish",
      ],
      [
        "Якщо користувач забуде пароль, застосунок надішле лист.",
        "If the user forgets the password, the app will send an email",
        "If the user forgets the password, the app sends an email",
      ],
    ),
  },
  "b1-09": {
    goals: [
      "говорити про уявні ситуації: **If I had more time, I would learn Rust.**;",
      "давати поради: **If I were you, I'd…**;",
      "розрізняти реальну й нереальну умову.",
    ],
    dialogue: {
      title: "If I had more time",
      setting: "Олена й Прія мріють за обідом. Олена ставить would в обидві частини речення.",
      lines: [
        say(
          "Priya",
          "What would you do if you didn't work in IT?",
          "Чим би ти займалася, якби не працювала в IT?",
        ),
        say(
          "Olena",
          "If I would have more time, I would paint.",
          "Якби мала більше часу, малювала б.",
        ),
        say(
          "Priya",
          "If you had more time, you'd paint? Nice!",
          "Якби мала більше часу — малювала б? Клас!",
        ),
        say(
          "Olena",
          "Yes. And if I were you, I'd start that blog you talk about.",
          "Так. А на твоєму місці я б почала той блог, про який ти говориш.",
        ),
        say("Priya", "Maybe I will — if I found the time.", "Може, і почну — якщо знайду час."),
      ],
      snag: "Олена сказала ~~If I would have~~. У нереальній умові після **if** — **Past Simple** (had), а **would** — лише в другій частині: **If I had more time, I would paint.**",
    },
    rule: "Second conditional: **If + Past Simple, would + дієслово** — уявна чи малоймовірна ситуація зараз або в майбутньому. **If I were you, I'd…** — порада.",
    trap: "Українське «якби мав… мав би» має «би» в обох частинах, тому ~~If I would have~~. Англійська ставить would **лише в результат**. І **If I were**, а не ~~If I was~~ у пораді (у розмові was трапляється).",
    summary: {
      points: [
        "If I won the lottery, I'd travel.",
        "If I were you, I'd ask for a raise.",
        "would ('d) + дієслово: I'd say, she'd know.",
        "Реальне: If I have time, I'll call. Уявне: If I had time, I'd call.",
      ],
      bridge: "Далі — припущення: **It might be a cache issue.**",
    },
    selfCheck: [
      { q: "Виправ: If I would know, I would tell you.", a: "**If I knew, I would tell you.**" },
      { q: "Як порадити «На твоєму місці я б почекав»?", a: "**If I were you, I'd wait.**" },
      { q: "Реальне чи уявне: If I have time, I'll help.", a: "Реальне (first conditional)." },
      {
        q: "Як сказати «Якби в нас був більший бюджет, ми б найняли ще одного розробника»?",
        a: "**If we had a bigger budget, we'd hire another developer.**",
      },
    ],
    drills: drills(
      "b1-09",
      "If + Past Simple, would + дієслово; If I were you, I'd…",
      [
        "Якби в мене було більше часу, я б вивчив Rust.",
        "If I had more time, I would learn Rust",
        "If I had more time, I'd learn Rust",
        "If I had more time I'd learn Rust",
      ],
      [
        "На твоєму місці я б почекав.",
        "If I were you, I'd wait",
        "If I were you, I would wait",
        "If I were you I'd wait",
      ],
      [
        "Якби я знав, я б сказав тобі.",
        "If I knew, I would tell you",
        "If I knew, I'd tell you",
        "If I knew I'd tell you",
      ],
      [
        "Що б ти робив, якби не працював в IT?",
        "What would you do if you didn't work in IT",
        "What would you do if you did not work in IT",
      ],
      [
        "Якби в нас був більший бюджет, ми б найняли ще одного розробника.",
        "If we had a bigger budget, we'd hire another developer",
        "If we had a bigger budget, we would hire another developer",
      ],
    ),
  },
  "b1-10": {
    goals: [
      "висловлювати припущення: **It might be a cache issue. It must be the config.**;",
      "розрізняти ступінь упевненості: must, might / may / could, can't;",
      "обережно говорити про причину бага.",
    ],
    dialogue: {
      title: "What's causing it?",
      setting:
        "Команда шукає причину повільної сторінки. Для впевненого заперечення Олена бере mustn't.",
      lines: [
        say(
          "Tom",
          "The page is slow again. What's causing it?",
          "Сторінка знову повільна. Що це спричиняє?",
        ),
        say(
          "Olena",
          "It might be the cache. Or it could be the new images.",
          "Може, кеш. Або нові зображення.",
        ),
        say(
          "Tom",
          "It mustn't be the images — we compressed them yesterday.",
          "Це точно не зображення — ми вчора їх стиснули.",
        ),
        say(
          "Olena",
          "Right, it can't be the images then. It must be the database.",
          "Так, тоді це не можуть бути зображення. Мабуть, база.",
        ),
        say("Tom", "Let's check the query times.", "Перевірмо час запитів."),
      ],
      snag: "Цього разу помилився Том: ~~It mustn't be the images~~. Для впевненого «точно ні» англійською — **can't**: **It can't be the images.** **Mustn't** означає заборону, а не припущення.",
    },
    rule: "Упевненість: **must** (майже точно так) → **might / may / could** (можливо) → **can't** (точно ні). Для заперечення-припущення — **can't**, не mustn't.",
    trap: "Українське «мабуть» / «не може бути» підштовхує до ~~maybe it is~~ чи ~~mustn't~~. У технічних розмовах природніше **It might be…** і **It can't be…**",
    summary: {
      points: [
        "It must be the config. — 90%.",
        "It might / may / could be the cache. — 50%.",
        "It can't be the images. — майже 0%.",
        "Про минуле — must have / can't have done (рівень B2).",
      ],
      bridge: "Далі — змога в минулому: **I was able to reproduce it.**",
    },
    selfCheck: [
      { q: "Яке слово для «точно ні»: mustn't чи can't?", a: "**can't**: It can't be true." },
      { q: "Як сказати «Можливо, це кеш»?", a: "**It might / may / could be the cache.**" },
      {
        q: "Must чи might: He's not answering. He ___ be asleep — it's 3 a.m.",
        a: "**must** — майже впевнені.",
      },
      {
        q: "Чим maybe відрізняється від may?",
        a: "Maybe — прислівник (можливо), may — модальне: It may be…",
      },
    ],
    drills: drills(
      "b1-10",
      "must — майже точно, might / may / could — можливо, can't — точно ні.",
      ["Можливо, це кеш.", "It might be the cache", "It may be the cache", "It could be the cache"],
      ["Це точно не зображення.", "It can't be the images", "It cannot be the images"],
      ["Мабуть, це база даних.", "It must be the database"],
      ["Він, мабуть, спить.", "He must be asleep", "He must be sleeping"],
      [
        "Це може бути нова бібліотека.",
        "It could be the new library",
        "It might be the new library",
        "It may be the new library",
      ],
    ),
  },
  "b1-11": {
    goals: [
      "говорити про вміння й змогу в різних часах: can, could, be able to;",
      "розповідати про конкретну вдалу спробу: **I was able to reproduce it.**;",
      "вживати **manage to** для складних успіхів.",
    ],
    dialogue: {
      title: "Finally reproduced",
      setting:
        "Олена розповідає, що нарешті відтворила баг. Для одноразового успіху вона вживає could.",
      lines: [
        say("Mark", "Any news about the payment bug?", "Є новини щодо бага з оплатою?"),
        say(
          "Olena",
          "Yes! Yesterday I could reproduce it.",
          "Так! Учора мені вдалося його відтворити.",
        ),
        say("Mark", "You were able to reproduce it? Finally!", "Вдалося відтворити? Нарешті!"),
        say(
          "Olena",
          "Yes, I managed to get the exact steps. I'll be able to fix it today.",
          "Так, вдалося отримати точні кроки. Сьогодні зможу виправити.",
        ),
        say("Mark", "Great work.", "Чудова робота."),
      ],
      snag: "Олена сказала ~~Yesterday I could reproduce it~~. **Could** у ствердженні — це загальне вміння в минулому (I could swim at five). Для **конкретного** вдалого випадку — **was able to** або **managed to**: **I was able to reproduce it.**",
    },
    rule: "**can / could** — вміння й загальна змога. Для **конкретного успіху** в минулому — **was able to / managed to**. У майбутньому й Perfect — **will be able to, have been able to**.",
    trap: "Українське «зміг» = could? Не завжди. «Учора я зміг відтворити баг» — **I was able to / managed to**. Але заперечення можна з could: **I couldn't reproduce it.**",
    summary: {
      points: [
        "I could read at four. — загальне вміння в минулому.",
        "I was able to / managed to fix it. — конкретний успіх.",
        "I couldn't fix it. — заперечення: could ок.",
        "I'll be able to come. I've never been able to…",
      ],
      bridge: "Далі — процес у майбутньому: **I'll be working on it tomorrow.**",
    },
    selfCheck: [
      {
        q: "Could чи was able to: After hours of searching, I ___ find the bug.",
        a: "**was able to** (або managed to) — конкретний успіх.",
      },
      { q: "Як сказати «Я зможу прийти завтра»?", a: "**I'll be able to come tomorrow.**" },
      { q: "Чи можна I couldn't find it?", a: "Так, у запереченні could підходить." },
      { q: "Що підкреслює manage to?", a: "Що це було складно, але вдалося." },
    ],
    drills: drills(
      "b1-11",
      "Конкретний успіх у минулому — was able to / managed to; майбутнє — will be able to.",
      [
        "Учора мені вдалося відтворити баг.",
        "Yesterday I was able to reproduce the bug",
        "I was able to reproduce the bug yesterday",
        "I managed to reproduce the bug yesterday",
      ],
      [
        "Я не зміг знайти файл.",
        "I couldn't find the file",
        "I wasn't able to find the file",
        "I could not find the file",
      ],
      [
        "Сьогодні я зможу це виправити.",
        "I'll be able to fix it today",
        "I will be able to fix it today",
      ],
      ["У п'ять років я вмів читати.", "I could read when I was five", "I could read at five"],
      [
        "Нам вдалося вкластися в дедлайн.",
        "We managed to meet the deadline",
        "We were able to meet the deadline",
      ],
    ),
  },
  "b1-12": {
    goals: [
      "говорити про процес у майбутньому: **I'll be working on it tomorrow at ten.**;",
      "ввічливо питати про плани: **Will you be using the room?**;",
      "домовлятися про час з урахуванням зайнятості.",
    ],
    dialogue: {
      title: "Tomorrow at ten",
      setting: "Марк хоче поставити дзвінок. Олена описує, що робитиме завтра, простим майбутнім.",
      lines: [
        say("Mark", "Can we have a call tomorrow at ten?", "Можемо завтра о десятій зідзвонитися?"),
        say(
          "Olena",
          "Sorry, at ten I will interview a candidate.",
          "Вибач, о десятій я проводжу співбесіду.",
        ),
        say(
          "Mark",
          "You'll be interviewing someone at ten? OK, what about eleven?",
          "О десятій у тебе співбесіда? Добре, а об одинадцятій?",
        ),
        say(
          "Olena",
          "Eleven works. Will you be using the big room?",
          "Одинадцята підходить. Ти будеш у великій переговорній?",
        ),
        say("Mark", "Yes, I'll be there all morning.", "Так, я буду там увесь ранок."),
      ],
      snag: "Олена сказала ~~at ten I will interview~~. Дія **в процесі** в конкретний майбутній момент — **Future Continuous**: **At ten I'll be interviewing a candidate.**",
    },
    rule: "Future Continuous = **will be + -ing** — процес у певний момент майбутнього. Також ввічливе запитання про плани: **Will you be using…?**",
    trap: "Українське «завтра о десятій я буду проводити» майже дослівно перекладається як **I'll be interviewing**. Помилка в іншому — узяти просте will і втратити відтінок процесу.",
    summary: {
      points: [
        "This time tomorrow I'll be flying to Lisbon.",
        "Don't call at 9 — I'll be driving.",
        "Will you be joining us? — ввічливо.",
        "Дієслова стану — без -ing: I'll know tomorrow.",
      ],
      bridge: "Далі — пасив: **The data is stored in the EU.**",
    },
    selfCheck: [
      {
        q: "Як сказати «Завтра цієї пори я летітиму до Лондона»?",
        a: "**This time tomorrow I'll be flying to London.**",
      },
      {
        q: "Чому Will you be using the car? ввічливіше за Will you use…?",
        a: "Питає про плани, а не про намір чи прохання.",
      },
      {
        q: "Як сказати «Не дзвони о дев'ятій — я буду за кермом»?",
        a: "**Don't call at nine — I'll be driving.**",
      },
      { q: "Утвори Future Continuous від work для we.", a: "**we'll be working**" },
    ],
    drills: drills(
      "b1-12",
      "will be + -ing — процес у момент майбутнього.",
      [
        "О десятій я проводитиму співбесіду.",
        "At ten I'll be interviewing a candidate",
        "I'll be interviewing a candidate at ten",
        "At ten I will be interviewing a candidate",
      ],
      [
        "Завтра цієї пори я летітиму до Лондона.",
        "This time tomorrow I'll be flying to London",
        "This time tomorrow I will be flying to London",
      ],
      [
        "Ти будеш користуватися великою переговорною?",
        "Will you be using the big room",
        "Will you be using the big meeting room",
      ],
      [
        "Не дзвони о дев'ятій — я буду за кермом.",
        "Don't call at nine, I'll be driving",
        "Don't call at nine — I'll be driving",
        "Don't call at 9, I'll be driving",
      ],
      [
        "Увесь ранок я працюватиму над звітом.",
        "I'll be working on the report all morning",
        "I will be working on the report all morning",
      ],
    ),
  },
  "b1-13": {
    addTheory: [
      tip(
        "Не все «робиться» — пасив. Про розклад кажуть активом: **The office opens at nine**, the store closes at eight (не ~~is opened~~: це звучить так, ніби хтось щоранку відмикає двері). І ~~What was happened?~~ — помилка: happen не буває в пасиві, правильно **What happened?**",
      ),
    ],
    goals: [
      "описувати процеси й системи пасивом: **The data is stored in the EU.**;",
      "будувати Present і Past Simple Passive;",
      "вказувати виконавця через **by**, коли він важливий.",
    ],
    dialogue: {
      title: "Where is the data?",
      setting: "Клієнтка Сара питає Олену про безпеку даних. Олена пропускає to be в пасиві.",
      lines: [
        say("Sara", "Where is our data stored?", "Де зберігаються наші дані?"),
        say("Olena", "All data stored in Frankfurt.", "Усі дані зберігаються у Франкфурті."),
        say(
          "Sara",
          "It's stored in Frankfurt? Good. Is it encrypted?",
          "Зберігаються у Франкфурті? Добре. Вони шифруються?",
        ),
        say(
          "Olena",
          "Yes, it is encrypted at rest. The system was audited last year.",
          "Так, шифруються під час зберігання. Минулого року систему перевіряли.",
        ),
        say("Sara", "By an external company?", "Зовнішня компанія?"),
        say(
          "Olena",
          "Yes, it was audited by a security firm from Berlin.",
          "Так, перевірку провела безпекова фірма з Берліна.",
        ),
      ],
      snag: "Олена сказала ~~All data stored~~ без to be. Пасив має дві частини: **to be + третя форма**: **All data is stored in Frankfurt.** Без is речення звучить як обірваний заголовок.",
    },
    rule: "Пасив = **to be + третя форма**: is stored, was audited. Його вживають, коли важлива дія, а не виконавець. Виконавець — через **by**.",
    trap: "Українське «зберігаються», «перевіряли» (без підмета) — природний пасив, і англійською теж: **is stored**, **was checked**. Не губи **to be** і не став активну форму без підмета: ~~stores in Frankfurt~~.",
    summary: {
      points: [
        "Present: The data is stored. Users are notified.",
        "Past: The system was audited. The files were deleted.",
        "Запитання: Is it encrypted? When was it built?",
        "by + виконавець: was written by Tom.",
      ],
      bridge: "Далі — пасив в інших часах: **It has been fixed.**",
    },
    selfCheck: [
      { q: "Перетвори: They store data in the EU.", a: "**Data is stored in the EU.**" },
      { q: "Як запитати «Коли це збудували?»", a: "**When was it built?**" },
      {
        q: "Що пропущено: The files deleted yesterday.",
        a: "to be: **The files were deleted yesterday.**",
      },
      {
        q: "Коли вказувати by?",
        a: "Коли виконавець важливий чи новий: written **by** a famous author.",
      },
    ],
    drills: drills(
      "b1-13",
      "to be + третя форма; виконавець — через by.",
      [
        "Дані зберігаються у Франкфурті.",
        "The data is stored in Frankfurt",
        "Data is stored in Frankfurt",
      ],
      [
        "Систему перевіряли минулого року.",
        "The system was audited last year",
        "The system was checked last year",
      ],
      ["Користувачів сповіщають електронною поштою.", "Users are notified by email"],
      ["Цей код написав Том.", "This code was written by Tom"],
      ["Коли це збудували?", "When was it built"],
    ),
  },
  "b1-14": {
    goals: [
      "вживати пасив у Present Perfect, Continuous і з модальними;",
      "писати статусні оновлення: **The bug has been fixed.**;",
      "формулювати вимоги: **The form must be validated.**",
    ],
    dialogue: {
      title: "Status update",
      setting: "Олена пише клієнтові статус. Модальний пасив вона будує без be.",
      lines: [
        say("Mark", "What's the status of the payment bug?", "Який статус бага з оплатою?"),
        say(
          "Olena",
          "It has been fixed. The fix is being tested now.",
          "Його виправлено. Фікс зараз тестують.",
        ),
        say("Mark", "Great. When can it deployed?", "Чудово. Коли його можна задеплоїти?"),
        say(
          "Olena",
          "When can it be deployed? Tomorrow, if the tests pass.",
          "Коли можна задеплоїти? Завтра, якщо тести пройдуть.",
        ),
        say(
          "Mark",
          "And the client should be informed today.",
          "А клієнта треба поінформувати сьогодні.",
        ),
      ],
      snag: "Цього разу помилився Марк: ~~When can it deployed?~~ Після модального дієслова пасив — **be + третя форма**: **When can it be deployed?** The client **should be informed**.",
    },
    rule: "Пасив у будь-якому часі — **to be** у потрібній формі + третя форма: has **been** fixed, is **being** tested, will **be** sent, must **be** checked.",
    trap: "Найчастіше губиться маленьке **be / been / being**: ~~has fixed~~ (активний), ~~can deployed~~. Перевіряй: чи є форма to be перед третьою формою?",
    summary: {
      points: [
        "Perfect: has been fixed. Continuous: is being tested.",
        "Future: will be released. Модальні: must / can / should be done.",
        "Статусні фрази: has been deployed, is being reviewed.",
        "Формально в документації: Passwords must be changed every 90 days.",
      ],
      bridge: "Далі — непряма мова: **She said it was ready.**",
    },
    selfCheck: [
      { q: "Як сказати «Баг виправлено»?", a: "**The bug has been fixed.**" },
      { q: "Як сказати «Фікс зараз тестують»?", a: "**The fix is being tested.**" },
      { q: "Виправ: The form must validated.", a: "**The form must be validated.**" },
      {
        q: "Майбутній пасив: «Звіт надішлють завтра».",
        a: "**The report will be sent tomorrow.**",
      },
    ],
    drills: drills(
      "b1-14",
      "be / been / being + третя форма в потрібному часі.",
      ["Баг виправлено.", "The bug has been fixed"],
      ["Фікс зараз тестують.", "The fix is being tested", "The fix is being tested now"],
      ["Коли це можна задеплоїти?", "When can it be deployed"],
      [
        "Клієнта треба поінформувати сьогодні.",
        "The client should be informed today",
        "The client must be informed today",
      ],
      ["Звіт надішлють завтра.", "The report will be sent tomorrow"],
    ),
  },
  "b1-15": {
    goals: [
      "переказувати чужі слова: **She said (that) it was ready.**;",
      "зсувати часи в непрямій мові;",
      "змінювати слова часу й місця: tomorrow → the next day.",
    ],
    dialogue: {
      title: "What did the client say?",
      setting: "Марк питає, що сказав клієнт. Олена переказує без зсуву часу.",
      lines: [
        say("Mark", "What did the client say about the design?", "Що клієнт сказав про дизайн?"),
        say(
          "Olena",
          "She said she likes it, but the logo is too small.",
          "Сказала, що їй подобається, але логотип замалий.",
        ),
        say(
          "Mark",
          "She said she liked it and the logo was too small. OK.",
          "Сказала, що подобається, а логотип замалий. Зрозуміло.",
        ),
        say(
          "Olena",
          "She also told me they would send feedback the next day.",
          "А ще сказала, що надішлють відгук наступного дня.",
        ),
        say("Mark", "Good. Let me know when it comes.", "Добре. Повідом, коли прийде."),
      ],
      snag: "Олена сказала ~~She said she likes it~~. Після **said** у минулому час зазвичай «зсувається» на крок назад: likes → **liked**, is → **was**: **She said she liked it.** (Якщо твердження досі правдиве, у розмові теперішній допустимий, але зсув — безпечне правило.)",
    },
    rule: "Після said / told у минулому час зсувається назад: **is → was**, **will → would**, **did → had done**. **say** + що сказано, **tell** + кому.",
    trap: "Українська не зсуває час («сказала, що їй подобається»). Англійська зазвичай зсуває. І не плутай: ~~She said me~~ → **She told me** / **She said to me**.",
    summary: {
      points: [
        '"I\'m busy" → He said he was busy.',
        '"We\'ll call" → They said they would call.',
        '"I sent it" → She said she had sent it.',
        "today → that day, tomorrow → the next day, here → there.",
      ],
      bridge: "Далі — непрямі запитання й прохання: **He asked if we could…**",
    },
    selfCheck: [
      { q: 'Перекажи: "I\'m working on it," Tom said.', a: "**Tom said he was working on it.**" },
      { q: "Say чи tell: She ___ me the news.", a: "**told**" },
      { q: "Що стає з will у непрямій мові?", a: "**would**" },
      {
        q: 'Перекажи: "We\'ll send it tomorrow."',
        a: "**They said they would send it the next day.**",
      },
    ],
    drills: drills(
      "b1-15",
      "Після said / told — зсув часу: is → was, will → would.",
      ["Вона сказала, що їй подобається.", "She said she liked it", "She said that she liked it"],
      ["Він сказав, що зайнятий.", "He said he was busy", "He said that he was busy"],
      [
        "Вони сказали, що надішлють завтра.",
        "They said they would send it the next day",
        "They said they would send it tomorrow",
        "They said that they would send it the next day",
      ],
      [
        "Вона сказала мені, що вже надіслала.",
        "She told me she had already sent it",
        "She told me that she had already sent it",
      ],
      [
        "Том сказав, що працює над цим.",
        "Tom said he was working on it",
        "Tom said that he was working on it",
      ],
    ),
  },
  "b1-16": {
    addTheory: [
      warn(
        "Переказуючи заборону, **not** ставимо перед **to**: «Не запізнюйся», — сказала вона → **She asked me not to be late** / **She told me not to be late**. Не ~~She asked me don't be late~~.",
      ),
    ],
    goals: [
      "переказувати запитання: **He asked if we could start earlier.**;",
      "ставити прямий порядок слів у непрямому запитанні;",
      "ввічливо питати: **Could you tell me where…?**",
    ],
    dialogue: {
      title: "Polite questions",
      setting:
        "Олена переказує Марку запитання клієнта. У непрямому запитанні вона лишає зворотний порядок.",
      lines: [
        say("Mark", "What did the client ask?", "Що питав клієнт?"),
        say(
          "Olena",
          "He asked when will the app be ready.",
          "Питав, коли буде готовий застосунок.",
        ),
        say(
          "Mark",
          "He asked when the app would be ready? What did you say?",
          "Питав, коли застосунок буде готовий? І що ти відповіла?",
        ),
        say(
          "Olena",
          "In May. He also asked if we could add a dark mode.",
          "У травні. Ще питав, чи можемо додати темну тему.",
        ),
        say(
          "Mark",
          "Could you tell me what you promised exactly?",
          "Можеш сказати, що саме ти пообіцяла?",
        ),
      ],
      snag: "Олена сказала ~~He asked when will the app be ready~~. У непрямому запитанні порядок слів — **як у ствердженні**, без помічника на початку: **He asked when the app would be ready.**",
    },
    rule: "Непряме запитання — **прямий порядок слів** (хто + дієслово): asked **when it would be** ready. Загальне запитання — через **if / whether**.",
    trap: "Українська не змінює порядок у непрямих запитаннях, і англійська теж **не повинна**: ~~Could you tell me where is the room?~~ → **Could you tell me where the room is?**",
    summary: {
      points: [
        '"Where do you work?" → She asked where I worked.',
        '"Are you ready?" → He asked if / whether I was ready.',
        "Прохання: told / asked me to + дієслово: He asked me to wait.",
        "Ввічливо: Do you know if…? Could you tell me what…?",
      ],
      bridge: "Далі — означальні й неозначальні речення з комою: **The API, which is public…**",
    },
    selfCheck: [
      {
        q: "Виправ: Can you tell me where is the office?",
        a: "**Can you tell me where the office is?**",
      },
      { q: 'Перекажи: "Do you use React?" she asked.', a: "**She asked if I used React.**" },
      { q: 'Перекажи прохання: "Please wait," he said.', a: "**He asked me to wait.**" },
      { q: "If чи that у непрямому загальному запитанні?", a: "**if / whether**" },
    ],
    drills: drills(
      "b1-16",
      "Непряме запитання — прямий порядок слів; загальне — через if.",
      ["Він питав, коли застосунок буде готовий.", "He asked when the app would be ready"],
      [
        "Вона спитала, чи ми можемо додати темну тему.",
        "She asked if we could add a dark mode",
        "She asked whether we could add a dark mode",
        "She asked if we could add dark mode",
      ],
      [
        "Підкажіть, будь ласка, де переговорна?",
        "Could you tell me where the meeting room is",
        "Can you tell me where the meeting room is",
      ],
      ["Він попросив мене почекати.", "He asked me to wait"],
      [
        "Ти не знаєш, чи Марк в офісі?",
        "Do you know if Mark is in the office",
        "Do you know whether Mark is in the office",
      ],
    ),
  },
  "b1-17": {
    goals: [
      "додавати інформацію через **which / who** з комами;",
      "розрізняти означальні (без ком) і неозначальні (з комами) речення;",
      "не вживати **that** після коми.",
    ],
    dialogue: {
      title: "Writing the docs",
      setting: "Олена й Том пишуть документацію API. Після коми Олена вживає that.",
      lines: [
        say("Tom", "How should we describe the endpoint?", "Як описати ендпоінт?"),
        say(
          "Olena",
          "The orders API, that is public, returns JSON.",
          "API замовлень, яке публічне, повертає JSON.",
        ),
        say(
          "Tom",
          '"The orders API, which is public" — after a comma we use which.',
          "«API замовлень, яке публічне» — після коми вживаємо which.",
        ),
        say(
          "Olena",
          "Right. And: Users who exceed the limit get an error.",
          "Так. І ще: користувачі, які перевищують ліміт, отримують помилку.",
        ),
        say("Tom", "Perfect — no commas there.", "Ідеально — там без ком."),
      ],
      snag: "Олена написала ~~The orders API, that is public, …~~. У неозначальному реченні (з комами, додаткова інформація) — лише **which** чи **who**, **that** неможливе: **The orders API, which is public, returns JSON.**",
    },
    rule: "Означальне речення (без ком) **визначає**, про кого йдеться: users **who** exceed the limit. Неозначальне (з комами) **додає** інформацію: Kyiv, **which** is the capital, … Після коми — не that.",
    trap: "В українській кома перед «який» ставиться завжди. В англійській кома **змінює зміст**: My colleague who lives in Lviv (один із колег) ≠ My colleague, who lives in Lviv (єдиний колега, і він у Львові).",
    summary: {
      points: [
        "The tool that / which we use — без ком, визначає.",
        "React, which was created by Meta, … — з комами, додає.",
        "Після коми — which / who, не that.",
        "which може стосуватися всього речення: The build failed, which delayed the release.",
      ],
      bridge: "Далі — розділові запитання: **It works, doesn't it?**",
    },
    selfCheck: [
      {
        q: "Виправ: Python, that is easy, is popular.",
        a: "**Python, which is easy, is popular.**",
      },
      {
        q: "Різниця: The developers who were tired left / The developers, who were tired, left.",
        a: "Перше — пішли лише втомлені; друге — пішли всі, і всі були втомлені.",
      },
      {
        q: "Що означає which тут: The test failed, which surprised everyone.",
        a: "Which стосується всього речення: те, що тест упав.",
      },
      {
        q: "Чи можна пропустити which у неозначальному реченні?",
        a: "Ні, лише в означальному з об'єктом: the tool we use.",
      },
    ],
    drills: drills(
      "b1-17",
      "Без ком — визначає (who / which / that); з комами — додає (who / which).",
      [
        "API замовлень, яке публічне, повертає JSON.",
        "The orders API, which is public, returns JSON",
      ],
      [
        "Користувачі, які перевищують ліміт, отримують помилку.",
        "Users who exceed the limit get an error",
        "Users that exceed the limit get an error",
      ],
      ["Марк, який живе в Бостоні, — наш тімлід.", "Mark, who lives in Boston, is our team lead"],
      ["Збірка впала, що затримало реліз.", "The build failed, which delayed the release"],
      [
        "Інструмент, яким ми користуємося, безкоштовний.",
        "The tool we use is free",
        "The tool that we use is free",
        "The tool which we use is free",
      ],
    ),
  },
  "b1-18": {
    goals: [
      "уточнювати й шукати згоди: **It works, doesn't it?**;",
      "погоджуватися коротко: **So do I. Neither do I.**;",
      "підтримувати розмову природно.",
    ],
    dialogue: {
      title: "Small talk",
      setting:
        "Олена й Сара чекають на дзвінок і перекидаються фразами. Олена неправильно погоджується з запереченням.",
      lines: [
        say("Sara", "The new office is nice, isn't it?", "Новий офіс гарний, правда?"),
        say(
          "Olena",
          "Yes, it is. You don't like the open space, do you?",
          "Так. Тобі ж не подобається опенспейс, правда?",
        ),
        say("Sara", "No, I don't. It's too noisy.", "Ні. Надто галасливо."),
        say("Olena", "So don't I.", "Мені теж."),
        say(
          "Sara",
          "Neither do I, you mean? Ha, we agree!",
          "«Мені теж ні», ти хотіла сказати? Ха, ми згодні!",
        ),
      ],
      snag: "Олена сказала ~~So don't I~~. Погоджуючись із **запереченням**, кажемо **Neither do I** (або Me neither). **So do I** — згода зі ствердженням: I like it. — So do I.",
    },
    rule: "Розділове запитання: ствердження + **заперечний хвіст** (It's nice, **isn't it?**), заперечення + **ствердний хвіст** (You don't…, **do you?**). Згода: **So do I** / **Neither do I**.",
    trap: "Українське «правда?» / «так?» одне на всі речення, а англійський хвіст повторює помічник: is → isn't it?, did → didn't you?, can → can't she?",
    summary: {
      points: [
        "You work here, don't you? She can drive, can't she?",
        "It isn't ready, is it? They didn't call, did they?",
        "I'm right, aren't I? — особлива форма.",
        "So am I / So did I; Neither can I / Neither have I.",
      ],
      bridge: "Далі — тонкощі герундія й інфінітива: **stop doing vs stop to do**.",
    },
    selfCheck: [
      { q: "Хвіст: You've met Tom, ___?", a: "**haven't you?**" },
      { q: "Хвіст: She can't come, ___?", a: "**can she?**" },
      { q: "Погодься: I didn't sleep well. — ___", a: "**Neither did I.** / Me neither." },
      { q: "Хвіст до I'm late?", a: "**aren't I?**" },
    ],
    drills: drills(
      "b1-18",
      "Хвіст повторює помічник з протилежним знаком; згода — So / Neither + помічник + I.",
      [
        "Новий офіс гарний, правда?",
        "The new office is nice, isn't it",
        "The new office is nice isn't it",
      ],
      [
        "Ти ж не любиш опенспейс, правда?",
        "You don't like the open space, do you",
        "You don't like open space, do you",
      ],
      ["Мені теж (я теж люблю каву).", "So do I", "Me too"],
      ["Я теж ні (я теж не спав).", "Neither did I", "Me neither", "Nor did I"],
      ["Ти зустрічав Тома, так?", "You've met Tom, haven't you", "You have met Tom, haven't you"],
    ),
  },
  "b1-19": {
    addTheory: [
      tip(
        "Після прийменника — **-ing**, і **to** в **look forward to** теж прийменник: **I'm looking forward to seeing you** (не ~~to see~~). Так само **be used to working**, **object to waiting**.",
      ),
    ],
    goals: [
      "розрізняти **stop doing / stop to do**, **remember doing / remember to do**, **try doing / try to do**;",
      "обирати форму за змістом;",
      "не плутати пам'ять про минуле й завдання на майбутнє.",
    ],
    dialogue: {
      title: "Did you remember?",
      setting:
        "Марк перевіряє, чи Олена не забула оновити сертифікат. Олена плутає remember to і remember -ing.",
      lines: [
        say(
          "Mark",
          "Did you remember to renew the certificate?",
          "Ти не забула оновити сертифікат?",
        ),
        say(
          "Olena",
          "Yes, I remember to renew it last week.",
          "Так, пам'ятаю, як оновлювала минулого тижня.",
        ),
        say(
          "Mark",
          "You remember renewing it? Good. Then why is there a warning?",
          "Пам'ятаєш, що оновлювала? Добре. Тоді чому попередження?",
        ),
        say("Olena", "Let me check… Try clearing the cache.", "Зараз гляну… Спробуй очистити кеш."),
        say(
          "Mark",
          "It worked. I'll stop worrying now.",
          "Спрацювало. Тепер перестану хвилюватися.",
        ),
      ],
      snag: "Олена сказала ~~I remember to renew it last week~~. **remember + -ing** — пам'ятати те, що **вже зробив**: **I remember renewing it.** **remember to do** — не забути зробити (завдання): Remember to renew it!",
    },
    rule: "**stop doing** — припинити; **stop to do** — зупинитися, щоб. **remember / forget doing** — про минуле; **remember / forget to do** — про завдання. **try doing** — експеримент; **try to do** — намагатися.",
    trap: "Українська тут обходиться інфінітивом («пам'ятаю, як зробив» / «не забудь зробити»), а англійська змінює зміст залежно від форми. ~~I stopped to smoke~~ означає «зупинився, щоб покурити».",
    summary: {
      points: [
        "I stopped checking email. / I stopped to check email.",
        "Remember to lock the door. / I remember locking it.",
        "Try restarting it (а раптом допоможе). / I tried to restart it (але не вдалося).",
        "regret telling (шкодую, що сказав) / regret to tell (з жалем повідомляю).",
      ],
      bridge: "Далі — уявне минуле: **If we had tested it…**",
    },
    selfCheck: [
      {
        q: "Різниця: He stopped talking / He stopped to talk.",
        a: "Перестав говорити / зупинився, щоб поговорити.",
      },
      { q: "To чи -ing: Don't forget ___ (send) the report.", a: "**to send** — завдання." },
      { q: "To чи -ing: I'll never forget ___ (meet) you.", a: "**meeting** — спогад." },
      { q: "Порадь експеримент: «Спробуй перезапустити».", a: "**Try restarting it.**" },
    ],
    drills: drills(
      "b1-19",
      "remember / forget to do — завдання, doing — спогад; stop doing — припинити; try doing — експеримент.",
      [
        "Не забудь оновити сертифікат.",
        "Don't forget to renew the certificate",
        "Remember to renew the certificate",
      ],
      ["Я пам'ятаю, як оновлював його.", "I remember renewing it"],
      ["Спробуй очистити кеш.", "Try clearing the cache"],
      ["Я перестав перевіряти пошту.", "I stopped checking email", "I stopped checking my email"],
      ["Ми зупинилися, щоб пообідати.", "We stopped to have lunch", "We stopped for lunch"],
    ),
  },
  "b1-20": {
    addTheory: [
      warn(
        "На слух **would've** звучить як «would of», і так іноді пишуть навіть носії. Але це помилка: після модального дієслова — **have**: **would have / would've**, **should have**, **could have**.",
      ),
    ],
    goals: [
      "говорити про уявне минуле: **If we had tested it, we would have found the bug.**;",
      "аналізувати інцидент без звинувачень;",
      "будувати Third Conditional.",
    ],
    dialogue: {
      title: "Postmortem",
      setting: "Команда розбирає вчорашній збій. Олена будує уявне минуле без have.",
      lines: [
        say("Mark", "What could we have done differently?", "Що ми могли зробити інакше?"),
        say(
          "Olena",
          "If we had tested the migration, we would find the problem.",
          "Якби ми протестували міграцію, то знайшли б проблему.",
        ),
        say(
          "Mark",
          "We would have found it, yes. Before the release.",
          "Знайшли б, так. До релізу.",
        ),
        say(
          "Tom",
          "And if the alert had worked, we wouldn't have lost two hours.",
          "А якби спрацював алерт, ми б не втратили дві години.",
        ),
        say(
          "Mark",
          "Good points. Let's add both to the action items.",
          "Слушно. Додамо обидва пункти в план дій.",
        ),
      ],
      snag: "Олена сказала ~~we would find~~. Уявний результат у **минулому** — **would have + третя форма**: **we would have found the problem.** Would find — про теперішнє чи майбутнє (second conditional).",
    },
    rule: "Third conditional: **If + had done, would have done** — уявне минуле, якого вже не змінити. Часто в постмортемах і жалях.",
    trap: "Українське «якби протестували, знайшли б» однакове для теперішнього й минулого. Англійська розрізняє: минуле — **had tested … would have found**.",
    summary: {
      points: [
        "If I had known, I would have told you.",
        "If it hadn't rained, we would have gone.",
        "would've, wouldn't have — у розмові стискаються.",
        "Можливо — could have, might have: we could have avoided it.",
      ],
      bridge: "Далі — жаль і бажання: **I wish we had more time.**",
    },
    selfCheck: [
      { q: "Виправ: If I knew, I would have come.", a: "**If I had known, I would have come.**" },
      {
        q: "Як сказати «Якби алерт спрацював, ми б не втратили дві години»?",
        a: "**If the alert had worked, we wouldn't have lost two hours.**",
      },
      { q: "Що означає would've?", a: "would have" },
      {
        q: "Чим could have відрізняється від would have?",
        a: "could have — могли б; would have — точно б.",
      },
    ],
    drills: drills(
      "b1-20",
      "If + had done, would have done — уявне минуле.",
      [
        "Якби ми протестували міграцію, ми б знайшли проблему.",
        "If we had tested the migration, we would have found the problem",
        "If we had tested the migration, we'd have found the problem",
      ],
      [
        "Якби я знав, я б тобі сказав.",
        "If I had known, I would have told you",
        "If I'd known, I would have told you",
        "If I had known, I'd have told you",
      ],
      [
        "Якби алерт спрацював, ми б не втратили дві години.",
        "If the alert had worked, we wouldn't have lost two hours",
        "If the alert had worked, we would not have lost two hours",
      ],
      ["Ми могли б цього уникнути.", "We could have avoided it", "We could have avoided this"],
      [
        "Якби не пішов дощ, ми б пішли.",
        "If it hadn't rained, we would have gone",
        "If it had not rained, we would have gone",
      ],
    ),
  },
  "b1-21": {
    goals: [
      "висловлювати бажання щодо теперішнього: **I wish we had more time.**;",
      "шкодувати про минуле: **I wish I had asked earlier.**;",
      "скаржитися ввічливо: **I wish you would…**",
    ],
    dialogue: {
      title: "Too many meetings",
      setting: "Олена скаржиться Прії на зустрічі. Бажання щодо теперішнього вона будує з will.",
      lines: [
        say("Priya", "You look stressed.", "Ти виглядаєш напруженою."),
        say(
          "Olena",
          "I wish I will have fewer meetings.",
          "Хотіла б, щоб у мене було менше зустрічей.",
        ),
        say(
          "Priya",
          "You wish you had fewer meetings? Me too.",
          "Хотіла б менше зустрічей? Я теж.",
        ),
        say(
          "Olena",
          "And I wish I had said no to the Friday call.",
          "І шкодую, що не відмовилася від п'ятничного дзвінка.",
        ),
        say(
          "Priya",
          "I wish Mark would stop booking calls at 6 p.m.!",
          "От якби Марк перестав ставити дзвінки на шосту вечора!",
        ),
      ],
      snag: "Олена сказала ~~I wish I will have~~. Бажання щодо **теперішнього** — **wish + Past Simple**: **I wish I had fewer meetings.** Про минуле — wish + Past Perfect; про чужу поведінку — wish + would.",
    },
    rule: "**I wish + Past Simple** — шкода, що зараз не так. **I wish + Past Perfect** — шкода, що в минулому сталося так. **I wish + would** — хочу, щоб хтось змінив поведінку.",
    trap: "Українське «хотів би, щоб…» чи «шкода, що…» не підказує часу, і хочеться will. Після wish час завжди зсувається **назад**: have → **had**, had → **had had**.",
    summary: {
      points: [
        "I wish I knew. I wish it were Friday.",
        "I wish I hadn't said that.",
        "I wish you would listen.",
        "If only… — те саме, емоційніше: If only we had more time!",
      ],
      bridge: "Далі — сполучні слова: **however, although, despite**.",
    },
    selfCheck: [
      { q: "Виправ: I wish I can speak French.", a: "**I wish I could speak French.**" },
      { q: "Як сказати «Шкодую, що не спитав раніше»?", a: "**I wish I had asked earlier.**" },
      {
        q: "Як поскаржитися «От якби ти перестав запізнюватися»?",
        a: "**I wish you would stop being late.**",
      },
      { q: "Чим If only відрізняється від I wish?", a: "Значення те саме, але емоційніше." },
    ],
    drills: drills(
      "b1-21",
      "wish + Past Simple — зараз; + Past Perfect — минуле; + would — чужа поведінка.",
      [
        "Хотів би, щоб у мене було менше зустрічей.",
        "I wish I had fewer meetings",
        "I wish I had less meetings",
      ],
      ["Шкодую, що не спитав раніше.", "I wish I had asked earlier", "I wish I'd asked earlier"],
      ["Хотів би я знати.", "I wish I knew"],
      [
        "От якби ти перестав запізнюватися.",
        "I wish you would stop being late",
        "I wish you'd stop being late",
      ],
      ["Шкодую, що я це сказав.", "I wish I hadn't said that", "I wish I had not said that"],
    ),
  },
  "b1-22": {
    goals: [
      "протиставляти думки: **although, however, despite, in spite of**;",
      "пояснювати причину й мету: **because of, due to, so that**;",
      "писати зв'язні абзаци в листах і звітах.",
    ],
    dialogue: {
      title: "Release notes",
      setting: "Олена й Марк редагують реліз-ноти. Після despite Олена ставить ціле речення.",
      lines: [
        say("Mark", "How should we explain the delay?", "Як пояснити затримку?"),
        say(
          "Olena",
          "Despite we had problems, we released on time.",
          "Попри проблеми, ми випустилися вчасно.",
        ),
        say(
          "Mark",
          "Despite the problems — or although we had problems.",
          "Despite the problems — або although we had problems.",
        ),
        say(
          "Olena",
          "Got it. However, the export feature was postponed due to a bug.",
          "Зрозуміла. Однак функцію експорту відклали через баг.",
        ),
        say("Mark", "Perfect. Clear and honest.", "Ідеально. Чітко й чесно."),
      ],
      snag: "Олена написала ~~Despite we had problems~~. Після **despite / in spite of** — **іменник чи -ing**: despite **the problems**, despite **having** problems. Ціле речення — після **although**: **although we had problems**.",
    },
    rule: "**although / even though** + речення; **despite / in spite of** + іменник чи -ing; **however** — нове речення, після нього кома. Причина: **because** + речення, **because of / due to** + іменник.",
    trap: "Українське «попри те що» і «хоча» перекладаються різними конструкціями. Перевір, що йде далі: речення (although) чи іменник (despite)?",
    summary: {
      points: [
        "Although it was late, we continued.",
        "Despite the delay, we shipped. Despite being tired, …",
        "It works. However, it's slow.",
        "due to a bug; so that users can… (мета).",
      ],
      bridge: "Далі — фразові дієслова для роботи: **figure out, run into, come up with**.",
    },
    selfCheck: [
      {
        q: "Виправ: Despite it was raining, we went out.",
        a: "**Although it was raining, …** / **Despite the rain, …**",
      },
      { q: "Because чи because of: ___ the bug, we postponed it.", a: "**Because of**" },
      { q: "Яка пунктуація після however на початку речення?", a: "Кома: **However, …**" },
      { q: "Як сказати «щоб користувачі могли експортувати»?", a: "**so that users can export**" },
    ],
    drills: drills(
      "b1-22",
      "although + речення; despite + іменник / -ing; because of + іменник; however — нове речення.",
      [
        "Попри проблеми, ми випустилися вчасно.",
        "Despite the problems, we released on time",
        "Despite the problems we released on time",
        "In spite of the problems, we released on time",
      ],
      [
        "Хоча було пізно, ми продовжили.",
        "Although it was late, we continued",
        "Although it was late we continued",
        "Even though it was late, we continued",
      ],
      [
        "Функцію відклали через баг.",
        "The feature was postponed due to a bug",
        "The feature was postponed because of a bug",
      ],
      ["Однак він повільний.", "However, it's slow", "However, it is slow"],
      [
        "Ми додали кеш, щоб сторінка вантажилася швидше.",
        "We added a cache so that the page loads faster",
        "We added caching so that the page loads faster",
        "We added a cache so the page loads faster",
      ],
    ),
  },
  "b1-23": {
    goals: [
      "вживати робочі фразові дієслова: figure out, run into, come up with, deal with, point out;",
      "розуміти їх у мітингах і листах;",
      "правильно ставити об'єкт.",
    ],
    dialogue: {
      title: "We ran into a problem",
      setting:
        "Олена розповідає Марку про проблему з інтеграцією. Займенник вона ставить не на місце.",
      lines: [
        say(
          "Olena",
          "We ran into a problem with the payment API.",
          "Ми натрапили на проблему з API оплати.",
        ),
        say("Mark", "Can you figure it out by Friday?", "Розберешся до п'ятниці?"),
        say(
          "Olena",
          "I think so. Tom came up with an idea, and I'm working out it.",
          "Думаю, так. Том придумав ідею, і я її опрацьовую.",
        ),
        say(
          "Mark",
          "You're working it out? Great. Let me know if you need me to deal with the vendor.",
          "Опрацьовуєш? Чудово. Скажи, якщо треба, щоб я поговорив із постачальником.",
        ),
        say(
          "Olena",
          "Thanks. I'll point out the issue in the ticket.",
          "Дякую. Опишу проблему в тікеті.",
        ),
      ],
      snag: "Олена сказала ~~I'm working out it~~. З розділюваними фразовими дієсловами займенник стоїть **посередині**: **working it out**. А в нерозділюваних (run into, deal with, come up with) об'єкт завжди після: run into **it**.",
    },
    rule: "Розділювані (figure out, work out, point out, set up): займенник **посередині** — figure **it** out. Нерозділювані (run into, deal with, look after, come up with): об'єкт **після** — deal **with it**.",
    trap: "Значення фразового дієслова часто не виводиться зі слів: **run into** a problem — натрапити, а не «вбігти». Тримай словничок фраз і вживай їх у робочих повідомленнях.",
    summary: {
      points: [
        "figure out — розібратися; work out — придумати / вирішити.",
        "run into — натрапити; come up with — придумати.",
        "deal with — займатися (проблемою); point out — звернути увагу.",
        "carry on — продовжувати; put off — відкласти; bring up — підняти питання.",
      ],
      bridge: "Далі — прийменники після дієслів і прикметників: **depend on, good at**.",
    },
    selfCheck: [
      { q: "Виправ: I can't figure out it.", a: "**I can't figure it out.**" },
      { q: "Що означає come up with a solution?", a: "Придумати рішення." },
      { q: "Розділюване чи ні: deal with?", a: "Ні: **deal with it**." },
      { q: "Як сказати «Ми відклали зустріч»?", a: "**We put off the meeting.** / We put it off." },
    ],
    drills: drills(
      "b1-23",
      "Займенник — посередині розділюваних (figure it out); після нерозділюваних (deal with it).",
      ["Ми натрапили на проблему.", "We ran into a problem", "We ran into an issue"],
      ["Я в цьому розберуся.", "I'll figure it out", "I will figure it out"],
      ["Том придумав ідею.", "Tom came up with an idea"],
      ["Я займуся цим.", "I'll deal with it", "I will deal with it"],
      [
        "Ми відклали зустріч.",
        "We put off the meeting",
        "We put the meeting off",
        "We postponed the meeting",
      ],
    ),
  },
  "b1-24": {
    addTheory: [
      warn(
        "Зайві прийменники з української: ~~discuss about the plan~~ → **discuss the plan**, ~~marry with~~ → **marry someone**, ~~enter into the room~~ → **enter the room**. І навпаки, не губи потрібні: **wait for**, **look for** — Who are you waiting **for**? What are you looking **for**?",
      ),
      tip(
        "«Складати іспит» — **take an exam**, «скласти» — **pass**, «не скласти» — **fail**: I'm taking the AWS exam tomorrow. I hope I pass. ~~I'm passing my exam tomorrow~~ звучить як самовпевнене передбачення.",
      ),
    ],
    goals: [
      "вживати правильні прийменники: depend on, responsible for, good at, interested in;",
      "не перекладати прийменники дослівно;",
      "описати свої обов'язки й сильні сторони.",
    ],
    dialogue: {
      title: "Your role",
      setting: "На співбесіді Ден розповідає про себе. Два прийменники він бере з української.",
      lines: [
        say(
          "Mark",
          "What are you responsible for in your current team?",
          "За що ви відповідаєте в поточній команді?",
        ),
        say(
          "Dan",
          "I'm responsible about the backend. It depends from the project.",
          "Я відповідаю за бекенд. Залежно від проєкту.",
        ),
        say(
          "Mark",
          "Responsible for the backend, and it depends on the project. Got it.",
          "Відповідаєте за бекенд, і залежить від проєкту. Зрозумів.",
        ),
        say(
          "Dan",
          "Yes. I'm also good at performance tuning and interested in AI.",
          "Так. Ще я добре вмію оптимізувати швидкодію й цікавлюся AI.",
        ),
        say(
          "Mark",
          "Great, we're looking for someone like that.",
          "Чудово, ми шукаємо саме таку людину.",
        ),
      ],
      snag: "Ден сказав ~~responsible about~~ і ~~depends from~~ — як «відповідаю про», «залежить від». Англійською: **responsible for**, **depend on**. Прийменники після слів треба вчити разом із словами.",
    },
    rule: "Прийменник після дієслова чи прикметника — частина слова: **depend on, responsible for, good at, interested in, afraid of, similar to, different from**.",
    trap: "Дослівний переклад підводить: «залежить від» ≠ ~~depend from~~, «цікавлюся» ≠ ~~interested by~~, «одружений з» = **married to**, «схожий на» = **similar to**.",
    summary: {
      points: [
        "depend on, rely on, focus on, insist on.",
        "responsible for, apply for, wait for, pay for.",
        "good at, bad at; interested in, involved in.",
        "Після прийменника — -ing: interested in learning.",
      ],
      bridge: "Далі — confused чи confusing і so / such.",
    },
    selfCheck: [
      { q: "Виправ: It depends from the budget.", a: "**It depends on the budget.**" },
      { q: "Прийменник: good ___ testing.", a: "**at**" },
      { q: "Прийменник: different ___ the old version.", a: "**from**" },
      { q: "Як сказати «Я відповідаю за бекенд»?", a: "**I'm responsible for the backend.**" },
    ],
    drills: drills(
      "b1-24",
      "Прийменник — частина слова: depend on, responsible for, good at.",
      [
        "Я відповідаю за бекенд.",
        "I'm responsible for the backend",
        "I am responsible for the backend",
      ],
      ["Це залежить від проєкту.", "It depends on the project"],
      ["Вона добре вміє тестувати.", "She is good at testing", "She's good at testing"],
      ["Я цікавлюся AI.", "I'm interested in AI", "I am interested in AI"],
      [
        "Новий дизайн відрізняється від старого.",
        "The new design is different from the old one",
        "The new design is different from the old design",
      ],
    ),
  },
  "b1-25": {
    goals: [
      "розрізняти **-ed** (що відчуваю) і **-ing** (що викликає): bored / boring;",
      "підсилювати через **so** і **such**;",
      "описувати враження від продукту чи зустрічі.",
    ],
    dialogue: {
      title: "The training",
      setting: "Олена ділиться враженнями від тренінгу. Вона плутає bored і boring.",
      lines: [
        say("Priya", "How was the security training?", "Як пройшов тренінг з безпеки?"),
        say(
          "Olena",
          "Honestly, I was boring. Two hours of slides!",
          "Чесно, було нудно. Дві години слайдів!",
        ),
        say(
          "Priya",
          "You were bored — the training was boring. I get it.",
          "Тобі було нудно — тренінг був нудний. Розумію.",
        ),
        say(
          "Olena",
          "But the last part was so interesting. It was such a useful demo.",
          "Але остання частина була дуже цікава. Таке корисне демо.",
        ),
        say("Priya", "Good, I'm excited to try it.", "Добре, мені вже кортить спробувати."),
      ],
      snag: "Олена сказала ~~I was boring~~ — а це означає «я була нудною людиною». Свої відчуття — **-ed**: **I was bored.** Те, що їх викликає, — **-ing**: **the training was boring**.",
    },
    rule: "**-ed** — як почувається людина (I'm bored, confused, interested). **-ing** — якою є річ, що викликає відчуття (boring, confusing, interesting). **so** + прикметник, **such (a)** + прикметник + іменник.",
    trap: "Українське «нудно» не вказує, хто нудьгує. Англійською ~~I'm boring~~ і ~~I'm interesting in~~ — смішні помилки: перша — «я нудний», друга — «я цікавий».",
    summary: {
      points: [
        "bored / boring, tired / tiring, confused / confusing.",
        "excited / exciting, interested / interesting, surprised / surprising.",
        "so good, so slow — so + прикметник.",
        "such a good idea, such slow servers — such + прикметник + іменник.",
      ],
      bridge: "Далі — both, either, neither і зворотні займенники.",
    },
    selfCheck: [
      {
        q: "Виправ: The documentation is very confused.",
        a: "**The documentation is very confusing.**",
      },
      { q: "So чи such: It was ___ a long meeting.", a: "**such**" },
      { q: "Що означає I'm boring?", a: "«Я нудна людина». Відчуття — I'm bored." },
      {
        q: "Як сказати «Я в захваті від нової функції»?",
        a: "**I'm excited about the new feature.**",
      },
    ],
    drills: drills(
      "b1-25",
      "-ed — відчуття людини, -ing — річ, що викликає; so + прикметник, such + іменник.",
      ["Мені було нудно.", "I was bored"],
      ["Тренінг був нудний.", "The training was boring"],
      ["Документація дуже заплутана.", "The documentation is very confusing"],
      [
        "Це була така корисна демонстрація.",
        "It was such a useful demo",
        "It was such a useful demonstration",
      ],
      [
        "Я в захваті від нової функції.",
        "I'm excited about the new feature",
        "I am excited about the new feature",
      ],
    ),
  },
  "b1-26": {
    goals: [
      "вживати both, either, neither, none;",
      "вживати зворотні займенники: myself, yourself, themselves;",
      "порівнювати два варіанти рішення.",
    ],
    dialogue: {
      title: "Two options",
      setting:
        "Олена й Том обирають між двома бібліотеками. Олена будує подвійне заперечення з neither.",
      lines: [
        say("Tom", "Which library should we use: A or B?", "Яку бібліотеку беремо: A чи B?"),
        say("Olena", "Neither of them doesn't support SSR.", "Жодна з них не підтримує SSR."),
        say(
          "Tom",
          "Neither of them supports SSR? Hmm. Both are popular though.",
          "Жодна не підтримує SSR? Хм. Хоча обидві популярні.",
        ),
        say(
          "Olena",
          "Either way, we'll need a workaround. I can build it myself.",
          "У будь-якому разі знадобиться обхідне рішення. Можу зробити його сама.",
        ),
        say("Tom", "Great, but don't overload yourself.", "Чудово, але не перевантажуй себе."),
      ],
      snag: "Олена сказала ~~Neither of them doesn't support~~. **Neither** уже заперечення («жоден із двох»), тому дієслово ствердне: **Neither of them supports SSR.**",
    },
    rule: "**both** — обидва, **either** — будь-який із двох, **neither** — жоден із двох (без not!), **none** — жоден із трьох і більше. Зворотні: **myself, yourself, himself, herself, itself, ourselves, themselves**.",
    trap: "Українське «жоден не підтримує» має два заперечення, англійське — одне: ~~Neither doesn't~~, ~~None of them didn't~~ — помилки.",
    summary: {
      points: [
        "Both options are good. Both of them work.",
        "You can use either. Either A or B.",
        "Neither works. Neither A nor B.",
        "I did it myself. Help yourself! They blamed themselves.",
      ],
      bridge: "Останній урок B1 — повторення рівня й структура тексту.",
    },
    selfCheck: [
      { q: "Виправ: Neither of us don't know.", a: "**Neither of us knows.**" },
      { q: "Neither чи none: ___ of the five tests passed.", a: "**None**" },
      { q: "Як сказати «Я зробив це сам»?", a: "**I did it myself.**" },
      { q: "Як сказати «або A, або B»?", a: "**either A or B**" },
    ],
    drills: drills(
      "b1-26",
      "neither — жоден із двох без not; both — обидва; either — будь-який; зворотні — -self.",
      [
        "Жодна з них не підтримує SSR.",
        "Neither of them supports SSR",
        "Neither of them support SSR",
      ],
      ["Обидві бібліотеки популярні.", "Both libraries are popular"],
      ["Можна використати будь-яку.", "You can use either", "You can use either of them"],
      ["Я зроблю це сама.", "I'll do it myself", "I will do it myself", "I'll build it myself"],
      ["Жоден із п'яти тестів не пройшов.", "None of the five tests passed"],
    ),
  },
  "b1-27": {
    goals: [
      "писати зв'язний текст: вступ, основна частина, висновок;",
      "вживати тематичні речення й сполучні слова;",
      "підсумувати рівень B1.",
    ],
    dialogue: {
      title: "Writing the report",
      setting: "Олена показує Марку чернетку звіту за квартал. Марк радить змінити початок.",
      lines: [
        say(
          "Mark",
          "Let me read your draft… It starts with details.",
          "Дай гляну чернетку… Вона починається з деталей.",
        ),
        say(
          "Olena",
          "Yes, I wanted to explain everything first and the main point at the end.",
          "Так, хотіла спершу все пояснити, а головне — в кінці.",
        ),
        say(
          "Mark",
          "In English reports, the main point usually comes first.",
          "В англійських звітах головне зазвичай іде першим.",
        ),
        say(
          "Olena",
          'So: "This quarter we launched two features and cut load time by 30%."',
          "Тобто: «Цього кварталу ми запустили дві функції й скоротили час завантаження на 30%».",
        ),
        say(
          "Mark",
          "Exactly. Then the details, then the next steps.",
          "Саме так. Потім деталі, потім наступні кроки.",
        ),
      ],
      snag: "Олена будувала звіт, як часто пишуть українською: спершу контекст і пояснення, висновок наприкінці. В англійській діловій традиції головна думка — **на початку** (bottom line up front), а деталі й аргументи — після.",
    },
    rule: "Англійський діловий текст: **головна думка першою**, далі абзаци з тематичним реченням і прикладами, наприкінці — наступні кроки.",
    trap: "Довгі українські речення з кількома «який» і «що» англійською краще розбити: одна думка — одне речення. Сполучні слова (however, as a result, for example) тримають зв'язність.",
    summary: {
      points: [
        "Перше речення — висновок чи рекомендація.",
        "Кожен абзац — тематичне речення + деталі.",
        "Сполучні слова: firstly, however, as a result, for example, finally.",
        "B1 пройдено: усі основні часи, умови, пасив, непряма мова, зв'язність.",
      ],
      bridge:
        "Наступний крок — тест рівня B1. Потім B2 починається з оповідних часів: **By the time we noticed…**",
    },
    selfCheck: [
      { q: "Де в англійському звіті головна думка?", a: "На початку." },
      { q: "Що таке тематичне речення?", a: "Перше речення абзацу, яке каже, про що він." },
      {
        q: "Назви три сполучні слова для звіту.",
        a: "Наприклад: **however, as a result, for example**.",
      },
      {
        q: "Як почати звіт про квартал?",
        a: "Наприклад: **This quarter we launched two features and cut load time by 30%.**",
      },
    ],
    drills: drills(
      "b1-27",
      "Головна думка першою; сполучні слова для зв'язності.",
      [
        "Цього кварталу ми запустили дві функції.",
        "This quarter we launched two features",
        "We launched two features this quarter",
      ],
      [
        "У результаті сторінка вантажиться швидше.",
        "As a result, the page loads faster",
        "As a result the page loads faster",
      ],
      [
        "Наприклад, експорт тепер працює вдвічі швидше.",
        "For example, the export is now twice as fast",
        "For example, export is now twice as fast",
      ],
      [
        "Однак ми не встигли з мобільною версією.",
        "However, we didn't finish the mobile version",
        "However, we did not finish the mobile version",
      ],
      [
        "Наступний крок — тестування з користувачами.",
        "The next step is user testing",
        "The next step is testing with users",
      ],
    ),
  },
};
