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

const c24 = cardsFor("b1-24");
const b1_24: Lesson = {
  id: "b1-24",
  level: "b1",
  title: "Depend on, good at, responsible for",
  goal: "Можу розповісти про свої обов'язки й навички, не помиляючись у прийменниках після дієслів і прикметників.",
  minutes: 30,
  grammar: "Дієслово + прийменник і прикметник + прийменник; прийменник + -ing",
  vocabulary: "Відповідальність, навички",
  theory: [
    h("Прийменник — частина слова"),
    p(
      "Після багатьох дієслів і прикметників англійська вимагає **свого** прийменника, і він рідко збігається з українським. «Залежати **від**» — depend **on**, «чекати **на**» — wait **for**, «слухати музику» — listen **to** music. Логіки тут мало, тому вчи слово одразу з прийменником: не depend, а **depend on**.",
    ),
    h("Дієслово + прийменник"),
    table(
      ["Прийменник", "Дієслова", "Приклад"],
      [
        [
          "on",
          "depend on, rely on, focus on, insist on, work on",
          "It **depends on** the deadline.",
        ],
        [
          "for",
          "apply for, wait for, look for, ask for, pay for, apologise for",
          "I **applied for** the senior position.",
        ],
        [
          "with",
          "deal with, agree with, cope with, struggle with",
          "I **deal with** payment bugs.",
        ],
        [
          "to",
          "listen to, belong to, reply to, contribute to, refer to",
          "This repo **belongs to** another team.",
        ],
        [
          "about",
          "think about, talk about, worry about, complain about",
          "Users **complain about** the speed.",
        ],
        ["of", "consist of, think of, approve of", "The team **consists of** five people."],
        [
          "in",
          "succeed in, specialise in, believe in, result in",
          "She **specialises in** accessibility.",
        ],
      ],
    ),
    warn(
      "Калька з української: ~~depend from~~ → depend **on**; ~~wait you~~ → wait **for** you; ~~listen music~~ → listen **to** music; ~~consist from~~ → consist **of**; ~~explain me~~ → explain **to** me.",
    ),
    h("Дієслова без прийменника"),
    p(
      "Буває й навпаки: в українській прийменник є, а в англійській — ні. **Discuss** the plan (~~discuss about~~), **answer** the question (~~answer on~~), **join** the call (~~join to~~), **affect** performance (~~affect on~~), **attend** the meeting, **reach** the office, **enter** the room, **call** me (~~call to me~~).",
    ),
    h("Прикметник + прийменник"),
    table(
      ["Прийменник", "Прикметники", "Приклад"],
      [
        ["at", "good at, bad at, great at, terrible at", "I'm **good at** debugging."],
        [
          "in",
          "interested in, experienced in, involved in",
          "I'm **interested in** design systems.",
        ],
        [
          "for",
          "responsible for, ready for, famous for, suitable for",
          "Who is **responsible for** the release?",
        ],
        [
          "with",
          "familiar with, happy with, satisfied with, busy with",
          "Are you **familiar with** Docker?",
        ],
        [
          "of",
          "aware of, afraid of, proud of, tired of, capable of, full of",
          "I wasn't **aware of** the problem.",
        ],
        [
          "to",
          "similar to, used to, married to, kind to",
          "The new API is **similar to** the old one.",
        ],
        [
          "from",
          "different from, far from, free from",
          "Staging is **different from** production.",
        ],
        [
          "about",
          "worried about, excited about, serious about, sure about",
          "I'm **worried about** the deadline.",
        ],
        ["on", "keen on, dependent on, based on", "The estimate is **based on** last year's data."],
      ],
    ),
    tip(
      "Один прикметник — різні прийменники, різні значення: **good at** maths (уміє), **good for** your health (корисний), **good with** people (вміє поводитися), **good to** me (добрий до мене). Так само: angry **with** somebody, але angry **about** something.",
    ),
    h("Прийменник + -ing"),
    p(
      "Після будь-якого прийменника дієслово стоїть у формі **-ing**, ніколи не в інфінітиві: I'm good at **explaining** things. She succeeded in **finding** the cause. Thank you for **helping** me. He insisted on **rewriting** the module. We're thinking about **moving** to TypeScript.",
    ),
    warn(
      "~~I'm interested in learn~~, ~~good at to write~~ → interested in **learning**, good at **writing**. Заперечення — not перед -ing: I apologise for **not replying** earlier.",
    ),
    h("Прийменник у кінці запитання"),
    p(
      "У запитанні прийменник лишається біля свого дієслова чи прикметника, тобто в кінці: **What** does it depend **on**? **Who** are you waiting **for**? **What** are you good **at**? **Who** is responsible **for** this? Українською він стоїть на початку («Від чого…»), англійською — ні.",
    ),
    ex(
      ["I'm responsible for reviewing pull requests.", "Я відповідаю за рев'ю пул-реквестів."],
      ["You can rely on me.", "Ти можеш на мене покластися."],
      ["I'm not very good at estimating tasks.", "Я не дуже добре оцінюю задачі."],
      ["What are you working on?", "Над чим ти працюєш?"],
    ),
  ],
  exercises: [
    choice(
      "e1",
      "The price depends ___ the number of users.",
      ["from", "on", "of"],
      1,
      "Depend **on**. «Від» тут не from.",
      { "0": "Depend from — калька з «залежати від»." },
    ),
    choice(
      "e2",
      "She is really good ___ explaining complex things.",
      ["in", "at", "on"],
      1,
      "Good **at** + -ing — уміти щось добре.",
    ),
    choice(
      "e3",
      "We need to discuss ___ before the release.",
      ["about the plan", "the plan", "on the plan"],
      1,
      "Discuss — без прийменника: discuss the plan.",
      { "0": "Talk about, але discuss + одразу додаток." },
    ),
    choice(
      "e4",
      "Thank you ___ me with the review.",
      ["for helping", "to help", "for help"],
      0,
      "Після прийменника for — форма -ing: for helping.",
    ),
    choice(
      "e5",
      "Яке запитання правильне?",
      ["On what does it depend on?", "What does it depend on?", "What does it depend?"],
      1,
      "Прийменник один і стоїть у кінці: What does it depend on?",
    ),
    gap(
      "e6",
      "I'd like to apply ___ the senior position.",
      ["for"],
      "Apply **for** a job / a position — подаватися на посаду.",
      [
        m("Apply to — до компанії чи людини (apply to Google). На посаду — apply for.", "to"),
        m("На посаду — apply for.", "on", "at"),
      ],
    ),
    gap("e7", "The new API is similar ___ the old one, but faster.", ["to"], "Similar **to**.", [
      m("Similar вимагає to, а не with.", "with"),
      m("Similar to.", "on", "as"),
    ]),
    gap("e8", "Are you familiar ___ Docker?", ["with"], "Familiar **with** — знайомий із чимось.", [
      m("Familiar with (to — в іншій конструкції: the name is familiar to me).", "to"),
      m("Familiar with.", "in", "about"),
    ]),
    gap(
      "e9",
      "She succeeded in ___ the cause in an hour. (find)",
      ["finding"],
      "Після прийменника in — форма -ing.",
      [m("Після прийменника потрібна форма -ing.", "find", "to find", "found")],
      "find",
    ),
    build(
      "e10",
      "Я не знав про цю проблему.",
      "I was not aware of this problem",
      ["about", "in"],
      "Aware **of**.",
    ),
    translate(
      "e11",
      "Ми покладаємося на автоматичні тести.",
      [
        "We rely on automated tests",
        "We rely on automatic tests",
        "We depend on automated tests",
        "We depend on automatic tests",
        "We count on automated tests",
        "We count on automatic tests",
      ],
      "Rely **on**.",
      [
        m(
          "Rely вимагає on.",
          "We rely at automated tests",
          "We rely to automated tests",
          "We rely in automated tests",
          "We rely automated tests",
          "We rely from automated tests",
        ),
      ],
    ),
    translate(
      "e12",
      "Вона відповідає за тестування.",
      [
        "She is responsible for testing",
        "She is responsible for the testing",
        "She is in charge of testing",
        "She is in charge of the testing",
      ],
      "Responsible **for** + іменник або -ing.",
      [
        m("Responsible for, а не of.", "She is responsible of testing"),
        m("«Відповідати за» — be responsible for, а не answer for.", "She answers for testing"),
        m(
          "Після for — форма -ing або іменник.",
          "She is responsible for test",
          "She is responsible to test",
        ),
      ],
    ),
    dictation(
      "e13",
      "I'm responsible for the frontend, and I'm good at dealing with difficult bugs.",
      "Responsible for, good at + -ing, deal with.",
    ),
    write(
      "e14",
      "Напиши 7–8 речень для самооцінки перед performance review: за що ти відповідаєш, що вмієш добре, а що гірше, чим цікавишся, на кого покладаєшся, з чим хочеш ознайомитися. Використай щонайменше вісім сполучень із прийменниками з уроку.",
      60,
      "I'm responsible for the client side of two online shops. I mostly deal with layout and performance issues, and I'm good at finding the cause of strange bugs. I'm not so good at estimating tasks, so I'm working on it. I'm interested in design systems and I'm keen on learning more about accessibility. I'm familiar with Docker, but I'm not very experienced in CI configuration. I rely on our QA engineer a lot, and I'm proud of the way we work together. Next year I'd like to apply for a senior position.",
      "Кожне дієслово й прикметник — зі своїм прийменником; після прийменника — -ing.",
    ),
  ],
  cards: [
    c24(
      "rely-on",
      "rely on",
      "покладатися на",
      "You can rely on our QA team.",
      "Ти можеш покластися на нашу команду тестувальників.",
      "Не rely at / rely to.",
    ),
    c24(
      "apply-for",
      "apply for",
      "подаватися на (посаду, візу)",
      "I want to apply for this job.",
      "Я хочу податися на цю роботу.",
    ),
    c24(
      "aware-of",
      "aware of",
      "обізнаний, знає про",
      "Are you aware of the risks?",
      "Ти знаєш про ризики?",
    ),
    c24(
      "familiar-with",
      "familiar with",
      "знайомий із (темою, інструментом)",
      "I'm not familiar with this library.",
      "Я не знайомий із цією бібліотекою.",
    ),
    c24(
      "capable-of",
      "capable of",
      "здатний на",
      "The server is capable of handling more traffic.",
      "Сервер здатний витримати більший трафік.",
      "Після of — форма -ing.",
    ),
    c24(
      "insist-on",
      "insist on",
      "наполягати на",
      "I insist on a code review.",
      "Я наполягаю на рев'ю коду.",
    ),
    c24(
      "succeed-in",
      "succeed in",
      "досягти успіху в, зуміти",
      "I hope we will succeed in fixing it today.",
      "Сподіваюся, нам вдасться виправити це сьогодні.",
      "Succeed in doing, а не succeed to do.",
    ),
    c24(
      "keen-on",
      "keen on",
      "захоплений, дуже любить",
      "I'm not very keen on long meetings.",
      "Я не дуже люблю довгі мітинги.",
    ),
    c24(
      "cope-with",
      "cope with",
      "давати раду, справлятися з",
      "The old server can't cope with the traffic.",
      "Старий сервер не дає ради трафіку.",
    ),
    c24(
      "specialise-in",
      "specialise in",
      "спеціалізуватися на",
      "I'd like to specialise in accessibility.",
      "Я хотів би спеціалізуватися на доступності.",
      "Американський варіант: specialize.",
    ),
  ],
  reading: {
    title: "We're hiring: frontend developer",
    text: "We are looking for a frontend developer to join our product team.\n\nWhat you will do. You will be responsible for the user interface of our booking app. You will deal with real users' problems every day, so you need to be good at listening to feedback. Our team consists of six people, and we rely on each other a lot.\n\nWhat we expect. You are familiar with React and TypeScript and experienced in writing tests. You are interested in accessibility and aware of modern performance practices. You are not afraid of asking questions, and you are capable of working without a manager who checks every step.\n\nWhat is different from other companies. We don't believe in long meetings. We focus on small releases, and nobody insists on working late. Your salary doesn't depend on the number of hours you spend online.\n\nIf you are keen on building simple and fast products, apply for the position before 1 June. We reply to every candidate.",
    glossary: [
      { en: "booking app", uk: "застосунок для бронювання" },
      { en: "candidate", uk: "кандидат" },
      { en: "salary", uk: "зарплата" },
    ],
    questions: [
      q(
        "r1",
        "What will the new developer be responsible for?",
        [
          "the user interface of the booking app",
          "the whole product team",
          "replying to candidates",
        ],
        0,
        "You will be responsible for the user interface of our booking app.",
      ),
      q(
        "r2",
        "What does the company expect from a candidate?",
        [
          "experience in managing people",
          "being familiar with React and TypeScript",
          "working late when needed",
        ],
        1,
        "You are familiar with React and TypeScript and experienced in writing tests.",
      ),
      q(
        "r3",
        "What does the salary NOT depend on?",
        ["the position", "the number of releases", "the number of hours spent online"],
        2,
        "Your salary doesn't depend on the number of hours you spend online.",
      ),
    ],
  },
  speaking: {
    topic: "Мої обов'язки та навички",
    prompt: tutorPrompt({
      level: "b1",
      topic:
        "my responsibilities, skills and interests at work, as in a job interview or performance review",
      focus:
        "dependent prepositions: verb + preposition (depend on, rely on, apply for, deal with, focus on, succeed in) and adjective + preposition (good at, responsible for, interested in, familiar with, aware of, similar to, different from), with -ing after a preposition",
      steps: [
        'Interview me for a frontend position: what I am responsible for, what I am good and bad at, what I am interested in, which tools I am familiar with, who I rely on. Ask follow-up questions that end in a preposition ("What does it depend on?").',
        'Then say ten verbs or adjectives one by one (for example "depend", "similar", "capable") and ask me to make a true sentence with the correct preposition.',
        "Note every wrong or missing preposition and every infinitive I use after a preposition.",
      ],
      watch:
        '"depend from", "responsible of", "good in", "discuss about", "listen music", "wait you", and an infinitive after a preposition ("interested in learn")',
      start:
        "Thanks for coming to the interview. To begin with, what are you responsible for in your current job?",
    }),
    phrases: [
      { en: "I'm responsible for the client side.", uk: "Я відповідаю за клієнтську частину." },
      { en: "I'm good at finding the cause of a bug.", uk: "Я добре знаходжу причину бага." },
      {
        en: "I'm interested in learning more about testing.",
        uk: "Мені цікаво більше дізнатися про тестування.",
      },
      { en: "It depends on the project.", uk: "Це залежить від проєкту." },
      { en: "I'm not familiar with this tool yet.", uk: "Я ще не знайомий із цим інструментом." },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/verbs-prepositions",
      "Verbs and prepositions",
      "граматика",
      "Найуживаніші дієслова з прийменниками й вправи на них.",
    ),
    bc(
      "listening/b1/work-life-balance",
      "Work–life balance",
      "аудіювання B1",
      "Розмова про роботу: вилови сполучення на кшталт depend on, deal with, good at.",
    ),
  ],
};

