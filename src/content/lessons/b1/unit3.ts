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

const c13 = cardsFor("b1-13");
const b1_13: Lesson = {
  id: "b1-13",
  level: "b1",
  title: "The data is stored…",
  goal: "Можу описати процес або систему так, як це роблять у документації: що робиться з даними, а не хто це робить.",
  minutes: 30,
  grammar: "Passive: Present і Past Simple; by + виконавець",
  vocabulary: "Документація, процеси",
  theory: [
    h("Навіщо потрібен пасив"),
    p(
      "В активному реченні головний той, хто діє: **The server stores** the data. У пасивному головне те, **з чим щось роблять**: **The data is stored** on the server. Пасив обирають, коли виконавець невідомий, неважливий або очевидний. Саме тому ним написана майже вся документація.",
    ),
    table(
      ["", "Форма", "Приклад"],
      [
        [
          "Present Simple",
          "am / is / are + третя форма",
          "The data **is stored** in the cloud. Logs **are kept** for a month.",
        ],
        [
          "Past Simple",
          "was / were + третя форма",
          "The site **was launched** in 2021. Two bugs **were found**.",
        ],
        [
          "заперечення",
          "be + not + третя форма",
          "Passwords **aren't stored** as text. The file **wasn't saved**.",
        ],
        [
          "запитання",
          "be + підмет + третя форма",
          "**Is** the data **encrypted**? When **was** it **built**?",
        ],
      ],
    ),
    p(
      "Час показує тільки **be**. Третя форма не змінюється ніколи: is **sent** — was **sent** — are **sent**.",
    ),
    h("Як зробити пасив з активу"),
    table(
      ["Актив", "Пасив"],
      [
        ["The script **creates** a report.", "A report **is created** (by the script)."],
        ["Somebody **changed** the config.", "The config **was changed**."],
        ["We **don't store** card details.", "Card details **aren't stored**."],
        ["**Did** they **test** the release?", "**Was** the release **tested**?"],
      ],
    ),
    p(
      "Додаток активного речення стає підметом пасивного, і **be узгоджується вже з ним**: Somebody changed the settings → The settings **were** changed.",
    ),
    h("By — коли виконавець важливий"),
    p(
      "Виконавця додають через **by** лише тоді, коли це нова чи важлива інформація: The library was written **by a small team in Kyiv**. Якщо це «хтось», «люди», «ми» — by не потрібен: ~~The config was changed by somebody~~.",
    ),
    table(
      ["Прийменник", "Що означає", "Приклад"],
      [
        ["by", "хто або що виконує дію", "The request is handled **by** the server."],
        ["with", "чим, яким інструментом", "The file was opened **with** a text editor."],
      ],
    ),
    h("Український відповідник"),
    ex(
      ["The page is updated every day.", "Сторінку оновлюють щодня. / Сторінка оновлюється щодня."],
      ["The bug was found yesterday.", "Баг знайшли вчора. / Баг було знайдено вчора."],
      ["English is spoken here.", "Тут розмовляють англійською."],
      ["I was told about it.", "Мені про це сказали."],
    ),
    p(
      "Українські речення без підмета («знайшли», «оновлюють», «сказали») — це найчастіше англійський пасив. Англійське речення без підмета неможливе: ~~Found the bug yesterday~~ → The bug **was found** yesterday.",
    ),
    warn(
      "Типові помилки: ~~The data stores on the server~~ → The data **is stored**. ~~The site was launch~~ → was launch**ed**. ~~The bug was find~~ → was **found** (третя форма, не перша). ~~It was written from Ivan~~ → **by** Ivan.",
    ),
    warn(
      "Дієслова без додатка пасиву не мають: **happen, appear, arrive, exist, die**. ~~The error was happened~~, ~~The bug was appeared~~ → The error **happened**. The bug **appeared**.",
    ),
    tip(
      "Опис процесу в документації — це ланцюжок пасивів із **first, then, after that, finally**: First the form **is validated**. Then the data **is sent** to the API. Finally a message **is shown**.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "The data ___ in a database in Frankfurt.",
      ["stores", "is stored", "is storing"],
      1,
      "Дані самі нічого не зберігають — їх зберігають → is stored.",
    ),
    choice(
      "e2",
      "The first version ___ in 2019.",
      ["was released", "released", "is release"],
      0,
      "Минулий факт із роком → was + третя форма.",
    ),
    choice(
      "e3",
      "The request is handled ___ the server.",
      ["with", "by", "from"],
      1,
      "Виконавець дії → by.",
    ),
    choice(
      "e4",
      "Where ___ the logs kept?",
      ["do", "is", "are"],
      2,
      "Запитання в пасиві: be + підмет + третя форма; logs — множина → are.",
    ),
    choice(
      "e5",
      "The error ___ at night, when nobody was online.",
      ["was happened", "happened", "was happen"],
      1,
      "Happen не має пасиву: the error happened.",
    ),
    gap(
      "e6",
      "Passwords ___ never stored as plain text. (be, Present Simple)",
      ["are"],
      "Passwords — множина → are stored.",
      [
        m("Passwords — множина, тому are.", "is"),
        m("У пасиві потрібне be, а не do.", "do", "does"),
      ],
      "be",
    ),
    gap(
      "e7",
      "The config ___ changed without a review last Friday. (be)",
      ["was"],
      "Last Friday → Past Simple; config — однина → was.",
      [
        m("Last Friday — минулий час: was.", "is"),
        m("The config — однина → was.", "were"),
        m("З точним часом у минулому — Past Simple, не Perfect.", "has been"),
      ],
      "be",
    ),
    gap(
      "e8",
      "The images are ___ automatically. (compress)",
      ["compressed"],
      "Be + третя форма: compressed.",
      [m("Після be в пасиві — третя форма з -ed.", "compress", "compressing")],
      "compress",
    ),
    gap(
      "e9",
      "The library was ___ by a small team in Kyiv. (write)",
      ["written"],
      "Write – wrote – written.",
      [m("Потрібна третя форма: written.", "wrote", "write", "writed")],
      "write",
    ),
    build(
      "e10",
      "Коли було створено цей файл?",
      "When was this file created",
      ["did", "create"],
      "Запитання в пасиві: was + підмет + третя форма.",
    ),
    translate(
      "e11",
      "Цю сторінку оновлюють щодня.",
      [
        "This page is updated every day",
        "This page is updated daily",
        "This page gets updated every day",
      ],
      "Без виконавця → пасив: is updated.",
      [
        m("Після is — третя форма: updated.", "This page is update every day"),
        m("Бракує be: is updated.", "This page updated every day", "This page updated daily"),
      ],
    ),
    translate(
      "e12",
      "Помилку знайшов наш тестувальник.",
      [
        "The bug was found by our tester",
        "The error was found by our tester",
        "The mistake was found by our tester",
        "Our tester found the bug",
        "Our tester found the error",
        "Our tester found the mistake",
      ],
      "Наголос на виконавцеві наприкінці → was found by our tester.",
      [
        m(
          "Виконавець у пасиві — через by.",
          "The bug was found from our tester",
          "The error was found from our tester",
        ),
        m(
          "Find – found – found.",
          "The bug was find by our tester",
          "The error was find by our tester",
        ),
        m("Бракує was.", "The bug found by our tester", "The error found by our tester"),
      ],
    ),
    dictation(
      "e13",
      "The order is saved in the database, and a confirmation email is sent to the customer.",
      "Два пасиви в Present Simple: is saved, is sent.",
    ),
    write(
      "e14",
      "Опиши, як працює якийсь процес у твоєму проєкті (логін, оформлення замовлення, деплой): 7–8 речень, як у документації. Щонайменше п'ять пасивів у Present Simple і два в Past Simple (коли і ким це було створено чи змінено).",
      60,
      "This is how the login works on our site. First the email and the password are entered in the form. Then the data is validated in the browser and sent to the server. The password is never stored as plain text. If the details are correct, a token is created and saved in a cookie. After that the user is redirected to the home page. The login module was written by our backend team in 2022. Last year a second step was added: a code is sent to the user's phone.",
      "Процес — is / are + третя форма. Історія системи — was / were + третя форма.",
    ),
  ],
  cards: [
    c13(
      "by-default",
      "by default",
      "за замовчуванням",
      "The option is turned off by default.",
      "Цю опцію за замовчуванням вимкнено.",
    ),
    c13(
      "generate",
      "generate",
      "генерувати, створювати",
      "The script can generate a report in seconds.",
      "Скрипт може згенерувати звіт за секунди.",
    ),
    c13(
      "validate",
      "validate",
      "перевіряти (на правильність)",
      "We validate the form before sending it.",
      "Ми перевіряємо форму перед надсиланням.",
    ),
    c13(
      "convert",
      "convert",
      "перетворювати, конвертувати",
      "You need to convert the image to WebP.",
      "Тобі треба конвертувати зображення у WebP.",
      "Convert something to / into something.",
    ),
    c13(
      "retrieve",
      "retrieve",
      "отримувати, діставати (дані)",
      "The app must retrieve the user's settings first.",
      "Спершу застосунок має отримати налаштування користувача.",
    ),
    c13(
      "trigger",
      "trigger",
      "запускати, спричиняти",
      "A push to main will trigger the build.",
      "Пуш у main запустить збірку.",
    ),
    c13(
      "be-based-on",
      "be based on",
      "ґрунтуватися на",
      "The new design will be based on the old one.",
      "Новий дизайн ґрунтуватиметься на старому.",
    ),
    c13(
      "step-by-step",
      "step by step",
      "крок за кроком",
      "The guide explains the setup step by step.",
      "Посібник пояснює налаштування крок за кроком.",
    ),
    c13(
      "compress",
      "compress",
      "стискати",
      "We compress all images before upload.",
      "Ми стискаємо всі зображення перед завантаженням.",
    ),
    c13(
      "consist-of",
      "consist of",
      "складатися з",
      "The page can consist of ten blocks.",
      "Сторінка може складатися з десяти блоків.",
      "Тільки в активі: ~~is consisted of~~.",
    ),
  ],
  reading: {
    title: "How an order is processed",
    text: "This page explains how an order is processed in our shop.\n\nWhen a customer clicks 'Buy', the order is sent to the server. The data is validated, and the price is calculated again, because prices are never taken from the browser. Then the order is saved in the database and a confirmation email is generated.\n\nPayments are not handled by our code. The customer is redirected to the payment service, and card details are never stored on our servers.\n\nThe system was designed in 2021 by a team of three developers. At first, orders were checked manually by a manager, and many mistakes were made. Last year this step was replaced by an automatic check.\n\nEvery night a report is created and sent to the shop owner. If an order is not paid within two hours, it is cancelled by default and the products are returned to stock.",
    glossary: [
      { en: "redirect", uk: "перенаправляти" },
      { en: "within two hours", uk: "протягом двох годин" },
      { en: "stock", uk: "склад, запас товару" },
    ],
    questions: [
      q(
        "r1",
        "Why is the price calculated again on the server?",
        [
          "Because the server is faster.",
          "Because prices are never taken from the browser.",
          "Because the customer asks for it.",
        ],
        1,
        "The price is calculated again, because prices are never taken from the browser.",
      ),
      q(
        "r2",
        "Who checked the orders at first?",
        ["a manager", "an automatic check", "the payment service"],
        0,
        "At first, orders were checked manually by a manager.",
      ),
      q(
        "r3",
        "What happens if an order is not paid within two hours?",
        [
          "A report is sent to the customer.",
          "The customer is redirected again.",
          "The order is cancelled.",
        ],
        2,
        "It is cancelled by default and the products are returned to stock.",
      ),
    ],
  },
  speaking: {
    topic: "Як це працює: описую процес",
    prompt: tutorPrompt({
      level: "b1",
      topic: "describing how a system or a process works, as in technical documentation",
      focus:
        "passive voice in Present Simple (is / are + past participle) for processes and Past Simple (was / were + past participle) for the history of a system; by + agent only when the agent matters",
      steps: [
        "Ask me to explain, step by step, what happens when a user logs in or places an order on a site I work on. Ask 'And what happens next?' after each step.",
        "Then ask about the history: when the system was built, who it was designed by, what was changed last year.",
        "Finally give me six active sentences, ONE at a time (for example 'Somebody deleted the file', 'We test every release'), and ask me to say them in the passive.",
      ],
      watch:
        "active instead of passive ('the data stores on the server'), the base form instead of the past participle ('was find', 'is send'), a missing be ('the file saved'), 'from' instead of 'by' for the agent, and the passive of intransitive verbs ('was happened')",
      start:
        "Imagine I'm a new developer in your team. What happens after a user clicks the 'Log in' button? Describe it step by step.",
    }),
    phrases: [
      { en: "The data is stored in the cloud.", uk: "Дані зберігаються в хмарі." },
      { en: "The request is sent to the server.", uk: "Запит надсилається на сервер." },
      { en: "It was built three years ago.", uk: "Це створили три роки тому." },
      { en: "The module was written by another team.", uk: "Модуль написала інша команда." },
      { en: "Card details are never saved.", uk: "Дані картки ніколи не зберігаються." },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/passives",
      "Passives",
      "граматика",
      "Пояснення пасиву з вправами: почни з розділів про Present і Past Simple.",
    ),
    bc(
      "listening/b1/introduction-lecture",
      "An introduction to a lecture",
      "аудіювання B1",
      "Лектор описує, як побудовано курс: лови пасивні конструкції.",
    ),
  ],
};

