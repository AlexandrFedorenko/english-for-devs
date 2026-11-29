import type { Level, PlannedLesson } from "./types";

const l = (id: string, title: string, grammar: string, vocabulary: string): PlannedLesson => ({
  id,
  title,
  grammar,
  vocabulary,
});

/**
 * Full course map.
 *
 * Grammar order is cross-checked against three references:
 *  - English File 4th ed. (Elementary / Pre-intermediate / Intermediate) contents;
 *  - the CEFR grammar lists at test-english.com (A1, A2, B1);
 *  - British Council LearnEnglish level pages.
 * Where they disagree on a level (e.g. passive, second conditional, used to),
 * the topic is placed at the later level so that earlier ones stay light.
 * Vocabulary is biased towards everyday IT work.
 *
 * A lesson appears as "available" once a file with the same id exists in ./lessons.
 * Ids of written lessons must never change: flashcard progress is keyed by them.
 */
export const levels: Level[] = [
  {
    id: "a0",
    code: "A0",
    title: "Старт",
    description:
      "Фундамент: дієслово to be, артиклі, множина, присвійні слова, числа й час, there is / there are, прикметники. Без цього не тримається жоден час.",
    outcome:
      "Можеш представитися, описати людей і предмети, назвати час і дату та домовитися про зустріч простими реченнями.",
    units: [
      {
        title: "Хто я, що це і де це",
        lessons: [
          l(
            "a0-00",
            "Sounds and letters",
            "Звуки й букви: транскрипція IPA, th, w, довгі й короткі голосні, дзвінкі приголосні в кінці слова",
            "Алфавіт, спелінг імен і логінів",
          ),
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
          l(
            "a0-07",
            "A fast laptop",
            "Прикметники: місце в реченні, very / really / quite",
            "Описові прикметники, кольори",
          ),
          l(
            "a0-08",
            "On the fifth of May",
            "Порядкові числівники, дати, місяці; Whose…?",
            "Дати, дедлайни, дні народження",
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
          l(
            "a1-07",
            "I can fix it",
            "Can / can't: уміння, можливість, прохання",
            "Навички, дієслова дії",
          ),
          l(
            "a1-08",
            "Send me the link",
            "Об'єктні займенники me / him / them; наказовий спосіб, let's",
            "Інструкції, дії в інтерфейсі",
          ),
          l("a1-09", "I have two monitors", "Have / have got", "Техніка, акаунти, доступи"),
          l("a1-10", "I like coding", "Like / love / hate + -ing", "Хобі, вільний час"),
          l(
            "a1-11",
            "Some coffee, any questions",
            "Злічувані й незлічувані, a / some / any",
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
        title: "Present Continuous і порівняння",
        lessons: [
          l(
            "a1-13",
            "I'm working on a bug",
            "Present Continuous: ствердження, правопис -ing",
            "Стендап: поточні задачі",
          ),
          l(
            "a1-14",
            "Are you sharing your screen?",
            "Present Continuous: заперечення й запитання",
            "Онлайн-дзвінки",
          ),
          l(
            "a1-15",
            "I work vs I'm working",
            "Present Simple чи Continuous; дієслова стану know, want, need",
            "Слова-маркери часу",
          ),
          l(
            "a1-16",
            "I'd like a coffee",
            "Would like, want, need + to: дієслово + інфінітив",
            "Кафе, замовлення, прохання",
          ),
          l(
            "a1-17",
            "It's faster and better",
            "Порівняльний ступінь: -er, more, than; good → better",
            "Оцінка рішень",
          ),
          l(
            "a1-18",
            "The best tool for the job",
            "Найвищий ступінь: the -est, the most",
            "Вибір інструмента, місця, міста",
          ),
        ],
      },
      {
        title: "Минуле і плани",
        lessons: [
          l(
            "a1-19",
            "I was on a call",
            "Was / were; there was / there were",
            "Учора, минулий тиждень",
          ),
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
            "Сполучники; базовий порядок слів; повторення рівня",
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
      "Розширюємо минуле й майбутнє, знайомимося з Present Perfect, модальними дієсловами та першим умовним.",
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
          l(
            "a2-03",
            "Who wrote this?",
            "Запитання до підмета; запитання з прийменником",
            "Пошук автора й причини",
          ),
          l("a2-04", "I was debugging when…", "Past Continuous", "Що сталося під час релізу"),
          l(
            "a2-05",
            "While I was testing, it crashed",
            "Past Simple чи Past Continuous, when / while",
            "Розповідь про інцидент",
          ),
          l(
            "a2-06",
            "As fast as, less than",
            "Порівняння: as … as, less, прислівники; повторення ступенів",
            "Порівняння інструментів",
          ),
        ],
      },
      {
        title: "Майбутнє й обов'язки",
        lessons: [
          l(
            "a2-07",
            "I'll check it",
            "Will / won't: рішення, обіцянки, прогнози; might",
            "Реакції на дзвінку",
          ),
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
          l(
            "a2-21",
            "It works perfectly",
            "Прислівники способу дії: slowly чи slow",
            "Опис поведінки системи",
          ),
          l(
            "a2-22",
            "The user who reported the bug",
            "Означальні речення: who / which / that / where",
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
            "Go to, through, into",
            "Прийменники руху; to + інфінітив мети",
            "Навігація в інтерфейсі, маршрути",
          ),
          l(
            "a2-25",
            "Do, make, get",
            "Сталі сполучення з do / make / get",
            "Щоденні дії на роботі",
          ),
          l(
            "a2-26",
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
          l(
            "b1-04",
            "We used to deploy manually",
            "Used to; be used to / get used to",
            "Як було раніше",
          ),
          l(
            "b1-05",
            "I've been working on it",
            "Present Perfect Continuous; for / since / during",
            "Тривалі задачі",
          ),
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
            "Might / may / could / must / can't: припущення",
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
            "Сполучні слова: контраст, причина, мета",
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
            "Depend on, good at, responsible for",
            "Дієслово та прикметник + прийменник",
            "Відповідальність, навички",
          ),
          l(
            "b1-25",
            "Confused or confusing?",
            "Прикметники на -ed / -ing; so / such",
            "Враження й оцінки",
          ),
          l(
            "b1-26",
            "Both, either, neither, myself",
            "Both / either / neither / none; зворотні займенники",
            "Вибір між варіантами",
          ),
          l(
            "b1-27",
            "Writing it all down",
            "Повторення рівня; структура тексту",
            "Опис PR, технічний лист",
          ),
        ],
      },
    ],
  },
  {
    id: "b2",
    code: "B2",
    title: "Вище середнього",
    description:
      "Тонкощі часів, модальні дієслова в минулому, складні умовні, емфаза та інверсія. Мова для аргументації, переговорів і технічних текстів.",
    outcome:
      "Можеш захистити технічне рішення, дипломатично заперечити, провести співбесіду англійською й написати зв'язну пропозицію чи постмортем.",
    units: [
      {
        title: "Часи: тонкощі",
        lessons: [
          l(
            "b2-01",
            "By the time we noticed…",
            "Narrative tenses; Past Perfect Continuous",
            "Розбір інциденту",
          ),
          l(
            "b2-02",
            "By Friday we will have shipped",
            "Future Perfect і Future Perfect Continuous",
            "Дедлайни, оцінки",
          ),
          l(
            "b2-03",
            "It was supposed to be easy",
            "Future in the past; be about to / be due to / be supposed to",
            "Плани, що змінилися",
          ),
          l(
            "b2-04",
            "It's the first time I've seen this",
            "Present Perfect: тонкощі; порівняння з Past Simple",
            "Досвід і новини",
          ),
          l("b2-05", "We would deploy by hand", "Would / used to / get used to", "Як було раніше"),
          l(
            "b2-06",
            "Who broke the build?",
            "Запитання: до підмета, непрямі, заперечні",
            "Уточнення на мітингу",
          ),
        ],
      },
      {
        title: "Модальні дієслова й умови",
        lessons: [
          l(
            "b2-07",
            "It must have been the cache",
            "Must / might / can't have: припущення про минуле",
            "Пошук причини",
          ),
          l(
            "b2-08",
            "We should have tested it",
            "Should have / could have / needn't have / didn't need to",
            "Ретроспектива",
          ),
          l("b2-09", "If I had learned it earlier…", "Mixed conditionals", "Кар'єра й рішення"),
          l(
            "b2-10",
            "As long as the tests pass",
            "Provided / as long as / in case / otherwise / even if",
            "Умови й домовленості",
          ),
          l(
            "b2-11",
            "It's time we fixed this",
            "Unreal past: it's time / would rather / I'd prefer",
            "Побажання й пріоритети",
          ),
          l(
            "b2-12",
            "We're not supposed to push to main",
            "Обов'язок і дозвіл: be allowed to / be supposed to / had better",
            "Правила команди",
          ),
        ],
      },
      {
        title: "Складні конструкції",
        lessons: [
          l(
            "b2-13",
            "We had the code audited",
            "Have / get something done; it is said that…",
            "Послуги й підрядники",
          ),
          l(
            "b2-14",
            "He suggested rewriting it",
            "Дієслова передачі мови та їхні моделі",
            "Підсумки зустрічі",
          ),
          l(
            "b2-15",
            "The tool with which we work",
            "Підрядні речення: прийменники, which про все речення, what",
            "Точний опис",
          ),
          l(
            "b2-16",
            "Having fixed the bug, we…",
            "Дієприкметникові звороти",
            "Стислий письмовий стиль",
          ),
          l(
            "b2-17",
            "What we need is time",
            "Емфаза: cleft sentences, do / does / did",
            "Наголос на головному",
          ),
          l(
            "b2-18",
            "Never have I seen such code",
            "Інверсія після заперечних прислівників; інверсія в умовних",
            "Формальний стиль",
          ),
        ],
      },
      {
        title: "Вільність і стиль",
        lessons: [
          l(
            "b2-19",
            "I saw it crash",
            "Дієслова сприйняття; складні форми герундія та інфінітива",
            "Спостереження",
          ),
          l(
            "b2-20",
            "It seems to be working",
            "Пом'якшення: seem / appear / tend to; обережні твердження",
            "Дипломатична мова",
          ),
          l(
            "b2-21",
            "Far better, slightly slower",
            "Порівняння: підсилення, the more… the more, as / like",
            "Порівняння рішень",
          ),
          l(
            "b2-22",
            "Moreover, on the other hand",
            "Дискурсивні маркери та зв'язність тексту",
            "Аргументація",
          ),
          l(
            "b2-23",
            "Articles and quantifiers in depth",
            "Артиклі: складні випадки; each / every / all / whole",
            "Точність у деталях",
          ),
          l(
            "b2-24",
            "Making the case",
            "Повторення рівня; структура пропозиції",
            "Технічна пропозиція, співбесіда",
          ),
        ],
      },
      {
        title: "Слова й офіційний стиль",
        lessons: [
          l(
            "b2-25",
            "Reliable, reliability, unreliable",
            "Словотворення: префікси й суфікси, частини мови",
            "Терміни документації",
          ),
          l(
            "b2-26",
            "Dear Ms. Grant",
            "Офіційний лист: структура, ввічливі формули, непрямі прохання",
            "Листи клієнтам і партнерам",
          ),
        ],
      },
    ],
  },
  {
    id: "c1",
    code: "C1",
    title: "Просунутий",
    description:
      "Стиль і регістр: номіналізація, обережні академічні формулювання, переказ і резюме, опис даних, аргументація, жива розмовна мова, ідіоми, кар'єрна англійська.",
    outcome:
      "Пишеш дизайн-документ, RFC чи постмортем, який читається як написаний носієм; переказуєш складну дискусію; ведеш переговори й співбесіду без підготовленого тексту.",
    units: [
      {
        title: "Письмовий стиль",
        lessons: [
          l(
            "c1-01",
            "The implementation of the change",
            "Номіналізація: дія стає іменником; коли це допомагає, а коли заважає",
            "Дизайн-документи",
          ),
          l(
            "c1-02",
            "The results suggest that…",
            "Академічний стиль: обережні твердження, безособові конструкції, посилання на джерела",
            "RFC, дослідження, бенчмарки",
          ),
          l(
            "c1-03",
            "In short, the thread is about…",
            "Переказ і резюме: перефразування, reporting verbs, стиснення тексту",
            "Підсумок обговорення, TL;DR",
          ),
          l(
            "c1-04",
            "Latency rose sharply",
            "Цифри й графіки: зростання, спад, плато, приблизність",
            "Метрики, дашборди, звіти",
          ),
          l(
            "c1-05",
            "The case for a monorepo",
            "Аргументація: теза, довід, приклад, контраргумент",
            "ADR, технічні дебати",
          ),
          l(
            "c1-06",
            "One thread, ten pages",
            "Зв'язний довгий текст: тематичні речення, посилання назад, параграфи",
            "Документація, онбординг-гайди",
          ),
        ],
      },
      {
        title: "Жива мова й кар'єра",
        lessons: [
          l(
            "c1-07",
            "Gonna, kinda, you know",
            "Розмовна англійська: скорочення, еліпсис, слова-заповнювачі, як говорять, а не пишуть",
            "Стендапи, Slack, неформальні дзвінки",
          ),
          l(
            "c1-08",
            "One language, many accents",
            "Варіанти англійської: американська, британська, індійська, австралійська; міжнародна англійська",
            "Розподілені команди",
          ),
          l(
            "c1-09",
            "Piece of cake, ballpark figure",
            "Ідіоми й сталі вирази: розуміти та вживати доречно",
            "Робочі ідіоми",
          ),
          l(
            "c1-10",
            "Led the migration of 40 services",
            "Кар'єрна англійська: резюме, досягнення з дієсловами дії, співбесіда без скромності",
            "CV, LinkedIn, співбесіда, переговори про зарплату",
          ),
          l(
            "c1-11",
            "Could we revisit the scope?",
            "Переговори й дипломатія: пом'якшення, умовні пропозиції, компроміс",
            "Обсяг робіт, дедлайни, бюджет",
          ),
          l(
            "c1-12",
            "C1 review",
            "Повторення рівня: регістр, зв'язність, аргументація",
            "Технічна стаття",
          ),
        ],
      },
    ],
  },
  {
    id: "c2",
    code: "C2",
    title: "Майстерність",
    description:
      "Тонке налаштування: той самий зміст різними тонами, відтінки значень, редагування стилю, художній текст, мова договорів, медіація, гумор та іронія, публічні виступи.",
    outcome:
      "Вільно змінюєш тон від чату до звіту для ради директорів, розумієш іронію й підтекст, читаєш ліцензії та договори, виступаєш на конференції.",
    units: [
      {
        title: "Точність і стиль",
        lessons: [
          l(
            "c2-01",
            "Same news, three tones",
            "Перефразування найвищого рівня: регістр, тон, ступінь прямоти",
            "Повідомлення для команди, клієнта й керівництва",
          ),
          l(
            "c2-02",
            "Big, large or great?",
            "Відтінки значень: синоніми, колокації, конотація",
            "Точний вибір слова",
          ),
          l(
            "c2-03",
            "Shorter, clearer, stronger",
            "Стиль: plain English, ритм речення, прибирання зайвого",
            "Редагування документації",
          ),
          l(
            "c2-04",
            "Between the lines",
            "Художній текст: чий голос, підтекст, невласне пряма мова",
            "Оповідання й есе",
          ),
          l(
            "c2-05",
            "Hereby, shall, notwithstanding",
            "Мова договорів: shall, hereby, умови та винятки",
            "SLA, NDA, ліцензії MIT і Apache",
          ),
        ],
      },
      {
        title: "Люди й аудиторія",
        lessons: [
          l(
            "c2-06",
            "What the client actually means",
            "Медіація: передати думку, а не слова; між клієнтом і командою",
            "Пояснення нетехнічним людям",
          ),
          l(
            "c2-07",
            "Oh, great, another outage",
            "Гумор та іронія: understatement, сарказм, гра слів",
            "Командна культура",
          ),
          l(
            "c2-08",
            "Two minutes on stage",
            "Публічний виступ: структура, риторичні прийоми, тост",
            "Доповідь на конференції, тост на корпоративі",
          ),
          l(
            "c2-09",
            "C2 review",
            "Повторення рівня: регістр, точність, медіація",
            "Підсумковий проєкт",
          ),
        ],
      },
    ],
  },
];