const c25 = cardsFor("b1-25");
const b1_25: Lesson = {
  id: "b1-25",
  level: "b1",
  title: "Confused or confusing?",
  goal: "Можу описати свої враження й оцінити річ чи подію, не плутаючи confused і confusing, so і such.",
  minutes: 30,
  grammar: "Прикметники на -ed / -ing; so / such; so… that / such… that",
  vocabulary: "Враження й оцінки",
  theory: [
    h("-ed — що я відчуваю, -ing — що це викликає"),
    p(
      "Прикметник на **-ed** описує **почуття людини**: I'm **confused** — я спантеличений. Прикметник на **-ing** описує **річ, людину чи ситуацію, яка це почуття викликає**: The docs are **confusing** — документація заплутана.",
    ),
    table(
      ["-ed: як я почуваюся", "-ing: яке воно"],
      [
        ["I'm **bored**. (мені нудно)", "The meeting is **boring**. (нудний)"],
        ["I'm **confused**. (я заплутався)", "The error message is **confusing**."],
        ["I'm **tired**. (я втомлений)", "The trip was **tiring**. (виснажлива)"],
        ["I'm **interested** in it.", "It's an **interesting** task."],
        ["I was **surprised**.", "The result was **surprising**."],
        ["We were **disappointed**.", "The demo was **disappointing**."],
        ["I'm **excited** about the launch.", "It's an **exciting** project."],
        ["I felt **embarrassed**. (мені було ніяково)", "It was an **embarrassing** mistake."],
        ["I'm **annoyed**. (роздратований)", "This bug is **annoying**."],
      ],
    ),
    warn(
      "**I'm boring** означає «я нудна людина», а не «мені нудно». Мені нудно — **I'm bored**. Так само: ~~I'm very interesting in AI~~ → I'm very **interested** in AI. ~~The film was bored~~ → The film was **boring**.",
    ),
    p(
      "Людина теж може бути -ing, якщо вона **викликає** почуття в інших: He's an **interesting** speaker. My manager is **annoying** today. А річ не може бути -ed, бо речі нічого не відчувають.",
    ),
    h("Прийменники після -ed"),
    p(
      "**interested in**, **bored with**, **tired of**, **excited about**, **worried about**, **confused about**, **surprised at / by**, **disappointed with** (результатом) / **in** (людиною), **satisfied with**, **impressed by / with**, **annoyed with** (кимось) / **about** (чимось).",
    ),
    h("So і such"),
    table(
      ["Конструкція", "Приклад"],
      [
        ["**so** + прикметник / прислівник", "The build is **so slow**. He speaks **so quickly**."],
        ["**such a / an** + прикметник + іменник в однині", "It was **such a long** meeting."],
        [
          "**such** + прикметник + множина / незлічуване",
          "They are **such nice** people. It's **such useful** advice.",
        ],
        ["**so many / few** + множина", "We have **so many** bugs."],
        ["**so much / little** + незлічуване", "There is **so little** time."],
      ],
    ),
    p(
      "Правило просте: якщо далі є **іменник** — such, якщо тільки прикметник чи прислівник — so. Виняток — many, much, few, little: з ними завжди so.",
    ),
    warn(
      "~~It's so good idea~~, ~~a so good idea~~, ~~such good idea~~ → It's **such a good idea**. ~~The idea is such good~~ → The idea is **so good**. ~~such many bugs~~ → **so many** bugs.",
    ),
    h("So… that / such… that — наслідок"),
    p(
      "Обидві конструкції можна продовжити наслідком: The page was **so slow that** users left. It was **such a slow page that** users left. У розмові that часто пропускають: I was so tired I fell asleep.",
    ),
    tip(
      "**Very** лише підсилює, наслідку після нього не буває: ~~It was very slow that users left~~ → It was **so** slow that users left. А коли чогось більше, ніж треба, — **too**: It's too slow **to use**.",
    ),
    ex(
      ["I'm so impressed by your work.", "Я дуже вражений твоєю роботою."],
      ["It was such a relief!", "Це було таке полегшення!"],
      [
        "The task was so confusing that I asked for a call.",
        "Задача була така заплутана, що я попросив про дзвінок.",
      ],
      [
        "We had so little time that we skipped the tests.",
        "У нас було так мало часу, що ми пропустили тести.",
      ],
    ),
  ],
  exercises: [
    choice(
      "e1",
      "The documentation is really ___. I've read it twice and I still don't understand it.",
      ["confused", "confusing", "confuse"],
      1,
      "Документація викликає почуття → confusing.",
    ),
    choice(
      "e2",
      "I was ___ with the results of the demo.",
      ["disappointing", "disappointed", "disappoint"],
      1,
      "Моє почуття → disappointed (with).",
    ),
    choice(
      "e3",
      "It was ___ useful meeting that we decided to repeat it every month.",
      ["so", "such", "such a"],
      2,
      "Прикметник + іменник в однині → such a.",
    ),
    choice(
      "e4",
      "The build is ___ slow that I have time to make coffee.",
      ["so", "such", "such a"],
      0,
      "Лише прикметник, іменника немає → so.",
    ),
    choice(
      "e5",
      "«He is boring» означає:",
      ["Йому нудно.", "Він нудний.", "Він нудьгує на роботі."],
      1,
      "-ing — той, хто викликає нудьгу. «Йому нудно» — He is bored.",
    ),
    gap(
      "e6",
      "I'm really ___ in machine learning. (interest)",
      ["interested"],
      "Моє почуття → interested in.",
      [m("Interesting — це про річ. Про себе — interested.", "interesting")],
      "interest",
    ),
    gap(
      "e7",
      "The meeting was long and ___. (tire)",
      ["tiring"],
      "Мітинг викликає втому → tiring.",
      [m("Мітинг не може бути втомленим. Він tiring.", "tired")],
      "tire",
    ),
    gap(
      "e8",
      "We had ___ many bugs that we postponed the release.",
      ["so"],
      "З many / much / few / little — завжди so.",
      [m("Перед many — so, навіть якщо далі іменник.", "such", "such a")],
    ),
    gap(
      "e9",
      "They are ___ nice people!",
      ["such"],
      "Прикметник + іменник у множині → such без артикля.",
      [
        m("Далі є іменник (people) → such.", "so"),
        m("People — множина, артикль a не потрібен.", "such a"),
      ],
    ),
    build(
      "e10",
      "Це було таке довге рев'ю, що я втомився.",
      "It was such a long review that I got tired",
      ["very", "tiring"],
      "Such a + прикметник + іменник + that; я → tired.",
    ),
    translate(
      "e11",
      "Ця помилка дуже дратує.",
      [
        "This error is very annoying",
        "This error is really annoying",
        "This error is so annoying",
        "This bug is very annoying",
        "This bug is really annoying",
        "This bug is so annoying",
        "This mistake is very annoying",
        "This mistake is really annoying",
        "This mistake is so annoying",
      ],
      "Помилка викликає роздратування → annoying.",
      [
        m(
          "Помилка нічого не відчуває. Вона annoying, а annoyed — це ти.",
          "This error is very annoyed",
          "This bug is very annoyed",
          "This mistake is very annoyed",
          "This error is really annoyed",
          "This bug is really annoyed",
        ),
      ],
    ),
    translate(
      "e12",
      "Це така гарна ідея!",
      [
        "It's such a good idea",
        "This is such a good idea",
        "That's such a good idea",
        "It's such a great idea",
        "This is such a great idea",
        "That's such a great idea",
        "It's such a nice idea",
        "This is such a nice idea",
        "That's such a nice idea",
      ],
      "Such a + прикметник + іменник.",
      [
        m(
          "Перед прикметником з іменником — such a, а не so.",
          "It's so good idea",
          "This is so good idea",
          "It's a so good idea",
          "This is a so good idea",
          "That's so good idea",
        ),
        m(
          "Idea — злічуваний іменник в однині: потрібен артикль a.",
          "It's such good idea",
          "This is such good idea",
          "That's such good idea",
        ),
      ],
    ),
    dictation(
      "e13",
      "I was so tired after the release that I fell asleep at my desk.",
      "So + прикметник + that + наслідок.",
    ),
    write(
      "e14",
      "Напиши відгук із 7–8 речень про конференцію, курс, книжку чи інструмент: що тебе вразило, що розчарувало, що було заплутаним. Використай щонайменше чотири прикметники на -ed, чотири на -ing, а також so, such і одну конструкцію з that.",
      60,
      "Last month I went to a frontend conference in Lviv. I was really excited about it, because the programme looked so interesting. The first talk was amazing: the speaker explained such a difficult topic in a simple way. I was impressed by her examples. The second talk was a bit disappointing. The slides were so confusing that half of the room stopped listening, and I got bored quickly. The day was long and tiring, but I wasn't disappointed in the end. It was such a useful event that I've already bought a ticket for next year.",
      "-ed — про себе, -ing — про доповіді й день; so + прикметник, such a + прикметник + іменник.",
    ),
  ],
  cards: [
    c25(
      "confusing",
      "confusing",
      "заплутаний, незрозумілий",
      "The error message can be confusing.",
      "Повідомлення про помилку може бути заплутаним.",
      "Confused — про людину, confusing — про річ.",
    ),
    c25(
      "disappointed",
      "disappointed",
      "розчарований",
      "I don't want you to be disappointed.",
      "Я не хочу, щоб ти був розчарований.",
      "Disappointed with the result, in a person.",
    ),
    c25(
      "embarrassing",
      "embarrassing",
      "такий, що бентежить; ганебний",
      "It was an embarrassing mistake.",
      "Це була прикра помилка, за яку соромно.",
    ),
    c25(
      "impressive",
      "impressive",
      "вражаючий",
      "The new design is impressive.",
      "Новий дизайн вражає.",
      "Про людину: I'm impressed.",
    ),
    c25(
      "frustrating",
      "frustrating",
      "такий, що дратує й виснажує",
      "It is frustrating to wait for a slow build.",
      "Чекати на повільний білд — це мука.",
    ),
    c25(
      "overwhelmed",
      "overwhelmed",
      "перевантажений, приголомшений",
      "I feel overwhelmed with tasks this week.",
      "Цього тижня я завалений задачами.",
    ),
    c25(
      "relieved",
      "relieved",
      "той, що відчув полегшення",
      "I was relieved to see the green tests.",
      "Мені полегшало, коли я побачив зелені тести.",
    ),
    c25(
      "amazed",
      "amazed",
      "вражений, здивований",
      "You will be amazed by the speed.",
      "Ти будеш вражений швидкістю.",
    ),
    c25(
      "exhausting",
      "exhausting",
      "виснажливий",
      "Moving to a new office can be exhausting.",
      "Переїзд до нового офісу може бути виснажливим.",
      "Про себе: I'm exhausted.",
    ),
    c25(
      "such-a-relief",
      "such a relief",
      "таке полегшення",
      "It will be such a relief to finish this project.",
      "Буде таким полегшенням закінчити цей проєкт.",
    ),
  ],
  reading: {
    title: "A review of a two-day React workshop",
    text: "Last week I took part in a two-day React workshop, and I have mixed feelings about it.\n\nThe first day was exciting. The trainer was such an energetic person that nobody looked at their phone. She explained server components so clearly that even the confusing parts finally made sense. I was surprised by how much we did in six hours, and I went home tired but satisfied.\n\nThe second day was disappointing. The topic, testing, is not boring at all, but the tasks were. We spent so much time on installing tools that there was almost no time for real practice. Some people were confused, others were simply bored. It was frustrating, because the trainer was clearly capable of more.\n\nWas it worth the money? I think so. I'm still impressed by the first day, and I've already used two ideas at work. But if you are interested in testing, look for another course.",
    glossary: [
      { en: "mixed feelings", uk: "суперечливі почуття" },
      { en: "make sense", uk: "ставати зрозумілим, мати сенс" },
      { en: "worth the money", uk: "вартий своїх грошей" },
    ],
    questions: [
      q(
        "r1",
        "How did the author feel after the first day?",
        ["bored and confused", "tired but satisfied", "disappointed"],
        1,
        "I went home tired but satisfied.",
      ),
      q(
        "r2",
        "What was the problem on the second day?",
        [
          "The topic was boring.",
          "The trainer was not energetic.",
          "Too much time was spent on installing tools.",
        ],
        2,
        "We spent so much time on installing tools that there was almost no time for real practice.",
      ),
      q(
        "r3",
        "What does the author think about the workshop in general?",
        [
          "It was worth the money.",
          "It was a waste of money.",
          "It is perfect for people interested in testing.",
        ],
        0,
        "Was it worth the money? I think so.",
      ),
    ],
  },
  speaking: {
    topic: "Враження й оцінки",
    prompt: tutorPrompt({
      level: "b1",
      topic: "sharing impressions and opinions about tools, courses, films, meetings and projects",
      focus:
        "-ed versus -ing adjectives (bored / boring, confused / confusing, impressed / impressive, disappointed / disappointing) and so / such (so + adjective, such a + adjective + noun, so many / so much, so… that, such… that)",
      steps: [
        "Ask me about the last conference, course, film or tool I tried: how I felt, what was interesting, confusing, disappointing or surprising. Ask follow-up questions.",
        "Then give me six simple sentences with 'very' (for example \"The meeting was very long\") and ask me to turn each into a sentence with so… that or such… that.",
        "Finally say an -ed adjective and ask me for a sentence with it and another one with its -ing partner.",
      ],
      watch:
        '"I\'m boring" for "I\'m bored", "I\'m interesting in", "so good idea", "such good" without a noun, "such many", and "very… that"',
      start:
        "Tell me about the last course, conference or tool you tried. How did you feel about it?",
    }),
    phrases: [
      { en: "I was really impressed by the demo.", uk: "Мене дуже вразило демо." },
      {
        en: "To be honest, it was a bit disappointing.",
        uk: "Чесно кажучи, це трохи розчарувало.",
      },
      { en: "It's such a useful tool!", uk: "Це такий корисний інструмент!" },
      { en: "It was so confusing that I gave up.", uk: "Це було так заплутано, що я здався." },
      {
        en: "I'm getting tired of these meetings.",
        uk: "Я починаю втомлюватися від цих мітингів.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/intensifiers-so-such",
      "Intensifiers: so and such",
      "граматика",
      "Правила й вправи на so / such та so… that.",
    ),
    bc(
      "listening/b1/chatting-about-series",
      "Chatting about a series",
      "аудіювання B1",
      "Друзі діляться враженнями від серіалу: слухай прикметники на -ed та -ing.",
    ),
  ],
};

const c26 = cardsFor("b1-26");
const b1_26: Lesson = {
  id: "b1-26",
  level: "b1",
  title: "Both, either, neither, myself",
  goal: "Можу порівняти два чи кілька варіантів і сказати, що зробив щось сам, без зайвих «себе».",
  minutes: 30,
  grammar:
    "Both / either / neither / none; both… and, either… or, neither… nor; зворотні займенники, each other",
  vocabulary: "Вибір між варіантами",
  theory: [
    h("Два варіанти: both, either, neither"),
    table(
      ["Слово", "Значення", "Іменник і дієслово", "Приклад"],
      [
        [
          "**both**",
          "і той, і той",
          "множина + дієслово в множині",
          "**Both** options **are** fine.",
        ],
        [
          "**either**",
          "будь-який із двох; той чи той",
          "однина + дієслово в однині",
          "**Either** option **is** fine.",
        ],
        [
          "**neither**",
          "жоден із двох",
          "однина + дієслово в однині",
          "**Neither** option **is** fine.",
        ],
      ],
    ),
    p(
      "Усі три слова — лише про **два** предмети чи двох людей. Якщо їх три й більше, потрібні **all** (усі), **any** (будь-який) і **none** (жоден): I tested five browsers. **All** of them work. / **None** of them works.",
    ),
    h("Both of, either of, neither of, none of"),
    p(
      "Перед займенником (us, you, them) або перед the / these / my потрібне **of**: **both of** us, **either of** the options, **neither of** them, **none of** my colleagues. Після both слово of можна пропустити перед іменником: both (of) the options. Перед займенником — не можна: ~~both them~~ → both **of** them.",
    ),
    table(
      ["Конструкція", "Дієслово", "Приклад"],
      [
        ["both of + множина", "множина", "Both of them **work** remotely."],
        [
          "either of / neither of + множина",
          "однина (формально); у розмові часто множина",
          "Neither of them **is** / **are** ready.",
        ],
        ["none of + множина", "однина або множина", "None of the tests **fails** / **fail**."],
        ["none of + незлічуване", "однина", "None of the data **was** lost."],
      ],
    ),
    warn(
      "В англійському реченні одне заперечення. Neither і none **уже заперечні**: ~~Neither of them doesn't work~~ → Neither of them **works**. ~~None of us didn't know~~ → None of us **knew**. Якщо дієслово вже з not, бери either: I **don't** like **either** of them = I like **neither** of them.",
    ),
    h("Both… and, either… or, neither… nor"),
    ex(
      ["Both the frontend and the backend are ready.", "І фронтенд, і бекенд готові."],
      [
        "We can either fix it now or roll back.",
        "Ми можемо або виправити це зараз, або відкотити.",
      ],
      ["Neither the client nor the manager has replied.", "Ні клієнт, ні менеджер не відповіли."],
    ),
    p(
      "З **both… and** дієслово завжди в множині. З **either… or** та **neither… nor** дієслово узгоджується з **найближчим** підметом: Neither the manager nor the developers **know**. Neither the developers nor the manager **knows**.",
    ),
    tip(
      "Короткі відповіді: «I can't decide.» — «**Me neither.**» / «**Neither can I.**» / «I can't **either**.» Either стоїть у кінці заперечного речення й означає «теж (ні)». ~~I can't too~~ → I can't **either**.",
    ),
    h("Зворотні займенники"),
    table(
      ["Особа", "Займенник", "Особа", "Займенник"],
      [
        ["I", "**myself**", "we", "**ourselves**"],
        ["you (один)", "**yourself**", "you (кілька)", "**yourselves**"],
        ["he / she / it", "**himself / herself / itself**", "they", "**themselves**"],
      ],
    ),
    p(
      "Вони потрібні у трьох випадках. **1.** Підмет і додаток — одна особа: I taught **myself** JavaScript. The service restarts **itself**. **2.** Підсилення «сам, особисто»: I wrote this module **myself**. The CEO **herself** answered. **3.** **By myself** = сам-один або без допомоги (= on my own): I fixed it **by myself**. She lives **by herself**.",
    ),
    warn(
      "Українське «-ся» — не завжди -self. Без зворотного займенника: **feel**, **relax**, **concentrate**, **meet**, **hurry**, **worry**, **wash**, **dress**, **remember**. ~~I feel myself tired~~ → I **feel** tired. ~~Let's meet ourselves at six~~ → Let's **meet** at six. ~~I can't concentrate myself~~ → I can't **concentrate**.",
    ),
    p(
      "Сталі вирази, де -self потрібне: **enjoy yourself** (добре провести час), **help yourself** (пригощайся), **introduce yourself** (відрекомендуйся), **behave yourself** (поводься чемно), **blame yourself** (звинувачувати себе), **make yourself at home**.",
    ),
    h("Each other чи themselves"),
    p(
      "**Each other** — «одне одного»: дія йде навхрест. **Themselves** — «самих себе»: кожен на себе. They blame **each other** — звинувачують одне одного. They blame **themselves** — звинувачують самих себе. We often help **each other** with reviews.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "___ options are good, so it's hard to choose.",
      ["Both", "Either", "Neither"],
      0,
      "Іменник і дієслово в множині (options are) → both.",
      {
        "1": "Either + однина: Either option is good.",
        "2": "Neither + однина: Neither option is good.",
      },
    ),
    choice(
      "e2",
      "I tried three libraries, but ___ of them supported TypeScript.",
      ["neither", "none", "either"],
      1,
      "Три предмети → none. Neither — лише про два.",
    ),
    choice(
      "e3",
      "You can use ___ npm or yarn. It doesn't matter.",
      ["both", "either", "neither"],
      1,
      "Either… or — або те, або те.",
    ),
    choice(
      "e4",
      "Neither the manager nor the developers ___ about the change.",
      ["know", "knows", "doesn't know"],
      0,
      "Дієслово узгоджується з найближчим підметом (the developers) → know. Заперечення вже є в neither.",
    ),
    choice(
      "e5",
      "The two teams don't talk to ___, so the same bug was fixed twice.",
      ["themselves", "each other", "theirselves"],
      1,
      "Одна команда з іншою, навхрест → each other.",
      {
        "0": "Talk to themselves — розмовляти самі з собою.",
        "2": "Такого слова немає: правильно themselves.",
      },
    ),
    gap(
      "e6",
      "I don't like ___ of these two designs.",
      ["either"],
      "Дієслово вже з not → either.",
      [
        m("Подвійне заперечення: don't + neither. Після not — either.", "neither"),
        m("Варіантів два → either (any — коли їх три й більше).", "any", "none"),
      ],
    ),
    gap(
      "e7",
      "Nobody helped her. She taught ___ to code from videos.",
      ["herself"],
      "She → herself: підмет і додаток — одна особа.",
      [
        m("Her — це хтось інший. Якщо навчила саму себе — herself.", "her"),
        m("She → herself.", "himself", "itself", "sheself"),
      ],
    ),
    gap(
      "e8",
      "Neither option ___ perfect, but we have to choose. (be)",
      ["is"],
      "Neither + іменник в однині → дієслово в однині.",
      [
        m("Neither option — однина → is.", "are"),
        m("Neither уже заперечне: друге not зайве.", "isn't", "is not", "aren't"),
      ],
      "be",
    ),
    gap(
      "e9",
      "We built the whole design system by ___, without an agency.",
      ["ourselves"],
      "We → ourselves; by ourselves = без сторонньої допомоги.",
      [
        m("Множина: -selves, а не -self.", "ourself"),
        m("Після by у значенні «самі» — зворотний займенник.", "us", "our own", "ours"),
      ],
    ),
    build(
      "e10",
      "Ні фронтенд, ні бекенд не готові.",
      "Neither the frontend nor the backend is ready",
      ["or", "not"],
      "Neither… nor; найближчий підмет в однині → is.",
      ["Neither the backend nor the frontend is ready"],
    ),
    translate(
      "e11",
      "Обидва варіанти працюють.",
      [
        "Both options work",
        "Both of the options work",
        "Both the options work",
        "Both variants work",
        "Both of the variants work",
        "Both versions work",
        "Both of the versions work",
      ],
      "Both + множина + дієслово в множині.",
      [
        m(
          "Both — це множина: work без -s.",
          "Both options works",
          "Both variants works",
          "Both versions works",
        ),
        m("Після both іменник у множині.", "Both option work", "Both option works"),
        m(
          "Артикль не стоїть перед both: both the options, а не the both.",
          "The both options work",
        ),
      ],
    ),
    translate(
      "e12",
      "Я почуваюся втомленим.",
      ["I feel tired", "I'm feeling tired"],
      "Feel — без зворотного займенника.",
      [
        m(
          "«Почуватися» — просто feel, без myself.",
          "I feel myself tired",
          "I'm feeling myself tired",
        ),
        m("Tiring — те, що втомлює. Про себе — tired.", "I feel tiring"),
      ],
    ),
    dictation(
      "e13",
      "Neither of us wanted to decide by ourselves, so we asked each other a lot of questions.",
      "Neither of us; by ourselves; each other.",
    ),
    write(
      "e14",
      "Порівняй два варіанти, між якими ти обирав або обираєш (два інструменти, два ноутбуки, дві пропозиції роботи): 7–8 речень. Використай both, either, neither, none, одну парну конструкцію (both… and / either… or / neither… nor), зворотний займенник і each other.",
      60,
      "Last month our team had to choose between two UI libraries. Both of them are popular, and both have good documentation. Neither library is perfect: the first one is heavy, and the second one has fewer components. None of my colleagues had used either of them before, so I tested them myself. I built the same page twice by myself, and then we showed each other our notes. In the end we decided that we could either accept the bigger bundle or write some components ourselves. Neither the designer nor the developers wanted a slow site, so we chose the lighter library.",
      "Both — множина, neither / either — однина, none — про три й більше; -self тільки там, де воно потрібне.",
    ),
  ],
  cards: [
    c26(
      "by-myself",
      "by myself",
      "сам, самотужки; на самоті",
      "I can't move this desk by myself.",
      "Я не можу пересунути цей стіл сам.",
      "= on my own.",
    ),
    c26(
      "each-other",
      "each other",
      "одне одного",
      "We should help each other more.",
      "Нам варто більше допомагати одне одному.",
    ),
    c26(
      "either-way",
      "either way",
      "у будь-якому разі, так чи так",
      "It will take a week either way.",
      "Так чи так це займе тиждень.",
    ),
    c26(
      "neither-of",
      "neither of",
      "жоден із (двох)",
      "I think neither of the options is cheap.",
      "Гадаю, жоден із двох варіантів не дешевий.",
    ),
    c26(
      "none-of",
      "none of",
      "жоден із (трьох і більше); ніщо з",
      "I hope none of the data will be lost.",
      "Сподіваюся, жодні дані не буде втрачено.",
    ),
    c26(
      "help-yourself",
      "help yourself",
      "пригощайся; бери сам",
      "There is coffee in the kitchen, so help yourself.",
      "На кухні є кава, тож пригощайся.",
    ),
    c26(
      "introduce-yourself",
      "introduce yourself",
      "відрекомендуватися",
      "Could you introduce yourself to the team?",
      "Можеш відрекомендуватися команді?",
    ),
    c26(
      "trade-off",
      "trade-off",
      "компроміс (виграєш в одному, втрачаєш в іншому)",
      "There is always a trade-off between speed and quality.",
      "Між швидкістю та якістю завжди є компроміс.",
    ),
    c26(
      "pros-and-cons",
      "pros and cons",
      "плюси й мінуси",
      "Let's list the pros and cons of each option.",
      "Запишімо плюси й мінуси кожного варіанта.",
    ),
    c26(
      "make-up-your-mind",
      "make up your mind",
      "вирішити, визначитися",
      "You need to make up your mind by Friday.",
      "Тобі треба визначитися до п'ятниці.",
    ),
  ],
  reading: {
    title: "Two offers",
    text: "Marta has two job offers, and she can't make up her mind.\n\nBoth companies are based in Kyiv, and both offer remote work. Neither of them asks for overtime. The salaries are almost the same, so she can't decide based on money either.\n\nThe first company is a big outsourcing firm. She would join a team of twenty, and the developers there review each other's code every day. The second one is a small startup. She would be the only frontend developer, so she would have to make every decision by herself.\n\nShe has asked three friends for advice, but none of them has worked in a startup. 'Either choice is fine,' one of them said. 'You have to decide yourself.'\n\nLast night Marta wrote down the pros and cons. Neither the list nor her friends gave her an answer, but one thing became clear: she enjoys herself most when she learns from other people. This morning she accepted the first offer.",
    glossary: [
      { en: "overtime", uk: "понаднормова робота" },
      { en: "firm", uk: "фірма" },
      { en: "accept an offer", uk: "прийняти пропозицію" },
    ],
    questions: [
      q(
        "r1",
        "What is the same in both offers?",
        [
          "the size of the team",
          "remote work and almost the same salary",
          "the number of frontend developers",
        ],
        1,
        "Both offer remote work. The salaries are almost the same.",
      ),
      q(
        "r2",
        "Why couldn't her friends really help?",
        [
          "None of them has worked in a startup.",
          "Neither of them knows the companies.",
          "They disagreed with each other.",
        ],
        0,
        "None of them has worked in a startup.",
      ),
      q(
        "r3",
        "Why did Marta choose the first company?",
        [
          "It pays more.",
          "She wants to make every decision by herself.",
          "She likes learning from other people.",
        ],
        2,
        "She enjoys herself most when she learns from other people.",
      ),
    ],
  },
  speaking: {
    topic: "Обираю між варіантами",
    prompt: tutorPrompt({
      level: "b1",
      topic: "comparing options and making a choice: tools, laptops, job offers, places to live",
      focus:
        "both / either / neither / none with correct verb agreement, both… and, either… or, neither… nor, and reflexive pronouns (myself, by myself, each other versus themselves)",
      steps: [
        "Give me a choice between two options (for example two laptops or two job offers) with a few facts about each, and ask me to compare them using both, either and neither.",
        "Then give me a choice between three options so that I have to use all and none instead.",
        "Ask me five questions about things I do by myself and things my team and I do for each other.",
      ],
      watch:
        'double negatives ("neither of them doesn\'t"), "both" with a singular verb, "neither" for three or more things, "I feel myself", "we met ourselves", and themselves instead of each other',
      start:
        "Imagine you have two job offers: a big company with a large team and a small startup where you are the only frontend developer. What do both of them have in common for you?",
    }),
    phrases: [
      { en: "Both options have pros and cons.", uk: "Обидва варіанти мають плюси й мінуси." },
      { en: "Neither of them is perfect.", uk: "Жоден із них не ідеальний." },
      {
        en: "We can either wait or do it ourselves.",
        uk: "Ми можемо або почекати, або зробити це самі.",
      },
      { en: "I don't mind. Either way is fine.", uk: "Мені байдуже. Обидва варіанти підходять." },
      { en: "I'd rather do it by myself.", uk: "Я радше зроблю це сам." },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/reflexive-pronouns",
      "Reflexive pronouns",
      "граматика",
      "Усі вживання myself, yourself, themselves із вправами.",
    ),
    bc(
      "listening/b1/making-decision",
      "Making a decision",
      "аудіювання B1",
      "Колеги обирають між варіантами: слухай, як вони зважують і погоджуються.",
    ),
  ],
};

const c27 = cardsFor("b1-27");
const b1_27: Lesson = {
  id: "b1-27",
  level: "b1",
  title: "Writing it all down",
  goal: "Можу написати зрозумілий опис пул-реквесту й технічний лист: контекст, що змінилося, чому і як перевірити.",
  minutes: 30,
  grammar:
    "Повторення рівня B1: часи, пасив, умовні речення, непряма мова; структура й зв'язність тексту",
  vocabulary: "Опис PR, технічний лист",
  theory: [
    h("Чотири запитання читача"),
    p(
      "Рев'юер, клієнт і колега, який відкриє твій текст через пів року, хочуть знати те саме й у тому самому порядку: **що було не так → що ти зробив → чому саме так → як перевірити**. Це й є структура гарного опису PR і гарного технічного листа.",
    ),
    table(
      ["Розділ", "Що писати", "Граматика рівня B1"],
      [
        [
          "**Context**",
          "проблема або запит",
          "Present Perfect, пасив, непряма мова: Users **have reported** that the cart **was** empty after login.",
        ],
        [
          "**What changed**",
          "що робить цей PR",
          "Present Simple або пасив: This PR **adds** a retry button. The cache key **has been renamed**.",
        ],
        [
          "**Why**",
          "причина й відкинуті варіанти",
          "because, so that, although; умовні: If we **kept** the old key, old data **would be** shown.",
        ],
        [
          "**How to test**",
          "кроки для перевірки",
          "наказовий спосіб і First Conditional: **Open** the cart. If you **refresh** the page, the items **will stay**.",
        ],
      ],
    ),
    tip(
      "У розділі What changed пиши про PR у **Present Simple**: This PR **fixes**, **adds**, **removes**, **updates**. Не ~~This PR is fixing~~ і не ~~I have fixed in this PR~~. Заголовок — наказовим способом: **Fix** cart total rounding.",
    ),
    h("Технічний лист"),
    table(
      ["Частина", "Приклад"],
      [
        ["тема", "Checkout timeout: fix ready for testing"],
        [
          "мета — в першому реченні",
          "I'm writing to let you know that the timeout issue has been fixed.",
        ],
        ["контекст", "As you mentioned last week, some payments were failing after 30 seconds."],
        [
          "що зроблено і чому",
          "We have increased the limit and added a retry, so that users don't lose their cart.",
        ],
        ["що потрібно від адресата й до коли", "Could you test it on staging by Thursday?"],
        ["завершення", "Let me know if you have any questions."],
      ],
    ),
    h("Регістр: нейтральний, без сленгу й без канцеляризмів"),
    table(
      ["Надто розмовно", "Нейтрально-діловий варіант"],
      [
        ["Hey, the thing is broken again.", "The export feature has stopped working again."],
        [
          "I want you to check it.",
          "Could you check it, please? / I'd appreciate it if you could check it.",
        ],
        ["Tell me when it's done.", "Please let me know when it is done."],
        ["We can't do it.", "Unfortunately, we won't be able to do it this sprint."],
        ["Sorry I'm late with the answer.", "Apologies for the late reply."],
      ],
    ),
    h("Зв'язки між реченнями"),
    table(
      ["Функція", "Слова"],
      [
        ["додати", "also, in addition, as well as"],
        ["протиставити", "however, although, despite + іменник / -ing"],
        ["причина й наслідок", "because, since, as a result, therefore, so"],
        ["мета", "to / in order to + дієслово; so that + підмет"],
        ["приклад і уточнення", "for example, in other words, in particular"],
        ["послідовність", "first, then, after that, finally"],
      ],
    ),
    warn(
      "**However** починає нове речення, і після нього стоїть кома: It works. **However,** it is slow. **Although** з'єднує дві частини одного речення: **Although** it works, it is slow. **Despite** + іменник або -ing: **Despite** the fix, it is slow. ~~Despite it works~~.",
    ),
    h("Типові помилки рівня B1"),
    table(
      ["Тема", "Помилка", "Правильно"],
      [
        [
          "час із yesterday / last week",
          "~~I have fixed it yesterday.~~",
          "I **fixed** it yesterday.",
        ],
        [
          "тривалість до тепер",
          "~~I work on it since Monday.~~",
          "I **have been working** on it **since** Monday.",
        ],
        ["пасив", "~~The bug fixed in version 2.~~", "The bug **was fixed** in version 2."],
        [
          "First Conditional",
          "~~If it will fail, I will tell you.~~",
          "If it **fails**, I will tell you.",
        ],
        [
          "Second Conditional",
          "~~If we would have time, we would…~~",
          "If we **had** time, we would…",
        ],
        [
          "Third Conditional",
          "~~If we tested it, we would have seen it.~~",
          "If we **had tested** it, we would have seen it.",
        ],
        [
          "непряма мова",
          "~~She said me that it is ready.~~",
          "She **told me** that it **was** ready.",
        ],
        [
          "непряме запитання",
          "~~He asked when will we release.~~",
          "He asked when we **would release**.",
        ],
        ["після прийменника", "~~Thanks for help me.~~", "Thanks for **helping** me."],
        ["прийменник", "~~It depends from the client.~~", "It depends **on** the client."],
      ],
    ),
    tip(
      "Перед тим як натиснути Send або Create pull request, перечитай текст очима людини, яка **не знає контексту**. Чи зрозуміло, що зламалося, що змінилося і що їй тепер робити? Якщо ні — додай одне речення, а не три абзаци.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "I ___ the bug yesterday, so you can test it now.",
      ["have fixed", "fixed", "had fixed"],
      1,
      "Yesterday — завершений момент у минулому → Past Simple.",
      { "0": "Present Perfect не вживається з yesterday." },
    ),
    choice(
      "e2",
      "The token ___ in cookies, not in local storage.",
      ["stores", "is stored", "is storing"],
      1,
      "Токен сам нічого не зберігає: його зберігають → пасив is stored.",
    ),
    choice(
      "e3",
      "If we ___ more time, we would rewrite this module.",
      ["have", "had", "would have"],
      1,
      "Second Conditional: if + Past Simple, would + дієслово.",
    ),
    choice(
      "e4",
      "The client said that the page ___ too slow on mobile.",
      ["was", "will be", "be"],
      0,
      "Непряма мова після said: is → was.",
    ),
    choice(
      "e5",
      "Яке речення найкраще підходить для розділу «How to test» в описі PR?",
      [
        "I think it works fine now.",
        "Open the cart, add two items and check that the total is correct.",
        "The total was wrong because of a rounding error.",
      ],
      1,
      "How to test — конкретні кроки в наказовому способі.",
      {
        "0": "Це думка, а не інструкція для рев'юера.",
        "2": "Це пояснення причини — розділ Why або Context.",
      },
    ),
    gap(
      "e6",
      "I've been working on this task ___ Monday.",
      ["since"],
      "Since + початкова точка (Monday).",
      [
        m("For — про тривалість (for three days). З початковою точкою — since.", "for"),
        m("«З понеділка» з Present Perfect — since, а не from.", "from"),
      ],
    ),
    gap(
      "e7",
      "If we had tested it on Safari, we ___ have found the bug earlier.",
      ["would", "could", "might"],
      "Third Conditional: if + Past Perfect, would have + третя форма.",
      [
        m("У головній частині Third Conditional — would have, а не will.", "will"),
        m("Had — це частина з if. У головній частині — would have.", "had"),
      ],
    ),
    gap(
      "e8",
      "This PR ___ a retry button to the payment form. (add)",
      ["adds"],
      "Про те, що робить PR, пишемо в Present Simple: This PR adds.",
      [
        m("This PR = it → adds.", "add"),
        m(
          "Опис PR — у Present Simple, а не в Continuous чи Past.",
          "is adding",
          "added",
          "has added",
        ),
      ],
      "add",
    ),
    gap(
      "e9",
      "___ the tests pass locally, they fail on CI.",
      ["Although", "Though", "Even though", "While", "Whereas"],
      "Although + підмет + дієслово — контраст в одному реченні.",
      [
        m("Despite потребує іменника чи -ing: Despite passing locally…", "Despite", "In spite of"),
        m("However починає окреме речення й не з'єднує дві частини.", "However", "But"),
      ],
    ),
    build(
      "e10",
      "Баг виправлено, але тести ще не оновлено.",
      "The bug has been fixed but the tests have not been updated yet",
      ["is", "did"],
      "Present Perfect Passive: has been fixed, have not been updated yet.",
      ["The bug has been fixed but the tests have not yet been updated"],
    ),
    translate(
      "e11",
      "Ця функція використовується на трьох сторінках.",
      [
        "This function is used on three pages",
        "This feature is used on three pages",
        "The function is used on three pages",
        "The feature is used on three pages",
      ],
      "Пасив Present Simple: is used.",
      [
        m(
          "Функцію використовують → пасив: is used.",
          "This function uses on three pages",
          "This function used on three pages",
          "This feature uses on three pages",
          "This feature used on three pages",
          "This function is using on three pages",
        ),
      ],
    ),
    translate(
      "e12",
      "Він запитав, чи можемо ми перенести реліз.",
      [
        "He asked if we could postpone the release",
        "He asked whether we could postpone the release",
        "He asked if we could move the release",
        "He asked whether we could move the release",
        "He asked if we could reschedule the release",
        "He asked whether we could reschedule the release",
        "He asked if we can postpone the release",
        "He asked whether we can postpone the release",
        "He asked if we can move the release",
        "He asked whether we can move the release",
        "He asked if we can reschedule the release",
        "He asked whether we can reschedule the release",
        "He asked if we could put off the release",
        "He asked whether we could put off the release",
      ],
      "Непряме запитання: if / whether + прямий порядок слів, can → could.",
      [
        m(
          "У непрямому запитанні потрібне if / whether і прямий порядок слів: if we could.",
          "He asked could we postpone the release",
          "He asked if could we postpone the release",
          "He asked can we postpone the release",
          "He asked could we move the release",
          "He asked if could we move the release",
        ),
      ],
    ),
    dictation(
      "e13",
      "This PR fixes the timeout that was reported last week. To test it, run the checkout flow twice.",
      "Present Simple про PR, пасив у підрядному, наказовий спосіб для кроків.",
    ),
    write(
      "e14",
      "Напиши повний опис пул-реквесту або технічний лист клієнтові про виправлення (9–12 речень). Обов'язкова структура: Context → What changed → Why → How to test. Використай щонайменше по одному разу: Present Perfect, пасив, умовне речення, непряму мову, слово-зв'язку контрасту (however / although) і so that або in order to.",
      80,
      "Fix cart total rounding\n\nContext\nSeveral users have reported that the cart total was different from the sum of the items. QA confirmed that the difference appeared when a discount was applied to more than one product.\n\nWhat changed\nThis PR moves the rounding from each item to the final total. The discount is now calculated in cents, and the old helper has been removed. Two unit tests have been added.\n\nWhy\nAlthough rounding every item looked correct, small errors were added together. If we kept the old logic, the total would be wrong for every large order. I have also renamed the function so that its purpose is clear.\n\nHow to test\nAdd three products to the cart and apply the code SALE15. Check that the total is equal to the sum on the invoice. If you remove one product, the total will be updated without a page reload.",
      "Context — що сталося (Present Perfect, непряма мова); What changed — Present Simple і пасив; Why — зв'язки й умовні; How to test — наказовий спосіб.",
    ),
  ],
  cards: [
    c27(
      "reviewer",
      "reviewer",
      "рев'юер, той, хто перевіряє код",
      "A good description saves the reviewer a lot of time.",
      "Гарний опис заощаджує рев'юерові багато часу.",
    ),
    c27(
      "so-that",
      "so that",
      "щоб (мета)",
      "Add a comment so that others understand the code.",
      "Додай коментар, щоб інші розуміли код.",
      "So that + підмет + дієслово.",
    ),
    c27(
      "steps-to-reproduce",
      "steps to reproduce",
      "кроки для відтворення",
      "Please add steps to reproduce to the ticket.",
      "Будь ласка, додай до тікета кроки для відтворення.",
    ),
    c27(
      "as-requested",
      "as requested",
      "як ви й просили",
      "I have updated the report as requested.",
      "Я оновив звіт, як ви й просили.",
    ),
    c27(
      "regarding",
      "regarding",
      "щодо, стосовно",
      "I'm writing regarding the invoice for May.",
      "Я пишу щодо рахунку за травень.",
      "Нейтрально-ділове about.",
    ),
    c27(
      "breaking-change",
      "breaking change",
      "зміна, що ламає сумісність",
      "This release contains one breaking change.",
      "Цей реліз містить одну зміну, що ламає сумісність.",
    ),
    c27(
      "edge-case",
      "edge case",
      "граничний випадок",
      "We need to test this edge case as well.",
      "Нам треба перевірити й цей граничний випадок.",
    ),
    c27(
      "out-of-scope",
      "out of scope",
      "поза межами (задачі)",
      "The redesign is out of scope for this PR.",
      "Редизайн виходить за межі цього PR.",
    ),
    c27(
      "for-context",
      "for context",
      "для контексту",
      "I will add a link to the ticket for context.",
      "Я додам посилання на тікет для контексту.",
    ),
    c27(
      "clarify",
      "clarify",
      "уточнити, прояснити",
      "Could you clarify the second requirement?",
      "Чи могли б ви уточнити другу вимогу?",
    ),
  ],
  reading: {
    title: "An email to a client",
    text: "Subject: Slow search: fix ready for testing\n\nHi Daniel,\n\nI'm writing to let you know that the search issue has been fixed on staging.\n\nFor context: last week you told us that the search page was taking up to ten seconds to load. We have been investigating it since Monday. It turned out that the full product list was loaded on every request, although only twenty items are shown on the page.\n\nWhat has changed: the results are now loaded page by page, and the filters are cached. As a result, the page opens in less than a second in our tests. However, the first search after a deploy may still be slower.\n\nCould you check it on staging by Thursday? Please try a few long queries and a search with filters. If everything works as expected, we will release it on Friday. If we had found the cause earlier, it would already be live. Apologies for the delay.\n\nLet me know if you have any questions.\n\nBest regards,\nOlena",
    glossary: [
      { en: "investigate", uk: "розслідувати, з'ясовувати" },
      { en: "query", uk: "запит" },
      { en: "as expected", uk: "як очікувалося" },
    ],
    questions: [
      q(
        "r1",
        "What was the cause of the slow search?",
        [
          "The filters were cached.",
          "The full product list was loaded on every request.",
          "Too many users were searching at the same time.",
        ],
        1,
        "The full product list was loaded on every request.",
      ),
      q(
        "r2",
        "What does Olena ask Daniel to do?",
        [
          "to release the fix on Friday",
          "to send her long queries",
          "to check the fix on staging by Thursday",
        ],
        2,
        "Could you check it on staging by Thursday?",
      ),
      q(
        "r3",
        "When will the fix be released?",
        ["on Friday, if everything works as expected", "on Thursday", "It is already live."],
        0,
        "If everything works as expected, we will release it on Friday.",
      ),
    ],
  },
  speaking: {
    topic: "Пояснюю свій пул-реквест",
    prompt: tutorPrompt({
      level: "b1",
      topic: "explaining a pull request or a fix to a reviewer and to a non-technical client",
      focus:
        "B1 revision: Present Perfect versus Past Simple, passive voice, first, second and third conditionals, reported speech, linking words (however, although, because, so that), and the structure context → what changed → why → how to test",
      steps: [
        "Play a reviewer: ask me to walk you through my latest pull request in four steps: the context, what changed, why I chose this solution, and how to test it. Ask one follow-up question after each step.",
        "Then play a non-technical client and ask me to explain the same fix in simple words, including what somebody reported and what would happen if we did not fix it.",
        'Finally give me five typical B1 mistakes one by one (for example "I have fixed it yesterday") and ask me to correct them aloud.',
      ],
      watch:
        'Present Perfect with finished time words, active instead of passive ("the bug fixed"), will after if, missing backshift in reported speech, "depend from", and long sentences without linking words',
      start:
        "I've just opened your pull request. Before I read the code, could you give me some context? What was the problem?",
    }),
    phrases: [
      {
        en: "For context, this was reported last week.",
        uk: "Для контексту: про це повідомили минулого тижня.",
      },
      {
        en: "This PR fixes the rounding in the cart.",
        uk: "Цей PR виправляє округлення в кошику.",
      },
      {
        en: "I did it this way so that we don't break the API.",
        uk: "Я зробив так, щоб ми не зламали API.",
      },
      {
        en: "To test it, open the cart and apply a discount.",
        uk: "Щоб перевірити, відкрий кошик і застосуй знижку.",
      },
      { en: "Let me know if anything is unclear.", uk: "Дай знати, якщо щось незрозуміло." },
    ],
  },
  listening: [
    bc(
      "reading/b1/email-request-help",
      "An email request for help",
      "читання B1",
      "Зразок ділового листа з проханням: структура, ввічливі формули, регістр.",
    ),
    bc(
      "grammar/b1-b2/passives",
      "Passives",
      "граматика",
      "Повторення пасиву — основи описів змін і реліз-ноутів.",
    ),
  ],
};

export const b1Unit4b: Lesson[] = [b1_24, b1_25, b1_26, b1_27];
