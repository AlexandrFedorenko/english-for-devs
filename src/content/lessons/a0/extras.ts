import { drills, type LessonExtras } from "../extras";
import { ex, h, p, table, tip } from "../kit";

const say = (speaker: string, en: string, uk: string) => ({ speaker, en, uk });

export const a0Extras: Record<string, LessonExtras> = {
  "a0-00": {
    dialogue: {
      title: "Your Wi-Fi password",
      setting:
        "Олена питає в офісі пароль від Wi-Fi. Марк диктує його по буквах, а Олена записує одну букву неправильно.",
      lines: [
        say(
          "Olena",
          "Hi Mark! What's the Wi-Fi password?",
          "Привіт, Марку! Який пароль від Wi-Fi?",
        ),
        say("Mark", "It's G-R-E-E-N, then three, three.", "Джі-а:р-і:-і:-ен, потім три, три."),
        say("Olena", "Sorry, can you spell it slowly?", "Вибач, можеш продиктувати повільно?"),
        say(
          "Mark",
          "Sure. G, R, double E, N, three, three.",
          "Звісно. Джі, а:р, дві і:, ен, три, три.",
        ),
        say("Olena", "G-R-I-I-N?", "Джі-а:р-ай-ай-ен?"),
        say("Mark", "No, double E. Green — like the color.", "Ні, дві E. Green — як колір."),
      ],
      snag: "Олена почула звук «і:» і написала букву I. Але англійська буква **E** звучить «і:», а буква **I** — «ай». Тому G-R-**E-E**-N, і Марк уточнив: **double E**.",
    },
    rule: "Назва букви і її звук — різні речі: **E** звучить «і:», **I** — «ай», **A** — «ей». Довгий звук у транскрипції позначає двокрапка: /iː/.",
    trap: "Не оглушуй кінець слова: **bag** (сумка) і **back** (назад), **dog** і **dock** — різні слова. І не заміняй th на «с» чи «ф»: think, three.",
    summary: {
      points: [
        "Букви, які плутають: A «ей», E «і:», I «ай», G «джі», J «джей», R «а:р», Y «вай».",
        "Дві однакові букви — **double**: double L. @ — **at**, крапка в адресі — **dot**.",
        "Двокрапка в транскрипції — довгий звук: sheep /ʃiːp/ ≠ ship /ʃɪp/.",
        "th — язик між зубами; w — губи трубочкою; дзвінкий кінець слова не оглушуємо.",
      ],
      bridge:
        "Тепер ти можеш продиктувати себе по буквах. У наступному уроці — як себе представити: **I am a developer.**",
    },
    selfCheck: [
      { q: "Як звучать назви букв E та I?", a: "E — «і:», I — «ай»." },
      { q: "Як продиктувати alex@team.io?", a: "**alex at team dot io**" },
      {
        q: "Чим відрізняються ship і sheep?",
        a: "Довжиною голосного: /ɪ/ коротке, /iː/ довге. Корабель і вівця.",
      },
      { q: "Як сказати «Як це пишеться?»", a: "**How do you spell that?**" },
      {
        q: "Чому bag не можна вимовляти як «бек»?",
        a: "Вийде **back** — «назад». Дзвінкий кінець слова не оглушуємо.",
      },
    ],
  },
  "a0-01": {
    goals: [
      "сказати, хто ти, звідки й ким працюєш: **I'm Alex. I'm a developer.**;",
      "обрати am, is чи are для будь-якого займенника;",
      "представити колегу: **This is Olena. She is a designer.**",
    ],
    dialogue: {
      title: "First day",
      setting:
        "Олена вперше на дзвінку з новою командою. Тімлід Марк просить її представитися. Одна її фраза побудована за українською звичкою — без дієслова.",
      lines: [
        say(
          "Mark",
          "Hi everyone! This is Olena. She's new in the team.",
          "Привіт усім! Це Олена. Вона новенька в команді.",
        ),
        say("Olena", "Hi! I Olena. I'm from Kyiv.", "Привіт! Я Олена. Я з Києва."),
        say("Mark", "Welcome, Olena! What do you do?", "Ласкаво просимо, Олено! Чим ти займаєшся?"),
        say("Olena", "I'm a designer. I'm new here.", "Я дизайнерка. Я тут новенька."),
        say(
          "Tom",
          "Nice to meet you! I'm Tom. I'm a developer.",
          "Приємно познайомитися! Я Том, розробник.",
        ),
        say("Olena", "Nice to meet you too, Tom.", "Мені теж приємно, Томе."),
      ],
      snag: "Олена сказала ~~I Olena~~ — як українською «Я Олена», без дієслова. В англійському реченні дієслово є завжди, тому треба **I'm Olena** (I am Olena). Далі вона вже каже правильно: **I'm from Kyiv**, **I'm a designer**.",
    },
    rule: "В англійському реченні завжди є дієслово. Там, де українською його немає («Я розробник»), ставимо **to be**: I **am**, he / she / it **is**, you / we / they **are**.",
    trap: "Українською «Я розробник» — без дієслова, тому так і хочеться сказати ~~I developer~~. Правильно **I'm a developer**: і to be, і артикль a перед професією однієї людини.",
    summary: {
      points: [
        "I **am**, he / she / it **is**, you / we / they **are**.",
        "Скорочено: I'm, she's, we're — так звучить жива мова.",
        "Перед професією однієї людини — **a**: I'm a developer; у множині без a: They're designers.",
        "Представляємо когось: **This is Olena.**",
      ],
      bridge:
        "У наступному уроці — заперечення й запитання з to be: **I'm not ready**, **Are you ready?**",
    },
    selfCheck: [
      {
        q: "Чому не можна сказати I developer?",
        a: "В англійському реченні має бути дієслово: **I am (I'm) a developer**.",
      },
      { q: "Яка форма to be з she, з we, з I?", a: "She **is**, we **are**, I **am**." },
      { q: "Як представити колегу Тома, розробника?", a: "**This is Tom. He's a developer.**" },
      { q: "Чому They are designers без a?", a: "A означає «один», а designers — множина." },
    ],
    drills: drills(
      "a0-01",
      "Формула: хто + am / is / are + решта. Перед професією однієї людини — a.",
      ["Я Олена.", "I am Olena", "I'm Olena"],
      ["Він розробник.", "He is a developer", "He's a developer"],
      ["Ми з України.", "We are from Ukraine", "We're from Ukraine"],
      ["Вона з Києва.", "She is from Kyiv", "She's from Kyiv"],
      ["Ти тестувальник.", "You are a tester", "You're a tester"],
      ["Вони в команді.", "They are in the team", "They're in the team"],
    ),
  },
  "a0-02": {
    goals: [
      "заперечити з to be: **I'm not ready**, **it isn't a bug**;",
      "поставити запитання: **Are you ready?** **Is it a bug?**",
      "коротко відповісти: **Yes, I am. / No, it isn't.**",
    ],
    dialogue: {
      title: "Ready for the call?",
      setting:
        "Перед дзвінком із клієнтом Марк перевіряє, чи все готово. Олена ставить одне запитання з українським порядком слів.",
      lines: [
        say("Mark", "Olena, are you ready for the call?", "Олено, ти готова до дзвінка?"),
        say("Olena", "Yes, I am. The slides are ready.", "Так. Слайди готові."),
        say("Mark", "Great. Is the demo ready too?", "Чудово. Демо теж готове?"),
        say("Olena", "No, it isn't. It's not finished.", "Ні. Воно не закінчене."),
        say("Olena", "The client is online?", "Клієнт онлайн?"),
        say(
          "Mark",
          "Is the client online? Not yet. We're early.",
          "Чи клієнт онлайн? Ще ні. Ми рано.",
        ),
      ],
      snag: "Олена запитала ~~The client is online?~~ — як українською, лише інтонацією. В англійському запитанні to be стає **перед** підметом: **Is the client online?** Марк повторив правильно.",
    },
    rule: "Заперечення: to be + **not** (I'm not, isn't, aren't). Запитання: to be **переходить на початок**: **Are you** ready? **Is it** a bug?",
    trap: "Українською запитання часто відрізняється лише інтонацією: «Ти готовий?». Англійською порядок слів змінюється: не ~~You are ready?~~, а **Are you ready?**",
    summary: {
      points: [
        "Заперечення: I'm **not**, he **isn't**, they **aren't**.",
        "Запитання: Am I…? **Is** she…? **Are** you…?",
        "Коротка відповідь повторює to be: Yes, I **am**. No, it **isn't**.",
        "У ствердній короткій відповіді не скорочуємо: ~~Yes, I'm.~~ → Yes, I am.",
      ],
      bridge: "Далі — речі навколо: **a / an**, множина й **this / that**.",
    },
    selfCheck: [
      { q: "Як запитати «Ти готовий?»", a: "**Are you ready?**" },
      { q: "Як сказати «Це не баг»?", a: "**It isn't a bug.** / It's not a bug." },
      {
        q: "Що не так у відповіді Yes, I'm?",
        a: "У ствердній короткій відповіді to be не скорочують: **Yes, I am.**",
      },
      { q: "Як заперечити we are?", a: "**We aren't** / We're not." },
    ],
    drills: drills(
      "a0-02",
      "Заперечення — to be + not. Запитання — to be на початку.",
      ["Я не готовий.", "I am not ready", "I'm not ready"],
      ["Це не баг.", "It is not a bug", "It isn't a bug", "It's not a bug"],
      ["Ти зайнятий?", "Are you busy"],
      ["Вона онлайн?", "Is she online"],
      [
        "Вони не в офісі.",
        "They are not in the office",
        "They aren't in the office",
        "They're not in the office",
      ],
      ["Ні, не готовий.", "No, I am not", "No, I'm not"],
    ),
  },
  "a0-03": {
    addTheory: [
      h("Як вимовляти the"),
      p(
        "Перед приголосним звуком **the** звучить коротко [ðə]: the laptop, the user. Перед голосним звуком — [ðiː]: **the** app, **the** hour. Знову вирішує звук, а не буква.",
      ),
      h("Артикль змінює зміст"),
      ex(
        ["I need a room.", "Мені потрібна кімната (одна, окреме приміщення)."],
        ["I need room.", "Мені потрібне місце (простір, незлічуване)."],
        ["Coffee, please.", "Кави, будь ласка (кава взагалі)."],
        ["A coffee, please.", "Одну каву, будь ласка (чашку)."],
      ),
      h("«Це» — this чи it?"),
      p(
        "Якщо «це» вказує на предмет поруч — **this**: This is my laptop. Якщо «це» просто означає «воно», про що вже говорили, — **it**: I like **it**. **It** works. Українське «я хочу це» — **I want it**, а не ~~I want this~~, коли не показуємо на щось конкретне.",
      ),
      tip(
        "Ще кілька винятків у множині, які трапляються в житті: foot → **feet**, tooth → **teeth**, mouse → **mice** (але комп'ютерні миші часто теж mice).",
      ),
    ],
    goals: [
      "назвати речі з **a** чи **an**: a laptop, an app;",
      "утворити множину: bugs, boxes, people;",
      "показати на близьке й далеке: **this / these**, **that / those**.",
    ],
    dialogue: {
      title: "New equipment",
      setting: "Олена отримує обладнання в офісі. Одне слово вона вживає з неправильним артиклем.",
      lines: [
        say(
          "Mark",
          "This is your laptop, and these are your keys.",
          "Це твій ноутбук, а це твої ключі.",
        ),
        say("Olena", "Thanks! And what is that?", "Дякую! А що це там?"),
        say("Mark", "That's a monitor. Those are cables.", "Це монітор. Те — кабелі."),
        say("Olena", "Great. Is there a app for the door?", "Чудово. Є застосунок для дверей?"),
        say(
          "Mark",
          "Yes, there's an app. It's on your phone.",
          "Так, є застосунок. Він у тебе на телефоні.",
        ),
      ],
      snag: "Олена сказала ~~a app~~. Перед словом, що **звучить** з голосного, ставимо **an**: **an app**, an email, an hour. Марк так і відповів: **there's an app**.",
    },
    rule: "**A** — перед приголосним звуком, **an** — перед голосним звуком. Множина — зазвичай **+s**. **This / these** — тут, **that / those** — там.",
    trap: "В українській артиклів немає, тому їх легко пропустити: ~~It is laptop~~. Однина й злічуване — завжди з a / an: **It's a laptop.**",
    summary: {
      points: [
        "a laptop, a user, **an** app, **an** hour — вирішує звук, а не буква.",
        "Множина: +s (bugs), +es після s, x, sh, ch (boxes), винятки: people, men, women.",
        "this → these (близько), that → those (далеко).",
        "З множиною a / an не вживаємо: these are laptops.",
      ],
      bridge: "Далі — чиє це: **my, your, his, her** і **Olena's laptop**.",
    },
    selfCheck: [
      {
        q: "Чому an hour, хоча h — приголосна?",
        a: "H у hour не вимовляється, слово звучить із голосного.",
      },
      { q: "Множина від box і person?", a: "**boxes**, **people**." },
      { q: "Як сказати «Ці ноутбуки нові»?", a: "**These laptops are new.**" },
      { q: "A чи an: ___ user?", a: "**a user** — слово звучить з /j/, як «ю»." },
    ],
    drills: drills(
      "a0-03",
      "Однина злічуваного — з a / an; this / these — тут, that / those — там.",
      ["Це ноутбук.", "This is a laptop", "It is a laptop", "It's a laptop"],
      ["Це застосунок.", "This is an app", "It is an app", "It's an app"],
      ["Ці кабелі нові.", "These cables are new"],
      ["Ті монітори старі.", "Those monitors are old"],
      ["Це баги.", "These are bugs", "They are bugs", "They're bugs"],
    ),
  },
  "a0-04": {
    goals: [
      "сказати, чиє щось: **my laptop, her project, our team**;",
      "вживати присвійне **'s**: **Olena's task**, **the team's goal**;",
      "запитати й відповісти, як звати колегу.",
    ],
    dialogue: {
      title: "Whose task?",
      setting: "На стендапі розбирають задачі. Олена плутає his і her — у командах це помічають.",
      lines: [
        say("Mark", "Whose task is this?", "Чия це задача?"),
        say(
          "Olena",
          "It's Anna's task. His task is the login page.",
          "Це задача Анни. Її задача — сторінка логіну.",
        ),
        say(
          "Mark",
          "Anna's task? So her task is the login page.",
          "Задача Анни? Тобто її задача — сторінка логіну.",
        ),
        say(
          "Olena",
          "Yes, sorry — her task. My task is the logo.",
          "Так, вибач — її задача. Моя задача — логотип.",
        ),
        say("Mark", "Great. And our deadline is Friday.", "Чудово. А наш дедлайн — п'ятниця."),
      ],
      snag: "Олена сказала ~~His task~~ про Анну. В англійській присвійне слово залежить від **власника**: про жінку — **her**, про чоловіка — **his**. Українське «її / його» легко переплутати, коли думаєш про слово «задача».",
    },
    rule: "my, your, his, her, its, our, their стоять **перед** іменником; власника з ім'ям позначаємо **'s**: **Olena's laptop**.",
    trap: "Українське «свій» англійською перекладається по-різному: «Я взяв свій ноутбук» — **my** laptop, «Вона взяла свій» — **her** laptop. Слова ~~self~~ тут немає.",
    summary: {
      points: [
        "I → my, you → your, he → his, she → her, it → its, we → our, they → their.",
        "his / her обираємо за статтю власника, а не речі.",
        "Ім'я + 's: Olena's, the client's; множина на -s — лише апостроф: the users' data.",
        "its (його, про річ) ≠ it's (it is).",
      ],
      bridge: "Далі — числа, час і **at / on / in**: The call is at ten.",
    },
    selfCheck: [
      { q: "Як сказати «Це ноутбук Олени»?", a: "**This is Olena's laptop.**" },
      { q: "Its чи it's: The app and ___ logo.", a: "**its** — присвійне; it's = it is." },
      { q: "Як перекласти «Він узяв свій ноутбук»?", a: "**He took his laptop.**" },
      { q: "Чий проєкт: «наш проєкт»?", a: "**our project**" },
    ],
    drills: drills(
      "a0-04",
      "Присвійне слово стоїть перед іменником; ім'я + 's.",
      ["Це мій ноутбук.", "This is my laptop", "It is my laptop", "It's my laptop"],
      ["Її задача готова.", "Her task is ready"],
      ["Наша команда маленька.", "Our team is small"],
      ["Це проєкт Марка.", "This is Mark's project", "It is Mark's project", "It's Mark's project"],
      ["Їхній офіс у Львові.", "Their office is in Lviv"],
    ),
  },
  "a0-05": {
    addTheory: [
      h("Час «по-класичному»: past і to"),
      p(
        "Окрім простого «ten fifteen», англійці й американці кажуть про час через **past** (після) і **to** (до). До половини години рахуємо хвилини **після** минулої години, після половини — хвилини **до** наступної.",
      ),
      table(
        ["Час", "Цифрами", "Через past / to"],
        [
          ["7:10", "seven ten", "ten past seven"],
          ["7:15", "seven fifteen", "a quarter past seven"],
          ["7:30", "seven thirty", "half past seven"],
          ["7:45", "seven forty-five", "a quarter to eight"],
          ["7:50", "seven fifty", "ten to eight"],
        ],
      ),
      tip(
        "В американській англійській замість past часто кажуть **after**: ten after seven. Британці в розмові кажуть **half seven** — це 7:30, а не 6:30!",
      ),
      h("Ціни"),
      p(
        "Запитання про ціну — **How much is it?** або **How much does it cost?** Валюту називаємо **після** числа: **five dollars**, **twenty euros**. Пишемо знак перед числом: $5, €20. Копійки: $4.99 — **four ninety-nine** або four dollars and ninety-nine cents.",
      ),
    ],
    goals: [
      "називати числа, час і ціни;",
      "домовлятися про час: **at ten**, **on Monday**, **in May**;",
      "запитати **What time is the call?**",
    ],
    dialogue: {
      title: "What time?",
      setting:
        "Олена домовляється з Марком про дзвінок. Один прийменник часу вона бере з української.",
      lines: [
        say("Mark", "Can we talk tomorrow?", "Можемо поговорити завтра?"),
        say("Olena", "Sure. What time?", "Звісно. О котрій?"),
        say("Mark", "At ten thirty. Is that OK?", "О десятій тридцять. Нормально?"),
        say("Olena", "Yes. And the demo is in Friday?", "Так. А демо в п'ятницю?"),
        say("Mark", "Yes, on Friday at three.", "Так, у п'ятницю о третій."),
      ],
      snag: "Олена сказала ~~in Friday~~ — бо українською «в п'ятницю». З днями англійською — **on**: **on Friday**, on Monday. **In** — для місяців і років, **at** — для точного часу.",
    },
    rule: "**at** + точний час (at 10:30), **on** + день чи дата (on Friday), **in** + місяць, рік, частина дня (in May, in the morning).",
    trap: "Українське «в / у» перекладається трьома словами. «У п'ятницю» — **on** Friday, «у травні» — **in** May, «о десятій» — **at** ten.",
    summary: {
      points: [
        "at ten, at noon, **at night**, at the weekend (брит.).",
        "on Monday, on May 5th, on my birthday.",
        "in May, in 2026, in the morning / afternoon / evening.",
        "Час: ten thirty або half past ten; 9:05 — nine oh five.",
      ],
      bridge: "Далі — що де розташовано: **There is a bug on the page.**",
    },
    selfCheck: [
      {
        q: "Прийменник: ___ Monday, ___ June, ___ 9 a.m.",
        a: "**on** Monday, **in** June, **at** 9 a.m.",
      },
      { q: "Як запитати, о котрій дзвінок?", a: "**What time is the call?**" },
      {
        q: "Як сказати 7:15 двома способами?",
        a: "**seven fifteen** або **a quarter past seven**.",
      },
      { q: "In the night чи at night?", a: "**at night** (але in the morning / evening)." },
    ],
    drills: drills(
      "a0-05",
      "at — точний час, on — день, in — місяць, рік, частина дня.",
      ["Дзвінок о десятій.", "The call is at ten", "The call is at 10"],
      ["Демо в п'ятницю.", "The demo is on Friday"],
      ["Реліз у травні.", "The release is in May"],
      ["Зустріч уранці.", "The meeting is in the morning"],
      ["О котрій зустріч?", "What time is the meeting"],
      [
        "Зараз пів на восьму.",
        "It's half past seven",
        "It's seven thirty",
        "It is half past seven",
      ],
      [
        "За чверть восьма (7:45).",
        "It's a quarter to eight",
        "It's seven forty-five",
        "It is a quarter to eight",
      ],
      [
        "Десять хвилин на восьму (7:10).",
        "It's ten past seven",
        "It's ten after seven",
        "It's seven ten",
      ],
      [
        "Це коштує п'ять доларів.",
        "It costs five dollars",
        "It's five dollars",
        "It is five dollars",
      ],
    ),
  },
  "a0-06": {
    goals: [
      "сказати, що десь щось є: **There is a bug on the page.**",
      "вживати прийменники місця: in, on, under, next to, between;",
      "запитати **Is there a…? / Are there any…?**",
    ],
    dialogue: {
      title: "Something is wrong",
      setting:
        "Олена показує Марку проблему на сторінці. Перше речення вона будує, як українською: «На сторінці є баг».",
      lines: [
        say("Olena", "Mark, on the page is a bug.", "Марку, на сторінці баг."),
        say("Mark", "There's a bug on the page? Where?", "На сторінці баг? Де?"),
        say(
          "Olena",
          "There's a button under the form. It doesn't work.",
          "Під формою є кнопка. Вона не працює.",
        ),
        say("Mark", "Are there any errors in the console?", "У консолі є помилки?"),
        say("Olena", "Yes, there are two errors.", "Так, дві помилки."),
      ],
      snag: "Олена почала з місця: ~~on the page is a bug~~, як «на сторінці є баг». Англійською про те, що десь щось **є**, кажемо **There is / There are** спочатку, а місце — в кінці: **There's a bug on the page.**",
    },
    rule: "Щоб сказати, що десь щось є: **There is** + однина, **There are** + множина, а місце — **в кінці** речення.",
    trap: "Українська починає з місця: «На столі ноутбук». Англійська — з there is: ~~On the table is a laptop~~ → **There is a laptop on the table.**",
    summary: {
      points: [
        "There is (there's) a bug. There are two bugs.",
        "Запитання: **Is there** a…? **Are there any**…?",
        "Заперечення: There **isn't** a… / There **aren't any**…",
        "in the box, on the table, under the form, next to the door, between A and B.",
      ],
      bridge: "Далі — якими бувають речі: прикметники й **very / really / quite**.",
    },
    selfCheck: [
      { q: "Як сказати «У консолі дві помилки»?", a: "**There are two errors in the console.**" },
      { q: "Як запитати «Тут є Wi-Fi?»", a: "**Is there Wi-Fi here?**" },
      { q: "Is чи are: There ___ some users online.", a: "**are** — users у множині." },
      {
        q: "Де стоїть місце в реченні з there is?",
        a: "У кінці: There's a printer **next to the door**.",
      },
    ],
    drills: drills(
      "a0-06",
      "There is / There are + що + де.",
      ["На сторінці є баг.", "There is a bug on the page", "There's a bug on the page"],
      ["У консолі дві помилки.", "There are two errors in the console"],
      ["Тут є кавоварка?", "Is there a coffee machine here"],
      [
        "Під формою є кнопка.",
        "There is a button under the form",
        "There's a button under the form",
      ],
      [
        "У кімнаті немає вікон.",
        "There are no windows in the room",
        "There aren't any windows in the room",
      ],
    ),
  },
  "a0-07": {
    goals: [
      "описати річ прикметником: **a fast laptop**, **The app is slow.**;",
      "підсилити чи пом'якшити: **very, really, quite**;",
      "не додавати -s до прикметника в множині.",
    ],
    dialogue: {
      title: "The new laptop",
      setting:
        "Олена ділиться враженнями від нового ноутбука. Одну фразу вона будує з українським порядком слів.",
      lines: [
        say("Mark", "How is the new laptop?", "Як новий ноутбук?"),
        say("Olena", "It's great! It's a laptop very fast.", "Чудовий! Дуже швидкий ноутбук."),
        say(
          "Mark",
          "A very fast laptop? Nice. And the screen?",
          "Дуже швидкий ноутбук? Клас. А екран?",
        ),
        say("Olena", "The screen is big and quite bright.", "Екран великий і досить яскравий."),
        say("Mark", "Good. My laptop is really old.", "Добре. Мій ноутбук справді старий."),
      ],
      snag: "Олена поставила прикметник після іменника: ~~a laptop very fast~~. В англійській прикметник стоїть **перед** іменником: **a very fast laptop**. Або після to be: **The laptop is very fast.**",
    },
    rule: "Прикметник стоїть **перед іменником** (a fast laptop) або **після to be** (It's fast) і ніколи не змінюється: fast laptops, не ~~fasts~~.",
    trap: "Українські прикметники змінюються за родом і числом («швидкий / швидка / швидкі»), англійські — ніколи: a fast laptop, fast laptops.",
    summary: {
      points: [
        "a + прикметник + іменник: a big project, an old server.",
        "to be + прикметник: The app is slow.",
        "very / really — сильно, quite — досить; стоять перед прикметником.",
        "Прикметник без -s у множині: new users.",
      ],
      bridge:
        "Далі — дати й порядкові числівники: **On the fifth of May**, і запитання **Whose…?**",
    },
    selfCheck: [
      { q: "Перестав: a laptop new.", a: "**a new laptop**" },
      { q: "Як сказати «Ці задачі дуже легкі»?", a: "**These tasks are very easy.**" },
      { q: "Що сильніше: quite fast чи really fast?", a: "**really fast**; quite — «досить»." },
      {
        q: "Чи можна сказати olds servers?",
        a: "Ні: прикметник не має множини — **old servers**.",
      },
    ],
    drills: drills(
      "a0-07",
      "Прикметник — перед іменником або після to be, без -s.",
      ["Це швидкий ноутбук.", "This is a fast laptop", "It is a fast laptop", "It's a fast laptop"],
      ["Застосунок дуже повільний.", "The app is very slow"],
      ["У нас нові користувачі.", "We have new users"],
      ["Проєкт досить великий.", "The project is quite big"],
      [
        "Це справді хороша ідея.",
        "This is a really good idea",
        "It is a really good idea",
        "It's a really good idea",
      ],
    ),
  },
  "a0-08": {
    goals: [
      "називати дати: **on the fifth of May**, **May 5th**;",
      "вживати порядкові числівники: first, second, third, twentieth;",
      "запитати й сказати, чия річ: **Whose laptop is this? — It's mine.**",
    ],
    dialogue: {
      title: "When is the release?",
      setting:
        "Олена уточнює дату релізу. Одну дату вона називає звичайним числом, а не порядковим.",
      lines: [
        say("Olena", "When is the release?", "Коли реліз?"),
        say("Mark", "On the third of June.", "Третього червня."),
        say("Olena", "And the demo is on June two?", "А демо другого червня?"),
        say(
          "Mark",
          "On June second, yes. The day before.",
          "Другого червня, так. За день до того.",
        ),
        say("Olena", "Whose laptop is this, by the way?", "До речі, чий це ноутбук?"),
        say("Mark", "It's Tom's. Mine is on the desk.", "Тома. Мій — на столі."),
      ],
      snag: "Олена сказала ~~June two~~. Дати англійською називають **порядковими** числівниками: **June second**, the third of June. Пишуть June 2 або 2nd June, але кажуть «second».",
    },
    rule: "Дати — **порядкові** числівники: the first, the second, the third, the fourth… Кажемо **on the fifth of May** або **May fifth**.",
    trap: "Українською «другого червня» — теж порядковий, але в англійській легко сказати просто число: ~~June two~~. Правильно **June second**.",
    variant:
      "Американці пишуть місяць першим: **5/3/2026** — це 3 травня. Британці — день першим: 5 березня. Щоб не плутати, у листах пиши місяць словом: May 3, 2026.",
    summary: {
      points: [
        "first, second, third, fourth, fifth… twentieth, twenty-first.",
        "on + дата: on May 5th / on the fifth of May.",
        "in + місяць без дати: in May.",
        "Whose…? — чий? Відповідь: It's mine / yours / Tom's.",
      ],
      bridge:
        "Це останній урок A0. Наступний крок — тест рівня A0, а потім Present Simple: **I work from home.**",
    },
    selfCheck: [
      { q: "Як сказати дату 1 березня?", a: "**the first of March** / **March first**." },
      { q: "Порядковий від 3 і від 22?", a: "**third**, **twenty-second**." },
      { q: "Як запитати, чий телефон?", a: "**Whose phone is this?**" },
      { q: "Що означає 4/5/2026 в американському листі?", a: "**April 5, 2026** — спершу місяць." },
    ],
    drills: drills(
      "a0-08",
      "Дати — порядкові числівники, перед датою on; Whose — чий.",
      [
        "Реліз третього червня.",
        "The release is on the third of June",
        "The release is on June third",
        "The release is on June 3rd",
      ],
      ["Це мій перший день.", "This is my first day", "It is my first day", "It's my first day"],
      ["Чий це ноутбук?", "Whose laptop is this", "Whose laptop is it"],
      ["Мій день народження в травні.", "My birthday is in May"],
      ["Це ноутбук Тома.", "This is Tom's laptop", "It is Tom's laptop", "It's Tom's laptop"],
    ),
  },
};
