import type { Level, PlannedLesson } from "./types";

const l = (id: string, title: string, grammar: string, vocabulary: string): PlannedLesson => ({
  id,
  title,
  grammar,
  vocabulary,
});

/**
 * Full course map. Grammar order follows the CEFR progression used by
 * English File / Essential Grammar in Use / English Grammar in Use and the
 * British Council level descriptors; vocabulary is biased towards everyday IT work.
 * A lesson appears as "available" once a file with the same id exists in ./lessons.
 */
export const levels: Level[] = [
  {
    id: "a0",
    code: "A0",
    title: "Старт",
    description:
      "Фундамент: дієслово to be, артиклі, множина, присвійні слова, числа й час, there is / there are. Без цього не тримається жоден час.",
    outcome:
      "Можеш представитися, описати людей і предмети, назвати час і домовитися про зустріч простими реченнями.",
    units: [
      {
        title: "Хто я, що це і де це",
        lessons: [
          l("a0-01", "I am a developer", "To be: am / is / are", "Привітання, ІТ-професії"),
          l(
            "a0-02",
            "Are you ready?",
            "To be: заперечення й запитання",
            "Стани: busy, ready, late",
          ),
          l("a0-03", "This is a laptop", "A / an, множина, this / that", "Робоче місце, техніка"),
          l(
            "a0-04",
            "My team, our project",
            "My / your / his / her, присвійне 's",
            "Родина, друзі, ролі",
          ),
          l("a0-05", "The call is at ten", "Числа, час, at / on / in", "Календар, зустрічі"),
          l(
            "a0-06",
            "There is a bug on the page",
            "There is / are, прийменники місця",
            "Сторінка сайту, інтерфейс",
          ),
        ],
      },
    ],
  },
  {
    id: "a1",
    code: "A1",
    title: "Початковий",
    description:
      "Перші справжні часи: Present Simple і Present Continuous, can, минуле з was / were і Past Simple, плани з going to.",
    outcome:
      "Можеш розповісти про свою роботу й розпорядок, що робиш зараз, що робив учора і що плануєш; розумієш прості робочі повідомлення.",
    units: [
      {
        title: "Present Simple: що я роблю зазвичай",
        lessons: [
          l("a1-01", "I work from home", "Present Simple: I / you / we / they", "Розпорядок дня"),
          l(
            "a1-02",
            "She writes tests",
            "Present Simple: he / she / it + -s",
            "Обов'язки в команді",
          ),
          l(
            "a1-03",
            "I don't use jQuery",
            "Present Simple: don't / doesn't",
            "Інструменти й технології",
          ),
          l(
            "a1-04",
            "Do you work remotely?",
            "Present Simple: запитання з do / does",
            "Small talk про роботу",
          ),
          l("a1-05", "Where, when, why, how", "Wh-запитання, порядок слів", "Уточнення завдання"),
          l("a1-06", "I usually start at nine", "Прислівники частоти, how often", "Робочі звички"),
        ],
      },
      {
        title: "Уміння, речі та кількість",
        lessons: [
          l("a1-07", "I can fix it", "Can / can't: уміння та прохання", "Навички, дієслова дії"),
          l(
            "a1-08",
            "Send me the link",
            "Об'єктні займенники me / him / them, наказовий спосіб",
            "Інструкції, дії в інтерфейсі",
          ),
          l("a1-09", "I have two monitors", "Have / have got", "Техніка, акаунти, доступи"),
          l("a1-10", "I like coding", "Like / love / hate + -ing", "Хобі, вільний час"),
          l(
            "a1-11",
            "Some coffee, any questions",
            "Злічувані й незлічувані, some / any",
            "Їжа, офіс, ресурси",
          ),
          l(
            "a1-12",
            "How much time?",
            "Much / many / a lot of, how much / how many",
            "Час, гроші, оцінка задач",
          ),
        ],
      },
      {
        title: "Present Continuous: що відбувається зараз",
        lessons: [
          l(
            "a1-13",
            "I'm working on a bug",
            "Present Continuous: ствердження",
            "Стендап: поточні задачі",
          ),
          l(
            "a1-14",
            "Are you sharing your screen?",
            "Present Continuous: заперечення й запитання",
            "Онлайн-дзвінки",
          ),
          l("a1-15", "I work vs I'm working", "Present Simple чи Continuous", "Слова-маркери часу"),
          l(
            "a1-16",
            "Go to the settings",
            "Прийменники руху, the чи без артикля",
            "Місто, навігація, маршрути",
          ),
          l(
            "a1-17",
            "I'd like a coffee",
            "Would like, want, need + to",
            "Кафе, замовлення, прохання",
          ),
          l(
            "a1-18",
            "It's faster and better",
            "Вступ до порівнянь: -er, more, good → better",
            "Оцінка рішень",
          ),
        ],
      },
      {
        title: "Минуле і плани",
        lessons: [
          l("a1-19", "I was on a call", "Was / were", "Учора, минулий тиждень"),
          l(
            "a1-20",
            "I fixed the bug",
            "Past Simple: правильні дієслова, вимова -ed",
            "Звіт про зроблене",
          ),
          l(
            "a1-21",
            "I wrote the code",
            "Past Simple: неправильні дієслова (перші 30)",
            "Робочий день у минулому",
          ),
          l(
            "a1-22",
            "Did you deploy it?",
            "Past Simple: didn't і запитання з did",
            "Розбір інциденту",
          ),
          l(
            "a1-23",
            "I'm going to refactor it",
            "Be going to: плани й наміри",
            "Плани на спринт і вихідні",
          ),
          l(
            "a1-24",
            "And, but, because, so",
            "Сполучники; повторення рівня",
            "Коротке робоче повідомлення",
          ),
        ],
      },
    ],
  },
  {
    id: "a2",
    code: "A2",
    title: "Елементарний",
    description:
      "Розширюємо минуле й майбутнє, знайомимося з Present Perfect, модальними дієсловами, порівняннями та першим умовним.",
    outcome:
      "Можеш брати участь у стендапі, описати досвід, порівняти варіанти, домовитися про плани та написати зв'язний лист на 5–8 речень.",
    units: [
      {
        title: "Минуле докладніше",
        lessons: [
          l(
            "a2-01",
            "Last sprint",
            "Past Simple: повторення, ago / last / in 2020",
            "Ретроспектива",
          ),
          l(
            "a2-02",
            "More irregular verbs",
            "Неправильні дієслова (наступні 40)",
            "Історія проєкту",
          ),
          l("a2-03", "I was debugging when…", "Past Continuous", "Що сталося під час релізу"),
          l(
            "a2-04",
            "While I was testing, it crashed",
            "Past Simple чи Past Continuous, when / while",
            "Розповідь про інцидент",
          ),
          l(
            "a2-05",
            "Faster than Webpack",
            "Порівняльний ступінь, as … as",
            "Порівняння інструментів",
          ),
          l("a2-06", "The best solution", "Найвищий ступінь", "Оцінка й вибір рішення"),
        ],
      },
      {
        title: "Майбутнє й обов'язки",
        lessons: [
          l("a2-07", "I'll check it", "Will: рішення, обіцянки, прогнози", "Реакції на дзвінку"),
          l("a2-08", "Will or going to?", "Will чи be going to", "Планування спринту"),
          l(
            "a2-09",
            "We're meeting on Friday",
            "Present Continuous для домовленостей",
            "Календар, розклад",
          ),
          l("a2-10", "You have to log in", "Have to / don't have to", "Правила й процеси"),
          l("a2-11", "You should add tests", "Should / shouldn't", "Код-рев'ю, поради"),
          l(
            "a2-12",
            "You mustn't push to main",
            "Must / mustn't / don't have to",
            "Безпека, обмеження",
          ),
        ],
      },
      {
        title: "Present Perfect: досвід і результат",
        lessons: [
          l(
            "a2-13",
            "Have you ever used Docker?",
            "Present Perfect: ever / never, третя форма",
            "Досвід, співбесіда",
          ),
          l(
            "a2-14",
            "I've just pushed it",
            "Present Perfect: just / already / yet",
            "Статус задачі",
          ),
          l(
            "a2-15",
            "I've worked here for five years",
            "Present Perfect: for / since",
            "Кар'єра, стаж",
          ),
          l("a2-16", "I've done it vs I did it", "Present Perfect чи Past Simple", "Маркери часу"),
          l("a2-17", "The, a or nothing", "Артиклі: системний огляд", "Опис продукту"),
          l(
            "a2-18",
            "Too slow, not fast enough",
            "Too / enough, a few / a little",
            "Продуктивність",
          ),
        ],
      },
      {
        title: "Складніші речення",
        lessons: [
          l("a2-19", "I decided to rewrite it", "Дієслово + to чи + -ing", "Рішення та вподобання"),
          l(
            "a2-20",
            "If it fails, I'll roll back",
            "First Conditional, when / as soon as",
            "Плани на випадок проблем",
          ),
          l("a2-21", "It works perfectly", "Прислівники способу дії", "Опис поведінки системи"),
          l(
            "a2-22",
            "The user who reported the bug",
            "Означальні речення: who / which / that",
            "Баг-репорти",
          ),
          l(
            "a2-23",
            "Something, anything, nothing",
            "Неозначені займенники; mine / yours",
            "Пошук причин",
          ),
          l(
            "a2-24",
            "Set up, log in, roll back",
            "Базові фразові дієслова; повторення рівня",
            "Робочий email",
          ),
        ],
      },
    ],
  },
  {
    id: "b1",
    code: "B1",
    title: "Середній",
    description:
      "Усі основні часи в системі, пасив, умовні речення, непряма мова. Мова для мітингів, обговорень і листування.",
    outcome:
      "Можеш пояснити технічне рішення, аргументувати думку, розповісти історію з деталями й вільно листуватися щодо робочих питань.",
    units: [
      {
        title: "Система часів",
        lessons: [
          l(
            "b1-01",
            "Present tenses review",
            "Present Simple / Continuous, дієслова стану",
            "Опис ролі та проєкту",
          ),
          l("b1-02", "Telling a story", "Past Simple / Continuous: оповідь", "Постмортем"),
          l("b1-03", "It had already failed", "Past Perfect", "Послідовність подій"),
          l("b1-04", "We used to deploy manually", "Used to, would", "Як було раніше"),
          l("b1-05", "I've been working on it", "Present Perfect Continuous", "Тривалі задачі"),
          l(
            "b1-06",
            "I've fixed vs I've been fixing",
            "Present Perfect Simple чи Continuous",
            "Результат і процес",
          ),
        ],
      },
      {
        title: "Майбутнє, умови, ймовірність",
        lessons: [
          l(
            "b1-07",
            "Future forms review",
            "Will / going to / Present Continuous / Present Simple",
            "Роудмап",
          ),
          l(
            "b1-08",
            "If you click, it opens",
            "Zero і First Conditional, unless",
            "Логіка системи",
          ),
          l("b1-09", "If I had more time…", "Second Conditional", "Гіпотези та поради"),
          l(
            "b1-10",
            "It might be a cache issue",
            "Might / may / could / must: припущення",
            "Дебаг, гіпотези",
          ),
          l(
            "b1-11",
            "I was able to reproduce it",
            "Can / could / be able to / manage to",
            "Досягнення",
          ),
          l("b1-12", "I'll be working on it tomorrow", "Future Continuous", "Розклад, доступність"),
        ],
      },
      {
        title: "Пасив і чужі слова",
        lessons: [
          l(
            "b1-13",
            "The data is stored…",
            "Passive: Present і Past Simple",
            "Документація, процеси",
          ),
          l("b1-14", "It has been fixed", "Passive: інші часи й модальні", "Статуси, реліз-ноутси"),
          l("b1-15", "She said it was ready", "Непряма мова: твердження", "Переказ зустрічі"),
          l("b1-16", "He asked if we could…", "Непрямі запитання та прохання", "Ввічливі запити"),
          l(
            "b1-17",
            "The API, which is public…",
            "Означальні й неозначальні речення",
            "Технічний опис",
          ),
          l(
            "b1-18",
            "It works, doesn't it?",
            "Розділові запитання, so do I / neither do I",
            "Уточнення, згода",
          ),
        ],
      },
      {
        title: "Точність і зв'язність",
        lessons: [
          l(
            "b1-19",
            "Stop doing vs stop to do",
            "Герундій та інфінітив: тонкощі",
            "Процеси й звички",
          ),
          l("b1-20", "If we had tested it…", "Third Conditional (вступ)", "Уроки з помилок"),
          l("b1-21", "I wish we had more time", "Wish / if only", "Обмеження проєкту"),
          l(
            "b1-22",
            "However, although, despite",
            "Сполучні слова для аргументації",
            "Обґрунтування рішення",
          ),
          l(
            "b1-23",
            "Figure out, run into, come up with",
            "Фразові дієслова для роботи",
            "Мітинги",
          ),
          l(
            "b1-24",
            "Writing it all down",
            "Повторення рівня; структура тексту",
            "Опис PR, технічний лист",
          ),
        ],
      },
    ],
  },
];
