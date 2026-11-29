import { drills, type LessonExtras } from "../extras";
import { h, p, tip, warn } from "../kit";

const say = (speaker: string, en: string, uk: string) => ({ speaker, en, uk });

export const a1Extras: Record<string, LessonExtras> = {
  "a1-01": {
    goals: [
      "розповісти, що робиш зазвичай: **I work from home.**;",
      "вживати Present Simple з I / you / we / they;",
      "описати свій робочий день кількома реченнями.",
    ],
    dialogue: {
      title: "Remote or office?",
      setting:
        "Новий колега Ден питає Олену про її роботу. Одне речення вона будує з to be там, де він не потрібен.",
      lines: [
        say("Dan", "Do you work in the office?", "Ти працюєш в офісі?"),
        say("Olena", "No, I am work from home.", "Ні, я працюю з дому."),
        say("Dan", "Oh, you work from home. Me too!", "О, ти працюєш з дому. Я теж!"),
        say(
          "Olena",
          "We start at nine and we have a call at ten.",
          "Ми починаємо о дев'ятій, а о десятій у нас дзвінок.",
        ),
        say("Dan", "Nice. I start at eight.", "Клас. Я починаю о восьмій."),
      ],
      snag: "Олена сказала ~~I am work~~, змішавши to be і звичайне дієслово. У Present Simple дієслово стоїть **саме**: **I work from home**. To be потрібне лише там, де немає іншого дієслова: I'm a designer.",
    },
    rule: "Present Simple для I / you / we / they — це просто **дієслово**: I **work**, we **start**. Він про звичне й постійне.",
    trap: "Після вивчення to be хочеться ставити його всюди: ~~I am work~~, ~~We are start at nine~~. Якщо в реченні є дія — work, start, use — to be не потрібне.",
    summary: {
      points: [
        "I / you / we / they + дієслово: I work, they use React.",
        "Present Simple — звичка, розклад, постійне: We start at nine.",
        "Не змішуй to be і дієслово: ~~I am work~~.",
        "Маркери: every day, usually, on Mondays.",
      ],
      bridge: "Далі — he / she / it: тут до дієслова додається **-s**: She writes tests.",
    },
    selfCheck: [
      { q: "Як сказати «Ми використовуємо React»?", a: "**We use React.**" },
      { q: "Що не так у I am work from home?", a: "Зайве am: **I work from home.**" },
      { q: "Для чого Present Simple?", a: "Для звичного, постійного й розкладу." },
      { q: "Як сказати «Вони починають о дев'ятій»?", a: "**They start at nine.**" },
    ],
    drills: drills(
      "a1-01",
      "I / you / we / they + дієслово, без to be.",
      ["Я працюю з дому.", "I work from home"],
      ["Ми використовуємо React.", "We use React"],
      ["Вони починають о дев'ятій.", "They start at nine", "They start at 9"],
      ["Ти пишеш тести.", "You write tests"],
      ["Я п'ю каву вранці.", "I drink coffee in the morning"],
    ),
  },
  "a1-02": {
    goals: [
      "розповісти про колегу: **She writes tests. He uses Vim.**;",
      "правильно додавати -s / -es: works, fixes, tries;",
      "вимовляти -s як /s/, /z/ чи /ɪz/.",
    ],
    dialogue: {
      title: "Who does what?",
      setting:
        "Олена пояснює новому колезі Тому, хто чим займається в команді. В одному реченні вона губить -s.",
      lines: [
        say("Tom", "What does Anna do?", "Чим займається Анна?"),
        say(
          "Olena",
          "Anna write tests. She's a QA engineer.",
          "Анна пише тести. Вона QA-інженерка.",
        ),
        say("Tom", "She writes tests? Great. And Ivan?", "Пише тести? Чудово. А Іван?"),
        say(
          "Olena",
          "Ivan fixes bugs and reviews code.",
          "Іван лагодить баги й робить рев'ю коду.",
        ),
        say("Tom", "And Mark manages the team.", "А Марк керує командою."),
      ],
      snag: "Олена сказала ~~Anna write tests~~. Після he / she / it (і після одного імені) у Present Simple дієслово отримує **-s**: **Anna writes tests**. Про Івана вона вже сказала правильно: fixes, reviews.",
    },
    rule: "У Present Simple після **he / she / it** дієслово отримує **-s**: she work**s**, it run**s**, he fix**es**.",
    trap: "В українській дієслово змінюється для всіх осіб, і різницю «пише / пишу» легко перенести неправильно. В англійській закінчення є **лише одне** — -s для he / she / it, — і його найчастіше забувають.",
    summary: {
      points: [
        "he / she / it + дієслово-s: She writes, it works.",
        "-es після s, x, sh, ch, o: fixes, pushes, goes, does.",
        "Приголосна + y → -ies: try → tries; але play → plays.",
        "have → **has**.",
      ],
      bridge: "Далі — заперечення: **I don't use jQuery**, **she doesn't work on Fridays**.",
    },
    selfCheck: [
      { q: "Як сказати «Він лагодить баги»?", a: "**He fixes bugs.**" },
      { q: "Форма від try і play для she?", a: "**tries**, **plays**." },
      { q: "Have для it?", a: "**has**: It has two modes." },
      { q: "Чому Anna write tests — помилка?", a: "Anna = she, потрібне **writes**." },
    ],
    drills: drills(
      "a1-02",
      "he / she / it + дієслово з -s / -es.",
      ["Вона пише тести.", "She writes tests"],
      ["Він лагодить баги.", "He fixes bugs"],
      ["Сервер працює швидко.", "The server works fast", "The server runs fast"],
      ["Марк керує командою.", "Mark manages the team"],
      ["У неї два монітори.", "She has two monitors"],
    ),
  },
  "a1-03": {
    goals: [
      "заперечувати: **I don't use jQuery. She doesn't work on Fridays.**;",
      "обирати don't чи doesn't;",
      "пам'ятати, що після doesn't дієслово без -s.",
    ],
    dialogue: {
      title: "Old tools",
      setting: "Прія питає Олену про інструменти команди. Олена ставить -s і після doesn't.",
      lines: [
        say("Priya", "Do you use jQuery?", "Ви використовуєте jQuery?"),
        say("Olena", "No, we don't use it. It's old.", "Ні, не використовуємо. Він застарілий."),
        say("Priya", "And Mark? Does he still use it?", "А Марк? Він досі ним користується?"),
        say("Olena", "No, Mark doesn't uses it.", "Ні, Марк ним не користується."),
        say("Priya", "Right, he doesn't use it anymore.", "Так, він ним уже не користується."),
      ],
      snag: "Олена сказала ~~doesn't uses~~. Закінчення -s уже «з'їла» допоміжна форма **does**, тому дієслово після неї **без -s**: **Mark doesn't use it**.",
    },
    rule: "Заперечення: **don't** + дієслово (I / you / we / they), **doesn't** + дієслово (he / she / it). Після doesn't — **без -s**.",
    trap: "Українське «не» ставиться просто перед дієсловом, тому хочеться ~~I not use~~. В англійській потрібен помічник: **I don't use**.",
    summary: {
      points: [
        "I / you / we / they + **don't** + дієслово.",
        "he / she / it + **doesn't** + дієслово без -s.",
        "Не ~~I not use~~ і не ~~She doesn't uses~~.",
        "To be заперечуємо без don't: I'm not, it isn't.",
      ],
      bridge: "Далі — запитання з **do / does**: Do you work remotely?",
    },
    selfCheck: [
      { q: "Як сказати «Я не використовую Windows»?", a: "**I don't use Windows.**" },
      {
        q: "Що не так у She doesn't works?",
        a: "Після doesn't дієслово без -s: **She doesn't work.**",
      },
      { q: "Don't чи doesn't: The app ___ load.", a: "**doesn't** — the app = it." },
      { q: "Чи потрібне don't з to be?", a: "Ні: **I'm not ready**, не ~~I don't am~~." },
    ],
    drills: drills(
      "a1-03",
      "don't / doesn't + дієслово без -s.",
      ["Я не використовую jQuery.", "I don't use jQuery", "I do not use jQuery"],
      [
        "Вона не працює в п'ятницю.",
        "She doesn't work on Friday",
        "She does not work on Friday",
        "She doesn't work on Fridays",
      ],
      [
        "Ми не пишемо документацію.",
        "We don't write documentation",
        "We do not write documentation",
      ],
      ["Застосунок не завантажується.", "The app doesn't load", "The app does not load"],
      ["Він не п'є каву.", "He doesn't drink coffee", "He does not drink coffee"],
    ),
  },
  "a1-04": {
    goals: [
      "питати: **Do you work remotely? Does she use Figma?**;",
      "коротко відповідати: **Yes, I do. / No, she doesn't.**;",
      "розпитати колегу про його роботу.",
    ],
    dialogue: {
      title: "Getting to know Tom",
      setting: "Олена розпитує нового розробника Тома. Одне запитання вона ставить без do.",
      lines: [
        say("Olena", "Tom, you work remotely?", "Томе, ти працюєш віддалено?"),
        say(
          "Tom",
          "Do I work remotely? Yes, I do. From Dublin.",
          "Чи працюю я віддалено? Так. З Дубліна.",
        ),
        say("Olena", "Cool! Do you use Mac or Windows?", "Круто! Ти користуєшся Mac чи Windows?"),
        say("Tom", "Mac. Does your team use Slack?", "Mac. Ваша команда користується Slack?"),
        say("Olena", "Yes, it does.", "Так."),
      ],
      snag: "Олена запитала ~~You work remotely?~~ — лише інтонацією, як українською. У Present Simple запитання починається з **Do / Does**: **Do you work remotely?**",
    },
    rule: "Запитання в Present Simple: **Do / Does** + хто + дієслово без -s. Коротка відповідь: Yes, I **do** / No, she **doesn't**.",
    trap: "Українською «Ти працюєш віддалено?» відрізняється від ствердження лише інтонацією. Англійській потрібен помічник на початку: **Do** you work…?",
    summary: {
      points: [
        "Do + I / you / we / they + дієслово?",
        "Does + he / she / it + дієслово **без -s**?",
        "Yes, I do. / No, he doesn't. — без повторення дієслова.",
        "Не ~~Does she works?~~",
      ],
      bridge: "Далі — запитання з **where, when, why, how**: Where do you work?",
    },
    selfCheck: [
      { q: "Як запитати «Ти користуєшся Figma?»", a: "**Do you use Figma?**" },
      {
        q: "Що не так у Does she works here?",
        a: "Після does дієслово без -s: **Does she work here?**",
      },
      { q: "Коротка відповідь «Так» на Does it work?", a: "**Yes, it does.**" },
      { q: "Як запитати, чи команда працює в суботу?", a: "**Does the team work on Saturday?**" },
    ],
    drills: drills(
      "a1-04",
      "Do / Does + хто + дієслово без -s.",
      ["Ти працюєш віддалено?", "Do you work remotely"],
      ["Вона використовує Figma?", "Does she use Figma"],
      ["Вони пишуть тести?", "Do they write tests"],
      ["Так, вона використовує.", "Yes, she does"],
      ["Ні, ми не працюємо.", "No, we don't", "No, we do not"],
    ),
  },
  "a1-05": {
    goals: [
      "ставити запитання з what, where, when, why, how;",
      "тримати порядок **Q-A-S-V**: Where **do you** work?",
      "уточнити задачу: **What does this button do?**",
    ],
    dialogue: {
      title: "A new task",
      setting:
        "Олена отримала нову задачу й уточнює деталі в Марка. Одне запитання вона будує за українським порядком.",
      lines: [
        say("Mark", "Your task is the export button.", "Твоя задача — кнопка експорту."),
        say("Olena", "OK. What this button does?", "Добре. Що робить ця кнопка?"),
        say(
          "Mark",
          "What does it do? It exports the report to PDF.",
          "Що вона робить? Експортує звіт у PDF.",
        ),
        say("Olena", "When do we need it?", "Коли вона нам потрібна?"),
        say("Mark", "By Friday. Why do you ask?", "До п'ятниці. А чому питаєш?"),
        say("Olena", "Because I have two other tasks.", "Бо в мене ще дві задачі."),
      ],
      snag: "Олена спитала ~~What this button does?~~ — як «Що ця кнопка робить?». Після питального слова потрібен помічник **does**, а дієслово — без -s: **What does this button do?**",
    },
    rule: "Запитання з питальним словом: **Q**uestion word + **A**uxiliary (do / does) + **S**ubject + **V**erb: **Where do you work?**",
    trap: "Українська дозволяє «Що означає це слово?», тому виходить ~~What means this word?~~. Англійською: **What does this word mean?**",
    summary: {
      points: [
        "what, where, when, why, how, who, which, what time, how long, how often.",
        "Порядок Q-A-S-V: When does the sprint start?",
        "З to be помічник не потрібен: Where is the file?",
        "Відповідь на why — because.",
      ],
      bridge: "Далі — як часто: **I usually start at nine**, **How often do you deploy?**",
    },
    selfCheck: [
      { q: "Виправ: Where you live?", a: "**Where do you live?**" },
      { q: "Як запитати «Що означає це слово?»", a: "**What does this word mean?**" },
      {
        q: "Чому Where is the file? без do?",
        a: "Тут дієслово to be — воно саме стає перед підметом.",
      },
      { q: "Як запитати «Як довго це триває?»", a: "**How long does it take?**" },
    ],
    drills: drills(
      "a1-05",
      "Питальне слово + do / does + хто + дієслово.",
      ["Де ти працюєш?", "Where do you work"],
      ["Що робить ця кнопка?", "What does this button do"],
      ["Коли починається спринт?", "When does the sprint start"],
      ["Чому тест падає?", "Why does the test fail"],
      ["Як часто ви деплоїте?", "How often do you deploy"],
    ),
  },
  "a1-06": {
    goals: [
      "сказати, як часто щось робиш: always, usually, often, sometimes, never;",
      "поставити прислівник частоти на правильне місце;",
      "запитати **How often…?** і відповісти **once a week**.",
    ],
    dialogue: {
      title: "Daily routine",
      setting: "Прія розпитує Олену про її розпорядок. Одне слово Олена ставить не на те місце.",
      lines: [
        say("Priya", "When do you start work?", "Коли ти починаєш роботу?"),
        say("Olena", "I start usually at nine.", "Зазвичай о дев'ятій."),
        say(
          "Priya",
          "You usually start at nine? Me too.",
          "Ти зазвичай починаєш о дев'ятій? Я теж.",
        ),
        say("Olena", "But on Fridays I'm often late.", "Але по п'ятницях я часто запізнююся."),
        say("Priya", "How often do you have meetings?", "Як часто в тебе зустрічі?"),
        say(
          "Olena",
          "Twice a week. I never have meetings on Monday.",
          "Двічі на тиждень. У понеділок зустрічей ніколи немає.",
        ),
      ],
      snag: "Олена поставила usually після дієслова: ~~I start usually~~. Прислівник частоти стоїть **перед звичайним дієсловом** — **I usually start** — але **після to be**: I'm **often** late (вона так і сказала).",
    },
    rule: "always / usually / often / sometimes / never стоять **перед** звичайним дієсловом (I **usually** start), але **після** to be (I'm **often** late).",
    trap: "Українською «я зазвичай починаю» і «я починаю зазвичай» — обидва нормально. В англійській місце фіксоване. І ніякого подвійного заперечення: **I never drink coffee**, не ~~I don't never~~.",
    summary: {
      points: [
        "always 100% → usually → often → sometimes → rarely → never 0%.",
        "Перед дієсловом: She often works late.",
        "Після to be: He is always on time.",
        "How often? — every day, once a week, twice a month.",
      ],
      bridge: "Далі — уміння й можливість: **I can fix it.**",
    },
    selfCheck: [
      {
        q: "Постав usually: I check email in the morning.",
        a: "**I usually check email in the morning.**",
      },
      { q: "Постав always: He is on time.", a: "**He is always on time.**" },
      { q: "Як сказати «двічі на тиждень»?", a: "**twice a week**" },
      {
        q: "Що не так у I don't never work late?",
        a: "Never вже заперечення: **I never work late.**",
      },
    ],
    drills: drills(
      "a1-06",
      "Прислівник частоти — перед дієсловом, але після to be.",
      ["Я зазвичай починаю о дев'ятій.", "I usually start at nine", "I usually start at 9"],
      ["Вона завжди вчасно.", "She is always on time", "She's always on time"],
      ["Ми іноді працюємо допізна.", "We sometimes work late"],
      ["Він ніколи не п'є каву.", "He never drinks coffee"],
      ["Як часто ви деплоїте?", "How often do you deploy"],
    ),
  },
  "a1-07": {
    addTheory: [
      tip(
        "Ввічливе прохання — без заперечення: **Could you help me?** Українське «чи не могли б ви» хочеться перекласти як ~~Couldn't you help me?~~, але англійською це звучить як докір: «Невже ви не можете допомогти?»",
      ),
    ],
    goals: [
      "сказати, що вмієш чи можеш: **I can fix it.**;",
      "попросити: **Can you help me?**;",
      "відмовити: **Sorry, I can't right now.**",
    ],
    dialogue: {
      title: "Can you help?",
      setting: "Олена просить Тома допомогти з проблемою. Після can вона додає зайве to.",
      lines: [
        say(
          "Olena",
          "Tom, can you help me? The build fails.",
          "Томе, можеш допомогти? Збірка падає.",
        ),
        say("Tom", "Sure. Can you share your screen?", "Звісно. Можеш показати екран?"),
        say("Olena", "Yes. I can to see the error here.", "Так. Я бачу помилку ось тут."),
        say(
          "Tom",
          "You can see it? OK, I can fix it in a minute.",
          "Бачиш? Добре, я виправлю за хвилину.",
        ),
        say(
          "Olena",
          "Thanks! I can't find the config file.",
          "Дякую! Я не можу знайти файл конфігурації.",
        ),
      ],
      snag: "Олена сказала ~~I can to see~~. Після **can** дієслово йде одразу, **без to**: **I can see the error.** Окремо: «я бачу» про сприйняття англійці часто кажуть саме **I can see**.",
    },
    rule: "**can / can't + дієслово без to**: I can fix it, she can't come. Запитання: **Can** you…?",
    trap: "Українське «можу бачити» або «вмію плавати» підштовхує до ~~can to~~. Після can, як і після інших модальних, **to не ставимо**. І без -s: she can, не ~~she cans~~.",
    summary: {
      points: [
        "can — уміння, можливість, прохання: Can you send it?",
        "can't = cannot.",
        "Після can — дієслово без to і без -s.",
        "Ввічливіше прохання — **Could you…?**",
      ],
      bridge: "Далі — **me, him, them** і наказовий спосіб: **Send me the link.**",
    },
    selfCheck: [
      { q: "Виправ: She can to code in Python.", a: "**She can code in Python.**" },
      { q: "Як ввічливо попросити надіслати файл?", a: "**Can / Could you send me the file?**" },
      { q: "Як сказати «Я не можу знайти файл»?", a: "**I can't find the file.**" },
      { q: "Чи буває she cans?", a: "Ні: **she can**." },
    ],
    drills: drills(
      "a1-07",
      "can / can't + дієслово без to.",
      ["Я можу це виправити.", "I can fix it", "I can fix this"],
      ["Можеш мені допомогти?", "Can you help me", "Could you help me"],
      ["Вона не може прийти.", "She can't come", "She cannot come"],
      ["Я не можу знайти файл.", "I can't find the file", "I cannot find the file"],
      ["Ти можеш показати екран?", "Can you share your screen", "Could you share your screen"],
    ),
  },
  "a1-08": {
    addTheory: [
      tip(
        "Навіть після **and** форма залежить від місця в реченні: **between you and me**, **for him and me** — не ~~between you and I~~. Цю помилку роблять навіть носії, але правильно саме **me**.",
      ),
    ],
    goals: [
      "вживати me, you, him, her, it, us, them після дієслова;",
      "давати інструкції: **Send me the link. Don't push to main.**;",
      "пропонувати: **Let's start.**",
    ],
    dialogue: {
      title: "Send me the link",
      setting:
        "Перед зустріччю Марк і Олена обмінюються посиланнями. Олена вживає I там, де треба me.",
      lines: [
        say("Mark", "Let's start the meeting in five minutes.", "Почнімо зустріч за п'ять хвилин."),
        say("Olena", "OK. Please send I the link.", "Добре. Надішли мені посилання, будь ласка."),
        say(
          "Mark",
          "Send you the link? Sure, check the chat.",
          "Надіслати тобі посилання? Звісно, глянь у чат.",
        ),
        say(
          "Olena",
          "Thanks. Is Anna in the call? I can't see her.",
          "Дякую. Анна на дзвінку? Я її не бачу.",
        ),
        say(
          "Mark",
          "Call her, please. And don't forget the slides.",
          "Подзвони їй, будь ласка. І не забудь слайди.",
        ),
      ],
      snag: "Олена сказала ~~send I the link~~. Після дієслова вживаємо **об'єктну** форму: **send me the link**, call **her**, help **us**. I, she, we — лише для того, хто виконує дію.",
    },
    rule: "Після дієслова й прийменника — **me, you, him, her, it, us, them**. Наказ — дієслово без підмета: **Send**, **Don't push**, **Let's start**.",
    trap: "Українська має відмінки («мені, мене»), але плутанина часто з'являється, коли ім'я замінюють займенником: ~~Tell he~~ → **Tell him**. Англійський наказ не потребує «ти»: просто **Check it.**",
    summary: {
      points: [
        "I → me, he → him, she → her, we → us, they → them.",
        "Наказ: Open the file. Заборона: **Don't** open it.",
        "Пропозиція зробити разом: **Let's** + дієслово.",
        "Please робить наказ ввічливим.",
      ],
      bridge: "Далі — **have / have got**: I have two monitors.",
    },
    selfCheck: [
      { q: "Як сказати «Надішли мені посилання»?", a: "**Send me the link.**" },
      { q: "Виправ: Call she, please.", a: "**Call her, please.**" },
      { q: "Як запропонувати почати?", a: "**Let's start.**" },
      { q: "Як заборонити пушити в main?", a: "**Don't push to main.**" },
    ],
    drills: drills(
      "a1-08",
      "Після дієслова — me / him / her / us / them; наказ — дієслово без підмета.",
      ["Надішли мені посилання.", "Send me the link", "Please send me the link"],
      ["Подзвони їй.", "Call her", "Please call her"],
      ["Не пуш у main.", "Don't push to main", "Do not push to main"],
      ["Почнімо.", "Let's start", "Let's begin"],
      ["Допоможи нам, будь ласка.", "Help us, please", "Please help us"],
    ),
  },
  "a1-09": {
    goals: [
      "сказати, що в тебе є: **I have two monitors.**;",
      "вживати has з he / she / it;",
      "питати й заперечувати: **Do you have…? I don't have…**",
    ],
    dialogue: {
      title: "Home office",
      setting:
        "Колеги порівнюють домашні робочі місця. Олена будує заперечення з have за українською логікою «в мене немає».",
      lines: [
        say("Sara", "Do you have a good chair?", "У тебе хороше крісло?"),
        say("Olena", "Yes, and I have two monitors.", "Так, і в мене два монітори."),
        say(
          "Sara",
          "Lucky you! Do you have a standing desk?",
          "Щасливиця! А стіл для роботи стоячи є?",
        ),
        say("Olena", "No, I haven't a standing desk.", "Ні, такого столу в мене немає."),
        say("Sara", "Me neither. I don't have one too.", "У мене теж. І в мене немає."),
        say("Olena", "Mark has a great one.", "У Марка класний."),
      ],
      snag: "Олена сказала ~~I haven't a standing desk~~. У сучасній (особливо американській) англійській have заперечуємо через do: **I don't have a standing desk.** Форма haven't got — британська й розмовна.",
    },
    rule: "**have** (I / you / we / they) і **has** (he / she / it) — «у мене є». Заперечення й запитання — через **do / does**: I **don't have**, **Does** she **have**…?",
    trap: "Українське «у мене є» будується від «у мене», а англійське — від «я маю»: не ~~At me is a laptop~~, а **I have a laptop**.",
    variant:
      "Британці часто кажуть **I've got** / **Have you got…?**; американці — **I have** / **Do you have…?** Обидва варіанти правильні.",
    summary: {
      points: [
        "I have, she **has**.",
        "I **don't have**, he **doesn't have** (не ~~doesn't has~~).",
        "**Do** you **have**…? **Does** it **have**…?",
        "have got — британський розмовний варіант.",
      ],
      bridge: "Далі — що подобається: **I like coding.**",
    },
    selfCheck: [
      { q: "Як сказати «У неї є машина»?", a: "**She has a car.**" },
      { q: "Виправ: He doesn't has time.", a: "**He doesn't have time.**" },
      { q: "Як запитати «У тебе є хвилинка?»", a: "**Do you have a minute?**" },
      {
        q: "Американський чи британський: Have you got a pen?",
        a: "Британський; американці частіше кажуть **Do you have a pen?**",
      },
    ],
    drills: drills(
      "a1-09",
      "have / has; заперечення й запитання — через do / does.",
      ["У мене два монітори.", "I have two monitors"],
      ["У неї є ноутбук.", "She has a laptop"],
      ["У мене немає часу.", "I don't have time", "I do not have time"],
      ["У тебе є хвилинка?", "Do you have a minute"],
      [
        "У застосунку немає темної теми.",
        "The app doesn't have a dark theme",
        "The app does not have a dark theme",
      ],
    ),
  },
  "a1-10": {
    addTheory: [
      h("«Мені подобається» = I like"),
      p(
        "Українською той, кому подобається, стоїть у давальному відмінку: «**мені** подобається», «**йому** подобається». Англійською він — підмет: **I** like, **he** likes. Тому не ~~Me like~~ і не ~~To me likes~~, а **I like it**, **She likes it**.",
      ),
    ],
    goals: [
      "розповісти, що подобається: **I like coding. I hate meetings.**;",
      "вживати -ing після like, love, enjoy, hate;",
      "запитати про захоплення: **What do you like doing?**",
    ],
    dialogue: {
      title: "After work",
      setting: "Ден питає Олену, що вона любить робити. Після like вона ставить неправильну форму.",
      lines: [
        say("Dan", "What do you like doing after work?", "Що ти любиш робити після роботи?"),
        say("Olena", "I like draw. And I love running.", "Я люблю малювати. І обожнюю бігати."),
        say("Dan", "You like drawing? Cool!", "Любиш малювати? Круто!"),
        say("Olena", "Yes. But I hate cooking.", "Так. Але ненавиджу готувати."),
        say("Dan", "Me too. I enjoy eating, not cooking!", "Я теж. Я люблю їсти, а не готувати!"),
      ],
      snag: "Олена сказала ~~I like draw~~. Після like / love / enjoy / hate про заняття вживаємо **-ing**: **I like drawing.** Далі вона вже правильно: I love **running**, I hate **cooking**.",
    },
    rule: "**like / love / enjoy / hate + дієслово з -ing**: I enjoy coding. Після enjoy — тільки -ing.",
    trap: "Українське «люблю малювати» — з інфінітивом, тому хочеться ~~I like draw~~ або ~~I enjoy to draw~~. Після enjoy інфінітив неможливий: **I enjoy drawing.**",
    summary: {
      points: [
        "like / love / hate + -ing: I like testing.",
        "enjoy — тільки -ing.",
        "Правопис: write → writing, run → running.",
        "What do you like doing? — про захоплення.",
      ],
      bridge: "Далі — злічувані й незлічувані: **some coffee, any questions**.",
    },
    selfCheck: [
      { q: "Виправ: I enjoy to read.", a: "**I enjoy reading.**" },
      { q: "Як запитати, що людина любить робити?", a: "**What do you like doing?**" },
      { q: "Як сказати «Вона ненавидить зустрічі»?", a: "**She hates meetings.**" },
      { q: "Правопис: swim + ing?", a: "**swimming**" },
    ],
    drills: drills(
      "a1-10",
      "like / love / enjoy / hate + -ing.",
      [
        "Я люблю програмувати.",
        "I like coding",
        "I love coding",
        "I like programming",
        "I love programming",
      ],
      ["Вона любить бігати.", "She likes running", "She loves running"],
      ["Ми ненавидимо довгі зустрічі.", "We hate long meetings"],
      [
        "Мені подобається читати документацію.",
        "I like reading documentation",
        "I enjoy reading documentation",
      ],
      ["Що ти любиш робити?", "What do you like doing", "What do you like to do"],
    ),
  },
  "a1-11": {
    goals: [
      "розрізняти злічувані (a bug, bugs) і незлічувані (code, information);",
      "вживати **some** у ствердженнях і **any** у запитаннях і запереченнях;",
      "пропонувати: **Would you like some coffee?**",
    ],
    dialogue: {
      title: "Any questions?",
      setting: "Після демо Марк питає, чи є запитання. Олена додає -s до незлічуваного слова.",
      lines: [
        say("Mark", "Any questions?", "Є запитання?"),
        say(
          "Olena",
          "Yes. Can you send me some informations about the API?",
          "Так. Можеш надіслати інформацію про API?",
        ),
        say(
          "Mark",
          "Some information? Sure. I have some docs.",
          "Інформацію? Звісно. У мене є документація.",
        ),
        say(
          "Olena",
          "Thanks. I don't have any access to the server.",
          "Дякую. У мене немає доступу до сервера.",
        ),
        say("Mark", "I can give you access today.", "Можу дати доступ сьогодні."),
      ],
      snag: "Олена сказала ~~informations~~. **Information** незлічуване — без -s і без a. Так само **advice**, **feedback**, **software**, **code**: some feedback, a piece of advice.",
    },
    rule: "Незлічувані (code, information, feedback, advice, software) — **без a і без -s**. **some** — у ствердженнях, **any** — у запитаннях і запереченнях.",
    trap: "В українській «інформації», «поради» мають множину, а в англійській ні: ~~informations~~, ~~advices~~, ~~softwares~~ — помилки.",
    falseFriends: [["information", "відомості (незлічуване)", "інформації у множині"]],
    summary: {
      points: [
        "Злічувані: a bug, two bugs. Незлічувані: code, water, feedback.",
        "some — ствердження: I have some questions.",
        "any — запитання й заперечення: Do you have any questions? I don't have any.",
        "Пропозиція: Would you like **some** coffee? — тут some.",
      ],
      bridge: "Далі — скільки: **How much time? How many users?**",
    },
    selfCheck: [
      {
        q: "Виправ: Can you give me an advice?",
        a: "**Can you give me some advice / a piece of advice?**",
      },
      { q: "Some чи any: Do you have ___ bugs?", a: "**any**" },
      {
        q: "Чому Would you like some tea? — some, хоча це запитання?",
        a: "Це пропозиція, ми очікуємо «так».",
      },
      { q: "Множина від feedback?", a: "Немає: **feedback** незлічуване." },
    ],
    drills: drills(
      "a1-11",
      "Незлічувані — без a і -s; some — ствердження, any — запитання й заперечення.",
      ["У мене є кілька запитань.", "I have some questions"],
      ["У тебе є запитання?", "Do you have any questions"],
      [
        "У мене немає доступу.",
        "I don't have any access",
        "I don't have access",
        "I do not have any access",
      ],
      ["Надішли мені інформацію.", "Send me the information", "Send me some information"],
      ["Хочеш кави?", "Would you like some coffee", "Do you want some coffee"],
    ),
  },
  "a1-12": {
    addTheory: [
      h("Незлічувані — з дієсловом в однині"),
      p(
        "Якщо іменник незлічуваний, дієслово після нього в однині, навіть коли українське слово в множині: **The money is** on the card (гроші — на картці). **The news is** good (новини добрі). **Her hair is** long (у неї довге волосся). **The information is** correct.",
      ),
    ],
    goals: [
      "питати про кількість: **How much time? How many users?**;",
      "вживати much з незлічуваними, many — зі злічуваними, a lot of — з усіма;",
      "оцінити обсяг задачі.",
    ],
    dialogue: {
      title: "How long will it take?",
      setting: "Марк оцінює задачу з Оленою. Олена плутає much і many.",
      lines: [
        say(
          "Mark",
          "How much time do you need for the form?",
          "Скільки часу тобі потрібно на форму?",
        ),
        say("Olena", "Two days. There are much fields.", "Два дні. Там багато полів."),
        say("Mark", "Many fields? How many?", "Багато полів? Скільки?"),
        say("Olena", "Twenty. And a lot of validation.", "Двадцять. І багато валідації."),
        say(
          "Mark",
          "OK, we don't have much time, but two days is fine.",
          "Добре, часу небагато, але два дні — нормально.",
        ),
      ],
      snag: "Олена сказала ~~much fields~~. Fields злічувані, тому **many fields**. **Much** — для незлічуваних: much time, much code. Якщо сумніваєшся — **a lot of** підходить до всього.",
    },
    rule: "**many** + злічувані (many bugs), **much** + незлічувані (much time), **a lot of** — з обома. Запитання: **How many…? / How much…?**",
    trap: "Українське «багато» одне на всі випадки. Англійською вибір залежить від слова: many users, але much traffic.",
    summary: {
      points: [
        "How many users? How much memory?",
        "much і many найчастіше в запитаннях і запереченнях: not much time.",
        "У ствердженнях природніше a lot of: We have a lot of users.",
        "a few (кілька) — злічувані, a little (трохи) — незлічувані.",
      ],
      bridge: "Далі — що відбувається зараз: **I'm working on a bug.**",
    },
    selfCheck: [
      { q: "Much чи many: How ___ tests?", a: "**many**" },
      { q: "Much чи many: We don't have ___ time.", a: "**much**" },
      { q: "Як сказати «У нас багато користувачів»?", a: "**We have a lot of users.**" },
      { q: "Як запитати, скільки коштує?", a: "**How much is it? / How much does it cost?**" },
    ],
    drills: drills(
      "a1-12",
      "many — злічувані, much — незлічувані, a lot of — обидва.",
      ["Скільки в тебе часу?", "How much time do you have"],
      ["Скільки користувачів?", "How many users"],
      ["У нас небагато часу.", "We don't have much time", "We do not have much time"],
      ["У нас багато багів.", "We have a lot of bugs", "We have many bugs"],
      ["Скільки це коштує?", "How much does it cost", "How much is it"],
    ),
  },
  "a1-13": {
    drills: drills(
      "a1-13",
      "am / is / are + дієслово з -ing — те, що відбувається зараз.",
      [
        "Я зараз лагоджу баг.",
        "I am fixing a bug now",
        "I'm fixing a bug now",
        "I'm fixing a bug right now",
      ],
      ["Вона тестує застосунок.", "She is testing the app", "She's testing the app"],
      [
        "Ми працюємо над сторінкою оплати.",
        "We are working on the payment page",
        "We're working on the payment page",
      ],
      [
        "Вони чекають на клієнта.",
        "They are waiting for the client",
        "They're waiting for the client",
      ],
      ["Що ти робиш?", "What are you doing"],
    ),
  },
  "a1-14": {
    goals: [
      "питати про процес: **Are you sharing your screen?**;",
      "заперечувати: **I'm not working on it now.**;",
      "коротко відповідати: **Yes, I am. / No, she isn't.**",
    ],
    dialogue: {
      title: "Can you see my screen?",
      setting:
        "На дзвінку Олена перевіряє, чи всі бачать її екран. Одне запитання вона ставить з do.",
      lines: [
        say("Olena", "Do you seeing my screen?", "Ви бачите мій екран?"),
        say(
          "Mark",
          "Are you sharing it? I see only your camera.",
          "Ти його показуєш? Я бачу лише твою камеру.",
        ),
        say("Olena", "Wait… Am I sharing now?", "Зачекай… Тепер показую?"),
        say("Mark", "Yes, you are. We can see the design.", "Так. Ми бачимо дизайн."),
        say(
          "Olena",
          "Great. Anna isn't speaking — is she muted?",
          "Чудово. Анна мовчить — у неї вимкнений мікрофон?",
        ),
      ],
      snag: "Олена змішала два часи: ~~Do you seeing~~. У Present Continuous запитання будують з **am / is / are**, а не do: **Are you sharing…?** А see — дієслово сприйняття, тож природніше **Can you see my screen?**",
    },
    rule: "Present Continuous: запитання — **Am / Is / Are** + хто + -ing? Заперечення — **am not / isn't / aren't** + -ing. Do тут не потрібне.",
    trap: "Після Present Simple рука тягнеться до do: ~~Do you working?~~ У Continuous помічник — завжди **to be**.",
    summary: {
      points: [
        "Are you working? Is it loading? Am I sharing?",
        "I'm not listening. He isn't coding. They aren't waiting.",
        "Yes, I am. / No, it isn't.",
        "Wh-запитання: What **are** you **doing**? Why **is** it **failing**?",
      ],
      bridge: "Далі — головне: коли Present Simple, а коли Continuous: **I work vs I'm working**.",
    },
    selfCheck: [
      { q: "Як запитати «Ти показуєш екран?»", a: "**Are you sharing your screen?**" },
      { q: "Виправ: Does it loading?", a: "**Is it loading?**" },
      { q: "Як сказати «Я зараз не працюю над цим»?", a: "**I'm not working on it now.**" },
      { q: "Як запитати «Чому тест падає (зараз)?»", a: "**Why is the test failing?**" },
    ],
    drills: drills(
      "a1-14",
      "Am / is / are + хто + -ing; заперечення — not.",
      ["Ти показуєш екран?", "Are you sharing your screen"],
      ["Сторінка завантажується?", "Is the page loading"],
      ["Я зараз не працюю над цим.", "I am not working on it now", "I'm not working on it now"],
      ["Чому тест падає?", "Why is the test failing"],
      [
        "Вони не слухають.",
        "They are not listening",
        "They aren't listening",
        "They're not listening",
      ],
    ),
  },
  "a1-15": {
    goals: [
      "вибирати між **I work** (взагалі) і **I'm working** (зараз, тимчасово);",
      "не ставити в Continuous дієслова стану: know, want, need, like;",
      "описати звичайний день і сьогоднішній у двох реченнях.",
    ],
    dialogue: {
      title: "Busy week",
      setting:
        "Марк розпитує Олену про задачі. В одній відповіді вона ставить дієслово стану в Continuous.",
      lines: [
        say("Mark", "Do you usually work on Fridays?", "Ти зазвичай працюєш по п'ятницях?"),
        say(
          "Olena",
          "Yes, but this week I'm working on Saturday too.",
          "Так, але цього тижня працюю ще й у суботу.",
        ),
        say("Mark", "Why? Is the release soon?", "Чому? Скоро реліз?"),
        say(
          "Olena",
          "Yes. I'm needing more time for the tests.",
          "Так. Мені потрібно більше часу на тести.",
        ),
        say(
          "Mark",
          "I see — you need more time. I know the feeling.",
          "Розумію — тобі потрібно більше часу. Знайоме відчуття.",
        ),
      ],
      snag: "Олена сказала ~~I'm needing~~. **Need**, **know**, **want**, **like**, **understand** — дієслова **стану**, а не дії, і їх не ставлять у Continuous навіть про «зараз»: **I need more time**. А **I'm working on Saturday** — правильно: тимчасово, цього тижня.",
    },
    rule: "Взагалі, звичка → **Present Simple** (I work). Зараз або тимчасово → **Present Continuous** (I'm working). Дієслова стану (know, want, need) — лише Simple.",
    trap: "Українське «працюю» — і взагалі, і зараз. Англійською питай себе: **звичка чи процес зараз?** І пам'ятай про стан: ~~I'm knowing~~, ~~I'm wanting~~ — помилки.",
    summary: {
      points: [
        "Simple: usually, every day, always. Continuous: now, at the moment, this week.",
        "She works here (постійно) ≠ She's working here (тимчасово).",
        "Дієслова стану: know, understand, want, need, like, love, believe, mean.",
        "have: I have a car (стан), але I'm having lunch (дія).",
      ],
      bridge: "Далі — ввічливо просити й хотіти: **I'd like a coffee**, **I need to go**.",
    },
    selfCheck: [
      { q: "Simple чи Continuous: Look! It ___ (rain).", a: "**is raining** — зараз." },
      { q: "Виправ: I'm understanding you.", a: "**I understand you.**" },
      {
        q: "Чим He works from home відрізняється від He's working from home?",
        a: "Перше — постійно, друге — зараз чи тимчасово.",
      },
      { q: "Чому можна I'm having lunch?", a: "Тут have — дія (обідати), а не стан (мати)." },
    ],
    drills: drills(
      "a1-15",
      "Звичка — Present Simple, зараз чи тимчасово — Continuous; дієслова стану — Simple.",
      ["Я зазвичай працюю з дому.", "I usually work from home"],
      [
        "Цього тижня я працюю в офісі.",
        "This week I am working in the office",
        "This week I'm working in the office",
        "I'm working in the office this week",
      ],
      ["Мені потрібно більше часу.", "I need more time"],
      ["Я знаю відповідь.", "I know the answer"],
      ["Що ти зараз робиш?", "What are you doing now", "What are you doing right now"],
    ),
  },
  "a1-16": {
    addTheory: [
      tip(
        "На **Would you like…?** відповідають **Yes, please** або **No, thank you**. ~~Yes, I like~~ — помилка: вас питають, чи налити чаю, а не про ваші смаки.",
      ),
      h("«Мені потрібно» = I need"),
      p(
        "Як і з like, українське «**мені** потрібно / треба» англійською будується від «я»: **I need** a laptop. **I need to** go. Про іншу людину — з -s: **She needs** more time. Не ~~Me need~~ і не ~~To me is needed~~.",
      ),
    ],
    goals: [
      "ввічливо попросити: **I'd like a coffee. I'd like to ask…**;",
      "вживати want / need / would like + **to** + дієслово;",
      "запропонувати: **Would you like to join?**",
    ],
    dialogue: {
      title: "Lunch order",
      setting: "Команда замовляє обід. Олена після want пропускає to.",
      lines: [
        say("Sara", "Would you like to order lunch with us?", "Хочеш замовити обід із нами?"),
        say(
          "Olena",
          "Yes, please! I want order a salad.",
          "Так, будь ласка! Я хочу замовити салат.",
        ),
        say("Sara", "You want to order a salad? OK.", "Хочеш замовити салат? Добре."),
        say("Olena", "And I'd like a coffee, please.", "І каву, будь ласка."),
        say("Sara", "Sure. I need to pay first.", "Звісно. Мені спершу треба оплатити."),
      ],
      snag: "Олена сказала ~~I want order~~. Після want, need, would like дієслово йде з **to**: **I want to order a salad.** На відміну від can, де to не потрібне.",
    },
    rule: "**want / need / would like + to + дієслово**: I need **to** go. I'd like **to** ask. З іменником — без to: I'd like **a coffee**.",
    trap: "Після can ми вивчили «без to», і правило переноситься помилково: ~~I want go~~. Тут **to обов'язкове**. І **I'd like** ввічливіше за I want у проханнях.",
    summary: {
      points: [
        "I'd like = I would like — ввічливе «хотів би».",
        "I'd like a coffee. I'd like to ask a question.",
        "want / need + to + дієслово.",
        "Пропозиція: Would you like to join? Would you like some tea?",
      ],
      bridge: "Далі — порівняння: **faster, better, more reliable**.",
    },
    selfCheck: [
      { q: "Виправ: I need go now.", a: "**I need to go now.**" },
      { q: "Ввічливо: «Я хотів би запитати».", a: "**I'd like to ask a question.**" },
      { q: "Як запропонувати приєднатися?", a: "**Would you like to join (us)?**" },
      {
        q: "Чому після can без to, а після want з to?",
        a: "Can — модальне дієслово; want — звичайне, після нього to + дієслово.",
      },
    ],
    drills: drills(
      "a1-16",
      "want / need / would like + to + дієслово; з іменником — без to.",
      ["Я хотів би каву.", "I'd like a coffee", "I would like a coffee", "I'd like coffee"],
      ["Мені треба піти.", "I need to go", "I have to go"],
      ["Я хочу замовити салат.", "I want to order a salad"],
      ["Хочеш приєднатися?", "Would you like to join", "Do you want to join"],
      [
        "Я хотів би поставити запитання.",
        "I'd like to ask a question",
        "I would like to ask a question",
      ],
    ),
  },
  "a1-17": {
    addTheory: [
      warn(
        "На слух **than** і **then** майже однакові, але це різні слова: **than** — «ніж» (faster **than** before), **then** — «потім, тоді» (First test it, **then** deploy). Якщо українською стоїть «ніж» — пиши than.",
      ),
    ],
    goals: [
      "порівнювати: **faster, cheaper, more reliable**;",
      "вживати **than**: React is faster than…;",
      "пам'ятати винятки: good → better, bad → worse.",
    ],
    dialogue: {
      title: "Which laptop?",
      setting:
        "Олена радиться з Томом, який ноутбук купити. Один порівняльний ступінь вона утворює двічі.",
      lines: [
        say("Olena", "Which laptop is better for design?", "Який ноутбук кращий для дизайну?"),
        say(
          "Tom",
          "This one. It's faster and the screen is bigger.",
          "Цей. Він швидший і екран більший.",
        ),
        say("Olena", "But it's more expensiver.", "Але він дорожчий."),
        say(
          "Tom",
          "Yes, it's more expensive, but it's lighter than the old one.",
          "Так, дорожчий, але легший за старий.",
        ),
        say(
          "Olena",
          "OK, lighter is good. I travel a lot.",
          "Добре, легший — це добре. Я багато їжджу.",
        ),
      ],
      snag: "Олена сказала ~~more expensiver~~ — і more, і -er одночасно. Довгі прикметники порівнюємо **тільки через more**: **more expensive**; короткі — **тільки -er**: faster, lighter.",
    },
    rule: "Короткі прикметники + **-er** (fast → faster), довгі — **more** + прикметник (more reliable). Порівнюємо через **than**. good → **better**, bad → **worse**.",
    trap: "Українське «ніж / за» перекладається одним **than**: faster **than** Chrome, не ~~faster that~~ і не ~~faster as~~.",
    summary: {
      points: [
        "fast → faster, big → bigger, easy → easier.",
        "reliable → more reliable, expensive → more expensive.",
        "good → better, bad → worse, far → further.",
        "Не подвоюй: ~~more faster~~.",
      ],
      bridge: "Далі — найвищий ступінь: **the best tool for the job**.",
    },
    selfCheck: [
      { q: "Порівняльний від big і easy?", a: "**bigger**, **easier**." },
      { q: "Виправ: This server is more fast.", a: "**This server is faster.**" },
      { q: "Як сказати «Це краще, ніж раніше»?", a: "**It's better than before.**" },
      { q: "Порівняльний від bad?", a: "**worse**" },
    ],
    drills: drills(
      "a1-17",
      "Короткий прикметник + -er, довгий — more; порівнюємо через than.",
      ["Цей ноутбук швидший.", "This laptop is faster"],
      ["Новий сервер надійніший.", "The new server is more reliable"],
      ["Це краще, ніж раніше.", "It's better than before", "It is better than before"],
      ["Python легший за C++.", "Python is easier than C++"],
      [
        "Сьогодні гірше, ніж учора.",
        "Today is worse than yesterday",
        "It's worse than yesterday",
        "It is worse than yesterday",
      ],
    ),
  },
  "a1-18": {
    goals: [
      "казати про найкраще й найгірше: **the fastest, the most popular**;",
      "пам'ятати **the** перед найвищим ступенем;",
      "обґрунтувати вибір інструменту.",
    ],
    dialogue: {
      title: "The best tool",
      setting: "Команда обирає інструмент для тестування. Олена пропускає the.",
      lines: [
        say(
          "Mark",
          "Which tool is the best for end-to-end tests?",
          "Який інструмент найкращий для e2e-тестів?",
        ),
        say(
          "Olena",
          "I think Playwright is best option.",
          "Думаю, Playwright — найкращий варіант.",
        ),
        say("Mark", "The best option? Why?", "Найкращий? Чому?"),
        say("Olena", "It's the fastest and the most stable.", "Він найшвидший і найстабільніший."),
        say("Tom", "And it's the easiest to set up.", "І його найлегше налаштувати."),
      ],
      snag: "Олена сказала ~~best option~~ без артикля. Найвищий ступінь майже завжди з **the**: **the best option**, the fastest, the most stable — бо «найкращий» може бути лише один.",
    },
    rule: "Найвищий ступінь: **the + -est** (the fastest) або **the most** + довгий прикметник (the most popular). good → **the best**, bad → **the worst**.",
    trap: "В українській артикля немає, тож легко сказати ~~It's best tool~~. З найвищим ступенем **the** обов'язкове.",
    summary: {
      points: [
        "fast → the fastest, easy → the easiest, big → the biggest.",
        "popular → the most popular.",
        "good → the best, bad → the worst.",
        "Часто з in / of: the best in the team, the fastest of all.",
      ],
      bridge: "Далі — минуле: **I was on a call.**",
    },
    selfCheck: [
      { q: "Найвищий від good і bad?", a: "**the best**, **the worst**." },
      { q: "Як сказати «найпопулярніша мова»?", a: "**the most popular language**" },
      { q: "Що пропущено: It's fastest server?", a: "Артикль: **the fastest server**." },
      { q: "Найвищий від big?", a: "**the biggest**" },
    ],
    drills: drills(
      "a1-18",
      "the + -est або the most; good → the best.",
      [
        "Це найкращий інструмент.",
        "This is the best tool",
        "It's the best tool",
        "It is the best tool",
      ],
      ["Python — найпопулярніша мова.", "Python is the most popular language"],
      [
        "Це найшвидший сервер.",
        "This is the fastest server",
        "It's the fastest server",
        "It is the fastest server",
      ],
      ["Це найгірший баг.", "This is the worst bug", "It's the worst bug", "It is the worst bug"],
      ["Вона найкраща в команді.", "She is the best in the team", "She's the best in the team"],
    ),
  },
  "a1-19": {
    goals: [
      "сказати, де був і яким щось було: **I was on a call. The tests were green.**;",
      "вживати was / were і there was / there were;",
      "питати: **Were you at the meeting?**",
    ],
    dialogue: {
      title: "Where were you?",
      setting: "Марк питає Олену, чому її не було на зустрічі. Олена вживає was із they.",
      lines: [
        say("Mark", "Where were you at ten?", "Де ти була о десятій?"),
        say("Olena", "I was on a call with the client.", "На дзвінку з клієнтом."),
        say("Mark", "How was it?", "Як пройшло?"),
        say("Olena", "Good. They was happy with the design.", "Добре. Їм сподобався дизайн."),
        say(
          "Mark",
          "They were happy? Great. Were there any questions?",
          "Вони були задоволені? Чудово. Були запитання?",
        ),
        say("Olena", "There were two small questions.", "Було два невеликі запитання."),
      ],
      snag: "Олена сказала ~~They was~~. Was — для I / he / she / it, **were** — для you / we / they: **They were happy.**",
    },
    rule: "**was** — I / he / she / it, **were** — you / we / they. **There was** + однина, **there were** + множина.",
    trap: "Українське «був / були» змінюється за родом і числом, а англійське — тільки за числом і займенником. Найчастіша помилка — ~~they was~~ і ~~you was~~.",
    summary: {
      points: [
        "I was, it was; you were, we were, they were.",
        "Заперечення: wasn't, weren't.",
        "Запитання: Was it…? Were you…?",
        "There was a problem. There were two problems.",
      ],
      bridge: "Далі — що зробив: **I fixed the bug.**",
    },
    selfCheck: [
      { q: "Was чи were: The tests ___ green.", a: "**were**" },
      { q: "Як запитати «Ти був на зустрічі?»", a: "**Were you at the meeting?**" },
      { q: "Як сказати «Була проблема»?", a: "**There was a problem.**" },
      { q: "Виправ: You was right.", a: "**You were right.**" },
    ],
    drills: drills(
      "a1-19",
      "was — I / he / she / it, were — you / we / they.",
      ["Я був на дзвінку.", "I was on a call"],
      ["Вони були задоволені.", "They were happy"],
      ["Ти був на зустрічі?", "Were you at the meeting", "Were you in the meeting"],
      ["Була проблема з сервером.", "There was a problem with the server"],
      ["Тести не були зелені.", "The tests were not green", "The tests weren't green"],
    ),
  },
  "a1-20": {
    goals: [
      "розповісти, що зробив: **I fixed the bug. We deployed it.**;",
      "утворювати -ed і правильно його вимовляти: /t/, /d/, /ɪd/;",
      "використати маркери минулого: yesterday, last week, ago.",
    ],
    dialogue: {
      title: "Yesterday",
      setting:
        "На стендапі Олена розповідає про вчорашню роботу. Одне дієслово вона лишає в теперішньому часі.",
      lines: [
        say("Mark", "What did you do yesterday?", "Що ти робила вчора?"),
        say(
          "Olena",
          "I fixed the menu bug and I update the styles.",
          "Виправила баг у меню й оновила стилі.",
        ),
        say("Mark", "You updated the styles too? Great.", "Ще й стилі оновила? Чудово."),
        say(
          "Olena",
          "Yes, and I tested everything on mobile.",
          "Так, і все протестувала на мобільному.",
        ),
        say("Mark", "Thanks. We deployed it last night.", "Дякую. Ми задеплоїли це вчора ввечері."),
      ],
      snag: "Олена почала правильно (**fixed**), а потім сказала ~~I update~~. Про вчора всі дієслова — у минулому: **I updated the styles**. -ed після t і d вимовляється як окремий склад: updat**ed** /ɪd/.",
    },
    rule: "Past Simple правильних дієслів — **+ed** для всіх осіб: I work**ed**, she fix**ed**, they deploy**ed**.",
    trap: "В українському оповіданні «вчора я лагоджу баг, і тут…» буває теперішній час. В англійській розповіді про минуле дієслова лишаються в Past: **I fixed**, **I updated**.",
    summary: {
      points: [
        "+ed: worked; +d: used; y → ied: tried; подвоєння: stopped.",
        "Вимова: /t/ після глухих (fixed), /d/ після дзвінких (played), /ɪd/ після t, d (tested, added).",
        "Маркери: yesterday, last week, two days ago, in 2024.",
        "Форма однакова для всіх: I / she / they worked.",
      ],
      bridge: "Далі — неправильні дієслова: **I wrote the code**, **we built it**.",
    },
    selfCheck: [
      { q: "Past від try і stop?", a: "**tried**, **stopped**." },
      { q: "Як вимовляється -ed у tested?", a: "/ɪd/ — окремий склад." },
      { q: "Як сказати «два дні тому»?", a: "**two days ago**" },
      { q: "Як сказати «Ми задеплоїли це вчора»?", a: "**We deployed it yesterday.**" },
    ],
    drills: drills(
      "a1-20",
      "Past Simple правильних дієслів: + -ed для всіх осіб.",
      ["Я виправив баг.", "I fixed the bug"],
      ["Ми задеплоїли це вчора.", "We deployed it yesterday"],
      ["Вона протестувала форму.", "She tested the form"],
      ["Вони оновили бібліотеку минулого тижня.", "They updated the library last week"],
      ["Я спробував ще раз.", "I tried again"],
    ),
  },
  "a1-21": {
    goals: [
      "вживати 30 найчастіших неправильних дієслів у минулому;",
      "розповісти про вчорашній день: **I wrote the code, I went home.**;",
      "не додавати -ed до неправильних дієслів.",
    ],
    dialogue: {
      title: "The demo",
      setting:
        "Олена розповідає Прії, як пройшло демо. Одне неправильне дієслово вона «виправляє» за правилом -ed.",
      lines: [
        say("Priya", "How was the demo?", "Як пройшло демо?"),
        say(
          "Olena",
          "Great! I maked the slides and Tom wrote the code.",
          "Чудово! Я зробила слайди, а Том написав код.",
        ),
        say(
          "Priya",
          "You made the slides? They looked nice.",
          "Ти робила слайди? Вони гарно виглядали.",
        ),
        say(
          "Olena",
          "Thanks. The client saw everything and said yes.",
          "Дякую. Клієнт усе побачив і сказав «так».",
        ),
        say("Priya", "Wow. Then we went for coffee, right?", "Ого. А потім ми пішли на каву, так?"),
      ],
      snag: "Олена сказала ~~maked~~. **Make** — неправильне дієслово: **made**. Неправильні дієслова доводиться вчити напам'ять: write → wrote, see → saw, say → said, go → went.",
    },
    rule: "Неправильні дієслова мають **власну** форму минулого: go → **went**, write → **wrote**, make → **made**. Вона одна для всіх осіб.",
    trap: "Логіка «додам -ed» підводить: ~~goed~~, ~~buyed~~, ~~writed~~. Якщо дієслово часте — найімовірніше, воно неправильне. Перевір у таблиці «Правила → Неправильні дієслова».",
    summary: {
      points: [
        "be → was/were, do → did, have → had, go → went, make → made.",
        "write → wrote, read → read /red/, see → saw, say → said, get → got.",
        "build → built, send → sent, take → took, give → gave, find → found.",
        "Вчи групами за схожістю: send/sent, build/built, spend/spent.",
      ],
      bridge: "Далі — заперечення й запитання в минулому: **Did you deploy it? I didn't.**",
    },
    selfCheck: [
      { q: "Past від go, buy, think?", a: "**went**, **bought**, **thought**." },
      { q: "Виправ: I sended the email.", a: "**I sent the email.**" },
      { q: "Як звучить read у минулому?", a: "/red/, як колір red." },
      { q: "Як сказати «Ми побудували новий сервіс»?", a: "**We built a new service.**" },
    ],
    drills: drills(
      "a1-21",
      "Неправильні дієслова мають власну форму минулого.",
      ["Я написав код.", "I wrote the code"],
      ["Вона надіслала лист.", "She sent the email", "She sent an email"],
      ["Ми пішли додому.", "We went home"],
      ["Він зробив слайди.", "He made the slides"],
      ["Вони побудували новий сервіс.", "They built a new service"],
    ),
  },
  "a1-22": {
    goals: [
      "питати про минуле: **Did you deploy it?**;",
      "заперечувати: **I didn't see the message.**;",
      "пам'ятати, що після did — початкова форма.",
    ],
    dialogue: {
      title: "Did you deploy it?",
      setting: "Марк перевіряє, чи пішов фікс на прод. Олена двічі позначає минуле.",
      lines: [
        say("Mark", "Did you deploy the fix?", "Ти задеплоїла фікс?"),
        say(
          "Olena",
          "No, I didn't deployed it. The tests failed.",
          "Ні, не задеплоїла. Тести впали.",
        ),
        say(
          "Mark",
          "You didn't deploy it — OK. Why did they fail?",
          "Не задеплоїла — зрозуміло. Чому вони впали?",
        ),
        say("Olena", "I don't know. I didn't see the logs yet.", "Не знаю. Ще не дивилася логи."),
        say("Mark", "Did you ask Tom?", "Ти питала Тома?"),
      ],
      snag: "Олена сказала ~~didn't deployed~~. Минуле вже показує **did**, тому дієслово після нього — у **початковій** формі: **I didn't deploy it.** Так само в запитанні: Did you **ask**…?",
    },
    rule: "Минуле заперечення й запитання: **didn't / Did** + дієслово в **початковій формі**: I didn't **go**, Did you **see**…?",
    trap: "Хочеться позначити минуле двічі: ~~Did you saw~~, ~~I didn't went~~. Минуле вже в did — дієслово «відпочиває».",
    summary: {
      points: [
        "I didn't go. She didn't write it.",
        "Did you see it? — Yes, I did. / No, I didn't.",
        "Wh-запитання: Why did it fail? Where did you put it?",
        "Was / were — без did: Were you there? I wasn't.",
      ],
      bridge: "Далі — плани: **I'm going to refactor it.**",
    },
    selfCheck: [
      { q: "Виправ: Did you sent it?", a: "**Did you send it?**" },
      { q: "Як сказати «Я не бачив повідомлення»?", a: "**I didn't see the message.**" },
      { q: "Як запитати «Чому це впало?»", a: "**Why did it fail?**" },
      { q: "Чи потрібне did з was?", a: "Ні: **Were you there?** **I wasn't.**" },
    ],
    drills: drills(
      "a1-22",
      "didn't / Did + початкова форма дієслова.",
      ["Ти задеплоїв це?", "Did you deploy it"],
      ["Я не бачив повідомлення.", "I didn't see the message", "I did not see the message"],
      ["Чому тест упав?", "Why did the test fail"],
      ["Вона не надіслала звіт.", "She didn't send the report", "She did not send the report"],
      ["Ти питав Тома?", "Did you ask Tom"],
    ),
  },
  "a1-23": {
    goals: [
      "розповідати про плани: **I'm going to refactor it.**;",
      "питати про наміри: **What are you going to do?**;",
      "робити прогноз за ознаками: **It's going to fail.**",
    ],
    dialogue: {
      title: "Plans for the sprint",
      setting:
        "На плануванні Олена розповідає, що збирається робити. В одній фразі вона губить to be.",
      lines: [
        say("Mark", "What are you going to do this sprint?", "Що ти плануєш робити цього спринту?"),
        say(
          "Olena",
          "I going to redesign the settings page.",
          "Я збираюся переробити сторінку налаштувань.",
        ),
        say("Mark", "You're going to redesign it? Good.", "Збираєшся переробити? Добре."),
        say("Olena", "And Tom is going to update the API.", "А Том збирається оновити API."),
        say(
          "Mark",
          "Look at the backlog — it's going to be a busy sprint.",
          "Глянь на беклог — спринт буде насичений.",
        ),
      ],
      snag: "Олена сказала ~~I going to~~ без to be. **Be going to** складається з трьох частин: **am / is / are + going to + дієслово**: **I'm going to redesign it.**",
    },
    rule: "**am / is / are + going to + дієслово** — план або намір, вирішений заздалегідь, чи прогноз за тим, що вже видно.",
    trap: "Українське «я збираюся» — одне дієслово, тож to be легко загубити: ~~I going to~~. Потрібні всі частини: I**'m going to**.",
    summary: {
      points: [
        "I'm going to + дієслово — заздалегідь вирішений план.",
        "Are you going to…? I'm not going to…",
        "Прогноз за ознаками: Look at the clouds — it's going to rain.",
        "У розмові: gonna = going to (лише вимова, не писати в листах).",
      ],
      bridge: "Останній урок A1 — сполучники **and, but, because, so** й повторення рівня.",
    },
    selfCheck: [
      { q: "Виправ: She going to call.", a: "**She's going to call.**" },
      {
        q: "Як запитати про плани на вихідні?",
        a: "**What are you going to do at the weekend / on the weekend?**",
      },
      { q: "Як сказати «Я не збираюся це переписувати»?", a: "**I'm not going to rewrite it.**" },
      {
        q: "Коли going to — прогноз?",
        a: "Коли вже є ознаки: The build is slow — it's going to fail.",
      },
    ],
    drills: drills(
      "a1-23",
      "am / is / are + going to + дієслово.",
      [
        "Я збираюся переписати це.",
        "I'm going to rewrite it",
        "I am going to rewrite it",
        "I'm going to rewrite this",
      ],
      ["Що ти збираєшся робити?", "What are you going to do"],
      [
        "Вона збирається подзвонити клієнту.",
        "She's going to call the client",
        "She is going to call the client",
      ],
      [
        "Ми не збираємося деплоїти сьогодні.",
        "We're not going to deploy today",
        "We are not going to deploy today",
        "We aren't going to deploy today",
      ],
      ["Буде дощ.", "It's going to rain", "It is going to rain"],
    ),
  },
  "a1-24": {
    goals: [
      "з'єднувати думки: **and, but, because, so, or**;",
      "пояснювати причину й наслідок: **because** vs **so**;",
      "розповісти про свій тиждень зв'язним текстом.",
    ],
    dialogue: {
      title: "Why so late?",
      setting: "Олена пояснює, чому затримується задача. Вона плутає because і so.",
      lines: [
        say("Mark", "Why is the task late?", "Чому задача запізнюється?"),
        say(
          "Olena",
          "The API changed, because I rewrote the form.",
          "Змінився API, тому я переписала форму.",
        ),
        say("Mark", "So you rewrote the form. I see.", "Тож ти переписала форму. Зрозумів."),
        say(
          "Olena",
          "Yes, and I tested it, but it's not ready yet.",
          "Так, і протестувала, але вона ще не готова.",
        ),
        say(
          "Mark",
          "OK. Do you need help or more time?",
          "Добре. Тобі потрібна допомога чи більше часу?",
        ),
      ],
      snag: "Олена сказала ~~The API changed, because I rewrote the form~~ — вийшло, ніби API змінився **через** те, що вона переписала форму. Треба **so** (тому, отже): **The API changed, so I rewrote the form.** **Because** вводить причину: I rewrote the form **because** the API changed.",
    },
    rule: "**because** + причина, **so** + наслідок. **and** — додає, **but** — протиставляє, **or** — вибір.",
    trap: "Українське «тому» означає і «тому що», і «тому, отже». Англійською це різні слова: **because** (бо) ≠ **so** (тож).",
    summary: {
      points: [
        "I was tired, **so** I went home. I went home **because** I was tired.",
        "and — і; but — але; or — або.",
        "Кома зазвичай перед so і but.",
        "Ти пройшов увесь A1: Present Simple і Continuous, can, have, порівняння, Past Simple, going to.",
      ],
      bridge:
        "Наступний крок — тест рівня A1. Потім рівень A2 починається з повторення минулого: **Last sprint**.",
    },
    selfCheck: [
      { q: "Because чи so: It was late, ___ we stopped.", a: "**so**" },
      { q: "Because чи so: We stopped ___ it was late.", a: "**because**" },
      {
        q: "Як сказати «Я хочу допомогти, але я зайнятий»?",
        a: "**I want to help, but I'm busy.**",
      },
      { q: "Як запитати «Чай чи кава?»", a: "**Tea or coffee?**" },
    ],
    drills: drills(
      "a1-24",
      "because — причина, so — наслідок, but — протиставлення.",
      [
        "Я втомився, тож пішов додому.",
        "I was tired, so I went home",
        "I was tired so I went home",
      ],
      ["Я пішов додому, бо втомився.", "I went home because I was tired"],
      [
        "Я хочу допомогти, але я зайнятий.",
        "I want to help, but I'm busy",
        "I want to help but I'm busy",
        "I want to help, but I am busy",
      ],
      ["Чай чи кава?", "Tea or coffee"],
      [
        "API змінився, тож я переписав форму.",
        "The API changed, so I rewrote the form",
        "The API changed so I rewrote the form",
      ],
    ),
  },
};
