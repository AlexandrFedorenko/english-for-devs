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

const c07 = cardsFor("b1-07");
const b1_07: Lesson = {
  id: "b1-07",
  level: "b1",
  title: "Future forms review",
  goal: "Можу розповісти про плани команди й роудмап, обираючи правильну форму майбутнього: рішення, намір, домовленість чи розклад.",
  minutes: 30,
  grammar:
    "Will / be going to / Present Continuous / Present Simple для майбутнього; Present після when, as soon as, until",
  vocabulary: "Роудмап і планування",
  theory: [
    h("Чотири способи сказати про майбутнє"),
    p(
      "В українській майже все вирішує одне «буду / зроблю». В англійській форма показує, **звідки ти знаєш** про майбутнє: щойно вирішив, давно запланував, уже домовився чи так написано в розкладі.",
    ),
    table(
      ["Форма", "Коли", "Приклад"],
      [
        [
          "**will** + V",
          "рішення в момент розмови, обіцянка, пропозиція, прогноз-думка",
          "OK, I**'ll check** the logs. I think it **will work**.",
        ],
        [
          "**be going to** + V",
          "намір, вирішений раніше; прогноз за тим, що вже видно",
          "We**'re going to rewrite** the module. Look, it**'s going to fail**.",
        ],
        [
          "**Present Continuous**",
          "домовленість: є час, місце, інші люди про неї знають",
          "I**'m meeting** the client at 11 tomorrow.",
        ],
        [
          "**Present Simple**",
          "розклад, програма, календар: не залежить від нас",
          "The sprint **ends** on Friday. The train **leaves** at 6:45.",
        ],
      ],
    ),
    h("Will чи going to"),
    p(
      "Питання одне: **коли ухвалено рішення?** Якщо просто зараз, під час розмови — **will**. Якщо раніше — **going to**.",
    ),
    ex(
      [
        "— The build is broken. — Really? I'll look at it.",
        "— Збірка зламана. — Справді? Я гляну. (вирішив щойно)",
      ],
      [
        "I know about the build. I'm going to look at it after lunch.",
        "Я знаю про збірку. Я гляну після обіду. (вже планував)",
      ],
      [
        "I think the client will like the new design.",
        "Думаю, клієнтові сподобається новий дизайн. (моя думка)",
      ],
      [
        "We have forty open bugs. We're going to miss the deadline.",
        "У нас сорок відкритих багів. Ми зірвемо дедлайн. (бачу докази)",
      ],
    ),
    tip(
      "Після **I think, I'm sure, I hope, I expect, probably, maybe** зазвичай іде will. Місце probably: I**'ll probably** be late, але I **probably won't** come — перед won't.",
    ),
    h("Going to чи Present Continuous"),
    p(
      "**Going to** — це намір у голові: I'm going to talk to the manager (вирішив, але ще не домовлявся). **Present Continuous** — це вже запис у календарі: I'm talking to the manager at three (зустріч призначено). Із Present Continuous майже завжди є час або з контексту ясно, що йдеться про майбутнє.",
    ),
    h("Present Simple для розкладів"),
    p(
      "Транспорт, уроки, конференції, спринти, дати релізів у календарі: The demo **starts** at ten. The sprint **ends** on Friday. When **does** the beta **launch**? Для особистих планів так не кажуть: ~~I meet Olena tomorrow~~ → I**'m meeting** Olena tomorrow.",
    ),
    h("Після when, as soon as, until — без will"),
    warn(
      "У підрядній частині після **when, as soon as, until, before, after, if** майбутнє виражається теперішнім часом: ~~I'll call you when I will finish~~ → I'll call you when I **finish**. ~~We'll wait until the client will answer~~ → We'll wait until the client **answers**. Will залишається тільки в головній частині.",
    ),
    h("Типові помилки"),
    table(
      ["Неправильно", "Правильно"],
      [
        ["~~I will to send it.~~", "I **will send** it. (після will немає to)"],
        ["~~We going to release in May.~~", "We **are going to** release in May. (потрібне be)"],
        ["~~I'm going release it.~~", "I'm going **to** release it."],
        ["~~I send it tomorrow.~~", "I**'ll send** it tomorrow. (обіцянка — will)"],
      ],
    ),
    h("Мова роудмапу"),
    ex(
      ["The beta is planned for September.", "Бета запланована на вересень."],
      [
        "We're on track to finish this quarter.",
        "Ми йдемо за графіком і закінчимо цього кварталу.",
      ],
      ["We're two weeks behind schedule.", "Ми відстаємо від графіка на два тижні."],
      ["We'll have to postpone the mobile app.", "Нам доведеться відкласти мобільний застосунок."],
      ["We're about to start the migration.", "Ми от-от почнемо міграцію."],
    ),
    tip(
      "**Be about to** + V — «от-от, ось-ось»: The meeting **is about to** start. Із цією формою не ставлять час на кшталт tomorrow.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "— The build is broken again. — Oh, I didn't know. I ___ at it right now.",
      ["'ll look", "'m going to look", "look"],
      0,
      "Рішення ухвалено в момент розмови (I didn't know) → will.",
      { "1": "Going to означало б, що ти планував це ще до розмови, а ти щойно дізнався." },
    ),
    choice(
      "e2",
      "Look at the chart: only two tasks are done. We ___ the sprint goal.",
      ["aren't going to reach", "don't reach", "aren't reach"],
      0,
      "Прогноз на основі того, що вже видно → be going to.",
    ),
    choice(
      "e3",
      "According to the programme, the conference ___ at 9:30 on Monday.",
      ["starts", "going to start", "will starts"],
      0,
      "Програма, розклад → Present Simple.",
      { "1": "Без be форма неможлива: is going to start.", "2": "Після will — дієслово без -s." },
    ),
    choice(
      "e4",
      "I can't join the call tomorrow morning: I ___ the dentist at ten. It's already booked.",
      ["'m seeing", "see", "will see"],
      0,
      "Домовленість із часом, уже записано → Present Continuous.",
      {
        "1": "Present Simple — для розкладів, а не для особистих домовленостей.",
        "2": "Will звучить як рішення, ухвалене щойно, а запис уже є.",
      },
    ),
    choice(
      "e5",
      "We'll announce the date as soon as the client ___ the budget.",
      ["approves", "will approve", "is going to approve"],
      0,
      "Після as soon as майбутнє виражається теперішнім часом.",
    ),
    gap(
      "e6",
      "I'm sure the new feature ___ popular. (be)",
      ["will be", "'ll be", "is going to be", "'s going to be"],
      "Прогноз-думка після I'm sure → will be.",
      [m("Це прогноз на майбутнє, потрібне will be.", "is", "is being", "be")],
      "be",
    ),
    gap(
      "e7",
      "We ___ the search module in July: we decided that last month. (rewrite)",
      ["are going to rewrite", "'re going to rewrite", "are rewriting", "'re rewriting"],
      "Рішення ухвалено раніше → be going to (або Present Continuous, якщо це вже в плані).",
      [
        m("Бракує be: we are going to rewrite.", "going to rewrite"),
        m("Після going потрібне to: going to rewrite.", "are going rewrite", "'re going rewrite"),
        m(
          "Рішення ухвалено місяць тому, а не зараз → going to, а не will.",
          "will rewrite",
          "'ll rewrite",
        ),
      ],
      "rewrite",
    ),
    gap(
      "e8",
      "The train to Lviv ___ at 6:45 tomorrow morning. (leave)",
      ["leaves"],
      "Розклад транспорту → Present Simple.",
      [
        m("The train = it → leaves.", "leave"),
        m("Після will — без -s; а для розкладу природніше leaves.", "will leaves"),
      ],
      "leave",
    ),
    gap(
      "e9",
      "I'll send you the estimate when I ___ it. (finish)",
      ["finish", "have finished", "'ve finished"],
      "Після when у значенні майбутнього — Present, без will.",
      [
        m(
          "Після when не ставимо will: when I finish.",
          "will finish",
          "'ll finish",
          "am going to finish",
        ),
      ],
      "finish",
    ),
    build(
      "e10",
      "Ми випускаємо нову версію наступного вівторка.",
      "We are releasing the new version next Tuesday",
      ["releases", "to"],
      "Домовленість із датою → Present Continuous.",
    ),
    translate(
      "e11",
      "Не хвилюйся, я допоможу тобі з цим завданням.",
      [
        "Don't worry, I will help you with this task",
        "Don't worry, I'll help you with the task",
        "Do not worry, I will help you with that task",
      ],
      "Обіцянка → will.",
      [
        m(
          "Обіцянка — це will: I'll help you.",
          "Don't worry, I help you with this task",
          "Don't worry, I am helping you with this task",
        ),
        m("Після will немає to.", "Don't worry, I will to help you with this task"),
      ],
    ),
    translate(
      "e12",
      "Ми збираємося відкласти реліз.",
      [
        "We are going to postpone the release",
        "We're going to put off the release",
        "We're going to put the release off",
        "We are going to delay the release",
        "We are planning to postpone the release",
      ],
      "Намір → be going to.",
      [
        m("Бракує be: we are going to.", "We going to postpone the release"),
        m("Після going потрібне to.", "We are going postpone the release"),
      ],
    ),
    dictation(
      "e13",
      "The sprint ends on Friday, so we're releasing on Monday, and I'll write the notes after that.",
      "Розклад — ends; домовленість — we're releasing; обіцянка — I'll write.",
    ),
    write(
      "e14",
      "Напиши команді повідомлення з планом на наступний місяць (7–8 речень). Використай усі чотири форми: дату з календаря (Present Simple), домовленість (Present Continuous), намір (going to), прогноз або обіцянку (will), і одне речення з when або as soon as.",
      60,
      "Hi team, here is the plan for next month. The current sprint ends on Friday, and the new one starts on Monday. On Tuesday we're meeting the client at eleven to show the new checkout. After that we're going to rewrite the search module, because the old code is hard to maintain. I think it will take about three weeks, but it probably won't be easy. We're a little behind schedule, so we're going to postpone the dark theme. I'll update the roadmap as soon as the client approves the budget. If you have questions, write to me and I'll answer today.",
      "Перевір: після when / as soon as немає will; перед going to є am / is / are; для календаря — Present Simple.",
    ),
  ],
  cards: [
    c07(
      "quarter",
      "quarter",
      "квартал",
      "We will finish the redesign this quarter.",
      "Ми закінчимо редизайн цього кварталу.",
      "Q1, Q2, Q3, Q4 — так позначають квартали в планах.",
    ),
    c07(
      "timeline",
      "timeline",
      "графік, часові рамки",
      "We need to agree on a timeline.",
      "Нам треба узгодити графік.",
    ),
    c07(
      "upcoming",
      "upcoming",
      "найближчий, майбутній",
      "Here is the plan for the upcoming release.",
      "Ось план на найближчий реліз.",
      "Тільки перед іменником: the upcoming sprint.",
    ),
    c07(
      "behind-schedule",
      "behind schedule",
      "із відставанням від графіка",
      "The project is two weeks behind schedule.",
      "Проєкт відстає від графіка на два тижні.",
    ),
    c07(
      "on-track",
      "on track",
      "за графіком, на правильному шляху",
      "We are on track to finish in May.",
      "Ми йдемо за графіком і закінчимо в травні.",
    ),
    c07(
      "about-to",
      "about to",
      "от-от, ось-ось (зробить)",
      "The demo is about to start.",
      "Демо от-от почнеться.",
      "Be about to + V. Без tomorrow чи next week.",
    ),
    c07(
      "kick-off",
      "kick off",
      "розпочинати, давати старт",
      "We will kick off the project next week.",
      "Ми розпочнемо проєкт наступного тижня.",
      "Іменник: a kick-off meeting — стартова зустріч.",
    ),
    c07(
      "rollout",
      "rollout",
      "поступове розгортання, запуск",
      "The rollout will take three days.",
      "Розгортання триватиме три дні.",
    ),
    c07(
      "release-date",
      "release date",
      "дата релізу",
      "We can't change the release date now.",
      "Ми вже не можемо змінити дату релізу.",
    ),
    c07(
      "prioritise",
      "prioritise",
      "визначати пріоритети, ставити на перше місце",
      "We need to prioritise the bug fixes.",
      "Нам треба поставити виправлення багів на перше місце.",
      "Американське написання: prioritize.",
    ),
  ],
  reading: {
    title: "Roadmap update",
    text: "Hi team,\n\nHere is the plan for the next three months.\n\nThe current sprint ends on Friday, and the next one starts on Monday. On Tuesday we're meeting the client at 11:00 to show the new checkout. The meeting is already in your calendars.\n\nIn July we're going to rewrite the search module. We decided this last month because the old code is hard to maintain. Olena is going to lead this work.\n\nThe beta launches on 1 September. That date is fixed: the client's marketing campaign starts on the same day.\n\nI think the rewrite will take about five weeks, and it probably won't be easy. Look at the backlog: we have forty open bugs, so we're going to be busy.\n\nOne more thing. We'll decide about the mobile app when we get the results of the user survey. Until then, please don't promise anything to the client.\n\nIf something is unclear, write to me. I'll answer today.\n\nMaria",
    glossary: [
      { en: "fixed", uk: "остаточний, незмінний" },
      { en: "backlog", uk: "беклог, список невиконаних завдань" },
      { en: "survey", uk: "опитування" },
    ],
    questions: [
      q(
        "r1",
        "What is happening on Tuesday?",
        ["The next sprint starts.", "The team is meeting the client.", "The beta launches."],
        1,
        "On Tuesday we're meeting the client at 11:00.",
      ),
      q(
        "r2",
        "Why can't the beta date change?",
        [
          "The client's marketing campaign starts on the same day.",
          "Olena is on holiday in September.",
          "The rewrite will take five weeks.",
        ],
        0,
        "That date is fixed: the client's marketing campaign starts on the same day.",
      ),
      q(
        "r3",
        "When will the team decide about the mobile app?",
        ["on Monday", "after the beta", "when they get the survey results"],
        2,
        "We'll decide about the mobile app when we get the results of the user survey.",
      ),
    ],
  },
  speaking: {
    topic: "Плани команди та роудмап",
    prompt: tutorPrompt({
      level: "b1",
      topic: "presenting my team's roadmap and my own plans for the next weeks and months",
      focus:
        "future forms: will for instant decisions, promises and opinions; be going to for intentions and predictions from evidence; Present Continuous for fixed arrangements; Present Simple for timetables; present tense after when / as soon as / until",
      steps: [
        "Play a client who wants to know our plans: ask what is happening this week, what we are going to do next quarter, and when key dates are. Ask follow-up questions.",
        'During the talk, suddenly report three small problems (for example, "The demo link doesn\'t work") so that I have to react with a spontaneous "I\'ll …".',
        'Then ask me to finish five sentences that begin with "I\'ll tell you as soon as…", "We\'ll start when…", "We won\'t release until…".',
      ],
      watch:
        'will after when / as soon as / until, "going to" without be, "will to", Present Simple for personal arrangements, and will for plans that were clearly made earlier',
      start:
        "Thanks for joining the call. Could you walk me through your plans for the next few months?",
    }),
    phrases: [
      {
        en: "We're going to rewrite the search module.",
        uk: "Ми збираємося переписати модуль пошуку.",
      },
      { en: "We're meeting the client on Tuesday.", uk: "У вівторок ми зустрічаємося з клієнтом." },
      { en: "The sprint ends on Friday.", uk: "Спринт закінчується в п'ятницю." },
      { en: "I'll let you know as soon as I finish.", uk: "Я дам знати, щойно закінчу." },
      { en: "We're a bit behind schedule.", uk: "Ми трохи відстаємо від графіка." },
    ],
  },
  listening: [
    bc(
      "reading/b1/conference-programme",
      "A conference programme",
      "читання B1",
      "Програма конференції: зверни увагу на Present Simple для розкладу подій.",
    ),
    bc(
      "listening/b1/weather-forecast",
      "A weather forecast",
      "аудіювання B1",
      "Прогноз погоди: послухай, як will і going to звучать у прогнозах.",
    ),
  ],
};

