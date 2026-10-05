import type { ReferenceSection } from "./types";

/**
 * "Learn by heart" material. Each section is tied to the level where it is
 * first needed, so the page grows together with the course.
 */
export const reference: ReferenceSection[] = [
  {
    id: "how-to-memorise",
    title: "Як заучувати, щоб не забувати",
    level: "a0",
    summary: "П'ять правил, на яких побудовано картки й цей довідник.",
    blocks: [
      {
        type: "p",
        text: "**1. Згадуй, а не перечитуй.** Закрий відповідь і спробуй відтворити її сам. Саме зусилля згадування закріплює пам'ять; перечитування дає лише відчуття знайомості.",
      },
      {
        type: "p",
        text: "**2. Повторюй з інтервалами.** Картки в застосунку самі повертаються саме тоді, коли ти починаєш їх забувати: через день, три, тиждень, місяць. Щодня 5–10 хвилин ефективніші за годину раз на тиждень.",
      },
      {
        type: "p",
        text: "**3. Вчи слово в реченні.** Окреме слово забувається; слово у фразі, яку ти сам міг би сказати на роботі, тримається. Тому в кожній картці є приклад.",
      },
      {
        type: "p",
        text: "**4. Говори вголос.** Натискай на динамік і повторюй. Слово, яке ти вимовив, запам'ятовується краще за слово, яке ти лише побачив.",
      },
      {
        type: "p",
        text: "**5. Групуй за схожістю.** Неправильні дієслова нижче зібрано не за алфавітом, а за моделями — так їх треба вивчити не 50, а 6 груп.",
      },
      {
        type: "tip",
        text: "Не додавай більше 10 нових карток на день. Черга повторень росте непомітно, і через два місяці саме вона, а не нові слова, з'їдає час.",
      },
    ],
  },
  {
    id: "to-be",
    title: "To be: усі форми теперішнього часу",
    level: "a0",
    summary: "Am / is / are — ствердження, заперечення, запитання.",
    blocks: [
      {
        type: "table",
        head: ["Особа", "+", "−", "?"],
        rows: [
          ["I", "I am (I'm)", "I'm not", "Am I…?"],
          ["he / she / it", "he is (he's)", "he isn't", "Is he…?"],
          ["you / we / they", "you are (you're)", "you aren't", "Are you…?"],
        ],
      },
      {
        type: "warn",
        text: "Перевірка себе: у реченні немає іншого дієслова? Отже, потрібне to be. ~~I developer~~ → I **am** a developer.",
      },
    ],
  },
  {
    id: "pronouns",
    title: "Займенники: хто, кого, чий",
    level: "a0",
    summary: "Повна таблиця. Третій і четвертий стовпці знадобляться на рівнях A1–A2.",
    blocks: [
      {
        type: "table",
        head: ["Хто (підмет)", "Чий + іменник", "Кого, кому", "Чий (сам)"],
        rows: [
          ["I", "my", "me", "mine"],
          ["you", "your", "you", "yours"],
          ["he", "his", "him", "his"],
          ["she", "her", "her", "hers"],
          ["it", "its", "it", "—"],
          ["we", "our", "us", "ours"],
          ["they", "their", "them", "theirs"],
        ],
      },
      {
        type: "tip",
        text: "Пастки правопису: **its** (його) ≠ **it's** (it is); **your** ≠ **you're**; **their** ≠ **there** ≠ **they're**.",
      },
    ],
  },
  {
    id: "articles-start",
    title: "Артиклі: мінімум для старту",
    level: "a0",
    summary: "Три запитання, які треба поставити перед кожним іменником.",
    blocks: [
      {
        type: "table",
        head: ["Запитання", "Так →", "Приклад"],
        rows: [
          ["Це один предмет, згаданий уперше або «якийсь»?", "a / an", "There is a button."],
          ["Зрозуміло, про який саме йдеться?", "the", "The button is blue."],
          ["Множина або незлічуване «взагалі»?", "без артикля", "I like buttons. I drink coffee."],
        ],
      },
      {
        type: "p",
        text: "**A чи an** залежить від першого **звуку** наступного слова: a user, a URL, a university — але an hour, an API, an HTML file, an SQL query.",
      },
      {
        type: "warn",
        text: "Артикль не ставиться разом із my / your / this / that: ~~a my laptop~~, ~~the this page~~.",
      },
    ],
  },
  {
    id: "numbers-time",
    title: "Числа, час і прийменники часу",
    level: "a0",
    summary: "At — точка, on — день, in — довший період.",
    blocks: [
      {
        type: "table",
        head: ["Прийменник", "Уживається з", "Приклади"],
        rows: [
          ["at", "година, момент", "at 9:30, at noon, at night, at the weekend (UK)"],
          ["on", "день, дата", "on Monday, on 24 August, on my birthday"],
          [
            "in",
            "частина дня, місяць, рік, пора року",
            "in the morning, in May, in 2026, in winter",
          ],
          [
            "—",
            "today, tomorrow, yesterday, this / next / last / every",
            "tomorrow, next week, every day",
          ],
        ],
      },
      {
        type: "table",
        head: ["Пастка", "Правильно", "Примітка"],
        rows: [
          ["13 і 30", "thirTEEN / THIRty", "Наголос вирішує"],
          ["40", "forty", "Без u"],
          ["15, 50", "fifteen, fifty", "Не fiveteen"],
          ["Середа", "Wednesday", "Читається «венздей»"],
          ["Вівторок / четвер", "Tuesday / Thursday", "Найчастіше плутають на дзвінках"],
        ],
      },
    ],
  },
  {
    id: "place-prepositions",
    title: "Прийменники місця та сталі зв'язки",
    level: "a0",
    summary: "Вчи не прийменник, а готову зв'язку.",
    blocks: [
      {
        type: "table",
        head: ["in — всередині", "on — на поверхні", "at — у точці"],
        rows: [
          ["in the folder", "on the page", "at the top / bottom"],
          ["in the menu", "on the screen", "at work, at home"],
          ["in the office", "on the left / right", "at the meeting"],
          ["in the corner", "on the desk", "at the door"],
          ["in a meeting", "on a call", "at my desk"],
        ],
      },
    ],
  },
  {
    id: "irregular-verbs",
    title: "Неправильні дієслова за моделями",
    level: "a1",
    summary:
      "48 найчастотніших дієслів, згрупованих за тим, як змінюються форми. Потрібні з уроку A1-21 (Past Simple) та A2-13 (Present Perfect).",
    blocks: [
      {
        type: "p",
        text: "Три форми: **V1** — базова (work), **V2** — Past Simple (worked), **V3** — для Present Perfect і пасиву (worked). У неправильних дієслів V2 і V3 треба знати напам'ять. Вчи групами по 5–6 дієслів: промовляй усі три форми вголос ритмічно, як лічилку.",
      },
      { type: "h", text: "Модель A–A–A: усі три форми однакові" },
      {
        type: "table",
        head: ["V1", "V2", "V3", "Переклад"],
        rows: [
          ["cut", "cut", "cut", "різати"],
          ["put", "put", "put", "класти"],
          ["set", "set", "set", "встановлювати"],
          ["let", "let", "let", "дозволяти"],
          ["cost", "cost", "cost", "коштувати"],
          ["read", "read [red]", "read [red]", "читати"],
        ],
      },
      { type: "h", text: "Модель A–B–B: друга й третя однакові" },
      {
        type: "table",
        head: ["V1", "V2", "V3", "Переклад"],
        rows: [
          ["have", "had", "had", "мати"],
          ["make", "made", "made", "робити, створювати"],
          ["say", "said [sed]", "said", "сказати"],
          ["tell", "told", "told", "розповісти"],
          ["get", "got", "got", "отримати"],
          ["find", "found", "found", "знайти"],
          ["send", "sent", "sent", "надіслати"],
          ["spend", "spent", "spent", "витрачати"],
          ["build", "built", "built", "будувати, збирати"],
          ["meet", "met", "met", "зустріти"],
          ["keep", "kept", "kept", "тримати, зберігати"],
          ["leave", "left", "left", "залишати, йти"],
          ["feel", "felt", "felt", "відчувати"],
          ["think", "thought", "thought", "думати"],
          ["bring", "brought", "brought", "приносити"],
          ["buy", "bought", "bought", "купувати"],
          ["sell", "sold", "sold", "продавати"],
          ["pay", "paid", "paid", "платити"],
          ["understand", "understood", "understood", "розуміти"],
          ["lose", "lost", "lost", "губити, втрачати"],
        ],
      },
      { type: "h", text: "Модель A–B–C: усі три різні, часто i → a → u або -en" },
      {
        type: "table",
        head: ["V1", "V2", "V3", "Переклад"],
        rows: [
          ["be", "was / were", "been", "бути"],
          ["do", "did", "done", "робити"],
          ["go", "went", "gone", "йти, їхати"],
          ["see", "saw", "seen", "бачити"],
          ["take", "took", "taken", "брати"],
          ["give", "gave", "given", "давати"],
          ["write", "wrote", "written", "писати"],
          ["speak", "spoke", "spoken", "говорити"],
          ["break", "broke", "broken", "ламати"],
          ["choose", "chose", "chosen", "обирати"],
          ["know", "knew", "known", "знати"],
          ["show", "showed", "shown", "показувати"],
          ["forget", "forgot", "forgotten", "забувати"],
          ["eat", "ate", "eaten", "їсти"],
          ["begin", "began", "begun", "починати"],
          ["drink", "drank", "drunk", "пити"],
        ],
      },
      { type: "h", text: "Модель A–B–A: третя повертається до першої" },
      {
        type: "table",
        head: ["V1", "V2", "V3", "Переклад"],
        rows: [
          ["come", "came", "come", "приходити"],
          ["become", "became", "become", "ставати"],
          ["run", "ran", "run", "бігти; запускати"],
        ],
      },
      {
        type: "tip",
        text: "В ІТ найчастіше трапляються: **run – ran – run** (I ran the tests), **set – set – set** (I set up the project), **build – built – built**, **send – sent – sent**, **break – broke – broken** (the build is broken), **write – wrote – written**.",
      },
    ],
  },
  {
    id: "tenses-map",
    title: "Карта часів: що й коли вивчаємо",
    level: "a1",
    summary: "Шпаргалка-орієнтир. Кожен рядок розбирається в окремих уроках.",
    blocks: [
      {
        type: "table",
        head: ["Час", "Формула", "Коли", "Маркери", "Рівень"],
        rows: [
          ["Present Simple", "I work / he works", "звички, факти", "usually, every day", "A1"],
          ["Present Continuous", "I am working", "зараз, тимчасово", "now, at the moment", "A1"],
          [
            "Past Simple",
            "I worked / I went",
            "завершена дія в минулому",
            "yesterday, last week, ago",
            "A1",
          ],
          ["Be going to", "I am going to work", "плани, наміри", "tomorrow, next week", "A1"],
          ["Past Continuous", "I was working", "процес у минулому, фон", "when, while", "A2"],
          ["Future Simple", "I will work", "рішення зараз, прогноз", "I think, probably", "A2"],
          [
            "Present Perfect",
            "I have worked",
            "досвід, результат на зараз",
            "ever, never, just, already, yet",
            "A2",
          ],
          ["Present Perfect Continuous", "I have been working", "триває досі", "for, since", "B1"],
          [
            "Past Perfect",
            "I had worked",
            "раніше за іншу минулу дію",
            "before, already, by the time",
            "B1",
          ],
        ],
      },
      {
        type: "p",
        text: "Українською часів три, англійською — здається, що дванадцять. Насправді це три часи (минулий, теперішній, майбутній), помножені на **погляд на дію**: факт (Simple), процес (Continuous), результат (Perfect). Вчимо їх не списком, а парами-протиставленнями: Simple ↔ Continuous, Past Simple ↔ Present Perfect.",
      },
    ],
  },
];
