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

/** Every combination of the given sentence parts, joined with spaces. */
const combos = (...parts: string[][]): string[] =>
  parts.reduce<string[]>(
    (acc, part) => acc.flatMap((a) => part.map((b) => `${a} ${b}`.trim())),
    [""],
  );

const c22 = cardsFor("b2-22");
const b2_22: Lesson = {
  id: "b2-22",
  level: "b2",
  title: "Moreover, on the other hand",
  goal: "Можу побудувати зв'язний аргумент: додати довід, протиставити, зробити висновок, змінити тему — і обрати маркер, доречний для листа чи для розмови.",
  minutes: 30,
  grammar:
    "Дискурсивні маркери та зв'язність тексту: додавання (moreover, furthermore, in addition), контраст (on the other hand, nevertheless), наслідок (as a result, therefore), уточнення (in other words), тема (as for, as far as … is concerned), розмовні (actually, basically, anyway, by the way, to be honest)",
  vocabulary: "Аргументація: доводи за і проти, висновок",
  theory: [
    h("Що роблять дискурсивні маркери"),
    p(
      "Дискурсивний маркер не додає нової інформації — він показує, **як наступне речення пов'язане з попереднім**: це ще один довід, заперечення, наслідок чи нова тема. Без маркерів текст залишається списком фактів; з ними він стає аргументом. Порівняй: The tool is free. It is slow. → The tool is free. **On the other hand,** it is slow.",
    ),
    table(
      ["Функція", "Маркери", "Приклад"],
      [
        [
          "додати довід",
          "**moreover, furthermore, in addition, what is more, besides**",
          "The library is small. **Moreover,** it has no dependencies.",
        ],
        [
          "протиставити",
          "**however, nevertheless, on the other hand, having said that**",
          "The rewrite is risky. **Nevertheless,** I think we should do it.",
        ],
        [
          "наслідок, висновок",
          "**as a result, therefore, consequently, that is why**",
          "The tests were skipped. **As a result,** the bug reached production.",
        ],
        [
          "сказати інакше",
          "**in other words, that is (to say), to put it simply**",
          "The cache is stale. **In other words,** users see old data.",
        ],
        [
          "перейти до теми",
          "**as for, as far as … is concerned, regarding, when it comes to**",
          "**As for** the deadline, nothing has changed.",
        ],
      ],
    ),
    h("Пунктуація: маркер — не сполучник"),
    p(
      "Moreover, therefore, nevertheless, as a result — це прислівникові звороти, а не сполучники на зразок and, but, so. Вони **не можуть з'єднати два речення через кому**. Потрібна крапка або крапка з комою, а після маркера на початку речення — кома.",
    ),
    table(
      ["Неправильно", "Правильно"],
      [
        [
          "~~The plan is cheap, moreover it is simple.~~",
          "The plan is cheap. **Moreover,** it is simple. / The plan is cheap**;** moreover, it is simple.",
        ],
        [
          "~~We had no tests, therefore we missed the bug.~~",
          "We had no tests. **Therefore,** we missed the bug. / We had no tests, **so** we missed the bug.",
        ],
      ],
    ),
    p(
      "Більшість маркерів можна поставити й у середину речення, між комами — це звучить більш книжно: The second option**, however,** is cheaper. The team**, therefore,** decided to wait. **Therefore** і **consequently** часто стоять перед дієсловом без ком: We **therefore** recommend option B.",
    ),
    h("Пари, які плутають"),
    table(
      ["", "Значення", "Приклад"],
      [
        [
          "**on the other hand**",
          "інший бік тієї самої справи; обидва твердження правдиві",
          "Remote work saves time. **On the other hand,** it can be lonely.",
        ],
        [
          "**on the contrary**",
          "заперечує попереднє твердження: «навпаки, це не так»",
          "The task wasn't boring. **On the contrary,** I enjoyed it.",
        ],
        [
          "**in addition** / **in addition to**",
          "окремий маркер / прийменник + іменник або -ing",
          "**In addition,** she fixed the tests. **In addition to fixing** the bug, she fixed the tests.",
        ],
        [
          "**as a result** / **as a result of**",
          "«як наслідок» / «унаслідок чогось»",
          "**As a result,** the site was down. The site was down **as a result of** the update.",
        ],
        [
          "**nevertheless** / **however**",
          "nevertheless сильніше: «і все ж, попри це»; however — будь-який контраст",
          "It was a risky decision. **Nevertheless,** it paid off.",
        ],
      ],
    ),
    p(
      "**However, although, despite** ти вже знаєш із рівня B1. Нове тут — **nevertheless** (і його близнюк **nonetheless**): воно завжди означає «попри щойно сказане» і ніколи не вводить підрядне речення: ~~Nevertheless it was risky, it paid off~~ → **Although** it was risky, it paid off.",
    ),
    h("Перехід до теми: as for, as far as … is concerned"),
    ex(
      [
        "As for the budget, we are still within the limit.",
        "Щодо бюджету, ми досі в межах ліміту.",
      ],
      [
        "As far as security is concerned, the new version is much better.",
        "Що стосується безпеки, нова версія значно краща.",
      ],
      ["As far as I'm concerned, the task is done.", "Як на мене, задачу виконано."],
      [
        "As far as I know, nobody has touched that file.",
        "Наскільки я знаю, того файлу ніхто не чіпав.",
      ],
    ),
    p(
      "Не плутай три вирази: **as far as X is concerned** — «що стосується X», **as far as I'm concerned** — «як на мене» (особиста думка), **as far as I know** — «наскільки мені відомо». Дієслово узгоджується з підметом: as far as the tests **are** concerned.",
    ),
    h("Розмовні маркери"),
    table(
      ["Маркер", "Що сигналізує", "Приклад"],
      [
        [
          "**actually**",
          "«насправді», виправляє очікування співрозмовника",
          "**Actually,** the bug is on the server, not in our code.",
        ],
        [
          "**basically**",
          "«по суті», спрощений підсумок",
          "**Basically,** we store everything twice.",
        ],
        [
          "**anyway**",
          "повернення до теми або завершення розмови",
          "**Anyway,** let's get back to the estimate.",
        ],
        [
          "**by the way**",
          "побіжна зміна теми: «до речі»",
          "**By the way,** have you seen the new design?",
        ],
        [
          "**to be honest**",
          "відверта, часто не надто приємна думка",
          "**To be honest,** I don't think it's worth the effort.",
        ],
      ],
    ),
    warn(
      "**Actually** — фальшивий друг: це не «актуально» і не «зараз», а «насправді». «Актуальна версія» — the **current** / **latest** version; «актуальна проблема» — a **pressing** / **relevant** issue; «зараз» — **currently**, **at the moment**.",
    ),
    h("Регістр: лист чи розмова"),
    table(
      ["Розмова, чат", "Нейтрально", "Звіт, пропозиція, документація"],
      [
        ["also, plus, besides", "in addition, what is more", "moreover, furthermore"],
        ["but, still, though", "however, on the other hand", "nevertheless, nonetheless"],
        ["so, that's why", "as a result", "therefore, consequently"],
        ["I mean, basically", "in other words", "that is to say"],
        ["about…, by the way", "as for, regarding", "as far as … is concerned, with regard to"],
      ],
    ),
    warn(
      "Типові помилки: ~~In other hand~~ → **On** the other hand. ~~In addition of~~ → in addition **to**. ~~As for me, I think~~ на початку кожної думки → просто **I think** або **Personally, I think** (as for me доречне лише тоді, коли ти протиставляєш себе іншим). ~~Moreover~~ у дружньому чаті звучить як цитата з контракту — там кажуть **also** або **plus**.",
    ),
    tip(
      "Скелет аргументу на абзац: думка → довід → ще довід (**Moreover,**) → інший бік (**On the other hand,**) → твоя відповідь на нього (**Nevertheless,**) → висновок (**Therefore,**). Одного маркера на речення досить: текст, де маркер стоїть перед кожною фразою, читається важче, ніж текст без них.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "The library is well documented. ___, it has a large and active community.",
      ["Nevertheless", "Moreover", "As a result"],
      1,
      "Друге речення додає ще одну перевагу → moreover. Nevertheless вводило б контраст, as a result — наслідок.",
    ),
    choice(
      "e2",
      "The migration will take about three weeks. ___, it will save us hours of manual work every month.",
      ["In other words", "Therefore", "On the other hand"],
      2,
      "Мінус (три тижні) і плюс (економія часу) — два боки однієї справи → on the other hand.",
    ),
    choice(
      "e3",
      "Яке речення оформлено правильно?",
      [
        "The tool is free, moreover it is open source.",
        "The tool is free. Moreover, it is open source.",
        "The tool is free moreover, it is open source.",
      ],
      1,
      "Moreover не сполучник: перед ним крапка (або крапка з комою), після нього кома.",
    ),
    choice(
      "e4",
      "Повідомлення колезі в чаті: «___, are you coming to the team lunch on Friday?»",
      ["Furthermore", "Consequently", "By the way"],
      2,
      "Побіжна зміна теми в розмові → by the way. Furthermore і consequently — книжні й не змінюють тему.",
    ),
    choice(
      "e5",
      "'Was the workshop a waste of time?' — '___, it was the most useful one this year.'",
      ["On the contrary", "On the other hand", "In addition"],
      0,
      "Відповідь заперечує припущення («навпаки») → on the contrary. On the other hand показує інший бік, але не заперечує.",
    ),
    gap(
      "e6",
      "As far as performance is ___, the new version is clearly better.",
      ["concerned"],
      "Стала конструкція: as far as + підмет + is / are concerned — «що стосується…».",
      [
        m(
          "У цій конструкції тільки concerned: as far as … is concerned.",
          "considered",
          "regarded",
        ),
        m("Потрібна третя форма: concerned.", "concern", "concerning", "concerns"),
      ],
    ),
    gap(
      "e7",
      "In addition ___ fixing the bug, she rewrote the tests.",
      ["to"],
      "In addition to + іменник або -ing.",
      [m("Прийменник тут to: in addition to fixing.", "of", "with", "for")],
    ),
    gap(
      "e8",
      "The server ran out of memory. As a ___, the site was down for an hour.",
      ["result", "consequence"],
      "As a result (або as a consequence) — «як наслідок».",
      [
        m("Reason — це причина, а тут ідеться про наслідок: as a result.", "reason"),
        m("Тут потрібен іменник: as a result.", "resulting", "results"),
      ],
    ),
    gap(
      "e9",
      "The framework is very powerful. ___ the other hand, it takes months to learn.",
      ["On"],
      "On the other hand — завжди з on.",
      [m("Сталий вираз: on the other hand.", "In", "At", "From", "By")],
    ),
    build(
      "e10",
      "Іншими словами, нам потрібно більше часу.",
      "In other words, we need more time",
      ["word", "another"],
      "In other words — сталий вираз у множині, без артикля.",
    ),
    translate(
      "e11",
      "Щодо дизайну, він мені насправді подобається.",
      [
        "As for the design, I actually like it",
        "As for the design, actually, I like it",
        "As for the design, I like it actually",
        "As for the design, I really like it",
        "As to the design, I actually like it",
        "As far as the design is concerned, I actually like it",
        "As far as the design is concerned, I really like it",
        "Regarding the design, I actually like it",
        "As regards the design, I actually like it",
        "When it comes to the design, I actually like it",
        "Regarding the design, I really like it",
        "With regard to the design, I actually like it",
        "As far as the design is concerned, actually, I like it",
      ],
      "Перехід до теми → as for + іменник; «насправді» → actually перед дієсловом.",
      [
        m(
          "Ідеться про конкретний дизайн → the design.",
          "As for design, I actually like it",
          "As for design, I really like it",
        ),
        m(
          "Після дієслова like потрібен додаток: I like it.",
          "As for the design, I actually like",
          "As for the design, I really like",
        ),
        m(
          "В англійській подобається «мені», тож підмет — I: I actually like it.",
          "As for the design, it actually likes me",
        ),
      ],
    ),
    translate(
      "e12",
      "Тести не пройшли. Тому ми відклали реліз.",
      combos(
        ["The tests failed", "The tests did not pass"],
        [
          "Therefore",
          "As a result",
          "Consequently",
          "That is why",
          "So",
          "For this reason",
          "For that reason",
          "Because of this",
          "Because of that",
        ],
        ["we postponed the release", "we delayed the release", "we put off the release"],
      ),
      "Наслідок → therefore / as a result / that is why. Маркер відкриває нове речення.",
      [
        m(
          "Because вводить причину, а реліз відклали внаслідок цього: therefore / as a result.",
          "The tests failed. Because we postponed the release",
          "The tests did not pass. Because we postponed the release",
        ),
        m(
          "Конкретний реліз → the release.",
          "The tests failed. Therefore we postponed release",
          "The tests did not pass. Therefore we postponed release",
          "The tests failed. As a result we postponed release",
        ),
        m(
          "Тести не «проходять себе»: the tests failed або did not pass.",
          "The tests were not passed. Therefore we postponed the release",
          "The tests not passed. Therefore we postponed the release",
        ),
      ],
    ),
    dictation(
      "e13",
      "The new approach is faster. Nevertheless, it requires more memory, and as a result the costs may go up.",
      "Nevertheless вводить контраст, as a result — наслідок.",
    ),
    write(
      "e14",
      "Напиши аргументований абзац (8–10 речень) на тему, про яку сперечаються у твоїй команді: віддалена робота чи офіс, готова бібліотека чи власний код, переписати чи підтримувати. Структура: думка → два доводи → інший бік → висновок. Використай щонайменше шість різних маркерів, серед них один на додавання, один на контраст, один на наслідок і as for або as far as … is concerned.",
      80,
      "Our team has been arguing for weeks about whether to build our own date picker or use a ready-made library. To be honest, I am in favour of the library. First of all, it has been tested by thousands of projects, so most of the bugs have already been found. Moreover, it supports keyboard navigation and screen readers out of the box, which would take us weeks to implement properly. On the other hand, the library adds about forty kilobytes to the bundle, and we cannot change everything about the way it looks. As far as the design is concerned, however, our designer has confirmed that the default styles can be adapted to our brand. As for performance, the component is only loaded on two pages. Therefore, I believe the extra weight is acceptable. In other words, we would be paying a small price for a great deal of saved time. Nevertheless, if the library stops being maintained, we should be ready to replace it.",
      "Маркер показує логіку: moreover додає, on the other hand протиставляє, therefore підсумовує. Перед маркером — крапка, після — кома.",
    ),
  ],
  cards: [
    c22(
      "furthermore",
      "furthermore",
      "крім того, до того ж (книжне)",
      "The plan is expensive, and furthermore it will take a year.",
      "План дорогий, і до того ж він займе рік.",
      "Формальніше за also; у розмові — besides або plus.",
    ),
    c22(
      "what-is-more",
      "what is more",
      "ба більше, понад те",
      "The tool is free and, what is more, it is easy to set up.",
      "Інструмент безплатний і, ба більше, його легко налаштувати.",
    ),
    c22(
      "having-said-that",
      "having said that",
      "водночас, попри сказане",
      "The code is messy; having said that, it has never failed.",
      "Код неохайний; водночас він жодного разу не підвів.",
      "М'який контраст до власних щойно сказаних слів.",
    ),
    c22(
      "not-to-mention",
      "not to mention",
      "не кажучи вже про",
      "The rewrite would take months, not to mention the cost.",
      "Переписування забрало б місяці, не кажучи вже про вартість.",
      "Додає найвагоміший довід наприкінці.",
    ),
    c22(
      "with-regard-to",
      "with regard to",
      "стосовно, щодо (формальне)",
      "I am writing with regard to your last invoice.",
      "Я пишу стосовно вашого останнього рахунку.",
      "Без -s: ~~with regards to~~ у формальному листі краще уникати.",
    ),
    c22(
      "all-things-considered",
      "all things considered",
      "зваживши все, з огляду на все",
      "The launch went well, all things considered.",
      "З огляду на все запуск минув добре.",
    ),
    c22(
      "drawback",
      "drawback",
      "недолік, мінус",
      "The only drawback of this approach is the price.",
      "Єдиний недолік цього підходу — ціна.",
      "The drawback of / to something.",
    ),
    c22(
      "on-balance",
      "on balance",
      "зваживши все, загалом",
      "I think that, on balance, the rewrite was worth it.",
      "Гадаю, що, зваживши все, переписування було того варте.",
    ),
    c22(
      "consequently",
      "consequently",
      "отже, внаслідок цього",
      "Nobody tested the form and consequently it broke on mobile.",
      "Форму ніхто не тестував, і внаслідок цього вона зламалася на мобільних.",
    ),
    c22(
      "by-and-large",
      "by and large",
      "загалом, здебільшого",
      "The migration went smoothly, by and large.",
      "Міграція загалом минула гладко.",
    ),
  ],
  reading: {
    title: "Should we rewrite the admin panel?",
    text: "Last week Olena, our team lead, asked everyone for their opinion on rewriting the admin panel. Here is the reply that convinced the team.\n\nTo be honest, I was in favour of a full rewrite at first. The current code is eight years old, and hardly anyone understands it. Moreover, the library it is built on is no longer maintained. As a result, every small change takes twice as long as it should.\n\nOn the other hand, a rewrite would take at least six months. Furthermore, we would have to support two versions during that time. In other words, the team would be doing double work, and new features would have to wait.\n\nAs far as the budget is concerned, the client has already made it clear that there is no money for a project with no visible results. Nevertheless, they are ready to pay for improvements that users will notice.\n\nTherefore, I suggest a third option: replacing the panel page by page. Each new page would be written with the new stack, while the old ones keep working. As for the risks, the main one is that we end up with two styles of code for a year or so. Having said that, I believe it is a price worth paying.\n\nBy the way, I have already tried this on the settings page, and it took only four days.",
    glossary: [
      { en: "no longer maintained", uk: "більше не підтримується" },
      { en: "double work", uk: "подвійна робота" },
      { en: "a price worth paying", uk: "ціна, яку варто заплатити" },
    ],
    questions: [
      q(
        "r1",
        "Why does every small change take so long?",
        [
          "Because the team is doing double work.",
          "Because the code is old and its library is no longer maintained.",
          "Because the client has no money.",
        ],
        1,
        "The code is eight years old; moreover, the library is no longer maintained. As a result, every change takes twice as long.",
      ),
      q(
        "r2",
        "What is the client ready to pay for?",
        [
          "improvements that users will notice",
          "a full rewrite with no visible results",
          "supporting two versions for six months",
        ],
        0,
        "Nevertheless, they are ready to pay for improvements that users will notice.",
      ),
      q(
        "r3",
        "What does the author see as the main risk of the third option?",
        [
          "It would take at least six months.",
          "New features would have to wait.",
          "There would be two styles of code for some time.",
        ],
        2,
        "As for the risks, the main one is that we end up with two styles of code for a year or so.",
      ),
    ],
  },
  speaking: {
    topic: "Аргументую: за, проти й висновок",
    prompt: tutorPrompt({
      level: "b2",
      topic: "arguing for and against a technical or workplace decision",
      focus:
        "discourse markers for addition (moreover, furthermore, in addition), contrast (on the other hand, nevertheless, having said that), result (as a result, therefore), reformulation (in other words), topic change (as for, as far as … is concerned) and spoken markers (actually, basically, anyway, by the way, to be honest)",
      steps: [
        "Give me a statement to discuss (for example 'Remote work is better than office work' or 'A team should never rewrite working code') and ask for my opinion with at least two reasons.",
        "Disagree with me politely and give a counter-argument. Ask me to respond to it and then to sum up my position in two sentences.",
        "If I only use 'and', 'but' and 'so', stop me and ask me to say the same thing with a more precise marker.",
        "Finally ask me to say the same argument twice: once as I would in a casual chat with a colleague, and once as I would in a written proposal.",
      ],
      watch:
        "'in other hand' or 'from the other side' instead of 'on the other hand', 'on the contrary' used for a simple contrast, 'actually' used to mean 'currently', 'in addition of', 'as for me' at the start of every opinion, and formal markers like 'moreover' in casual speech",
      start:
        "Here is a statement: 'A team should never rewrite code that works.' Do you agree? Give me two reasons.",
    }),
    phrases: [
      { en: "To be honest, I see it differently.", uk: "Чесно кажучи, я бачу це інакше." },
      {
        en: "On the other hand, it would save us a lot of time.",
        uk: "З іншого боку, це заощадило б нам багато часу.",
      },
      {
        en: "As far as the deadline is concerned, we are fine.",
        uk: "Що стосується дедлайну, у нас усе гаразд.",
      },
      {
        en: "In other words, it is not worth the risk.",
        uk: "Іншими словами, це не варте ризику.",
      },
      {
        en: "Anyway, let's get back to the main point.",
        uk: "Хай там як, повернімося до головного.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/c1/contrasting-ideas",
      "Contrasting ideas",
      "граматика C1",
      "Nevertheless, nonetheless, even so та інші способи протиставити думки — з вправами.",
    ),
    bc(
      "grammar/c1/avoiding-repetition-text",
      "Avoiding repetition in a text",
      "граматика C1",
      "Ще один бік зв'язності тексту: як не повторювати ті самі слова в сусідніх реченнях.",
    ),
  ],
};

const c23 = cardsFor("b2-23");
const b2_23: Lesson = {
  id: "b2-23",
  level: "b2",
  title: "Articles and quantifiers in depth",
  goal: "Можу точно вибрати артикль у складних випадках (узагальнення, установи, географічні назви, абстрактні поняття, перша й друга згадка) і не плутаю each, every, all, whole, both та either.",
  minutes: 30,
  grammar:
    "Артиклі: узагальнення, установи, унікальні об'єкти, географічні назви, нульовий артикль з абстрактними й незлічуваними іменниками, перша / друга згадка; each / every / all / whole / both / either / neither (of)",
  vocabulary: "Точність у деталях: специфікації, формулювання, обсяги",
  theory: [
    h("Узагальнення: три способи сказати «взагалі»"),
    table(
      ["Форма", "Коли", "Приклад"],
      [
        [
          "**множина або незлічуваний іменник без артикля**",
          "найзвичніший спосіб говорити про щось загалом",
          "**Developers** hate long meetings. **Software** gets old quickly.",
        ],
        [
          "**a / an + однина**",
          "«будь-який типовий представник»",
          "**A good developer** reads the documentation first.",
        ],
        [
          "**the + однина**",
          "клас як ціле: винаходи, пристрої, види тварин (книжний стиль)",
          "**The smartphone** has changed the way we communicate.",
        ],
      ],
    ),
    warn(
      "В українській артиклів немає, тому тягне поставити the перед усім «важливим». Але the означає «той самий, відомий нам обом», а не «взагалі»: ~~The life is short~~ → **Life** is short. ~~I like the music~~ (якщо музику взагалі) → I like **music**. ~~The people don't read the instructions~~ → **People** don't read **instructions**.",
    ),
    h("Абстрактні й незлічувані іменники"),
    p(
      "Абстрактні поняття (security, performance, experience, knowledge, information, progress, advice, feedback, research) у загальному значенні вживаються **без артикля**. The з'являється, щойно поняття звужено — найчастіше зворотом з **of** або підрядним реченням.",
    ),
    table(
      ["Загалом — без артикля", "Конкретно — the"],
      [
        ["**Security** matters more than speed.", "**The security of this API** worries me."],
        ["**Experience** comes with time.", "**The experience I got there** was priceless."],
        ["We need **information**.", "**The information you sent** was out of date."],
        ["**Performance** is a feature.", "**The performance of the old version** was poor."],
      ],
    ),
    p(
      "Ці слова незлічувані, тож **a / an** і множина з ними неможливі: ~~an advice, a feedback, informations, researches~~ → **some advice, a piece of advice, feedback, information, research**. Виняток — коли абстрактне слово описано прикметником і означає «один різновид»: **a good knowledge of** SQL, **a deep understanding of** the problem.",
    ),
    h("Установи: мета чи будівля"),
    table(
      ["Без артикля — ти там за призначенням", "З артиклем — це просто будівля чи місце"],
      [
        ["She is **at university**. (навчається)", "The conference is at **the university**."],
        ["He is **in hospital**. (лікується, BrE)", "I went to **the hospital** to visit him."],
        ["The kids are **at school**.", "There was a meeting at **the school**."],
        ["I go **to work** by bike. He is **in bed**.", "**The bed** in the hotel was too soft."],
      ],
    ),
    p(
      "Так само без артикля: at **home**, go **home**, in **prison**, go to **church**, at **college**, in **class**. В американській англійській кажуть **in the hospital** в обох значеннях. А от **the office**, **the bank**, **the cinema**, **the gym** — з артиклем: I'm at **the office**.",
    ),
    h("Унікальні об'єкти"),
    p(
      "Те, що існує в одному примірнику або однозначне в ситуації, має **the**: **the sun, the sky, the world, the internet, the environment, the government, the weather, the future**. Тому ж і з найвищим ступенем, порядковими числівниками та словами same, only, next, last, main: **the best** option, **the first** step, **the same** bug, **the only** way, **the main** reason.",
    ),
    h("Географічні назви"),
    table(
      ["Без артикля", "З the"],
      [
        [
          "континенти, більшість країн, міста: **Europe, Ukraine, Poland, Kyiv**",
          "країни-множини й назви зі словами republic, kingdom, states: **the Netherlands, the Philippines, the UK, the USA, the Czech Republic**",
        ],
        [
          "окремі гори й озера: **Hoverla, Mount Everest, Lake Geneva**",
          "гірські хребти й групи островів: **the Carpathians, the Alps, the Canaries**",
        ],
        [
          "вулиці, площі, парки, аеропорти: **Oxford Street, Times Square, Heathrow Airport**",
          "річки, моря, океани, канали, пустелі: **the Dnipro, the Black Sea, the Atlantic, the Sahara**",
        ],
        [
          "окремі острови: **Crete, Sicily**",
          "регіони за сторонами світу: **the north of Italy, the Middle East, the West**",
        ],
      ],
    ),
    warn(
      "Назва країни — **Ukraine**, без артикля: ~~the Ukraine~~ — застаріла форма радянських часів. Назви мов теж без артикля (**English, Ukrainian**), але **the English language**.",
    ),
    h("Перша й друга згадка в технічному тексті"),
    p(
      "Нове для читача — **a / an**; уже згадане або очевидне з контексту — **the**. У документації це правило працює як посилання на змінну: a оголошує, the використовує.",
    ),
    ex(
      [
        "Create a branch. Then push the branch to the remote.",
        "Створи гілку. Потім надішли цю гілку на віддалений репозиторій.",
      ],
      [
        "The form contains an input and a button. The button is disabled until the input is valid.",
        "Форма містить поле й кнопку. Кнопка неактивна, доки поле не буде валідним.",
      ],
      [
        "Open the terminal and restart the server.",
        "Відкрий термінал і перезапусти сервер. (очевидно, який: той, з яким ми працюємо)",
      ],
    ),
    p(
      "Якщо в другому реченні знову написати a button, читач вирішить, що це **інша** кнопка. В інструкції така дрібниця коштує години налагодження.",
    ),
    h("Each, every, all, whole"),
    table(
      ["Слово", "Форма", "Значення", "Приклад"],
      [
        [
          "**each**",
          "+ однина; each of the + множина",
          "кожен окремо, по одному (двоє й більше)",
          "**Each** service **has** its own database. **Each of the** tests **takes** a minute.",
        ],
        [
          "**every**",
          "+ однина; ніколи every of",
          "усі без винятку як група (троє й більше); повторюваність",
          "**Every** developer **has** access. **Every** two weeks.",
        ],
        [
          "**all**",
          "all (the) + множина / незлічуване; all of them",
          "уся сукупність",
          "**All the** tests **pass**. **All** information is encrypted.",
        ],
        [
          "**whole**",
          "the / my / a + whole + однина",
          "увесь, цілий (один об'єкт повністю)",
          "**The whole** team agreed. I read **the whole** document.",
        ],
      ],
    ),
    p(
      "Each і every мають дієслово в **однині**: every page **loads**, each of them **has**. З періодами часу різниця така: **all day** — «увесь день» (один день від початку до кінця), **every day** — «щодня»; **the whole week** = **all week**. Слово whole не вживають з незлічуваними іменниками: ~~the whole information~~ → **all the** information.",
    ),
    h("Both, either, neither — коли йдеться про два"),
    table(
      ["Слово", "Значення", "Приклад"],
      [
        [
          "**both** (of the) + множина",
          "і той, і той",
          "**Both** options **are** fine. **Both of them** work.",
        ],
        [
          "**either** + однина; either of the + множина",
          "будь-який із двох",
          "**Either** option **is** fine. You can use **either of** the two keys.",
        ],
        [
          "**neither** + однина; neither of the + множина",
          "жоден із двох",
          "**Neither** option **is** cheap. **Neither of** them replied.",
        ],
      ],
    ),
    warn(
      "Типові помилки: ~~every of the users~~ → **each of** the users / **every one of** the users. ~~Every developers have~~ → every developer **has**. ~~The both versions~~ → **both** versions. ~~All of two~~ → **both**. ~~Neither of them didn't reply~~ → neither of them **replied** (заперечення лише одне). ~~The most of users~~ → **most users** / **most of the users**.",
    ),
    tip(
      "У специфікаціях each, every і all — не синоніми. «A discount for **each** order over €50» рахує замовлення окремо, «for **all** orders over €50» можна прочитати і як «за суму всіх». Якщо речення можна зрозуміти двома способами, перепиши його або перепитай.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "___ is one of the main reasons why users leave a website.",
      ["The slow performance", "Slow performance", "A slow performance"],
      1,
      "Абстрактне незлічуване поняття в загальному значенні → без артикля.",
    ),
    choice(
      "e2",
      "She studied in Kraków and now works for a start-up in ___.",
      ["Netherlands", "a Netherlands", "the Netherlands"],
      2,
      "Назва країни у множині → the Netherlands.",
    ),
    choice(
      "e3",
      "The form has an input and a button. ___ button stays disabled until the input is valid.",
      ["The", "A", "Any"],
      0,
      "Друга згадка: та сама кнопка, про яку щойно йшлося → the. A button означало б якусь іншу кнопку.",
    ),
    choice(
      "e4",
      "We interviewed two candidates, and to be honest ___ of them would be a good choice.",
      ["every", "all", "either"],
      2,
      "Будь-який із двох → either of them. Every of не існує, а all — це про трьох і більше.",
    ),
    choice(
      "e5",
      "Yesterday I spent ___ morning debugging a single line of CSS.",
      ["every", "the whole", "each"],
      1,
      "Один ранок від початку до кінця → the whole morning (= all morning).",
    ),
    gap(
      "e6",
      "___ of the four services has its own database, so there are four databases in total.",
      ["Each"],
      "Перед of the + множина і з дієсловом в однині → each.",
      [
        m("Every не вживається з of: each of the / every one of the.", "Every"),
        m("Після all of the потрібна множина: all of the services have.", "All"),
        m("Both — лише про два, а сервісів чотири.", "Both"),
        m("Either — це «будь-який із двох», а сервісів чотири.", "Either"),
      ],
    ),
    gap("e7", "The Dnipro flows into ___ Black Sea.", ["the"], "Моря, річки й океани — з the.", [
      m("Назви морів завжди з означеним артиклем: the Black Sea.", "a", "an"),
    ]),
    gap(
      "e8",
      "First create a branch. Then push ___ branch to the remote repository.",
      ["the", "this", "that", "your"],
      "Друга згадка тієї самої гілки → the.",
      [m("A branch означало б якусь іншу, нову гілку. Та сама → the.", "a", "an", "any")],
    ),
    gap(
      "e9",
      "There are bike lanes on ___ sides of the street.",
      ["both"],
      "Дві сторони + іменник у множині → both sides.",
      [
        m("Після either та each іменник в однині: on either side, on each side.", "either", "each"),
        m("У вулиці лише дві сторони → both, а не all.", "all"),
        m("Every — про трьох і більше, і з одниною.", "every"),
      ],
    ),
    build(
      "e10",
      "Кожен член команди має доступ до сервера.",
      "Every member of the team has access to the server",
      ["have", "an"],
      "Every + однина + дієслово в однині: every member has. Access — незлічуване, без артикля.",
      ["Each member of the team has access to the server"],
    ),
    translate(
      "e11",
      "Обидва варіанти мають недоліки.",
      combos(
        ["Both options", "Both of the options", "Both the options", "Both variants"],
        ["have"],
        [
          "drawbacks",
          "disadvantages",
          "downsides",
          "their drawbacks",
          "their disadvantages",
          "their downsides",
          "weaknesses",
          "flaws",
          "shortcomings",
        ],
      ),
      "Both + множина + дієслово в множині, без the перед both.",
      [
        m(
          "Перед both артикль не ставлять: both options.",
          "The both options have drawbacks",
          "The both options have disadvantages",
          "The both variants have drawbacks",
        ),
        m(
          "Both — це двоє, тож дієслово в множині: have.",
          "Both options has drawbacks",
          "Both options has disadvantages",
          "Both of the options has drawbacks",
        ),
        m(
          "Після both іменник у множині: both options.",
          "Both option have drawbacks",
          "Both option has drawbacks",
        ),
      ],
    ),
    translate(
      "e12",
      "Інтернет змінив те, як ми працюємо.",
      [
        "The internet has changed the way we work",
        "The internet has changed how we work",
        "The internet has changed the way that we work",
        "The internet has changed the way in which we work",
        "The internet changed the way we work",
        "The internet changed how we work",
      ],
      "Інтернет один на всіх → the internet. Результат, відчутний зараз → has changed.",
      [
        m(
          "Унікальний об'єкт потребує the: the internet.",
          "Internet has changed the way we work",
          "Internet has changed how we work",
          "Internet changed the way we work",
          "Internet changed how we work",
        ),
        m(
          "Після the way не ставлять how: the way we work або how we work.",
          "The internet has changed the way how we work",
          "The internet changed the way how we work",
        ),
      ],
    ),
    dictation(
      "e13",
      "Most of the developers in the UK office go to work by bike, and neither of the managers has a car.",
      "Most of the + множина; the UK; go to work без артикля; neither of + дієслово в однині.",
    ),
    write(
      "e14",
      "Напиши короткий опис для нового колеги (8–10 речень): як влаштовано твою команду чи проєкт і як у вас заведено працювати. Використай щонайменше два узагальнення без артикля (абстрактні чи незлічувані іменники), першу й другу згадку (a → the), одну географічну назву з the, а також each, every, all, the whole і both або either.",
      80,
      "Welcome to the team! We are a small agency with offices in Kyiv and the Netherlands, and most of our clients are online shops. The whole team works remotely, so communication matters more than anything else. Every morning we have a short call, and each developer says what they are going to work on. All tasks are kept on one board; if a task is not on the board, it does not exist. When you start a feature, create a branch and open a pull request as early as possible. The pull request must be reviewed by two people, and both of them have to approve it. We have two test environments, and you can use either of them. Feedback is always given in writing, and honesty is appreciated. Finally, all the documentation is in English, so every comment you write should be in English too.",
      "Узагальнення й абстрактні поняття — без артикля; нове — a, вже згадане — the; each і every — з одниною.",
    ),
  ],
  cards: [
    c23(
      "the-vast-majority",
      "the vast majority",
      "переважна більшість",
      "It works for the vast majority of our users.",
      "Це працює для переважної більшості наших користувачів.",
      "The vast majority of + множина.",
    ),
    c23(
      "a-great-deal-of",
      "a great deal of",
      "дуже багато (з незлічуваними)",
      "The redesign will need a great deal of testing.",
      "Редизайн потребуватиме дуже багато тестування.",
      "Лише з незлічуваними: a great deal of time / money / effort.",
    ),
    c23(
      "as-a-whole",
      "as a whole",
      "у цілому, як єдине ціле",
      "We should look at the system as a whole.",
      "Нам слід дивитися на систему в цілому.",
    ),
    c23(
      "every-other",
      "every other",
      "кожен другий, через один",
      "We release a new version every other week.",
      "Ми випускаємо нову версію раз на два тижні.",
    ),
    c23(
      "spell-out",
      "spell out",
      "чітко прописати, розтлумачити",
      "The contract should spell out who owns the code.",
      "У контракті слід чітко прописати, кому належить код.",
      "Spell something out — пояснити так, щоб не лишилося двозначностей.",
    ),
    c23(
      "attention-to-detail",
      "attention to detail",
      "уважність до деталей",
      "This job requires real attention to detail.",
      "Ця робота вимагає справжньої уважності до деталей.",
      "Detail тут в однині й без артикля.",
    ),
    c23(
      "ambiguous",
      "ambiguous",
      "двозначний, неоднозначний",
      "The wording of this requirement is ambiguous.",
      "Формулювання цієї вимоги двозначне.",
      "Іменник — ambiguity.",
      "æmˈbɪɡjuəs",
    ),
    c23(
      "thorough",
      "thorough",
      "ретельний, докладний",
      "We need a thorough review before the launch.",
      "Перед запуском нам потрібна ретельна перевірка.",
      "Не плутай з through (крізь) і though (хоча).",
      "ˈθʌrə",
    ),
    c23(
      "inconsistency",
      "inconsistency",
      "неузгодженість, розбіжність",
      "I found an inconsistency between the spec and the design.",
      "Я знайшов розбіжність між специфікацією та дизайном.",
    ),
    c23(
      "in-detail",
      "in detail",
      "докладно, у подробицях",
      "Could you describe the problem in detail?",
      "Чи могли б ви описати проблему докладно?",
    ),
  ],
  reading: {
    title: "One word in the spec",
    text: "Every developer knows that a small detail can cause a big problem. Last spring, the whole team at an agency in Lviv learned this the hard way.\n\nThe client, a chain of bookshops in the Netherlands, sent a specification for a new discount system. One line said: 'Apply a 10% discount to all orders over 50 euros for each customer who has a loyalty card.' It looked clear at first glance. However, the two developers who worked on the feature understood it differently. Marta thought the discount applied to every order over 50 euros. Taras decided that all the orders of a customer had to be added together first. Both of them were sure they were right, and neither of them asked.\n\nThe feature went live on a Friday. By Monday, the client had given away discounts on almost every order, because it was Taras's version that had been merged. Fixing the code took an hour. Rebuilding trust took a great deal longer.\n\nSince then, the agency has had a simple rule: ambiguity is treated as a bug. If a sentence in a spec can be read in two ways, the developer who notices it writes to the client the same day. Precision costs a few minutes; a wrong guess can cost the whole project.",
    glossary: [
      { en: "the hard way", uk: "на власному гіркому досвіді" },
      { en: "a loyalty card", uk: "картка постійного клієнта" },
      { en: "give away", uk: "роздавати (безплатно)" },
    ],
    questions: [
      q(
        "r1",
        "How did Taras understand the line in the specification?",
        [
          "The discount applied to each separate order over 50 euros.",
          "A customer's orders had to be added together first.",
          "The discount was only for new customers.",
        ],
        1,
        "Taras decided that all the orders of a customer had to be added together first.",
      ),
      q(
        "r2",
        "What did the two developers do when they read the spec?",
        [
          "Neither of them asked the client.",
          "Both of them wrote to the client.",
          "One of them asked the team lead.",
        ],
        0,
        "Both of them were sure they were right, and neither of them asked.",
      ),
      q(
        "r3",
        "What is the agency's rule now?",
        [
          "Every feature goes live on a Monday.",
          "All specifications are written by developers.",
          "An ambiguous sentence is reported to the client the same day.",
        ],
        2,
        "Ambiguity is treated as a bug: the developer who notices it writes to the client the same day.",
      ),
    ],
  },
  speaking: {
    topic: "Точність у деталях: описую без двозначностей",
    prompt: tutorPrompt({
      level: "b2",
      topic: "describing a team, a product and requirements precisely, without ambiguity",
      focus:
        "articles in difficult cases (zero article for generic plurals and abstract or uncountable nouns, the for unique and second-mention things, institutions, geographical names) and the quantifiers each, every, all, whole, both, either, neither (of)",
      steps: [
        "Ask me general questions that need generic statements (for example 'What makes good documentation?', 'Why do users leave websites?') and check my articles.",
        "Ask me to explain, step by step, how a user registers on a site I work on, so that I introduce things with a / an and refer back to them with the.",
        "Ask me about countries, rivers and seas I have visited or would like to visit, and where our clients are based.",
        "Finally describe two imaginary tools and ask me to compare them using both, either, neither, each and all.",
      ],
      watch:
        "'the' with generic or abstract nouns ('the life', 'the security is important'), missing 'the' with unique things ('in internet'), 'an advice / informations', 'the Ukraine', missing 'the' in 'the Netherlands / the UK', 'every of', a plural verb after each or every, 'the both', and 'all' or 'every' used for two things",
      start: "Let's begin with a general question: in your opinion, what makes good documentation?",
    }),
    phrases: [
      {
        en: "Each of the services has its own database.",
        uk: "Кожен із сервісів має власну базу даних.",
      },
      { en: "Both options are fine with me.", uk: "Мене влаштовують обидва варіанти." },
      { en: "Neither of them works on mobile.", uk: "Жоден із них не працює на мобільних." },
      { en: "The whole team was involved.", uk: "Було залучено всю команду." },
      {
        en: "Experience matters more than certificates.",
        uk: "Досвід важить більше, ніж сертифікати.",
      },
    ],
  },
  listening: [
    bc(
      "reading/b2/why-bridges-collapse",
      "Why bridges collapse",
      "читання B2",
      "Технічний текст: простеж, де автор пише a / an, де the, а де обходиться без артикля.",
    ),
    bc(
      "reading/b2/asteroids",
      "Asteroids",
      "читання B2",
      "Науково-популярний текст: зверни увагу на артиклі з унікальними об'єктами та узагальненнями.",
    ),
  ],
};

const c24 = cardsFor("b2-24");
const b2_24: Lesson = {
  id: "b2-24",
  level: "b2",
  title: "Making the case",
  goal: "Можу написати коротку технічну пропозицію (проблема → варіанти → рекомендація → ризики → наступні кроки) і структуровано відповісти на запитання співбесіди, вживаючи всю граматику рівня B2.",
  minutes: 30,
  grammar:
    "Повторення рівня B2: часи, модальні в минулому, змішані умовні, каузатив, дієслова передачі мовлення, дієприкметникові звороти, cleft sentences, інверсія, hedging; структура пропозиції",
  vocabulary: "Технічна пропозиція, співбесіда",
  theory: [
    h("Пропозиція з п'яти частин"),
    p(
      "Технічна пропозиція (proposal) має переконати зайняту людину за дві хвилини. Тому в неї стала структура, і кожна частина відповідає на одне запитання. Читач має змогу зупинитися після будь-якої з них і все одно знати головне.",
    ),
    table(
      ["Частина", "Запитання", "Типові фрази"],
      [
        [
          "**Problem**",
          "Що не так і скільки це коштує?",
          "At the moment, … / Over the last quarter, we **have lost** … / This means that …",
        ],
        [
          "**Options**",
          "Що можна зробити?",
          "We have looked at three options. The first is to … / Alternatively, we could …",
        ],
        [
          "**Recommendation**",
          "Що радиш і чому?",
          "We recommend … / **What** makes this option attractive **is** … / On balance, …",
        ],
        [
          "**Risks**",
          "Що може піти не так?",
          "The main risk is that … / This **can be mitigated** by … / It **is likely to** take …",
        ],
        [
          "**Next steps**",
          "Хто, що й коли робить?",
          "If the plan is approved, … will … by … / We will **have** the prototype **reviewed** by …",
        ],
      ],
    ),
    h("Проблема: факти й часи"),
    p(
      "Опис проблеми — це місце для точних часів. Стан на сьогодні — Present Simple і Continuous; те, що триває досі, — Present Perfect (Continuous); конкретний випадок — Past Simple; те, що було ще раніше, — Past Perfect. Цифри переконують краще за прикметники: не «very slow», а «takes forty minutes».",
    ),
    ex(
      [
        "We have been deploying manually since 2021, and it takes about forty minutes each time.",
        "Ми розгортаємо вручну з 2021 року, і щоразу це забирає близько сорока хвилин.",
      ],
      [
        "Last month a release was delayed because both senior developers were on holiday.",
        "Минулого місяця реліз затримався, бо обидва старші розробники були у відпустці.",
      ],
      [
        "By the time we noticed the leak, the service had been losing memory for three days.",
        "Коли ми помітили витік, сервіс уже три дні втрачав пам'ять.",
      ],
    ),
    h("Варіанти й рекомендація: умовні речення та наголос"),
    table(
      ["Інструмент", "Навіщо", "Приклад"],
      [
        [
          "Second conditional",
          "наслідки варіанту, якого ще не обрали",
          "If we **moved** to the new platform, we **would save** two hours a week.",
        ],
        [
          "Third / mixed conditional",
          "урок із минулого",
          "If we **had written** tests last year, we **wouldn't have** these regressions now.",
        ],
        [
          "Інверсія",
          "формальний наголос",
          "**Had we known** about the limit, we would have chosen another provider. **Not only does** it save time, but it also reduces errors.",
        ],
        [
          "Cleft sentence",
          "виділити головне",
          "**What we need is** a rollback plan. **It was** the missing index **that** caused the problem.",
        ],
        [
          "Дієприкметниковий зворот",
          "стисло пов'язати дії",
          "**Having compared** the three options, we recommend the second.",
        ],
      ],
    ),
    h("Ризики: обережні формулювання"),
    p(
      "Про ризики й оцінки не говорять категорично. Hedging показує, наскільки ти впевнений, і захищає від обіцянок, яких не можна дотримати: The migration **is likely to** take two weeks. This **may** slow down feature work **slightly**. The delay **seems to** be caused by the cache. It **could be argued** that the risk is small. Ризик завжди подають у парі з відповіддю на нього: The main risk is … This **can be mitigated by** adding a staging step.",
    ),
    warn(
      "Надто багато hedging — теж помилка: ~~It might possibly perhaps be a bit risky~~. Одного пом'якшення на твердження досить, а рекомендація має бути прямою: **We recommend** option B.",
    ),
    h("Наступні кроки: хто, що, коли"),
    p(
      "Остання частина — конкретні дії з виконавцем і терміном. Тут стають у пригоді каузатив (**have / get something done** — зробити чужими руками) і дієслова передачі мовлення, якщо ти посилаєшся на чиїсь слова: We will **have the pipeline reviewed** by the infrastructure team. The client **has agreed to extend** the deadline. The security team **suggested adding** a second check. They **insisted on keeping** the old API for six months.",
    ),
    h("Відповідь на співбесіді: STAR"),
    table(
      ["Крок", "Що кажеш", "Граматика"],
      [
        [
          "**S**ituation",
          "контекст: де, коли, що відбувалося",
          "Past Simple / Continuous: We **were preparing** a big release when …",
        ],
        [
          "**T**ask",
          "що мав зробити саме ти",
          "I **was asked to** … / I **was responsible for** …",
        ],
        [
          "**A**ction",
          "що ти зробив і чому саме так",
          "**Having found** the cause, I … / **What I did first was** …",
        ],
        [
          "**R**esult",
          "результат у цифрах і висновок",
          "As a result, … / Looking back, I **should have** … / If I **had** …, it **would have** …",
        ],
      ],
    ),
    p(
      "Запитання «Tell me about a time when…» завжди про минуле, тож відповідь — у минулих часах, з **I**, а не we: інтерв'юер хоче знати, що зробив саме ти. Чесне «що б я зробив інакше» (**I should have asked earlier**, **I could have automated it**) справляє краще враження, ніж ідеальна історія.",
    ),
    h("Карта рівня B2"),
    table(
      ["Тема", "Зразок"],
      [
        [
          "часи разом",
          "I **have been working** here since 2021; before that I **had worked** for an agency.",
        ],
        [
          "модальні в минулому",
          "Someone **must have changed** the config. We **should have checked**.",
        ],
        ["змішані умовні", "If I **had learned** German, I **would be working** in Berlin now."],
        ["каузатив", "We **had** the app **audited**. I need to **get** my laptop **fixed**."],
        [
          "дієслова передачі мовлення",
          "She **denied breaking** the build. He **offered to help**.",
        ],
        ["дієприкметникові звороти", "**Written** in 2015, the module has never been updated."],
        ["cleft sentences", "**What** surprised me **was** the price."],
        ["інверсія", "**Never have I seen** such a clean codebase."],
        ["hedging", "It **appears that** the data **may** be incomplete."],
      ],
    ),
    warn(
      "Помилки, які найдовше тримаються на рівні B2: ~~If we would have tested it~~ → if we **had tested** it. ~~We should made a backup~~ → should **have made**. ~~I had fixed my laptop~~ (якщо лагодив майстер) → I **had my laptop fixed**. ~~She suggested me to wait~~ → she suggested **(that) I wait** / suggested **waiting**. ~~Not only it saves time~~ → not only **does it save** time. ~~It was the cache what caused it~~ → it was the cache **that** caused it.",
    ),
    tip(
      "Перш ніж надіслати пропозицію, прочитай лише перші речення кожної частини. Якщо з них зрозуміло, у чому проблема, що ти радиш і що буде далі, — структура працює.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "By the time we noticed the leak, the service ___ memory for three days.",
      ["has been losing", "had been losing", "is losing"],
      1,
      "Процес тривав до моменту в минулому → Past Perfect Continuous.",
    ),
    choice(
      "e2",
      "The logs are completely empty. Someone ___ them during the night.",
      ["must have deleted", "should have deleted", "must delete"],
      0,
      "Упевнений висновок про минуле → must have + третя форма. Should have — це докір, а не висновок.",
    ),
    choice(
      "e3",
      "If we had written tests last year, we ___ so many regressions now.",
      ["won't have", "wouldn't have had", "wouldn't have"],
      2,
      "Змішаний тип: нереальна умова в минулому (had written), наслідок тепер (now) → would + інфінітив.",
    ),
    choice(
      "e4",
      "Not only ___ the build time, but it also reduced the bundle size.",
      ["the change cut", "did the change cut", "the change did cut"],
      1,
      "Після not only на початку речення — інверсія: допоміжне did перед підметом.",
    ),
    choice(
      "e5",
      "The client insisted ___ the original launch date.",
      ["to keep", "on keeping", "keep"],
      1,
      "Insist on + -ing (або insist that we keep).",
    ),
    gap(
      "e6",
      "Before the launch, we had the whole app ___ by an external security company. (audit)",
      ["audited"],
      "Каузатив: have + об'єкт + третя форма — перевіряли не ми, а компанія.",
      [
        m("Після have + об'єкт у каузативі — третя форма: audited.", "audit", "to audit"),
        m("Застосунок не перевіряє сам — його перевіряють: audited.", "auditing"),
      ],
      "audit",
    ),
    gap(
      "e7",
      "___ worked with both frameworks, I would recommend the second one. (have)",
      ["Having"],
      "Дія, що передує головній → perfect participle: having + третя форма.",
      [
        m("Зворот починається з -ing-форми: Having worked.", "Have", "Had", "Has"),
        m("Потрібна форма з -ing: Having worked.", "To have"),
      ],
      "have",
    ),
    gap(
      "e8",
      "___ we need is a clear rollback plan, not another meeting.",
      ["What", "All"],
      "Cleft sentence: What + підрядне + is + головне. All we need is… («усе, що нам потрібно, — це…») теж можливе.",
      [m("Речення-наголос цього типу починається з What.", "That", "Which", "It", "This")],
    ),
    gap(
      "e9",
      "The delay ___ to be caused by a misconfigured cache. (seem)",
      ["seems", "seemed"],
      "Hedging: seem + to-інфінітив; підмет в однині → seems.",
      [
        m("The delay — третя особа однини: seems.", "seem"),
        m("Seem — дієслово стану, Continuous не має.", "is seeming", "seeming"),
      ],
      "seem",
    ),
    build(
      "e10",
      "Проблему спричинив саме відсутній індекс.",
      "It was the missing index that caused the problem",
      ["what", "did"],
      "Cleft sentence: It was + виділене + that + решта речення.",
    ),
    translate(
      "e11",
      "Якби ми протестували це раніше, ми б не втратили дані.",
      [
        ...combos(
          ["If we had tested", "Had we tested"],
          ["it", "this", "that"],
          ["earlier,", "before,", "sooner,"],
          ["we would not have lost"],
          ["the data", "data", "any data", "our data"],
        ),
        ...combos(
          ["We would not have lost"],
          ["the data", "data", "any data", "our data"],
          ["if we had tested"],
          ["it", "this", "that"],
          ["earlier", "before", "sooner"],
        ),
      ],
      "Нереальне минуле → third conditional: if + had + третя форма, would have + третя форма.",
      [
        m(
          "В if-частині would не вживають: if we had tested.",
          "If we would have tested it earlier, we would not have lost the data",
          "If we would have tested this earlier, we would not have lost the data",
          "If we would test it earlier, we would not lose the data",
        ),
        m(
          "Це про минуле, якого вже не змінити → had tested, would not have lost.",
          "If we tested it earlier, we would not lose the data",
          "If we tested this earlier, we would not lose the data",
          "If we tested it earlier, we would not have lost the data",
        ),
        m(
          "У головній частині потрібне would have + третя форма.",
          "If we had tested it earlier, we would not lose the data",
          "If we had tested it earlier, we would not lost the data",
          "If we had tested it earlier, we did not lose the data",
        ),
      ],
    ),
    translate(
      "e12",
      "Нам слід було зробити резервну копію.",
      [
        "We should have made a backup",
        "We should have made a backup copy",
        "We should have created a backup",
        "We should have created a backup copy",
        "We should have taken a backup",
        "We should have done a backup",
        "We ought to have made a backup",
        "We should have backed it up",
        "We should have backed up the data",
        "We should have backed up",
        "We should have backed up our data",
        "We ought to have made a backup copy",
      ],
      "Жаль або докір щодо минулого → should have + третя форма.",
      [
        m(
          "Should make — порада на майбутнє. Про минуле: should have made.",
          "We should make a backup",
          "We should create a backup",
        ),
        m(
          "Після should потрібне have + третя форма: should have made.",
          "We should made a backup",
          "We should have make a backup",
          "We should had made a backup",
        ),
        m(
          "Had to означає, що мусили й зробили. А тут не зробили → should have made.",
          "We had to make a backup",
          "We needed to make a backup",
        ),
      ],
    ),
    dictation(
      "e13",
      "Had we known about the risks, we would have chosen a different approach.",
      "Інверсія замість if: Had we known = If we had known.",
    ),
    write(
      "e14",
      "Напиши коротку технічну пропозицію для своєї команди чи клієнта з п'яти частин: Problem, Options (щонайменше два), Recommendation, Risks, Next steps. Тема — реальна проблема твого проєкту: повільна збірка, ручний деплой, застаріла бібліотека, відсутність тестів. Використай щонайменше одне умовне речення, один cleft або інверсію, один каузатив і обережні формулювання в частині про ризики.",
      100,
      "Problem. Our CI pipeline currently takes about twenty-five minutes, and it has been getting slower for the last six months. As a result, developers wait for almost two hours a day in total, and urgent fixes reach production late.\n\nOptions. We have considered two options. The first is to buy faster build machines, which would cut the time by roughly a third. The second is to cache dependencies and run the tests in parallel. If we did both, the build would probably take under eight minutes.\n\nRecommendation. Having measured each step, we recommend starting with the second option. What makes it attractive is that it costs nothing except our time.\n\nRisks. Parallel tests may reveal hidden dependencies between test files, so some of them are likely to fail at first. This can be mitigated by moving the tests in small groups.\n\nNext steps. If the plan is approved, Iryna will set up the cache this week, and we will have the new configuration reviewed by the platform team before the end of the sprint.",
      "Проблема — факти й цифри; варіанти — умовні речення; рекомендація — пряма; ризик — разом зі способом його зменшити; наступні кроки — хто, що й коли.",
    ),
  ],
  cards: [
    c24(
      "make-a-case-for",
      "make a case for",
      "обґрунтувати, навести доводи на користь",
      "You will need to make a case for hiring a second tester.",
      "Тобі доведеться обґрунтувати наймання другого тестувальника.",
      "Звідси назва уроку: making the case.",
    ),
    c24(
      "in-favour-of",
      "in favour of",
      "за, на користь",
      "Most of the team voted in favour of the second option.",
      "Більшість команди проголосувала за другий варіант.",
      "Американське написання — in favor of.",
    ),
    c24(
      "tangible",
      "tangible",
      "відчутний, реальний",
      "The client wants to see tangible results within a month.",
      "Клієнт хоче побачити відчутні результати протягом місяця.",
      "Tangible results / benefits / evidence.",
      "ˈtændʒəbl",
    ),
    c24(
      "viable",
      "viable",
      "життєздатний, реальний до виконання",
      "A full rewrite is not a viable option this year.",
      "Повне переписування цього року не є реальним варіантом.",
      undefined,
      "ˈvaɪəbl",
    ),
    c24(
      "at-stake",
      "at stake",
      "на кону, під загрозою",
      "There is a lot of money at stake in this project.",
      "У цьому проєкті на кону великі гроші.",
    ),
    c24(
      "worthwhile",
      "worthwhile",
      "вартий зусиль, недаремний",
      "The extra testing proved to be worthwhile.",
      "Додаткове тестування виявилося недаремним.",
    ),
    c24(
      "shortcoming",
      "shortcoming",
      "вада, слабке місце",
      "The main shortcoming of the plan is its cost.",
      "Головна вада цього плану — його вартість.",
      "Частіше в множині: the shortcomings of the system.",
    ),
    c24(
      "pitfall",
      "pitfall",
      "підводний камінь, пастка",
      "A common pitfall is to underestimate the testing time.",
      "Поширена пастка — недооцінити час на тестування.",
    ),
    c24(
      "time-frame",
      "time frame",
      "часові рамки, термін",
      "We need to agree on a realistic time frame.",
      "Нам треба узгодити реалістичні часові рамки.",
    ),
    c24(
      "cost-effective",
      "cost-effective",
      "економічно вигідний, рентабельний",
      "Caching is the most cost-effective way to speed up the site.",
      "Кешування — найвигідніший спосіб пришвидшити сайт.",
    ),
  ],
  reading: {
    title: "Proposal: automating our releases",
    text: "Problem. At the moment, every release is deployed manually by one of two senior developers. It takes about forty minutes, and it can only be done when one of them is available. Last month a release was delayed by two days because both of them were on holiday. Had a critical bug appeared that week, we would not have been able to fix it quickly.\n\nOptions. We have looked at three options. The first is to do nothing, which costs nothing now but leaves the risk in place. The second is to write detailed instructions so that anyone can deploy. This would help, although manual steps tend to go wrong under pressure. The third is to set up an automated pipeline that deploys every merged change once the tests have passed.\n\nRecommendation. Having compared the three, we recommend the third option. What makes it attractive is not only the time it saves but also the fact that releases stop depending on particular people.\n\nRisks. A broken change could reach production faster. This can be mitigated by adding a staging step and a one-click rollback. The setup is likely to take about two weeks, which may slow down feature work slightly.\n\nNext steps. If the plan is approved, Dmytro will prepare a prototype by the end of the month, and we will have it reviewed by the infrastructure team.",
    glossary: [
      { en: "leave the risk in place", uk: "залишити ризик як є" },
      { en: "under pressure", uk: "під тиском, у поспіху" },
      { en: "rollback", uk: "відкат до попередньої версії" },
    ],
    questions: [
      q(
        "r1",
        "Why was a release delayed last month?",
        [
          "Because a critical bug appeared.",
          "Because both developers who can deploy were on holiday.",
          "Because the tests had not passed.",
        ],
        1,
        "A release was delayed by two days because both of them were on holiday.",
      ),
      q(
        "r2",
        "What is the weakness of the second option?",
        [
          "Manual steps tend to go wrong under pressure.",
          "It would take about two weeks to set up.",
          "It leaves releases dependent on two people.",
        ],
        0,
        "This would help, although manual steps tend to go wrong under pressure.",
      ),
      q(
        "r3",
        "How do the authors plan to reduce the risk of a broken change reaching production?",
        [
          "By deploying only once a month.",
          "By asking the infrastructure team to deploy.",
          "By adding a staging step and a one-click rollback.",
        ],
        2,
        "This can be mitigated by adding a staging step and a one-click rollback.",
      ),
    ],
  },
  speaking: {
    topic: "Презентую пропозицію й відповідаю на запитання співбесіди",
    prompt: tutorPrompt({
      level: "b2",
      topic:
        "presenting a short technical proposal (problem, options, recommendation, risks, next steps) and answering job interview questions",
      focus:
        "a mixed review of B2 grammar: narrative and perfect tenses, past modals (should have, must have, could have), third and mixed conditionals, causative have / get, reporting verbs, participle clauses, cleft sentences, inversion and hedging",
      steps: [
        "Play a team lead. Ask me to present a proposal for a real problem in my project in five parts: problem, options, recommendation, risks, next steps. Interrupt with one critical question after each part.",
        "Then play an interviewer and ask three behavioural questions, ONE at a time ('Tell me about a time when a release went wrong', 'Describe a decision you disagreed with', 'What would you have done differently?'). Ask me to follow the STAR structure.",
        "After each answer, ask me to rephrase one of my sentences with a more advanced structure, for example a cleft sentence, an inversion or a participle clause.",
      ],
      watch:
        "'would' in the if-clause ('if we would have tested'), 'should' + past form without 'have' ('should made'), active instead of causative ('I repaired my laptop' when someone else did it), 'suggested me to', no inversion after 'not only' or 'never' at the start of a sentence, and answers in the present tense about past events",
      start:
        "Imagine I'm your team lead and I have ten minutes. What problem in the project would you like to solve, and why does it matter?",
    }),
    phrases: [
      {
        en: "We have looked at three options.",
        uk: "Ми розглянули три варіанти.",
      },
      {
        en: "What I would recommend is the second option.",
        uk: "Я б радив саме другий варіант.",
      },
      {
        en: "The main risk is that it may take longer than planned.",
        uk: "Головний ризик у тому, що це може тривати довше, ніж заплановано.",
      },
      {
        en: "Looking back, I should have asked for help earlier.",
        uk: "Озираючись назад, мені слід було попросити про допомогу раніше.",
      },
      {
        en: "As a result, the load time dropped by forty per cent.",
        uk: "У результаті час завантаження зменшився на сорок відсотків.",
      },
    ],
  },
  listening: [
    bc(
      "listening/b2/business-interview",
      "A business interview",
      "аудіювання B2",
      "Послухай, як будують розгорнуті відповіді на запитання інтерв'юера.",
    ),
    bc(
      "listening/b2/design-presentation",
      "A design presentation",
      "аудіювання B2",
      "Презентація ідеї: простеж, як доповідач переходить від однієї частини до іншої.",
    ),
  ],
};

export const b2Unit4b: Lesson[] = [b2_22, b2_23, b2_24];