const c08 = cardsFor("b1-08");
const b1_08: Lesson = {
  id: "b1-08",
  level: "b1",
  title: "If you click, it opens",
  goal: "Можу пояснити логіку системи й наслідки: що відбувається завжди, а що станеться, якщо виконається умова.",
  minutes: 30,
  grammar: "Zero і First Conditional; unless, when, as soon as, until",
  vocabulary: "Логіка системи",
  theory: [
    h("Дві реальні умови"),
    p(
      "Обидва типи описують **реальні** ситуації. Різниця в тому, чи це правило, яке працює завжди, чи конкретна можливість у майбутньому.",
    ),
    table(
      ["Тип", "Формула", "Значення", "Приклад"],
      [
        [
          "Zero",
          "If + Present, Present",
          "завжди так: правило, закон, логіка програми",
          "If you **click** the icon, the menu **opens**.",
        ],
        [
          "First",
          "If + Present, will + V",
          "реальна можливість у майбутньому та її наслідок",
          "If we **find** the bug today, we **will release** tomorrow.",
        ],
      ],
    ),
    h("Zero Conditional: так працює система"),
    p(
      "Це мова документації, специфікацій і баг-репортів. Обидві частини в Present Simple, а if можна замінити на **when** майже без зміни змісту, бо результат гарантований.",
    ),
    ex(
      [
        "If the password is wrong, the form shows an error.",
        "Якщо пароль неправильний, форма показує помилку.",
      ],
      [
        "When the token expires, the user sees the login page.",
        "Коли токен спливає, користувач бачить сторінку входу.",
      ],
      [
        "If you don't save the file, you lose your changes.",
        "Якщо не зберегти файл, зміни втрачаються.",
      ],
    ),
    h("First Conditional: що буде, якщо…"),
    p(
      "Умова — у Present, наслідок — у майбутньому. У головній частині замість will можуть бути **can, may, might, should** або наказовий спосіб: If you have time, **can** you review my code? If the tests fail, **don't merge**. If we hurry, we **might** finish today.",
    ),
    warn(
      "Після **if** не ставимо will, навіть коли українською «якщо буде / якщо зробить»: ~~If it will rain~~ → If it **rains**, I'll stay at home. ~~If the client will agree~~ → If the client **agrees**, we'll start on Monday.",
    ),
    h("If чи when"),
    p(
      "У реченнях про майбутнє **if** = можливо, станеться, а можливо, ні. **When** = точно станеться, питання лише коли. **If** I see Olena, I'll tell her (можу й не побачити). **When** I see Olena, I'll tell her (точно побачу).",
    ),
    h("Unless = if not"),
    p(
      "**Unless** означає «якщо не, хіба що». Заперечення вже всередині слова, тому дієслово після нього стверджувальне: We'll miss the deadline **unless** we **get** help = …**if** we **don't get** help.",
    ),
    warn(
      "~~Unless you don't save~~ → **Unless you save** the changes, you'll lose them. І так само без will: ~~unless he will call~~ → unless he **calls**.",
    ),
    h("As soon as, until, before, after"),
    p(
      "Ці сполучники поводяться як if: після них — Present, а will лише в головній частині. I'll merge it **as soon as** the tests **pass** (щойно). We won't release **until** the client **approves** it (доки не). Зверни увагу: після until дієслово стверджувальне, хоча українською «доки **не** схвалить».",
    ),
    tip(
      "Кома залежить від порядку. Якщо if-частина стоїть першою, після неї кома: **If it rains, I'll stay.** Якщо другою — коми немає: **I'll stay if it rains.**",
    ),
    h("Корисні слова для логіки"),
    ex(
      ["By default, the list is sorted by date.", "За замовчуванням список відсортовано за датою."],
      [
        "Fill in all the fields. Otherwise, the form won't submit.",
        "Заповни всі поля. Інакше форма не відправиться.",
      ],
      [
        "You can edit the page as long as you are signed in.",
        "Ти можеш редагувати сторінку, доки (за умови, що) ти в системі.",
      ],
    ),
  ],
  exercises: [
    choice(
      "e1",
      "If the user ___ the wrong password three times, the system locks the account.",
      ["enters", "will enter", "entered"],
      0,
      "Правило системи → Zero Conditional: if + Present, Present.",
    ),
    choice(
      "e2",
      "If we don't fix this bug today, the client ___ happy tomorrow.",
      ["isn't", "won't be", "wasn't"],
      1,
      "Наслідок у майбутньому (tomorrow) → will / won't.",
    ),
    choice(
      "e3",
      "The form doesn't submit ___ all the required fields are filled in.",
      ["unless", "if", "as soon as"],
      0,
      "Не відправляється, якщо поля НЕ заповнені → unless.",
    ),
    choice(
      "e4",
      "I'm sure the tests will pass. ___ they pass, I'll merge the branch.",
      ["When", "Unless", "Until"],
      0,
      "Мовець упевнений, що це станеться → when.",
    ),
    choice(
      "e5",
      "Unless you ___ the changes, you will lose them.",
      ["save", "don't save", "will save"],
      0,
      "Unless уже містить заперечення, тому дієслово стверджувальне й у Present.",
      { "1": "Подвійне заперечення: unless = if not." },
    ),
    gap(
      "e6",
      "If you ___ ice, it melts. (heat)",
      ["heat"],
      "Закон природи → Zero Conditional, Present Simple в обох частинах.",
      [m("Після if не ставимо will.", "will heat", "'ll heat"), m("You heat — без -s.", "heats")],
      "heat",
    ),
    gap(
      "e7",
      "I'll call you as soon as the deploy ___. (finish)",
      ["finishes", "has finished", "is finished"],
      "Після as soon as — Present, без will.",
      [
        m("Після as soon as не ставимо will.", "will finish", "'ll finish", "will be finished"),
        m("The deploy = it → finishes.", "finish"),
      ],
      "finish",
    ),
    gap(
      "e8",
      "If the client agrees, we ___ on Monday. (start)",
      ["will start", "'ll start", "can start", "are going to start", "'re going to start"],
      "Реальна можливість у майбутньому → First Conditional: will start.",
      [
        m(
          "Це нереальна умова (would)? Ні, ситуація цілком реальна → will start.",
          "would start",
          "'d start",
        ),
      ],
      "start",
    ),
    gap(
      "e9",
      "We won't release the update ___ all the tests pass. (доки не)",
      ["until", "unless", "till"],
      "Until — «доки не»; дієслово після нього стверджувальне.",
      [
        m("While — «у той час як». «Доки не» — until.", "while"),
        m("Заперечення вже є в until, not не потрібне.", "until not"),
      ],
    ),
    build(
      "e10",
      "Якщо натиснути цю кнопку, відкривається меню.",
      "If you click this button the menu opens",
      ["will", "clicks"],
      "Логіка інтерфейсу → Zero Conditional.",
    ),
    translate(
      "e11",
      "Якщо буде дощ, я залишуся вдома.",
      [
        "If it rains, I will stay at home",
        "If it rains, I will stay home",
        "I will stay at home if it rains",
        "I will stay home if it rains",
        "If it rains, I am going to stay at home",
        "If it rains, I am going to stay home",
      ],
      "If + Present, will + V.",
      [
        m(
          "Після if не ставимо will: if it rains.",
          "If it will rain, I will stay at home",
          "If it will rain, I will stay home",
          "If it will be rain, I will stay at home",
          "I will stay at home if it will rain",
        ),
      ],
    ),
    translate(
      "e12",
      "Ми не закінчимо вчасно, якщо ти нам не допоможеш.",
      [
        "We won't finish on time unless you help us",
        "We won't finish on time if you don't help us",
        "We won't finish in time unless you help us",
        "We won't finish in time if you don't help us",
        "Unless you help us, we won't finish on time",
        "If you don't help us, we won't finish on time",
        "Unless you help us, we won't finish in time",
        "If you don't help us, we won't finish in time",
      ],
      "Unless you help = if you don't help.",
      [
        m(
          "Unless уже означає «якщо не»: unless you help.",
          "We won't finish on time unless you don't help us",
          "We won't finish in time unless you don't help us",
        ),
        m(
          "Після if не ставимо will / won't: if you don't help.",
          "We won't finish on time if you won't help us",
          "We won't finish in time if you won't help us",
          "We won't finish on time unless you will help us",
        ),
      ],
    ),
    dictation(
      "e13",
      "If the token expires, the user sees the login page, and nothing works until they sign in again.",
      "Zero Conditional для логіки системи; після until — Present.",
    ),
    write(
      "e14",
      "Опиши логіку будь-якої функції, яку ти знаєш (форма входу, кошик, пошук), у 7–8 реченнях. Використай Zero Conditional для правил, одне речення First Conditional про майбутнє, а також unless, as soon as та until.",
      60,
      "Here is how our cart works. If the user clicks the 'Add' button, the product appears in the cart. When the cart is empty, the checkout button is disabled. If the user changes the quantity, the total price updates immediately. The user can't pay unless they are signed in. As soon as the payment is confirmed, the system sends an email. The order stays in the 'pending' status until the manager confirms it. If we add a discount field next month, we will need to change this logic.",
      "Перевір: після if, unless, as soon as, until немає will; після unless дієслово стверджувальне.",
    ),
  ],
  cards: [
    c08(
      "provided-that",
      "provided that",
      "за умови, що",
      "You can merge it provided that the tests pass.",
      "Можеш мерджити за умови, що тести пройдуть.",
      "Формальніше за if; після нього теж Present, без will.",
    ),
    c08(
      "fallback",
      "fallback",
      "запасний варіант",
      "If the image doesn't load, the page shows a fallback.",
      "Якщо зображення не завантажується, сторінка показує запасний варіант.",
    ),
    c08(
      "time-out",
      "time out",
      "перевищити час очікування",
      "The request will time out after thirty seconds.",
      "Запит завершиться через перевищення часу очікування за тридцять секунд.",
      "Іменник пишуть разом: a timeout.",
    ),
    c08(
      "disabled",
      "disabled",
      "вимкнений, неактивний",
      "The button is disabled until you accept the terms.",
      "Кнопка неактивна, доки ти не приймеш умови.",
    ),
    c08(
      "required-field",
      "required field",
      "обов'язкове поле",
      "Email is a required field.",
      "Електронна пошта — обов'язкове поле.",
    ),
    c08(
      "expire",
      "expire",
      "спливати, втрачати чинність",
      "The link will expire in an hour.",
      "Посилання втратить чинність за годину.",
    ),
    c08(
      "condition",
      "condition",
      "умова",
      "The discount works on one condition.",
      "Знижка діє за однієї умови.",
    ),
    c08(
      "in-that-case",
      "in that case",
      "у такому разі",
      "Is the server down? In that case, we need to wait.",
      "Сервер не працює? У такому разі треба чекати.",
    ),
    c08(
      "invalid",
      "invalid",
      "недійсний, неправильний",
      "If the email is invalid, the form shows an error.",
      "Якщо електронна адреса неправильна, форма показує помилку.",
      "Протилежне: valid.",
    ),
    c08(
      "behave",
      "behave",
      "поводитися",
      "The app can behave differently on old phones.",
      "Застосунок може поводитися інакше на старих телефонах.",
      "Іменник: behaviour.",
    ),
  ],
  reading: {
    title: "How the sign-in form works",
    text: "This page explains the logic of our sign-in form.\n\nWhen the user opens the page, the cursor is in the email field by default. If the email has the wrong format, a red message appears under the field. The 'Sign in' button stays grey unless both fields are filled in.\n\nIf the password is correct, the system creates a session and the user goes to the dashboard. If it is wrong, the form shows an error and clears the password field. If the user enters the wrong password five times, the account locks for fifteen minutes. The user can't try again until this time is over.\n\nA session lasts for two weeks. As soon as it expires, the user sees the sign-in page again.\n\nWe are planning one change. If the client approves the budget, we will add sign-in with a phone number next quarter. If that happens, we will update this page.",
    glossary: [
      { en: "session", uk: "сесія" },
      { en: "lock", uk: "блокувати(ся)" },
      { en: "clear", uk: "очищати" },
    ],
    questions: [
      q(
        "r1",
        "When does the 'Sign in' button become active?",
        [
          "when the user opens the page",
          "when both fields are filled in",
          "when the email has the wrong format",
        ],
        1,
        "The button stays grey unless both fields are filled in.",
      ),
      q(
        "r2",
        "What happens after five wrong passwords?",
        [
          "The account locks for fifteen minutes.",
          "The session lasts for two weeks.",
          "The user goes to the dashboard.",
        ],
        0,
        "If the user enters the wrong password five times, the account locks for fifteen minutes.",
      ),
      q(
        "r3",
        "What will the team do if the client approves the budget?",
        ["make sessions longer", "remove the password field", "add sign-in with a phone number"],
        2,
        "If the client approves the budget, we will add sign-in with a phone number next quarter.",
      ),
    ],
  },
  speaking: {
    topic: "Пояснюю логіку системи",
    prompt: tutorPrompt({
      level: "b1",
      topic: "explaining how a feature works and what will happen in different situations",
      focus:
        "Zero Conditional for rules and system logic (if / when + present, present), First Conditional for real future possibilities (if + present, will), and unless, as soon as, until with a present verb",
      steps: [
        'Play a new tester on my team: ask me to explain how a sign-in form or a shopping cart works, step by step, and keep asking "And what happens if…?".',
        'Then ask five "What will you do if…?" questions about next week at work (for example, if the release fails, if the client changes the design).',
        'Finally give me five sentences with "if … not" and ask me to say them again with unless.',
      ],
      watch:
        'will after if / unless / as soon as / until, a negative verb after unless, "would" for real situations, and a missing third-person -s in zero conditional sentences',
      start:
        "Hi, I've just joined the team as a tester. Could you explain how the sign-in form works? What happens when I open the page?",
    }),
    phrases: [
      {
        en: "If you click the icon, the menu opens.",
        uk: "Якщо натиснути на іконку, відкривається меню.",
      },
      {
        en: "If the tests pass, I'll merge it today.",
        uk: "Якщо тести пройдуть, я змерджу це сьогодні.",
      },
      {
        en: "It won't work unless you sign in.",
        uk: "Це не працюватиме, якщо ти не ввійдеш у систему.",
      },
      { en: "I'll let you know as soon as it's ready.", uk: "Я дам знати, щойно буде готово." },
      { en: "Otherwise, you'll lose your changes.", uk: "Інакше ти втратиш зміни." },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/conditionals-zero-first-second",
      "Conditionals: zero, first and second",
      "граматика",
      "Пояснення й вправи: у цьому уроці зосередься на zero і first.",
    ),
    bc(
      "listening/b1/phone-call-customer",
      "A phone call from a customer",
      "аудіювання B1",
      "Робочий дзвінок: послухай і випиши речення з if та when.",
    ),
  ],
};