const c14 = cardsFor("b1-14");
const b1_14: Lesson = {
  id: "b1-14",
  level: "b1",
  title: "It has been fixed",
  goal: "Можу повідомити статус задачі й написати реліз-ноутси: що вже зроблено, що робиться, що буде й що треба зробити.",
  minutes: 30,
  grammar: "Passive в інших часах (Present Perfect, Continuous, Future) і з модальними дієсловами",
  vocabulary: "Статуси, реліз-ноутси",
  theory: [
    h("Одна формула на всі часи"),
    p(
      "Пасив завжди будується однаково: **be у потрібному часі + третя форма**. Змінюється тільки be — так само, як воно змінюється в активі.",
    ),
    table(
      ["Час", "Форма", "Приклад"],
      [
        ["Present Simple", "is / are + V3", "The site **is updated** every week."],
        ["Present Continuous", "is / are **being** + V3", "The fix **is being tested** right now."],
        ["Past Simple", "was / were + V3", "The bug **was fixed** yesterday."],
        [
          "Past Continuous",
          "was / were **being** + V3",
          "The server **was being restarted** when I logged in.",
        ],
        ["Present Perfect", "has / have **been** + V3", "The bug **has been fixed**."],
        ["Past Perfect", "had **been** + V3", "The file **had been deleted** before I joined."],
        ["Future", "will **be** + V3", "It **will be released** on Monday."],
        ["be going to", "is / are going to **be** + V3", "The page **is going to be redesigned**."],
      ],
    ),
    h("Been чи being"),
    table(
      ["", "Коли", "Приклад"],
      [
        [
          "**being**",
          "процес триває (після is / are / was / were)",
          "The page is **being** reviewed. — Її зараз перевіряють.",
        ],
        [
          "**been**",
          "результат уже є (після has / have / had)",
          "The page has **been** reviewed. — Її вже перевірили.",
        ],
      ],
    ),
    warn(
      "~~The bug has fixed~~ означає, що баг сам щось виправив. Якщо підмет не виконує дію, потрібне **been**: The bug has **been** fixed. І навпаки, не плутай допоміжні дієслова: ~~is been fixed~~, ~~has being fixed~~.",
    ),
    h("Пасив із модальними дієсловами"),
    p(
      "Після модального дієслова завжди стоїть **be** + третя форма: can **be** done, must **be** updated, should **be** removed. Те саме після **to**: needs **to be** updated, has **to be** tested.",
    ),
    ex(
      ["The library must be updated.", "Бібліотеку треба оновити."],
      [
        "This setting can be changed in the admin panel.",
        "Це налаштування можна змінити в адмінці.",
      ],
      ["The old function should not be used.", "Стару функцію не слід використовувати."],
      [
        "The tests have to be run before every merge.",
        "Тести треба запускати перед кожним злиттям.",
      ],
      ["It can't be done by Friday.", "Це неможливо зробити до п'ятниці."],
    ),
    p(
      "Українські «треба оновити», «можна змінити», «не можна видаляти» — це найчастіше саме модальний пасив: ~~The library must updated~~, ~~It can changed~~ → must **be** updated, can **be** changed.",
    ),
    h("Статуси задач"),
    table(
      ["Статус", "Як сказати"],
      [
        ["ще не почали", "It **hasn't been started** yet."],
        ["у роботі", "It **is being developed**. / It's in progress."],
        ["на перевірці", "It **is being reviewed**. / It's under review."],
        ["зроблено", "It **has been done**. It **has been merged**."],
        ["відкладено", "It **has been postponed** until the next sprint."],
        ["заплановано", "It **will be released** next week."],
      ],
    ),
    h("Мова реліз-ноутсів"),
    p(
      "У заголовках і списках змін be часто пропускають: **Fixed:** login error on mobile. **Added:** dark mode. **Removed:** old export. У повних реченнях be повертається: The login error **has been fixed**. Dark mode **has been added**.",
    ),
    tip(
      "Про свіжу новину кажуть Present Perfect Passive (The bug **has been fixed**), а щойно з'являється точний час — Past Simple Passive (It **was fixed** on Tuesday). Правило те саме, що й в активі.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "Good news: the bug ___ already been fixed.",
      ["is", "has", "was"],
      1,
      "Результат на зараз → has been fixed.",
    ),
    choice(
      "e2",
      "Don't restart the server: the new version ___ right now.",
      ["is being deployed", "is been deployed", "has being deployed"],
      0,
      "Процес триває → is being + третя форма.",
    ),
    choice(
      "e3",
      "The update ___ next Monday.",
      ["will released", "will be release", "will be released"],
      2,
      "Майбутнє в пасиві: will be + третя форма.",
    ),
    choice(
      "e4",
      "The library must ___ to version 5 before the release.",
      ["be updated", "been updated", "to be updated"],
      0,
      "Після модального — be + третя форма, без to.",
    ),
    choice(
      "e5",
      "The site was slow because the database ___ at that moment.",
      ["is being migrated", "was been migrated", "was being migrated"],
      2,
      "Процес у минулому → was being + третя форма.",
    ),
    gap(
      "e6",
      "The release notes have not ___ written yet.",
      ["been"],
      "Have + been + третя форма.",
      [
        m("Після have — been, а не being.", "being"),
        m("Після have потрібна третя форма be: been.", "be"),
      ],
    ),
    gap(
      "e7",
      "The page is ___ tested at the moment.",
      ["being"],
      "Процес зараз → is being tested.",
      [
        m("Після is — being; been буває лише після has / have / had.", "been"),
        m("Після is потрібна форма being.", "be"),
      ],
    ),
    gap(
      "e8",
      "This function should ___ removed in the next version.",
      ["be"],
      "Модальне + be + третя форма.",
      [m("Після модального дієслова — базова форма be.", "been", "being", "to be")],
    ),
    gap(
      "e9",
      "The invoice will be ___ tomorrow. (send)",
      ["sent"],
      "Send – sent – sent.",
      [m("Потрібна третя форма: sent.", "send", "sended", "sending")],
      "send",
    ),
    build(
      "e10",
      "Цю задачу ще не перевірили.",
      "This task has not been reviewed yet",
      ["being", "is"],
      "Результату ще немає → has not been + третя форма.",
      ["This task has not yet been reviewed"],
    ),
    translate(
      "e11",
      "Баг уже виправлено.",
      [
        "The bug has already been fixed",
        "The bug has been fixed already",
        "The bug has been fixed",
        "The bug is already fixed",
        "The bug is fixed already",
      ],
      "Свіжий результат → has been fixed.",
      [
        m(
          "Баг не виправляє сам — потрібне been: has been fixed.",
          "The bug has already fixed",
          "The bug has fixed already",
          "The bug has fixed",
        ),
        m(
          "Після is не буває been. Або has been fixed, або is fixed.",
          "The bug is already been fixed",
          "The bug is been fixed",
        ),
        m("Бракує допоміжного дієслова: has been fixed.", "The bug already fixed"),
      ],
    ),
    translate(
      "e12",
      "Документацію треба оновити.",
      [
        "The documentation must be updated",
        "The documentation needs to be updated",
        "The documentation should be updated",
        "The documentation has to be updated",
        "The docs must be updated",
        "The docs need to be updated",
        "The docs should be updated",
        "The docs have to be updated",
        "The documentation needs updating",
        "We need to update the documentation",
        "We must update the documentation",
        "We have to update the documentation",
        "We need to update the docs",
      ],
      "Треба + зробити з чимось → must / needs to + be + третя форма.",
      [
        m(
          "Після модального потрібне be: must be updated.",
          "The documentation must updated",
          "The docs must updated",
          "The documentation should updated",
        ),
        m(
          "Після to потрібне be: needs to be updated.",
          "The documentation needs to updated",
          "The docs need to updated",
        ),
        m(
          "Після be — третя форма: updated.",
          "The documentation must be update",
          "The documentation needs to be update",
        ),
      ],
    ),
    dictation(
      "e13",
      "The fix has been merged, it is being tested now, and it will be released tomorrow.",
      "Три часи в пасиві: has been merged, is being tested, will be released.",
    ),
    write(
      "e14",
      "Напиши клієнтові статус-апдейт перед релізом (7–8 речень): що вже зроблено, що зараз робиться, що відкладено, що буде в релізі, що треба зробити з боку клієнта. Використай пасив у Present Perfect, Present Continuous, Future і щонайменше два модальні пасиви.",
      60,
      "Here is a short update before the release. The new cart has been finished and tested. Two bugs have been found, and they are being fixed today. The search page is still being reviewed. Unfortunately, the reviews section has been postponed, so it will not be included in this version. The release will be rolled out on Thursday morning. The site will not be switched off, but new products should not be added during the deploy. The texts for the home page must be sent to us by Wednesday.",
      "Зроблено — has been + V3. Робиться — is being + V3. Буде — will be + V3. Треба — must / should + be + V3.",
    ),
  ],
  cards: [
    c14(
      "status-update",
      "status update",
      "звіт про стан справ",
      "Can you give us a short status update?",
      "Можеш коротко розповісти, як справи із задачами?",
    ),
    c14(
      "workaround",
      "workaround",
      "тимчасове обхідне рішення",
      "There is a simple workaround for this bug.",
      "Для цього бага є просте обхідне рішення.",
      "Не виправлення, а спосіб обійти проблему.",
    ),
    c14(
      "release-notes",
      "release notes",
      "нотатки до релізу, перелік змін",
      "Read the release notes before you update.",
      "Прочитай нотатки до релізу перед оновленням.",
    ),
    c14(
      "postpone",
      "postpone",
      "відкладати, переносити",
      "We have to postpone the release.",
      "Ми мусимо відкласти реліз.",
      "Postpone until / to + дата.",
    ),
    c14(
      "resolve",
      "resolve",
      "розв'язати, закрити (проблему)",
      "We need to resolve this issue today.",
      "Нам треба закрити цю проблему сьогодні.",
    ),
    c14(
      "deprecated",
      "deprecated",
      "застарілий, не рекомендований",
      "This method has been deprecated since version 3.",
      "Цей метод застарілий, починаючи з версії 3.",
      "Ще працює, але його скоро приберуть.",
    ),
    c14(
      "on-hold",
      "on hold",
      "призупинено",
      "The project is on hold until January.",
      "Проєкт призупинено до січня.",
    ),
    c14(
      "under-review",
      "under review",
      "на перевірці, на розгляді",
      "The pull request is under review.",
      "Пул-реквест на перевірці.",
    ),
    c14(
      "roll-out",
      "roll out",
      "поступово викочувати (оновлення)",
      "We will roll out the update to all users next week.",
      "Ми викотимо оновлення для всіх користувачів наступного тижня.",
    ),
    c14(
      "temporarily",
      "temporarily",
      "тимчасово",
      "The service is temporarily closed.",
      "Сервіс тимчасово закрито.",
    ),
  ],
  reading: {
    title: "Release 2.4: status update",
    text: "Hi team,\n\nHere is a short status update before Friday.\n\nThe login bug has been fixed, and the fix has already been tested by QA. The new search page is being reviewed at the moment. Two small problems have been found, but they can be solved today.\n\nThe payment module has not been finished yet. It is still being developed, and I'm afraid it will not be included in this release. It has been postponed until version 2.5.\n\nThe release will be rolled out on Friday morning. The site will not be switched off, but the admin panel may be closed for about ten minutes. Editors should be told in advance, and nothing must be published during that time.\n\nThe old export function has been deprecated. It will be removed in March, so all scripts that use it have to be updated before then.\n\nThe release notes are being written now and will be sent to the client tomorrow.\n\nThanks,\nOlena",
    glossary: [
      { en: "I'm afraid", uk: "на жаль, боюся, що" },
      { en: "switch off", uk: "вимикати" },
      { en: "before then", uk: "до того часу" },
    ],
    questions: [
      q(
        "r1",
        "What is happening with the search page?",
        ["It has been postponed.", "It is being reviewed.", "It has been removed."],
        1,
        "The new search page is being reviewed at the moment.",
      ),
      q(
        "r2",
        "Which part will not be included in this release?",
        ["the payment module", "the login fix", "the admin panel"],
        0,
        "The payment module… will not be included in this release.",
      ),
      q(
        "r3",
        "What has to be done before March?",
        [
          "The release notes have to be written.",
          "Editors have to be trained.",
          "Scripts that use the old export function have to be updated.",
        ],
        2,
        "All scripts that use it have to be updated before then.",
      ),
    ],
  },
  speaking: {
    topic: "Статус задач і реліз",
    prompt: tutorPrompt({
      level: "b1",
      topic: "giving a status update on tasks and describing what is in a release",
      focus:
        "passive voice in different tenses (has been fixed, is being tested, was being migrated, will be released) and with modals (must be updated, can be changed, should not be used, has to be done)",
      steps: [
        "Play a project manager on a status call. Ask me about five different tasks, ONE at a time: is it done, is it in progress, when will it be released, what still has to be done. I answer with passive sentences.",
        "Then ask me to read out release notes for an imaginary version: what has been added, what has been fixed, what has been removed, what will be changed later.",
        "Finally say six short active sentences, ONE at a time (for example 'They are testing the fix', 'We must update the docs'), and ask me to say them in the passive.",
      ],
      watch:
        "a missing 'been' ('the bug has fixed'), mixing been and being ('is been tested', 'has being fixed'), a missing 'be' after modals and will ('must updated', 'will released'), and the base form instead of the past participle",
      start:
        "Hi! Let's do a quick status check before the release. First task: the login bug. Has it been fixed?",
    }),
    phrases: [
      { en: "It has already been fixed.", uk: "Це вже виправлено." },
      { en: "It's being tested at the moment.", uk: "Це зараз тестують." },
      { en: "It will be released on Friday.", uk: "Це вийде в п'ятницю." },
      { en: "The docs must be updated.", uk: "Документацію треба оновити." },
      {
        en: "It has been postponed until the next sprint.",
        uk: "Це відкладено до наступного спринту.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/passives",
      "Passives",
      "граматика",
      "Цього разу зосередься на пасиві в Perfect, Continuous і з модальними дієсловами.",
    ),
    bc(
      "reading/b1/innovation-business",
      "Innovation in business",
      "читання B1",
      "Текст про зміни в компаніях: знайди пасивні форми в різних часах.",
    ),
  ],
};

const c15 = cardsFor("b1-15");
const b1_15: Lesson = {
  id: "b1-15",
  level: "b1",
  title: "She said it was ready",
  goal: "Можу переказати, що хтось сказав на зустрічі чи в листі, не цитуючи дослівно.",
  minutes: 30,
  grammar: "Непряма мова: твердження; зсув часів, say / tell, зміна слів часу й місця",
  vocabulary: "Переказ зустрічі",
  theory: [
    h("Пряма й непряма мова"),
    p(
      "Пряма мова — це цитата: Marta said, 'The design **is** ready.' Непряма — переказ: Marta said (that) the design **was** ready. Слово **that** можна пропускати, а лапки й кома зникають.",
    ),
    p(
      "Коли дієслово переказу стоїть у минулому (said, told), час у переказаному реченні зазвичай **зсувається на крок назад**. В українській цього немає: «Вона сказала, що дизайн **готовий**» — She said the design **was** ready.",
    ),
    h("Зсув часів"),
    table(
      ["Пряма мова", "Непряма мова", "Приклад"],
      [
        [
          "Present Simple",
          "Past Simple",
          "'I **work** remotely.' → He said he **worked** remotely.",
        ],
        [
          "Present Continuous",
          "Past Continuous",
          "'I**'m testing** it.' → She said she **was testing** it.",
        ],
        ["Present Perfect", "Past Perfect", "'I**'ve fixed** it.' → He said he **had fixed** it."],
        [
          "Past Simple",
          "Past Perfect",
          "'We **found** a bug.' → They said they **had found** a bug.",
        ],
        ["will", "would", "'I**'ll send** it.' → She said she **would send** it."],
        ["can", "could", "'I **can't** join.' → He said he **couldn't** join."],
        ["must / have to", "had to", "'We **must** wait.' → She said we **had to** wait."],
        [
          "am / is / are going to",
          "was / were going to",
          "'I**'m going to** leave.' → He said he **was going to** leave.",
        ],
      ],
    ),
    p(
      "Не змінюються: **would, could, should, might** і Past Perfect — їм уже нікуди зсуватися. У розмові Past Simple часто теж лишають без змін: They said they **found** a bug — так само правильно.",
    ),
    h("Коли зсув не потрібен"),
    table(
      ["Ситуація", "Приклад"],
      [
        ["дієслово переказу в теперішньому часі", "She **says** the design **is** ready."],
        [
          "це досі правда (зсув можливий, але необов'язковий)",
          "He said he **works** / **worked** for Google.",
        ],
      ],
    ),
    tip(
      "Якщо сумніваєшся — зсувай. Речення зі зсувом правильне завжди, а без зсуву — лише коли сказане досі правда.",
    ),
    h("Say чи tell"),
    table(
      ["Дієслово", "Конструкція", "Приклад"],
      [
        ["say", "say (that)… — без слухача", "She **said** (that) she was busy."],
        ["say", "say **to** somebody", "She **said to me** that she was busy. (рідше)"],
        [
          "tell",
          "tell **somebody** (that)… — слухач обов'язковий",
          "She **told me** (that) she was busy.",
        ],
      ],
    ),
    warn(
      "Дві найчастіші помилки: ~~She said me~~ → She **told me** або She **said**. ~~She told that she was busy~~ → She told **me** that… або She **said** that… Після tell завжди є людина, після say — ні.",
    ),
    h("Займенники та слова часу й місця"),
    p(
      "Переказуєш із власної точки зору, тому змінюються займенники: 'I'll call **you**.' → He said **he** would call **me**. Якщо переказуєш в інший день або в іншому місці, змінюються й слова-вказівники.",
    ),
    table(
      ["Пряма мова", "Непряма мова"],
      [
        ["now", "then, at that moment"],
        ["today", "that day"],
        ["yesterday", "the day before, the previous day"],
        ["tomorrow", "the next day, the following day"],
        ["last week", "the week before, the previous week"],
        ["next week", "the following week"],
        ["two days ago", "two days before"],
        ["here", "there"],
        ["this", "that"],
      ],
    ),
    p(
      "Це не механічна заміна. Якщо ти переказуєш того ж дня, tomorrow лишається tomorrow: He said he would send it **tomorrow**.",
    ),
    h("Інші дієслова переказу"),
    ex(
      ["She mentioned that the server was down.", "Вона згадала, що сервер не працює."],
      ["He explained that it wasn't possible.", "Він пояснив, що це неможливо."],
      ["Ivan pointed out that we had no tests.", "Іван звернув увагу, що в нас немає тестів."],
      ["Marta announced that the release would be late.", "Марта оголосила, що реліз запізниться."],
      ["They admitted that they had made a mistake.", "Вони визнали, що припустилися помилки."],
    ),
    warn(
      "**Explain, mention, announce, say** — тільки з **to**: He explained **to me** that… ~~He explained me that~~. Без to людину називають після **tell, remind, inform**.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "Last week Olena said she ___ busy, so we moved the call.",
      ["is", "was", "has been"],
      1,
      "Said у минулому → is стає was.",
    ),
    choice(
      "e2",
      "He ___ me that the build was green.",
      ["said", "told", "explained"],
      1,
      "Одразу після дієслова стоїть людина (me) → told.",
      {
        "0": "Say не має слухача без to: said that… або said to me.",
        "2": "Explain потребує to: explained to me.",
      },
    ),
    choice(
      "e3",
      "'I'll send it tomorrow.' → On Monday he said he ___ send it the next day.",
      ["will", "would", "can"],
      1,
      "Will → would.",
    ),
    choice(
      "e4",
      "She said ___ the design was ready.",
      ["me that", "that", "to that"],
      1,
      "Say без слухача: said that…",
    ),
    choice(
      "e5",
      "'We finished it yesterday.' → (переказуєш через тиждень) They said they had finished it ___.",
      ["yesterday", "the day before", "the next day"],
      1,
      "Через тиждень yesterday уже не «вчора» → the day before.",
    ),
    gap(
      "e6",
      "'I can't join the call.' → Marta said she ___ join the call.",
      ["couldn't", "could not"],
      "Can't → couldn't.",
      [
        m("Said у минулому → can't стає couldn't.", "can't", "cannot"),
        m("Can → could, а не would.", "wouldn't"),
      ],
    ),
    gap(
      "e7",
      "'I have fixed the bug.' → Ivan said he ___ fixed the bug.",
      ["had"],
      "Present Perfect → Past Perfect: had fixed.",
      [m("Після said у минулому has / have стає had.", "has", "have")],
    ),
    gap(
      "e8",
      "The client ___ us that the budget was limited. (say / tell)",
      ["told"],
      "Є слухач (us) → told.",
      [
        m("Після say не можна одразу ставити людину: told us.", "said", "say"),
        m("Потрібен минулий час: told.", "tell", "tells"),
      ],
      "say / tell",
    ),
    gap(
      "e9",
      "'I'm working on it now.' → He said he was working on it ___.",
      ["then", "at that moment", "at that time", "at the time"],
      "Now → then.",
      [m("У переказі з іншого часу now стає then.", "now")],
    ),
    build(
      "e10",
      "Вона сказала, що зателефонує наступного дня.",
      "She said she would call the next day",
      ["will", "told"],
      "Will → would; tomorrow → the next day.",
    ),
    translate(
      "e11",
      "Він сказав, що зайнятий.",
      [
        "He said he was busy",
        "He said that he was busy",
        "He told me he was busy",
        "He told me that he was busy",
        "He said he is busy",
        "He said that he is busy",
      ],
      "Said + зсув: is → was.",
      [
        m(
          "Після say не ставлять людину без to: He said he was busy або He told me…",
          "He said me he was busy",
          "He said me that he was busy",
        ),
        m(
          "Після tell потрібен слухач: He told me…",
          "He told he was busy",
          "He told that he was busy",
        ),
      ],
    ),
    translate(
      "e12",
      "Вона сказала мені, що не отримала листа.",
      [
        "She told me she hadn't received the email",
        "She told me that she hadn't received the email",
        "She told me she hadn't received the letter",
        "She told me that she hadn't received the letter",
        "She told me she didn't receive the email",
        "She told me that she didn't receive the email",
        "She told me she didn't receive the letter",
        "She told me that she didn't receive the letter",
        "She told me she hadn't got the email",
        "She told me that she hadn't got the email",
        "She told me she didn't get the email",
        "She told me that she didn't get the email",
        "She told me she didn't get the letter",
        "She told me that she didn't get the letter",
        "She told me she hadn't received my email",
        "She told me she hadn't received my letter",
        "She said to me that she hadn't received the email",
        "She said to me that she hadn't received the letter",
      ],
      "Told me + Past Perfect: hadn't received.",
      [
        m(
          "Не said me, а told me (або said to me).",
          "She said me she hadn't received the email",
          "She said me that she hadn't received the email",
          "She said me she hadn't received the letter",
          "She said me that she hadn't received the letter",
          "She said me she didn't receive the email",
          "She said me she didn't receive the letter",
        ),
      ],
    ),
    dictation(
      "e13",
      "Marta said that the client was happy and told us that the release would be the following week.",
      "Said that… / told us that…; will → would; next week → the following week.",
    ),
    write(
      "e14",
      "Колега пропустив зустріч. Напиши йому короткий переказ (7–8 речень): хто що сказав. Використай said, told + людина і ще щонайменше два інші дієслова переказу (mentioned, explained, pointed out, announced). Стеж за зсувом часів.",
      60,
      "You missed the stand-up, so here is what people said. Ivan said he had finished the cart page and was starting the checkout. He told us he would need two more days. Olena mentioned that the new icons were ready. She explained that she couldn't send them because the design tool was down. Marta pointed out that we had forgotten about the mobile version. She told me that the client wanted a demo on Friday. Finally, she announced that the next meeting would be the following Monday.",
      "Said (that)… · told + людина · present → past, past → had + V3, will → would.",
    ),
  ],
  cards: [
    c15(
      "point-out",
      "point out",
      "звернути увагу, зауважити",
      "I want to point out one problem.",
      "Хочу звернути увагу на одну проблему.",
    ),
    c15(
      "mention",
      "mention",
      "згадати, побіжно сказати",
      "Did she mention the price?",
      "Вона згадувала про ціну?",
      "Mention something to somebody, без about: ~~mention about~~.",
    ),
    c15(
      "claim",
      "claim",
      "стверджувати (без доказів)",
      "They claim that the tool is twice as fast.",
      "Вони стверджують, що інструмент удвічі швидший.",
    ),
    c15(
      "admit",
      "admit",
      "визнавати",
      "I must admit that I was wrong.",
      "Мушу визнати, що я помилявся.",
    ),
    c15(
      "according-to",
      "according to",
      "за словами, згідно з",
      "According to Ivan, the server is fine.",
      "За словами Івана, із сервером усе гаразд.",
      "Не кажуть ~~according to me~~ → in my opinion.",
    ),
    c15(
      "the-following-day",
      "the following day",
      "наступного дня",
      "He said he would call the following day.",
      "Він сказав, що зателефонує наступного дня.",
    ),
    c15(
      "the-day-before",
      "the day before",
      "напередодні, за день до того",
      "She said she had sent it the day before.",
      "Вона сказала, що надіслала це напередодні.",
    ),
    c15(
      "take-notes",
      "take notes",
      "занотовувати",
      "Can you take notes during the call?",
      "Можеш занотовувати під час дзвінка?",
    ),
    c15(
      "summarise",
      "summarise",
      "підсумувати, стисло переказати",
      "Let me summarise the main points.",
      "Дозволь підсумувати головне.",
      "Американський правопис: summarize.",
    ),
    c15(
      "announce",
      "announce",
      "оголошувати",
      "They will announce the results on Friday.",
      "Вони оголосять результати в п'ятницю.",
    ),
  ],
  reading: {
    title: "What they said at the meeting",
    text: "Hi Alex,\n\nYou missed the planning meeting on Tuesday, so here is a short summary.\n\nMarta said that the client was happy with the demo. She told us that they wanted to launch two weeks earlier, but she had explained to them that it wasn't possible.\n\nIvan said he had finished the API for the cart and was working on payments. He told us he would need one more week. He also mentioned that he couldn't test anything because the staging server had been down since Monday.\n\nOlena said the new designs were ready. She pointed out that the mobile version would take more time than we had planned.\n\nThen Marta announced that the company was going to hire another frontend developer. She said the interviews would start the following week.\n\nFinally, everybody said they were tired of long meetings, and Marta promised that the next one would be shorter. We'll see.\n\nBest,\nDenys",
    glossary: [
      { en: "launch", uk: "запуск; запускати" },
      { en: "staging server", uk: "тестовий сервер" },
      { en: "be tired of", uk: "втомитися від, набриднути" },
    ],
    questions: [
      q(
        "r1",
        "What did the client want?",
        ["to cancel the demo", "to launch two weeks earlier", "to hire a new developer"],
        1,
        "She told us that they wanted to launch two weeks earlier.",
      ),
      q(
        "r2",
        "Why couldn't Ivan test anything?",
        [
          "The staging server had been down.",
          "He was working on the cart.",
          "He needed one more week.",
        ],
        0,
        "The staging server had been down since Monday.",
      ),
      q(
        "r3",
        "What did Olena point out?",
        [
          "The designs were not ready.",
          "The interviews would start soon.",
          "The mobile version would take more time than planned.",
        ],
        2,
        "She pointed out that the mobile version would take more time than we had planned.",
      ),
    ],
  },
  speaking: {
    topic: "Переказую зустріч",
    prompt: tutorPrompt({
      level: "b1",
      topic: "retelling what people said at a meeting or in a message",
      focus:
        "reported statements: backshift of tenses (is → was, have done → had done, will → would, can → could), say versus tell, changes of pronouns and time words (tomorrow → the next day, yesterday → the day before)",
      steps: [
        "Play three colleagues, ONE at a time. Each says two or three short sentences about their work (for example 'I'm testing the new page. I'll finish tomorrow.'). After each one, ask me: 'What did he say?' and I report it.",
        "Then ask me to retell a real meeting or conversation from this week: who said what.",
        "Finally check say and tell: give me five sentences with a gap ('She ___ me that…', 'He ___ that…') and ask me to fill them in aloud.",
      ],
      watch:
        "no backshift after 'said' when it is needed ('she said she will come' about a past plan), 'said me' and 'told that' without a listener, 'explained me', unchanged pronouns ('he said I am busy'), and 'tomorrow / yesterday' left unchanged when reporting on a later day",
      start:
        "Let's practise reporting. I'm your colleague Ivan, and this is what I say at the stand-up: 'I'm fixing the login bug. I'll finish it tomorrow.' Now tell your manager: what did Ivan say?",
    }),
    phrases: [
      { en: "She said that it was ready.", uk: "Вона сказала, що це готово." },
      { en: "He told me he would be late.", uk: "Він сказав мені, що запізниться." },
      {
        en: "Marta mentioned that the client had called.",
        uk: "Марта згадала, що телефонував клієнт.",
      },
      { en: "They said they couldn't join.", uk: "Вони сказали, що не зможуть приєднатися." },
      { en: "According to Ivan, the bug has been fixed.", uk: "За словами Івана, баг виправлено." },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/reported-speech-statements",
      "Reported speech: statements",
      "граматика",
      "Зсув часів і зміна займенників із вправами.",
    ),
    bc(
      "listening/b1/team-meeting-about-diversity",
      "A team meeting about diversity",
      "аудіювання B1",
      "Послухай зустріч, а потім перекажи вголос, хто що сказав.",
    ),
  ],
};

const c16 = cardsFor("b1-16");
const b1_16: Lesson = {
  id: "b1-16",
  level: "b1",
  title: "He asked if we could…",
  goal: "Можу переказати чуже запитання чи прохання й сам поставити ввічливе непряме запитання.",
  minutes: 30,
  grammar:
    "Непрямі запитання (asked if / whether, wh- + прямий порядок слів) і прохання (asked / told me to); ввічливі непрямі запитання",
  vocabulary: "Ввічливі запити",
  theory: [
    h("Головне правило: запитання стає твердженням"),
    p(
      "У непрямому запитанні **порядок слів як у звичайному реченні**: підмет, потім дієслово. Допоміжні **do / does / did** зникають, знак питання теж. Часи зсуваються так само, як у твердженнях.",
    ),
    table(
      ["Тип", "Пряме запитання", "Непряме"],
      [
        ["так / ні", "'**Is it** ready?'", "She asked **if it was** ready."],
        ["так / ні", "'**Do you use** TypeScript?'", "He asked **if we used** TypeScript."],
        ["так / ні", "'**Can you** help?'", "She asked **whether I could** help."],
        ["wh-", "'Where **do you work**?'", "He asked where **I worked**."],
        ["wh-", "'When **will it be** ready?'", "They asked when **it would be** ready."],
        ["wh-", "'What **is the problem**?'", "She asked what **the problem was**."],
      ],
    ),
    p(
      "**If** і **whether** тут означають «чи» й взаємозамінні; whether трохи формальніше й зручне з **or not**: He asked whether we could start in June **or not**.",
    ),
    warn(
      "Найчастіша помилка — зберегти порядок слів запитання: ~~He asked where did I work~~, ~~She asked what was the problem~~ → He asked where **I worked**. She asked what **the problem was**. І ніколи не **that**: ~~She asked that it was ready~~ → asked **if** it was ready.",
    ),
    h("Ask і людина"),
    p(
      "Після ask людину називають **без to**: She asked **me** if… ~~She asked to me~~. Людину можна й пропустити: She asked if I was free. Замість ask бувають **wanted to know** і **wondered**: He wanted to know why the build had failed.",
    ),
    h("Прохання й накази"),
    table(
      ["Пряма мова", "Непряма", "Формула"],
      [
        [
          "'Please send the file.'",
          "She **asked me to send** the file.",
          "ask + людина + to + дієслово",
        ],
        [
          "'Restart the server.'",
          "He **told me to restart** the server.",
          "tell + людина + to + дієслово",
        ],
        [
          "'Don't touch the config.'",
          "He **told us not to touch** the config.",
          "… + **not to** + дієслово",
        ],
        ["'Could you check it?'", "She **asked me to check** it.", "ввічливе запитання = прохання"],
      ],
    ),
    p(
      "**Asked** — попросив, **told** — сказав зробити (розпорядження). Зсуву часів тут немає, бо після to стоїть інфінітив.",
    ),
    warn(
      "Українське «попросив, щоб я надіслав» не перекладається через that: ~~She asked me that I sent~~ → She asked me **to send**. У запереченні not стоїть **перед to**: ~~told me don't worry~~ → told me **not to worry**.",
    ),
    h("Ввічливі непрямі запитання"),
    p(
      "Пряме запитання до незнайомої людини чи клієнта звучить різкувато. Його пом'якшують вступною фразою, після якої діє те саме правило: **прямий порядок слів**, без do / does / did. Зсуву часів немає, бо ти нічого не переказуєш.",
    ),
    table(
      ["Пряме", "Ввічливе непряме"],
      [
        ["Where is the meeting room?", "**Could you tell me** where the meeting room **is**?"],
        ["When does the shop close?", "**Do you know** when the shop **closes**?"],
        ["Is the API public?", "**Could you tell me if** the API **is** public?"],
        ["Can you help me?", "**I was wondering if** you **could** help me."],
        ["Why did the build fail?", "**Do you have any idea** why the build **failed**?"],
      ],
    ),
    warn(
      "~~Could you tell me where is the office?~~ → Could you tell me where **the office is**? ~~Do you know what time does it start?~~ → Do you know what time **it starts**?",
    ),
    tip(
      "Знак питання залежить від вступної фрази. **Could you tell me…?** і **Do you know…?** — запитання, тому знак питання є. **I was wondering if…** та **I'd like to know…** — твердження, тому в кінці крапка.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "'Is it ready?' → She asked ___ it was ready.",
      ["that", "if", "what"],
      1,
      "Запитання «так / ні» → if або whether.",
    ),
    choice(
      "e2",
      "He asked me where ___.",
      ["did I work", "I worked", "do I work"],
      1,
      "Після wh-слова — прямий порядок слів, без did.",
    ),
    choice(
      "e3",
      "'Please send the file.' → She asked me ___ the file.",
      ["send", "that I send", "to send"],
      2,
      "Прохання: ask + людина + to + дієслово.",
    ),
    choice(
      "e4",
      "Could you tell me where ___?",
      ["is the meeting room", "the meeting room is", "does the meeting room"],
      1,
      "У непрямому запитанні порядок слів прямий.",
    ),
    choice(
      "e5",
      "'Don't touch the config.' → He told us ___ the config.",
      ["don't touch", "to not touching", "not to touch"],
      2,
      "Заперечне розпорядження: not to + дієслово.",
    ),
    gap(
      "e6",
      "'Do you use TypeScript?' → He asked ___ we used TypeScript.",
      ["if", "whether"],
      "Do зникає, з'являється if / whether.",
      [
        m("Запитання переказують через if / whether, а не that.", "that"),
        m("У непрямому запитанні do / did зникають.", "do", "did"),
      ],
    ),
    gap(
      "e7",
      "'When will it be ready?' → Last month the client asked when it ___ be ready.",
      ["would"],
      "Will → would.",
      [m("Після asked у минулому will стає would.", "will")],
    ),
    gap(
      "e8",
      "Do you know what time the shop ___? (close)",
      ["closes"],
      "Прямий порядок слів: the shop closes.",
      [
        m("У непрямому запитанні does не потрібне: the shop closes.", "does close", "does"),
        m("The shop = it → closes.", "close"),
      ],
      "close",
    ),
    gap("e9", "The manager told me ___ to worry.", ["not"], "Tell + людина + not to + дієслово.", [
      m("Перед to ставлять просто not.", "don't", "do not", "no"),
    ]),
    build(
      "e10",
      "Вона запитала, чи можу я допомогти.",
      "She asked if I could help",
      ["that", "did"],
      "Asked if + підмет + дієслово; can → could.",
    ),
    translate(
      "e11",
      "Він запитав, де я працюю.",
      [
        "He asked where I worked",
        "He asked me where I worked",
        "He asked where I work",
        "He asked me where I work",
        "He asked where I was working",
        "He asked me where I was working",
      ],
      "Asked where + підмет + дієслово.",
      [
        m(
          "У непрямому запитанні прямий порядок слів і немає do / did.",
          "He asked where did I work",
          "He asked me where did I work",
          "He asked where do I work",
          "He asked me where do I work",
        ),
        m("Після ask людина без to: asked me.", "He asked to me where I worked"),
      ],
    ),
    translate(
      "e12",
      "Не могли б ви сказати, де офіс?",
      [
        "Could you tell me where the office is",
        "Can you tell me where the office is",
        "Could you please tell me where the office is",
        "Could you tell me where the office is, please",
        "Could you tell me where the office is located",
        "Would you tell me where the office is",
      ],
      "Could you tell me where + підмет + дієслово.",
      [
        m(
          "Після where — прямий порядок слів: the office is.",
          "Could you tell me where is the office",
          "Can you tell me where is the office",
          "Could you please tell me where is the office",
          "Could you say me where is the office",
        ),
        m("Say не має слухача без to: tell me.", "Could you say me where the office is"),
      ],
    ),
    dictation(
      "e13",
      "She asked me if I could join the call and told me not to be late.",
      "Asked me if I could… / told me not to…",
    ),
    write(
      "e14",
      "Перекажи розмову з клієнтом або менеджером (7–8 речень): щонайменше три переказані запитання (asked if…, asked what / when / how…), два прохання чи розпорядження (asked me to…, told me not to…) і одне ввічливе непряме запитання, яке ти поставив сам.",
      60,
      "Yesterday I had a call with a new client. First he asked me how long I had worked with React. Then he asked if our team could start in May and whether we had experience with payments. He wanted to know how much the project would cost. I asked him to send me the designs first. He agreed and told me not to share them with anyone. At the end I said, 'Could you tell me who will test the site on your side?' He asked me to give him a day to think about it.",
      "Запитання: asked if / wh- + підмет + дієслово. Прохання: asked / told + людина + (not) to + дієслово.",
    ),
  ],
  cards: [
    c16(
      "whether",
      "whether",
      "чи",
      "She asked whether we could start in June.",
      "Вона запитала, чи можемо ми почати в червні.",
      "Не плутай із weather — вимова однакова.",
    ),
    c16(
      "let-me-know",
      "let me know",
      "дайте мені знати",
      "Please let me know if anything changes.",
      "Будь ласка, дайте мені знати, якщо щось зміниться.",
    ),
    c16(
      "remind",
      "remind",
      "нагадувати",
      "Can you remind me to call the client?",
      "Можеш нагадати мені зателефонувати клієнтові?",
      "Remind somebody to do something.",
    ),
    c16(
      "warn",
      "warn",
      "попереджати",
      "I must warn you about the old module.",
      "Мушу попередити тебе про старий модуль.",
      "Warn somebody not to do something.",
    ),
    c16(
      "by-any-chance",
      "by any chance",
      "випадково, часом",
      "Do you know his email by any chance?",
      "Ти часом не знаєш його пошти?",
    ),
    c16(
      "directions",
      "directions",
      "як пройти, маршрут",
      "Can you give me directions to the office?",
      "Можете підказати, як дійти до офісу?",
    ),
    c16(
      "would-you-mind",
      "Would you mind",
      "чи не могли б ви (ввічливо)",
      "Would you mind sending me the file again?",
      "Чи не могли б ви надіслати мені файл ще раз?",
      "Після mind — форма з -ing: Would you mind waiting?",
    ),
    c16(
      "bother",
      "bother",
      "турбувати",
      "Sorry to bother you, but I have a question.",
      "Вибач, що турбую, але в мене є запитання.",
    ),
    c16(
      "i-was-wondering",
      "I was wondering",
      "я хотів запитати (ввічливо)",
      "I was wondering if you could help me.",
      "Я хотів запитати, чи не могли б ви мені допомогти.",
    ),
    c16(
      "ask-for",
      "ask for",
      "просити (щось)",
      "You can always ask for help.",
      "Ти завжди можеш попросити про допомогу.",
      "Ask for something; але ask a question — без for.",
    ),
  ],
  reading: {
    title: "An unusual call",
    text: "Yesterday I had a call with a new client, and I want to tell you about it because it was unusual.\n\nFirst she asked me how long I had worked with online shops. Then she asked if our team had experience with payments, and whether we could start in June. Normal questions.\n\nAfter that she asked what I thought about her current site. I wasn't sure how honest I should be, so I asked her if she wanted a polite answer or a true one. She laughed and told me to be honest. I said the site was slow and asked her who had built it. She said she had built it herself.\n\nI wanted to disappear. But she wasn't angry. She asked me to write down the three biggest problems and told me not to worry about her feelings.\n\nAt the end she said, 'Could you tell me how much a new site would cost?' I asked her to give me two days.",
    glossary: [
      { en: "unusual", uk: "незвичайний" },
      { en: "honest", uk: "чесний, відвертий" },
      { en: "disappear", uk: "зникнути" },
    ],
    questions: [
      q(
        "r1",
        "What did the client ask about June?",
        [
          "whether the team could start then",
          "whether the site would be ready then",
          "whether the author was on holiday then",
        ],
        0,
        "She asked… whether we could start in June.",
      ),
      q(
        "r2",
        "Who had built the client's current site?",
        ["the author's team", "the client herself", "another agency"],
        1,
        "She said she had built it herself.",
      ),
      q(
        "r3",
        "What did the client ask the author to do?",
        [
          "to worry about her feelings",
          "to build the site in two days",
          "to write down the three biggest problems",
        ],
        2,
        "She asked me to write down the three biggest problems.",
      ),
    ],
  },
  speaking: {
    topic: "Що запитали й про що попросили",
    prompt: tutorPrompt({
      level: "b1",
      topic:
        "reporting questions and requests from a client or manager, and asking polite indirect questions",
      focus:
        "reported questions (asked if / whether + statement word order; asked where / when / how + subject + verb, with backshift), reported requests and orders (asked me to, told me to, told me not to), and polite indirect questions (Could you tell me where…? Do you know if…? I was wondering if…)",
      steps: [
        "Play a client and ask me six direct questions and requests, ONE at a time (for example 'Do you work with Next.js?', 'When can you start?', 'Please send me your portfolio.', 'Don't call me after six.'). After each one say 'Now report it to your manager', and I report it.",
        "Then give me six direct questions, ONE at a time ('Where is the office?', 'What time does the meeting start?', 'Is this seat free?'), and ask me to make them polite and indirect.",
        "Finish with a short role play: I am new in an office and ask you, a stranger, for help using only indirect questions.",
      ],
      watch:
        "question word order in reported and indirect questions ('he asked where did I work', 'could you tell me where is…'), 'that' instead of 'if', 'asked to me', 'asked me that I send' instead of 'asked me to send', and 'told me don't / to not' instead of 'told me not to'",
      start:
        "I'm your new client. Here is my first question: 'Do you have experience with online shops?' Now report it to your manager: what did the client ask?",
    }),
    phrases: [
      { en: "She asked if I was free on Friday.", uk: "Вона запитала, чи я вільний у п'ятницю." },
      { en: "He asked me what the problem was.", uk: "Він запитав мене, у чому проблема." },
      { en: "They asked us to send the invoice.", uk: "Вони попросили нас надіслати рахунок." },
      { en: "Could you tell me where the entrance is?", uk: "Не підкажете, де вхід?" },
      {
        en: "I was wondering if you could help me.",
        uk: "Я хотів запитати, чи не могли б ви мені допомогти.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/reported-speech-questions",
      "Reported speech: questions",
      "граматика",
      "Порядок слів у переказаних запитаннях із вправами.",
    ),
    bc(
      "speaking/b1/asking-favour",
      "Asking a favour",
      "говоріння B1",
      "Відео про ввічливі прохання: зверни увагу на Could you…? і I was wondering if…",
    ),
  ],
};

const c17 = cardsFor("b1-17");
const b1_17: Lesson = {
  id: "b1-17",
  level: "b1",
  title: "The API, which is public…",
  goal: "Можу точно описати річ, людину чи частину системи одним реченням і правильно поставити коми.",
  minutes: 30,
  grammar:
    "Означальні й неозначальні підрядні речення: who / which / that / whose / where, коми, пропуск займенника",
  vocabulary: "Технічний опис",
  theory: [
    h("Два види підрядних речень"),
    table(
      ["", "Означальне (defining)", "Неозначальне (non-defining)"],
      [
        ["що робить", "каже, **про котрого саме** йдеться", "додає **побіжну** інформацію"],
        ["якщо прибрати", "речення втрачає сенс", "речення лишається зрозумілим"],
        ["коми", "**немає**", "**завжди є**"],
        ["that", "можна", "**не можна**"],
        ["пропуск займенника", "можна (якщо він додаток)", "не можна"],
        [
          "приклад",
          "The endpoint **that creates orders** is public.",
          "The API, **which is public**, has a rate limit.",
        ],
      ],
    ),
    p(
      "Порівняй: The developers **who work remotely** got new laptops — лише ті, хто працює віддалено. The developers, **who work remotely**, got new laptops — усі розробники, і до речі, всі вони працюють віддалено. Коми змінюють зміст.",
    ),
    h("Який займенник обрати"),
    table(
      ["Про що", "Означальне", "Неозначальне"],
      [
        ["люди", "who / that", "who"],
        ["речі, тварини", "which / that", "which"],
        ["чий, чия, чиє", "whose", "whose"],
        ["місце", "where", "where"],
        ["час", "when", "when"],
      ],
    ),
    ex(
      [
        "The developer who wrote this module left last year.",
        "Розробник, який написав цей модуль, пішов торік.",
      ],
      [
        "This is the library that we use for forms.",
        "Це бібліотека, якою ми користуємося для форм.",
      ],
      [
        "A user whose account is blocked can't log in.",
        "Користувач, чий обліковий запис заблоковано, не може увійти.",
      ],
      ["That's the office where I worked for three years.", "Це офіс, де я працював три роки."],
      [
        "Marta, who joined us in May, is our QA lead.",
        "Марта, яка приєдналася до нас у травні, — наша керівниця QA.",
      ],
    ),
    warn(
      "Українська ставить кому перед кожним «який». Англійська в означальному реченні — **ніколи**: ~~The bug, that I found, is fixed~~ → The bug that I found is fixed. Кома перед **that** — це завжди помилка.",
    ),
    h("Коли займенник можна пропустити"),
    p(
      "В означальному реченні who / which / that пропускають, якщо після нього стоїть **інший підмет** (тобто займенник є додатком): The library **(that) we use** is free. Якщо одразу після займенника йде дієслово, він сам підмет і пропустити його не можна: The library **that works** best is free.",
    ),
    table(
      ["Речення", "Пропуск"],
      [
        ["The bug **that I found** is fixed.", "можна: The bug I found is fixed."],
        ["The bug **that broke** the build is fixed.", "не можна"],
        ["The person **who I asked** didn't know.", "можна: The person I asked didn't know."],
        ["The person **who asked** me was new.", "не можна"],
      ],
    ),
    p(
      "Прийменник зазвичай іде в кінець підрядного речення: the tool (that) I told you **about**, the team (that) I work **with**, the project (which) I'm responsible **for**.",
    ),
    h("Which про ціле речення"),
    p(
      "**, which** може стосуватися не одного слова, а всієї попередньої думки — це українське «що»: The deploy failed, **which** surprised everyone — «Деплой упав, що всіх здивувало». Корисна зв'язка: **, which means (that)…** — «а це означає, що…».",
    ),
    warn(
      "Чотири типові помилки. ~~The bug what I found~~ → **that / which** (what не буває відносним займенником). ~~The developer which wrote it~~ → **who**. ~~The bug that I found it~~ → без it: займенник уже замінив додаток. ~~A user who's account~~ → **whose** (who's = who is).",
    ),
    tip(
      "**Where** = in which / at which. Якщо в підрядному реченні вже є прийменник, where не потрібне: the office **where** I work = the office (which) I work **in**. Але не ~~the office where I work in~~.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "The developer ___ wrote this module left last year.",
      ["which", "who", "whose"],
      1,
      "Про людину → who.",
    ),
    choice(
      "e2",
      "Our API, ___ is public, has a rate limit.",
      ["that", "which", "what"],
      1,
      "Неозначальне речення з комами: тільки which, не that.",
    ),
    choice(
      "e3",
      "This is the bug ___ I found yesterday.",
      ["what", "that", "who"],
      1,
      "Про річ → that / which. What не буває відносним займенником.",
    ),
    choice(
      "e4",
      "У якому реченні займенник можна пропустити?",
      [
        "The tool that we use is free.",
        "The tool that works best is free.",
        "The tool, which we use daily, is free.",
      ],
      0,
      "Після that стоїть інший підмет (we) → that є додатком і його можна пропустити.",
      {
        "1": "Тут that — підмет (одразу йде дієслово works).",
        "2": "У неозначальному реченні займенник не пропускають.",
      },
    ),
    choice(
      "e5",
      "I work with a designer ___ portfolio is amazing.",
      ["who", "who's", "whose"],
      2,
      "Чиє портфоліо → whose.",
    ),
    gap(
      "e6",
      "That's the office ___ I worked for three years.",
      ["where", "in which"],
      "Місце → where.",
      [
        m(
          "Which / that потребують прийменника: the office which I worked in. Без нього — where.",
          "which",
          "that",
        ),
        m("Офіс — місце, а не людина.", "who"),
      ],
    ),
    gap(
      "e7",
      "Marta, ___ joined us in May, is our new QA lead.",
      ["who"],
      "Неозначальне речення про людину → who.",
      [m("Після коми that не вживають.", "that"), m("Про людину — who.", "which")],
    ),
    gap(
      "e8",
      "The deploy failed, ___ surprised everyone.",
      ["which"],
      "Which стосується всього попереднього речення.",
      [
        m("Після коми that не вживають.", "that"),
        m("What не буває відносним займенником; «що» тут — which.", "what"),
      ],
    ),
    gap(
      "e9",
      "The user ___ account was blocked wrote to support.",
      ["whose"],
      "Чий обліковий запис → whose.",
      [
        m("Who's = who is. «Чий» — whose.", "who's"),
        m("Потрібна присвійна форма: whose.", "who", "which", "that"),
      ],
    ),
    build(
      "e10",
      "Бібліотека, якою ми користуємося, безплатна.",
      "The library we use is free",
      ["what", "it"],
      "Займенник-додаток можна пропустити: the library (that) we use.",
    ),
    translate(
      "e11",
      "Це той розробник, який написав цей модуль.",
      [
        "This is the developer who wrote this module",
        "This is the developer that wrote this module",
        "That is the developer who wrote this module",
        "That is the developer that wrote this module",
        "He is the developer who wrote this module",
        "He is the developer that wrote this module",
      ],
      "Про людину → who (або that), без коми.",
      [
        m(
          "Про людей — who, не which.",
          "This is the developer which wrote this module",
          "That is the developer which wrote this module",
        ),
        m("What не буває відносним займенником.", "This is the developer what wrote this module"),
        m("Після who не повторюй підмет he.", "This is the developer who he wrote this module"),
      ],
    ),
    translate(
      "e12",
      "Баг, який я знайшов учора, вже виправлено.",
      [
        "The bug I found yesterday has already been fixed",
        "The bug that I found yesterday has already been fixed",
        "The bug which I found yesterday has already been fixed",
        "The bug I found yesterday has been fixed",
        "The bug that I found yesterday has been fixed",
        "The bug which I found yesterday has been fixed",
        "The bug I found yesterday is already fixed",
        "The bug that I found yesterday is already fixed",
        "The bug which I found yesterday is already fixed",
        "The bug I found yesterday has been fixed already",
        "The bug that I found yesterday has been fixed already",
      ],
      "The bug (that) I found yesterday — без ком і без it.",
      [
        m(
          "What не буває відносним займенником: that / which або нічого.",
          "The bug what I found yesterday has already been fixed",
          "The bug what I found yesterday has been fixed",
          "The bug what I found yesterday is already fixed",
        ),
        m(
          "Зайве it: займенник that уже є додатком.",
          "The bug that I found it yesterday has already been fixed",
          "The bug I found it yesterday has already been fixed",
          "The bug which I found it yesterday has already been fixed",
        ),
      ],
    ),
    dictation(
      "e13",
      "Our API, which is public, has a limit that protects the server.",
      "Неозначальне з комами (which) і означальне без ком (that).",
    ),
    write(
      "e14",
      "Опиши проєкт або сервіс для нового колеги (7–8 речень): з чого він складається, хто за що відповідає, де що лежить. Використай щонайменше три означальні речення (одне з них без займенника), два неозначальні з комами, одне з whose або where і одне «, which means…».",
      60,
      "Our project is an online shop which sells sports equipment. The part that I work on is the catalogue. The API, which was written two years ago, is maintained by Ivan. He is also the person you should ask about the database. The components we use most are kept in a separate folder. Olena, who joined us last month, is responsible for the design. Customers whose orders are not paid get a reminder. The folder where we keep the tests is not in the main repository, which means you need separate access.",
      "Означальне — без ком, можна that. Неозначальне — з комами, тільки who / which.",
    ),
  ],
  cards: [
    c17(
      "rate-limit",
      "rate limit",
      "обмеження частоти запитів",
      "The API has a rate limit of 100 requests a minute.",
      "API має обмеження: 100 запитів на хвилину.",
    ),
    c17(
      "endpoint",
      "endpoint",
      "ендпоінт, точка доступу API",
      "This endpoint returns a list of users.",
      "Цей ендпоінт повертає список користувачів.",
    ),
    c17(
      "in-other-words",
      "in other words",
      "іншими словами",
      "The token has expired. In other words, you need to log in again.",
      "Термін дії токена минув. Іншими словами, треба увійти знову.",
    ),
    c17(
      "refer-to",
      "refer to",
      "посилатися на; стосуватися",
      "Please refer to the documentation for details.",
      "Подробиці шукайте в документації.",
    ),
    c17(
      "provide",
      "provide",
      "надавати, забезпечувати",
      "The service can provide data in two formats.",
      "Сервіс може надавати дані у двох форматах.",
      "Provide somebody with something.",
    ),
    c17(
      "allow",
      "allow",
      "дозволяти",
      "The settings allow you to change the language.",
      "Налаштування дозволяють змінити мову.",
      "Allow somebody to do something.",
    ),
    c17(
      "specify",
      "specify",
      "вказувати, уточнювати",
      "You must specify the version in the config.",
      "У конфігу треба вказати версію.",
    ),
    c17(
      "dependency",
      "dependency",
      "залежність",
      "This dependency is used only in tests.",
      "Ця залежність використовується лише в тестах.",
      "Множина: dependencies.",
    ),
    c17(
      "which-means",
      "which means",
      "а це означає, що",
      "The key is secret, which means you can't share it.",
      "Ключ секретний, а це означає, що ним не можна ділитися.",
    ),
    c17(
      "contain",
      "contain",
      "містити",
      "The file must contain your API key.",
      "Файл має містити твій ключ API.",
      "Дієслово стану: ~~is containing~~.",
    ),
  ],
  reading: {
    title: "The Orders service: an overview",
    text: "This document describes the Orders service, which is the part of the system that handles everything after a customer clicks 'Buy'.\n\nThe service has three endpoints. The endpoint that creates an order is public. The other two, which are used only by the admin panel, require a token.\n\nEvery order has a status that shows where it is in the process. An order whose payment has failed is kept for two hours and then cancelled.\n\nThe data is stored in a database which is shared with the Catalogue service. Olena Koval, who designed the database, is the person you should ask about its structure.\n\nThe environment variables the service needs are listed in the README. The file where the secret keys are kept is not in the repository, which means you have to ask the team lead for it.\n\nThe service was written by a developer who no longer works here, so some parts that look strange may have a reason we don't know.",
    glossary: [
      { en: "overview", uk: "огляд" },
      { en: "require", uk: "вимагати, потребувати" },
      { en: "shared", uk: "спільний" },
    ],
    questions: [
      q(
        "r1",
        "Which endpoints require a token?",
        [
          "the endpoint that creates an order",
          "the two endpoints which are used by the admin panel",
          "all three endpoints",
        ],
        1,
        "The other two, which are used only by the admin panel, require a token.",
      ),
      q(
        "r2",
        "Who should you ask about the structure of the database?",
        ["Olena Koval, who designed it", "the developer who wrote the service", "the team lead"],
        0,
        "Olena Koval, who designed the database, is the person you should ask.",
      ),
      q(
        "r3",
        "Why do you have to ask the team lead for the file with the secret keys?",
        [
          "Because it is listed in the README.",
          "Because it was deleted.",
          "Because it is not in the repository.",
        ],
        2,
        "The file where the secret keys are kept is not in the repository.",
      ),
    ],
  },
  speaking: {
    topic: "Описую систему й людей у проєкті",
    prompt: tutorPrompt({
      level: "b1",
      topic:
        "describing a project, its parts, tools and people precisely, as in a technical overview",
      focus:
        "defining relative clauses (who / which / that, omitting the object pronoun, whose, where) and non-defining relative clauses with commas (who / which, never that), including ', which means…'",
      steps: [
        "Play a definition game: name ten things and people from a developer's life, ONE at a time (a pull request, a QA engineer, a staging server, a deadline, a cookie), and I define each one with a relative clause: 'It's a thing that…', 'It's a person who…', 'It's a place where…'.",
        "Then ask me to describe my current project: the parts it consists of, the tools we use, the people who are responsible for each part. Ask follow-up questions that need a relative clause in the answer.",
        "Finally give me five pairs of short sentences, ONE pair at a time ('Ivan wrote the API. He left last year.'), and ask me to join each pair into one sentence.",
      ],
      watch:
        "'what' as a relative pronoun ('the bug what I found'), 'which' for people, a repeated object pronoun ('the tool that I use it'), 'who's' instead of 'whose', 'that' in non-defining clauses, and 'where … in' together",
      start:
        "Let's play a definition game. I say a word, and you explain it in one sentence with who, which, that or where. First word: a pull request.",
    }),
    phrases: [
      { en: "It's a tool that checks the code.", uk: "Це інструмент, який перевіряє код." },
      {
        en: "She's the person who is responsible for the design.",
        uk: "Вона та людина, яка відповідає за дизайн.",
      },
      { en: "The library we use is free.", uk: "Бібліотека, якою ми користуємося, безплатна." },
      {
        en: "The API, which is public, has a rate limit.",
        uk: "API, який є публічним, має обмеження на кількість запитів.",
      },
      {
        en: "The key is secret, which means you can't share it.",
        uk: "Ключ секретний, а це означає, що ним не можна ділитися.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/relative-clauses-non-defining-relative-clauses",
      "Relative clauses: non-defining relative clauses",
      "граматика",
      "Речення з комами: who, which, whose — і чому тут не буває that.",
    ),
    bc(
      "reading/b1/robot-teachers",
      "Robot teachers",
      "читання B1",
      "Знайди в тексті всі who, which і that і визнач, яке речення означальне.",
    ),
  ],
};

const c18 = cardsFor("b1-18");
const b1_18: Lesson = {
  id: "b1-18",
  level: "b1",
  title: "It works, doesn't it?",
  goal: "Можу перепитати «правда ж?», щоб уточнити чи підтримати розмову, і коротко погодитися: «я теж» / «я теж ні».",
  minutes: 30,
  grammar: "Розділові запитання (question tags); so do I / neither do I",
  vocabulary: "Уточнення, згода",
  theory: [
    h("Що таке question tag"),
    p(
      "Це короткий «хвостик» наприкінці речення — українське «правда ж?», «чи не так?», «еге ж?». Українською він завжди однаковий, англійською — **щоразу будується з допоміжного дієслова й займенника**.",
    ),
    table(
      ["Речення", "Хвостик", "Приклад"],
      [
        ["ствердне (+)", "заперечний (−)", "It **works**, **doesn't it**?"],
        ["заперечне (−)", "ствердний (+)", "It **doesn't work**, **does it**?"],
      ],
    ),
    h("Як побудувати"),
    p(
      "Візьми допоміжне дієслово з речення (be, have, will, can, should…), зміни знак і додай займенник. Якщо допоміжного немає (Present Simple, Past Simple) — це **do / does / did**.",
    ),
    table(
      ["Речення", "Хвостик"],
      [
        ["You**'re** from Kyiv,", "**aren't** you?"],
        ["She **works** remotely,", "**doesn't** she?"],
        ["They **deployed** it yesterday,", "**didn't** they?"],
        ["You **haven't** seen the email,", "**have** you?"],
        ["He **can** join us,", "**can't** he?"],
        ["It **won't** take long,", "**will** it?"],
        ["We **should** tell the client,", "**shouldn't** we?"],
        ["The tests **were** green,", "**weren't** they?"],
      ],
    ),
    p(
      "У хвостику завжди **займенник**, а не іменник: **Ivan** is on holiday, isn't **he**? **The tests** passed, didn't **they**?",
    ),
    warn(
      "Універсального хвостика немає: ~~She works from home, isn't it?~~ → **doesn't she**? ~~You've seen it, isn't it?~~ → **haven't you**? Isn't it пасує лише до речень з it is.",
    ),
    h("Особливі випадки"),
    table(
      ["Речення", "Хвостик", "Чому"],
      [
        ["**I'm** late,", "**aren't I**?", "форми ~~amn't~~ не існує"],
        ["**Let's** start,", "**shall we**?", "пропозиція"],
        ["**Open** the file,", "**will you**?", "наказ, прохання"],
        ["**There is** a problem,", "**isn't there**?", "there лишається"],
        ["**This / That** is the bug,", "isn't **it**?", "this / that → it"],
        ["**Everybody** knows,", "don't **they**?", "everybody, somebody, nobody → they"],
        [
          "You **never** test it,",
          "**do** you?",
          "never, nobody, nothing, hardly — це вже заперечення",
        ],
        ["You **have** a minute,", "**don't** you?", "have як звичайне дієслово → do"],
      ],
    ),
    h("Інтонація й відповідь"),
    p(
      "Голос **униз** — ти майже певен і чекаєш згоди: It's cold, isn't it? ↘ Голос **угору** — справжнє запитання: You've sent the invoice, haven't you? ↗",
    ),
    warn(
      "Відповідай на **факт**, а не на форму запитання. — It doesn't work, does it? — **No**, it doesn't. (не працює) / **Yes**, it does. (працює). Українське «Так, не працює» англійською неможливе: ~~Yes, it doesn't~~.",
    ),
    h("So do I / Neither do I"),
    table(
      ["Він каже", "Я теж (+)", "Він каже", "Я теж ні (−)"],
      [
        ["I **like** it.", "So **do** I.", "I **don't** like it.", "Neither **do** I."],
        ["I**'m** tired.", "So **am** I.", "I**'m not** ready.", "Neither **am** I."],
        ["I**'ve** seen it.", "So **have** I.", "I **haven't** seen it.", "Neither **have** I."],
        ["I **can** help.", "So **can** I.", "I **can't** join.", "Neither **can** I."],
        ["I **went** there.", "So **did** I.", "I **didn't** go.", "Neither **did** I."],
        ["I**'ll** be there.", "So **will** I.", "I **won't** be there.", "Neither **will** I."],
      ],
    ),
    p(
      "Формула: **So / Neither + допоміжне + підмет** — порядок слів як у запитанні. Допоміжне те саме, що в репліці співрозмовника, і завжди у **ствердній** формі: заперечення вже є в слові neither. Замість neither можна **nor**: Nor do I. Підмет може бути будь-який: So **does Ivan**. Neither **did we**.",
    ),
    warn(
      "~~So I do~~, ~~Neither I do~~ → So **do I**. Neither **do I**. ~~Neither don't I~~ → Neither **do** I. ~~So do I~~ на «I'm tired» → So **am** I.",
    ),
    tip(
      "У розмові простіше: **Me too.** / **Me neither.** А якщо не згоден, досить підмета й допоміжного: — I love meetings. — **I don't.** — I can't stand code reviews. — **I can.** / Really? **I like them.**",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "It works, ___?",
      ["isn't it", "doesn't it", "does it"],
      1,
      "Works — Present Simple, ствердне → doesn't it.",
    ),
    choice(
      "e2",
      "You haven't seen the email, ___?",
      ["haven't you", "have you", "did you"],
      1,
      "Заперечне речення з have → ствердний хвостик have you.",
    ),
    choice(
      "e3",
      "'I love remote work.' — '___'",
      ["So do I.", "So I do.", "Neither do I."],
      0,
      "Згода зі ствердним реченням: So + do + I.",
    ),
    choice(
      "e4",
      "'I can't open the link.' — '___'",
      ["So can I.", "Neither I can.", "Neither can I."],
      2,
      "Згода із заперечним: Neither + can + I.",
    ),
    choice(
      "e5",
      "Let's start, ___?",
      ["will we", "shall we", "don't we"],
      1,
      "Після Let's хвостик завжди shall we.",
    ),
    gap("e6", "I'm late, ___ I?", ["aren't"], "Особливий випадок: I'm…, aren't I?", [
      m("Форми amn't в англійській немає: aren't I?", "amn't", "am not"),
      m("Речення ствердне → хвостик заперечний: aren't.", "am", "are"),
    ]),
    gap(
      "e7",
      "Nobody called, ___ they?",
      ["did"],
      "Nobody — це вже заперечення → ствердний хвостик did they.",
      [
        m("Nobody вже заперечує, тому хвостик ствердний: did they.", "didn't"),
        m("Called — минулий час → did.", "do", "does"),
      ],
    ),
    gap(
      "e8",
      "'I've never used Vue.' — 'Neither ___ I.'",
      ["have"],
      "Допоміжне з репліки: I've = I have → Neither have I.",
      [
        m("Після neither дієслово у ствердній формі.", "haven't"),
        m("У репліці Present Perfect, тому have, а не do.", "do", "did"),
      ],
    ),
    gap(
      "e9",
      "'We were tired after the release.' — 'So ___ we.'",
      ["were"],
      "Повтори допоміжне: were.",
      [
        m("У репліці дієслово be, а не do.", "did", "do"),
        m("We → were.", "was"),
        m("Час минулий: were.", "are"),
      ],
    ),
    build(
      "e10",
      "Ти ж будеш на зустрічі, правда?",
      "You will be at the meeting won't you",
      ["aren't", "don't"],
      "Will → won't you.",
    ),
    translate(
      "e11",
      "Вона працює з дому, чи не так?",
      [
        "She works from home, doesn't she",
        "She is working from home, isn't she",
        "She works from home, does she not",
      ],
      "Works → doesn't she.",
      [
        m(
          "Isn't it пасує тільки до it is. Тут works → doesn't she.",
          "She works from home, isn't it",
          "She works from home, is not it",
        ),
        m("Допоміжне для works — does, а не is.", "She works from home, isn't she"),
        m("Ствердне речення → заперечний хвостик.", "She works from home, does she"),
      ],
    ),
    translate(
      "e12",
      "«I don't like long meetings.» — «Я теж.» (переклади тільки відповідь)",
      ["Neither do I", "Nor do I", "Me neither", "I don't either"],
      "Згода із запереченням → Neither do I.",
      [
        m(
          "So do I / Me too — це згода зі ствердним реченням. Тут заперечення → neither.",
          "So do I",
          "Me too",
        ),
        m("Порядок слів як у запитанні: Neither do I.", "Neither I do"),
        m("Після neither дієслово ствердне: Neither do I.", "Neither don't I", "Neither I don't"),
        m("У заперечному реченні — either, а не too.", "I don't too"),
      ],
    ),
    dictation(
      "e13",
      "You haven't deployed it yet, have you? Neither have I.",
      "Заперечне речення → have you? Згода із запереченням → Neither have I.",
    ),
    write(
      "e14",
      "Напиши діалог двох колег перед зустріччю (10–12 коротких реплік). Використай щонайменше п'ять різних question tags (з be, do, have, will і одним особливим випадком), дві відповіді з So… і дві з Neither…",
      60,
      "A: You're the new designer, aren't you?\nB: Yes, I am. You work with Ivan, don't you?\nA: I do. I haven't seen him today.\nB: Neither have I. The call starts at ten, doesn't it?\nA: Yes, it does. I'm a bit nervous.\nB: So am I. The client won't be angry, will he?\nA: I hope not. We've done a lot this week, haven't we?\nB: We have. I didn't sleep much, though.\nA: Neither did I. I need a coffee.\nB: So do I. Let's get one before the call, shall we?",
      "Речення (+) → хвостик (−) і навпаки. So / Neither + допоміжне + підмет.",
    ),
  ],
  cards: [
    c18(
      "so-do-i",
      "So do I",
      "я теж (згода зі ствердним)",
      "'I work from home.' 'So do I.'",
      "«Я працюю з дому». — «Я теж».",
    ),
    c18(
      "neither-do-i",
      "Neither do I",
      "я теж ні",
      "'I don't drink coffee.' 'Neither do I.'",
      "«Я не п'ю кави». — «Я теж».",
    ),
    c18(
      "me-neither",
      "Me neither",
      "я теж ні (розмовне)",
      "'I can't hear anything.' 'Me neither.'",
      "«Я нічого не чую». — «Я теж».",
    ),
    c18(
      "exactly",
      "exactly",
      "саме так; точно",
      "That is exactly what I mean.",
      "Це саме те, що я маю на увазі.",
      "Як відповідь: «Exactly!» — «Саме так!»",
    ),
    c18(
      "i-suppose",
      "I suppose",
      "гадаю, мабуть",
      "I suppose we can wait until Monday.",
      "Гадаю, ми можемо почекати до понеділка.",
      "I suppose so — «мабуть, так» (неохоча згода).",
    ),
    c18(
      "fair-enough",
      "fair enough",
      "гаразд, справедливо",
      "'I need one more day.' 'OK, fair enough.'",
      "«Мені потрібен ще день». — «Добре, справедливо».",
    ),
    c18(
      "absolutely",
      "absolutely",
      "безумовно, цілком",
      "You are absolutely right.",
      "Ти цілком маєш рацію.",
    ),
    c18(
      "not-really",
      "not really",
      "не дуже, не зовсім",
      "'Do you like meetings?' 'No, not really.'",
      "«Ти любиш зустрічі?» — «Ні, не дуже».",
    ),
    c18(
      "double-check",
      "double-check",
      "перевірити ще раз",
      "Let me double-check the date.",
      "Дай я ще раз перевірю дату.",
    ),
    c18(
      "on-the-same-page",
      "on the same page",
      "однаково розуміти ситуацію",
      "I want to be sure we are on the same page.",
      "Хочу бути певним, що ми однаково це розуміємо.",
    ),
  ],
  reading: {
    title: "Small talk before the call",
    text: "Marta: You're Alex, aren't you? We haven't met before, have we?\nAlex: No, we haven't. You joined last month, didn't you?\nMarta: Yes, I did. I'm still learning everything. This project is quite big, isn't it?\nAlex: It is. I got lost in it for the first two weeks.\nMarta: So did I! And I still don't understand the deploy process.\nAlex: Neither do I. Ivan wrote it, and nobody else touches it.\nMarta: That's a bit risky, isn't it?\nAlex: Absolutely. We should write some documentation, shouldn't we?\nMarta: I suppose so. I can't do it this week, though.\nAlex: Neither can I. Let's talk about it on Monday, shall we?\nMarta: Fair enough. By the way, the client won't join today, will he?\nAlex: No, he won't. He's on holiday.\nMarta: Lucky him. I haven't had a holiday since March.\nAlex: Neither have I. I'd love to go to the mountains.\nMarta: So would I. Oh, the call is starting. You'll share your screen, won't you?\nAlex: Sure.",
    glossary: [
      { en: "get lost", uk: "загубитися" },
      { en: "risky", uk: "ризикований" },
      { en: "though", uk: "щоправда, однак (наприкінці речення)" },
    ],
    questions: [
      q(
        "r1",
        "Who understands the deploy process?",
        ["Marta and Alex", "only Ivan", "nobody"],
        1,
        "Ivan wrote it, and nobody else touches it. Ні Марта, ні Алекс його не розуміють.",
      ),
      q(
        "r2",
        "Will the client join the call today?",
        ["No, he is on holiday.", "Yes, he will share his screen.", "Yes, but he will be late."],
        0,
        "No, he won't. He's on holiday.",
      ),
      q(
        "r3",
        "What do Marta and Alex both want?",
        ["to write the documentation this week", "to work with Ivan", "to go to the mountains"],
        2,
        "I'd love to go to the mountains. — So would I.",
      ),
    ],
  },
  speaking: {
    topic: "Уточнюю й погоджуюся",
    prompt: tutorPrompt({
      level: "b1",
      topic: "small talk with a colleague: checking information and agreeing",
      focus:
        "question tags (positive sentence + negative tag, negative sentence + positive tag; aren't I, shall we, will you, there … isn't there) and short agreement with So + auxiliary + I / Neither + auxiliary + I",
      steps: [
        "Say ten short statements about yourself, ONE at a time, mixing tenses and positive and negative forms ('I love Fridays.', 'I can't cook.', 'I've never been to Japan.', 'I didn't sleep well.'). I agree with 'So … I' or 'Neither … I', or disagree with a short answer.",
        "Then say ten sentences without a tag, ONE at a time ('You work remotely', 'It isn't difficult', 'Let's begin'), and I repeat each one adding the correct tag.",
        "Finally have a free small-talk conversation with me in which you often use question tags, so that I practise answering them: 'No, it doesn't' for a negative fact, 'Yes, it does' for a positive one.",
      ],
      watch:
        "'isn't it' used as a universal tag, the wrong auxiliary in tags and short replies ('So do I' after 'I'm tired'), statement word order ('So I do', 'Neither I can'), a double negative ('Neither don't I'), and answers like 'Yes, it doesn't'",
      start:
        "Let's practise agreeing. I'll say something about myself, and you answer 'So … I' or 'Neither … I' if it's true for you too. Here is the first one: I love quiet mornings.",
    }),
    phrases: [
      { en: "It works, doesn't it?", uk: "Воно ж працює, правда?" },
      { en: "You haven't sent it yet, have you?", uk: "Ти ж іще цього не надіслав, так?" },
      { en: "Let's start, shall we?", uk: "Почнімо, гаразд?" },
      { en: "So do I.", uk: "Я теж." },
      { en: "Neither have I.", uk: "Я теж ні." },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/question-tags",
      "Question tags",
      "граматика",
      "Правила побудови хвостиків і вправи на всі допоміжні дієслова.",
    ),
    bc(
      "speaking/b1/agreeing-disagreeing",
      "Agreeing and disagreeing",
      "говоріння B1",
      "Відео з фразами для згоди й незгоди в робочій розмові.",
    ),
  ],
};

export const b1Unit3: Lesson[] = [b1_13, b1_14, b1_15, b1_16, b1_17, b1_18];