const c09 = cardsFor("b1-09");
const b1_09: Lesson = {
  id: "b1-09",
  level: "b1",
  title: "If I had more time…",
  goal: "Можу говорити про уявні ситуації та давати поради: що б я зробив, якби все було інакше.",
  minutes: 30,
  grammar: "Second Conditional: if + Past Simple, would + V; If I were you; could / might",
  vocabulary: "Гіпотези та поради",
  theory: [
    h("Уявна ситуація"),
    p(
      "Second Conditional описує те, що **нереальне зараз** або **малоймовірне в майбутньому**. Українською це «якби…, то … б».",
    ),
    table(
      ["Частина", "Форма", "Приклад"],
      [
        ["умова", "If + Past Simple", "If I **had** more time,"],
        ["наслідок", "would + V", "I **would learn** Rust."],
      ],
    ),
    p(
      "Past Simple тут **не про минуле**. Він показує дистанцію від реальності: If I had more time = зараз часу в мене немає. Скорочення: **I'd, you'd, we'd** = would; заперечення — **wouldn't**.",
    ),
    h("First чи Second"),
    table(
      ["First: реально", "Second: уявно"],
      [
        [
          "If we **hire** a tester, we**'ll find** more bugs. (ми справді це обговорюємо)",
          "If we **hired** a tester, we**'d find** more bugs. (тестувальника не буде, але уявімо)",
        ],
        [
          "If I **have** time tonight, I**'ll help** you. (можливо, матиму)",
          "If I **had** time, I**'d help** you. (часу немає)",
        ],
      ],
    ),
    p(
      "Граматика показує, як мовець бачить ситуацію. Та сама подія може бути реальною для оптиміста й уявною для скептика.",
    ),
    warn(
      "Would стоїть лише в головній частині. В українській «б» є в обох: «якби я **мав би**…». В англійській після if — тільки Past Simple: ~~If I would have more time~~ → If I **had** more time. ~~If I will have~~ теж ні: це вже не уявна ситуація.",
    ),
    h("If I were you"),
    p(
      "У Second Conditional дієслово be має форму **were** для всіх осіб: If I **were** rich… If she **were** here… У розмові з I / he / she / it можна почути й was, але в пораді **If I were you** завжди were — це стала формула.",
    ),
    ex(
      ["If I were you, I'd talk to the manager.", "На твоєму місці я б поговорив із менеджером."],
      [
        "If I were you, I wouldn't deploy on Friday evening.",
        "На твоєму місці я б не деплоїв у п'ятницю ввечері.",
      ],
      ["I'd ask for more time if I were you.", "Я б попросив більше часу на твоєму місці."],
    ),
    h("Could і might замість would"),
    p(
      "**Could** = would be able to: If we had a designer, we **could** finish faster (змогли б). **Might** = would perhaps: If you asked her, she **might** agree (можливо, погодилася б). В if-частині could означає «якби міг»: If I **could** work from anywhere, I'd live by the sea.",
    ),
    h("Запитання"),
    ex(
      ["What would you do if you lost your laptop?", "Що б ти зробив, якби загубив ноутбук?"],
      [
        "Would you move abroad if you got a good offer?",
        "Ти б переїхав за кордон, якби отримав хорошу пропозицію?",
      ],
      [
        "Where would you live if you could choose any city?",
        "Де б ти жив, якби міг обрати будь-яке місто?",
      ],
    ),
    tip(
      "Second Conditional робить прохання м'якшим: **It would be great if you could** send it today. **Would it be OK if I left** early? Це не про нереальність, а про ввічливість.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "If I ___ more free time, I would learn Rust.",
      ["had", "have", "would have"],
      0,
      "Уявна умова → if + Past Simple.",
      { "2": "Would не ставимо після if." },
    ),
    choice(
      "e2",
      "If I were you, I ___ the tests first.",
      ["will write", "would write", "wrote"],
      1,
      "Порада: If I were you, I would + V.",
    ),
    choice(
      "e3",
      "Команда не планує наймати тестувальника, це лише роздуми. Яке речення підходить?",
      [
        "If we hire a tester, we'll find more bugs.",
        "If we hired a tester, we'd find more bugs.",
        "If we hire a tester, we find more bugs.",
      ],
      1,
      "Уявна ситуація → Second Conditional: hired, would find.",
      {
        "0": "First Conditional — це реальний план.",
        "2": "Zero Conditional — це правило, яке діє завжди.",
      },
    ),
    choice(
      "e4",
      "What ___ you do if you lost all your data?",
      ["will", "would", "did"],
      1,
      "If + Past Simple (lost) → у головній частині would.",
    ),
    choice(
      "e5",
      "If she ___ here, she would know what to do.",
      ["were", "would be", "is"],
      0,
      "Її тут немає, ситуація уявна → were.",
    ),
    gap(
      "e6",
      "If we ___ a bigger budget, we would hire a designer. (have)",
      ["had"],
      "Уявна умова → Past Simple.",
      [
        m("Have — це реальна умова (First Conditional), а далі стоїть would.", "have"),
        m("Would не ставимо після if.", "would have", "'d have"),
      ],
      "have",
    ),
    gap(
      "e7",
      "If I ___ you, I wouldn't push on Friday evening. (be)",
      ["were"],
      "Стала формула поради: If I were you.",
      [
        m("У формулі If I were you завжди were.", "was"),
        m("Уявна ситуація → were, а не теперішній час.", "am", "be"),
        m("Would не ставимо після if.", "would be"),
      ],
      "be",
    ),
    gap(
      "e8",
      "If the site loaded faster, more people ___ it. (use)",
      ["would use", "'d use", "might use", "could use"],
      "Наслідок уявної умови → would + V.",
      [
        m("Умова уявна (loaded) → would use, а не will.", "will use", "'ll use"),
        m("Past Simple — тільки в if-частині; тут would use.", "used"),
      ],
      "use",
    ),
    gap(
      "e9",
      "I ___ take that job if I were you: the salary is too low. (not)",
      ["wouldn't", "would not"],
      "Порада не робити → I wouldn't + V.",
      [
        m("If I were you → would / wouldn't, а не will.", "won't", "will not"),
        m(
          "Потрібне would not: це порада в уявній ситуації.",
          "don't",
          "do not",
          "didn't",
          "did not",
        ),
      ],
    ),
    build(
      "e10",
      "Якби я знав відповідь, я б тобі сказав.",
      "If I knew the answer I would tell you",
      ["known", "told"],
      "If + Past Simple, would + V.",
    ),
    translate(
      "e11",
      "На твоєму місці я б поговорив із менеджером.",
      [
        "If I were you, I would talk to the manager",
        "If I were you, I would speak to the manager",
        "If I were you, I would talk with the manager",
        "If I were you, I would speak with the manager",
        "I would talk to the manager if I were you",
        "I would speak to the manager if I were you",
        "If I were you, I would talk to your manager",
        "If I were you, I would speak to your manager",
        "If I were in your place, I would talk to the manager",
      ],
      "If I were you, I would + V.",
      [
        m(
          "Would не ставимо після if: If I were you.",
          "If I would be you, I would talk to the manager",
          "If I would be you, I would speak to the manager",
        ),
        m(
          "Ситуація уявна → were і would.",
          "If I am you, I will talk to the manager",
          "If I was you, I will talk to the manager",
        ),
      ],
    ),
    translate(
      "e12",
      "Що б ти зробив, якби виграв мільйон?",
      [
        "What would you do if you won a million",
        "If you won a million, what would you do",
        "What would you do if you won a million dollars",
        "What would you do if you won one million",
      ],
      "What would you do if + Past Simple?",
      [
        m(
          "Це уявна ситуація → would і Past Simple.",
          "What will you do if you win a million",
          "What would you do if you win a million",
        ),
        m("Would не ставимо після if.", "What would you do if you would win a million"),
      ],
    ),
    dictation(
      "e13",
      "If I had more free time, I'd build my own app, but I wouldn't quit my job.",
      "If + Past Simple, I'd (= I would) + V.",
    ),
    write(
      "e14",
      "Напиши 7–8 речень на тему «Якби я був керівником нашої команди». Що б ти змінив, чого б не робив, що могла б команда? Додай одну пораду колезі з If I were you.",
      60,
      "If I were the head of our team, I would change a few things. First, I would cancel half of the meetings, because we could write most updates in the chat. If we had fewer meetings, everybody would have more time for real work. I wouldn't plan releases for Friday. If the budget were bigger, I would hire a tester and we might find bugs earlier. I would also give people one day a month for learning. And one piece of advice for our new colleague: if I were you, I would ask more questions.",
      "Перевір: після if — Past Simple без would; у головній частині — would / could / might + дієслово без to.",
    ),
  ],
  cards: [
    c09(
      "if-i-were-you",
      "if I were you",
      "на твоєму місці",
      "If I were you, I would wait a little.",
      "На твоєму місці я б трохи зачекав.",
    ),
    c09(
      "suppose",
      "suppose",
      "припускати; припустімо",
      "I suppose we could try again.",
      "Гадаю, ми могли б спробувати ще раз.",
      "Suppose you lost your job. What would you do?",
    ),
    c09(
      "quit",
      "quit",
      "кидати, звільнятися",
      "I would never quit without a plan.",
      "Я б ніколи не звільнився без плану.",
      "Quit – quit – quit.",
    ),
    c09(
      "pay-rise",
      "pay rise",
      "підвищення зарплати",
      "I am going to ask for a pay rise.",
      "Я збираюся попросити про підвищення зарплати.",
      "Американський варіант: a raise.",
    ),
    c09(
      "what-if",
      "what if",
      "а що, як",
      "But what if the client says no?",
      "А що, як клієнт скаже «ні»?",
    ),
    c09(
      "hypothetical",
      "hypothetical",
      "гіпотетичний, уявний",
      "It is only a hypothetical question.",
      "Це лише гіпотетичне запитання.",
    ),
    c09(
      "opportunity",
      "opportunity",
      "нагода, можливість",
      "It would be a great opportunity for me.",
      "Це була б чудова нагода для мене.",
    ),
    c09(
      "would-rather",
      "would rather",
      "волів би, краще б",
      "I would rather work from home.",
      "Я волів би працювати з дому.",
      "Після would rather — дієслово без to.",
    ),
    c09(
      "turn-down",
      "turn down",
      "відхиляти, відмовлятися від",
      "It is hard to turn down a good offer.",
      "Важко відмовитися від хорошої пропозиції.",
    ),
    c09(
      "take-a-risk",
      "take a risk",
      "ризикнути",
      "Sometimes you have to take a risk.",
      "Іноді доводиться ризикнути.",
    ),
  ],
  reading: {
    title: "Should I take the offer?",
    text: "Question. I'm a frontend developer, and I like my team. Last week another company offered me a job. The salary would be higher, but I would have to work in the office five days a week. What would you do?\n\nAnswer. Thanks for your question, Taras. First, think about the money. If you took the job, how much more would you earn after taxes and travel costs? If the difference were small, I wouldn't move.\n\nSecond, think about your time. If you worked in the office every day, you would spend two hours a day on the road. What would you do with those hours if you stayed?\n\nIf I were you, I wouldn't decide yet. I would talk to my manager first. If she knew about the offer, she might give you a pay rise. And if she couldn't, you would lose nothing.\n\nOne more thing: if the new job taught you something really new, it could be worth it.",
    glossary: [
      { en: "taxes", uk: "податки" },
      { en: "difference", uk: "різниця" },
      { en: "be worth it", uk: "бути вартим того" },
    ],
    questions: [
      q(
        "r1",
        "What is the problem with the new job?",
        [
          "The salary is lower.",
          "Taras would have to work in the office every day.",
          "The team is not friendly.",
        ],
        1,
        "I would have to work in the office five days a week.",
      ),
      q(
        "r2",
        "What does the author advise Taras to do first?",
        ["talk to his manager", "accept the offer at once", "ask the new company for more money"],
        0,
        "If I were you, I wouldn't decide yet. I would talk to my manager first.",
      ),
      q(
        "r3",
        "When could the new job be worth it?",
        [
          "if the office were closer",
          "if Taras had more free time",
          "if it taught him something really new",
        ],
        2,
        "If the new job taught you something really new, it could be worth it.",
      ),
    ],
  },
  speaking: {
    topic: "Гіпотези та поради",
    prompt: tutorPrompt({
      level: "b1",
      topic: "imaginary situations and giving advice",
      focus:
        'Second Conditional: if + Past Simple, would / could / might + verb; "If I were you, I\'d…" for advice; "What would you do if…?" questions; the contrast with First Conditional for real plans',
      steps: [
        'Ask me six "What would you do if…?" questions about work and everyday life (for example, if I could work from any country, if I had a free month, if I were the head of my team). Ask "Why?" after each answer.',
        'Then describe three small problems of an imaginary colleague, one at a time, and ask me for advice; I must start with "If I were you, I\'d…" or "If I were you, I wouldn\'t…".',
        "Finally say five First Conditional sentences and ask me to change each into the Second Conditional and explain the difference in meaning.",
      ],
      watch:
        'would after if ("if I would have"), will instead of would in the main clause, present tense after if in imaginary situations, "if I would be you", and "to" after would',
      start:
        "Let's use our imagination today. What would you do if you had a completely free month and no money problems?",
    }),
    phrases: [
      { en: "If I were you, I'd wait.", uk: "На твоєму місці я б зачекав." },
      {
        en: "If I had more time, I'd learn something new.",
        uk: "Якби я мав більше часу, я б вивчив щось нове.",
      },
      { en: "What would you do in my place?", uk: "Що б ти зробив на моєму місці?" },
      { en: "I wouldn't do that.", uk: "Я б цього не робив." },
      { en: "It would be great if you could help.", uk: "Було б чудово, якби ти міг допомогти." },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/conditionals-zero-first-second",
      "Conditionals: zero, first and second",
      "граматика",
      "Те саме пояснення, але тепер зосередься на second conditional і вправах до нього.",
    ),
    bc(
      "listening/b1/making-decision",
      "Making a decision",
      "аудіювання B1",
      "Колеги обирають між варіантами: послухай, як зважують наслідки кожного рішення.",
    ),
  ],
};

export const b1Unit2: Lesson[] = [b1_07, b1_08, b1_09];
