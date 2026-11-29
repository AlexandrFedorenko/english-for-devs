import type { Lesson } from "../../types";
import {
  bc,
  build,
  cardsFor,
  choice,
  ex,
  falseFriends,
  gap,
  h,
  m,
  p,
  q,
  rule,
  table,
  tip,
  translate,
  trap,
  tutorPrompt,
  variant,
  write,
} from "../kit";

const say = (speaker: string, en: string, uk: string) => ({ speaker, en, uk });

/* --------------------------------- c2-01 ------------------------------- */

const k01 = cardsFor("c2-01");

const c2_01: Lesson = {
  id: "c2-01",
  level: "c2",
  title: "Same news, three tones",
  goal: "Можу передати той самий зміст різним читачам — команді, клієнтові, керівництву — точно влучаючи в тон і рівень деталей.",
  goals: [
    "змінювати регістр без втрати змісту: чат, лист клієнтові, звіт для ради;",
    "керувати прямотою: від **We broke it** до **An issue affected the service**;",
    "добирати рівень деталей під читача;",
    "відчувати відтінки тону: теплий, нейтральний, стриманий, офіційний.",
  ],
  minutes: 35,
  grammar: "Перефразування найвищого рівня: регістр, тон, ступінь прямоти",
  vocabulary: "Повідомлення для команди, клієнта й керівництва",
  dialogue: {
    title: "Three versions",
    setting:
      "Реліз переноситься. Олена написала одне повідомлення й хоче надіслати його всім. Марк пропонує інакше.",
    lines: [
      say(
        "Olena",
        'I\'ll just post this everywhere: "Release slips two weeks, the payment API is a mess."',
        "Просто опублікую всюди: «Реліз зсувається на два тижні, API оплати — суцільний безлад».",
      ),
      say(
        "Mark",
        'Fine for the team channel. For the client — maybe not "a mess".',
        "Для командного каналу нормально. Для клієнта — мабуть, не «безлад».",
      ),
      say(
        "Olena",
        '"Due to an integration issue with the payment provider, the release has been rescheduled to May 20."',
        "«Через проблему інтеграції з платіжним провайдером реліз перенесено на 20 травня».",
      ),
      say(
        "Mark",
        "Good. And for the board: one line on impact and one on the plan.",
        "Добре. А для ради: один рядок про вплив і один про план.",
      ),
      say(
        "Olena",
        '"A two-week delay; no revenue impact expected; mitigation in place."',
        "«Затримка на два тижні; впливу на дохід не очікується; заходи вжито».",
      ),
    ],
    snag: "Перше повідомлення Олени ~~Release slips two weeks, the payment API is a mess~~ правильне граматично й добре для команди, але для клієнта звучить непрофесійно й перекладає провину, а для ради — забагато деталей і замало суті. На C2 той самий факт має **кілька точних версій** під різних читачів.",
  },
  theory: [
    h("Один факт — три регістри"),
    table(
      ["Читач", "Тон і деталі", "Приклад"],
      [
        [
          "Команда (чат)",
          "прямо, коротко, технічно, можна розмовно",
          "Release slips two weeks — the payment API keeps timing out. Fix in progress.",
        ],
        [
          "Клієнт (лист)",
          "ввічливо, нейтрально, без внутрішніх деталей, з планом",
          "Due to an integration issue with our payment provider, the release has been rescheduled to May 20. We will keep you updated weekly.",
        ],
        [
          "Керівництво (звіт)",
          "стисло, вплив і рішення, цифри",
          "Two-week delay; no revenue impact expected; mitigation and new date confirmed.",
        ],
      ],
    ),
    h("Шкала прямоти"),
    ex(
      ["We broke the checkout.", "максимально прямо, бере відповідальність"],
      ["A change we made caused checkout errors.", "прямо, але менш емоційно"],
      ["An issue affected checkout for some users.", "нейтрально, без суб'єкта"],
      [
        "Some users may have experienced intermittent checkout difficulties.",
        "дуже обережно — ризикує звучати як ухиляння",
      ],
    ),
    tip(
      "Безособовий пасив (An issue affected…) пом'якшує, але надмірна обережність звучить як ухиляння від відповідальності. Для клієнта після інциденту добре працює поєднання: **нейтральний опис + ясне «ми» в діях**: An issue affected checkout. **We** fixed it within 20 minutes and **we** are adding safeguards.",
    ),
    h("Лексика тону"),
    table(
      ["Нейтрально", "Тепліше", "Стриманіше / офіційніше"],
      [
        ["We will update you.", "We'll keep you posted.", "Further updates will be provided."],
        [
          "Thank you for waiting.",
          "Thanks so much for your patience!",
          "We appreciate your patience.",
        ],
        ["There is a problem.", "We've hit a snag.", "An issue has been identified."],
        [
          "We are sorry.",
          "We're really sorry about this.",
          "We sincerely apologise for the inconvenience.",
        ],
      ],
    ),
    trap(
      "Українське «вибачте за незручності» англійською легко стає кліше **We apologise for any inconvenience**, яке звучить формально й порожньо. На C2 краще конкретно: **We're sorry that you couldn't complete payments this morning.**",
    ),
    variant(
      "Американський діловий тон зазвичай тепліший і прямолінійніший (Thanks so much! Great news!), британський — стриманіший і з більшою кількістю пом'якшень (I wonder if you might…, slightly).",
    ),
    rule(
      "Той самий зміст — **різний тон, довжина й деталі**: команді — прямо й технічно, клієнтові — ввічливо, без внутрішньої кухні, з планом, керівництву — вплив і рішення одним-двома рядками.",
    ),
  ],
  exercises: [
    choice(
      "c2-01-e1",
      "Найкраща версія для клієнта:",
      [
        "The payment API is a total mess, sorry.",
        "Due to an integration issue with our payment provider, the release has been rescheduled to May 20.",
        "Release slips, more later.",
      ],
      1,
      "Нейтрально, без внутрішніх деталей, з новою датою.",
    ),
    choice(
      "c2-01-e2",
      "Найкраща версія для ради директорів:",
      [
        "The devs had a hard week with timeouts in the payment flow and…",
        "Two-week delay; no revenue impact expected; mitigation in place.",
        "Sorry, we failed again.",
      ],
      1,
      "Вплив і рішення, стисло.",
    ),
    choice(
      "c2-01-e3",
      "Яка фраза звучить як ухиляння від відповідальності?",
      [
        "We made a mistake and fixed it.",
        "Some users may have experienced intermittent difficulties.",
        "Our change caused errors for 20 minutes.",
      ],
      1,
      "Надмірна обережність без суб'єкта.",
    ),
    gap(
      "c2-01-e4",
      "We'll keep you ___. (у курсі — тепло)",
      ["posted", "updated"],
      "keep you posted — тепла розмовно-ділова фраза.",
      [m("Стала фраза: keep you posted.", "informed of", "know")],
    ),
    gap(
      "c2-01-e5",
      "We sincerely ___ for the disruption. (просимо вибачення — офіційно)",
      ["apologise", "apologize"],
      "We sincerely apologise — офіційне вибачення.",
      [m("Офіційно — apologise.", "sorry", "regret")],
    ),
    gap(
      "c2-01-e6",
      "We've hit a ___, but we're on it. (натрапили на проблему — розмовно)",
      ["snag"],
      "hit a snag — натрапити на заминку.",
      [m("Ідіома: hit a snag.", "problem", "wall")],
    ),
    translate(
      "c2-01-e7",
      "Ми цінуємо ваше терпіння.",
      ["We appreciate your patience", "We really appreciate your patience"],
      "We appreciate your patience — стримано-ввічливо.",
    ),
    translate(
      "c2-01-e8",
      "Реліз перенесено на 20 травня.",
      [
        "The release has been rescheduled to May 20",
        "The release has been moved to May 20",
        "The release has been rescheduled for May 20",
      ],
      "rescheduled to / for — перенесено на.",
    ),
    build(
      "c2-01-e9",
      "Ми усунули проблему за 20 хвилин і додаємо захисні заходи.",
      "We fixed it within 20 minutes and we are adding safeguards",
      ["during", "protections"],
      "Нейтральний опис + ясне «ми» в діях.",
    ),
    write(
      "c2-01-e10",
      "Факт: уночі 40 хвилин не працював вхід через протерміновий сертифікат. Напиши три версії: (1) у командний чат, (2) клієнтам, (3) один рядок для керівництва.",
      60,
      "(1) Team: Login was down for 40 min last night — expired TLS cert on the auth service. Renewed, and I've added an expiry alert.\n(2) Customers: Last night, between 01:10 and 01:50 UTC, some of you were unable to log in. The cause was an expired security certificate, which we have now renewed. We have also added monitoring so this cannot happen again. We're sorry for the disruption.\n(3) Leadership: 40-minute login outage overnight (expired certificate); resolved, low user impact, prevention in place.",
      "Порівняй: довжина, технічні деталі, тон вибачення й наявність наступних кроків у кожній версії.",
    ),
  ],
  cards: [
    k01(
      "register",
      "register",
      "регістр (стиль мовлення)",
      "Adjust your register to the audience.",
      "Підлаштовуй регістр під аудиторію.",
      undefined,
      "ˈredʒɪstər",
    ),
    k01(
      "keep-posted",
      "keep you posted",
      "тримати в курсі",
      "We'll keep you posted on progress.",
      "Ми триматимемо вас у курсі прогресу.",
    ),
    k01(
      "hit-a-snag",
      "hit a snag",
      "натрапити на заминку",
      "We've hit a snag with the migration.",
      "Ми натрапили на заминку з міграцією.",
    ),
    k01(
      "downplay",
      "downplay",
      "применшувати",
      "Don't downplay the impact in the client email.",
      "Не применшуй вплив у листі клієнтові.",
      undefined,
      "ˌdaʊnˈpleɪ",
    ),
    k01(
      "impact",
      "impact",
      "вплив",
      "There was no impact on revenue.",
      "Впливу на дохід не було.",
      undefined,
      "ˈɪmpækt",
    ),
    k01(
      "mitigation",
      "mitigation",
      "пом'якшення наслідків, заходи",
      "The mitigation is already in place.",
      "Заходи з пом'якшення вже вжито.",
      undefined,
      "ˌmɪtɪˈɡeɪʃən",
    ),
    k01(
      "safeguard",
      "safeguard",
      "захисний захід",
      "We are adding safeguards to prevent this.",
      "Ми додаємо захисні заходи, щоб цьому запобігти.",
      undefined,
      "ˈseɪfɡɑːrd",
    ),
    k01(
      "tone-down",
      "tone down",
      "пом'якшити (тон)",
      "Could you tone down the email a little?",
      "Можеш трохи пом'якшити тон листа?",
    ),
  ],
  reading: {
    title: "Incident communication guide",
    text: 'When something goes wrong, the facts are the same for everyone, but the message is not. Engineers need the cause and the fix. Customers need to know whether they were affected, whether it is resolved and what we are doing to prevent it. Leadership needs impact and confidence, ideally in a single sentence.\n\nA common mistake is to send the engineering version to customers. Internal details such as service names or blame ("the vendor\'s API is garbage") confuse readers and undermine trust. The opposite mistake is just as damaging: a customer message so cautious that it says nothing ("some users may have experienced issues").\n\nThe best customer messages are specific about impact, honest about the cause in plain language and clear about next steps. They apologise once, sincerely, and then focus on what has changed.',
    translation:
      "Коли щось іде не так, факти однакові для всіх, а повідомлення — ні. Інженерам потрібні причина й виправлення. Клієнтам треба знати, чи їх зачепило, чи все вирішено і що ми робимо, щоб запобігти повторенню. Керівництву потрібні вплив і впевненість, в ідеалі — одним реченням.\n\nПоширена помилка — надсилати клієнтам інженерну версію. Внутрішні деталі, як-от назви сервісів чи звинувачення («API постачальника — сміття»), заплутують читачів і підривають довіру. Протилежна помилка так само шкідлива: повідомлення для клієнтів настільки обережне, що нічого не каже («деякі користувачі могли зіткнутися з проблемами»).\n\nНайкращі повідомлення клієнтам конкретні щодо впливу, чесні щодо причини простими словами й ясні щодо наступних кроків. Вони вибачаються один раз, щиро, а потім зосереджуються на тому, що змінилося.",
    glossary: [
      { en: "undermine trust", uk: "підривати довіру" },
      { en: "damaging", uk: "шкідливий" },
      { en: "sincerely", uk: "щиро" },
    ],
    extra: {
      title: "Three openings",
      text: 'A) "Hey folks — quick heads-up: we\'re pushing the launch back a bit."\nB) "Dear customers, we would like to inform you that the launch date has been changed."\nC) "Launch delayed two weeks; cause identified; no change to annual targets."',
      task: "Визнач, для якого читача кожен варіант, і перепиши B так, щоб він був теплішим, але все ще професійним.",
    },
    questions: [
      q(
        "c2-01-r1",
        "What do customers need, according to the guide?",
        [
          "Service names and the root cause in detail",
          "Whether they were affected, whether it's resolved and prevention",
          "Only an apology",
        ],
        1,
        "Customers need to know whether they were affected, whether it is resolved and what we are doing to prevent it.",
      ),
      q(
        "c2-01-r2",
        "What is the 'opposite mistake'?",
        [
          "Too many technical details",
          "A message so cautious it says nothing",
          "Apologising too much",
        ],
        1,
        "…a customer message so cautious that it says nothing.",
      ),
    ],
  },
  speaking: {
    topic: "Одна новина — три розмови",
    prompt: tutorPrompt({
      level: "c2",
      topic:
        "delivering the same piece of bad news to three audiences: my team, a client and a senior executive",
      focus:
        "register and tone control, degrees of directness, level of detail, sincere but non-clichéd apology",
      steps: [
        "Give me a piece of bad news from a software project (a delay, an outage, a cost overrun).",
        "First, play a teammate and ask me to explain it casually and technically.",
        "Then play an annoyed client; I must explain it politely, without internal details, and with a plan.",
        "Finally, play a CEO with one minute; I must give impact, decision and confidence in two or three sentences. Afterwards, compare my three versions and point out where the tone slipped.",
      ],
      watch:
        "clichés (we apologise for any inconvenience), blaming vendors in front of clients, excessive hedging that sounds evasive, too much detail for the executive",
      start:
        "Here's the situation: the mobile release is three weeks late because a key library was deprecated. I'm your teammate — what happened?",
    }),
    phrases: [
      { en: "Quick heads-up: …", uk: "Коротко попереджаю: …" },
      { en: "We've hit a snag with…", uk: "Ми натрапили на заминку з…" },
      { en: "Due to…, the release has been rescheduled to…", uk: "Через… реліз перенесено на…" },
      {
        en: "In short: two-week delay, no revenue impact, plan in place.",
        uk: "Коротко: затримка на два тижні, впливу на дохід немає, план є.",
      },
      {
        en: "We're sorry that…, and here's what we're changing.",
        uk: "Нам шкода, що…, і ось що ми змінюємо.",
      },
    ],
  },
  listening: [
    {
      title: "How to speak so that people want to listen",
      url: "https://www.ted.com/talks/julian_treasure_how_to_speak_so_that_people_want_to_listen",
      source: "TED · Julian Treasure",
      note: "Про тон, темп і регістр голосу. Відзнач, як спікер змінює тон для різних ефектів.",
    },
    bc(
      "grammar/c1/emphasis-cleft-sentences-inversion-auxiliaries",
      "Emphasis",
      "граматика C1",
      "Емфаза як інструмент тону: що підкреслити для кожного читача.",
    ),
  ],
  summary: {
    points: [
      "Команді — прямо й технічно; клієнтові — ввічливо, без внутрішньої кухні, з планом; керівництву — вплив і рішення.",
      "Шкала прямоти: від We broke it до An issue affected — не перегинай з обережністю.",
      "Лексика тону: keep you posted / further updates will be provided.",
      "Вибачення — одне, конкретне, без кліше.",
    ],
    bridge: "Далі — відтінки значень: **big, large чи great?**",
  },
  selfCheck: [
    {
      q: "Чим лист клієнтові відрізняється від повідомлення в командний чат?",
      a: "Тон ввічливіший, без внутрішніх деталей і звинувачень, обов'язково з планом.",
    },
    {
      q: "Чому «Some users may have experienced issues» — погано?",
      a: "Надто обережно: звучить як ухиляння й нічого не каже.",
    },
    { q: "Що потрібно керівництву?", a: "Вплив, рішення й впевненість — одним-двома рядками." },
    {
      q: "Запропонуй неконвенційне вибачення замість кліше.",
      a: "Наприклад: **We're sorry that you couldn't complete payments this morning.**",
    },
  ],
};

/* --------------------------------- c2-02 ------------------------------- */

const k02 = cardsFor("c2-02");

const c2_02: Lesson = {
  id: "c2-02",
  level: "c2",
  title: "Big, large or great?",
  goal: "Обираю точне слово серед синонімів, враховуючи колокації, конотацію й регістр.",
  goals: [
    "розрізняти близькі синоніми: big / large / great, say / tell / state, error / mistake / fault;",
    "перевіряти колокації: **make a mistake**, **a heavy load**, **a strong argument**;",
    "відчувати конотацію: **slim** vs **skinny**, **frugal** vs **stingy**;",
    "користуватися словником колокацій і корпусом.",
  ],
  minutes: 35,
  grammar: "Відтінки значень: синоніми, колокації, конотація",
  vocabulary: "Точний вибір слова",
  dialogue: {
    title: "A big success",
    setting:
      "Олена вичитує лист-подяку команді. Одне слово звучить неприродно, хоча граматично правильне.",
    lines: [
      say(
        "Olena",
        '"Thanks to everyone — the launch was a large success."',
        "«Дякую всім — запуск був великим успіхом».",
      ),
      say(
        "Mark",
        'We\'d say "a great success" or "a huge success". "Large" is for size.',
        "Ми б сказали «a great success» або «a huge success». «Large» — про розмір.",
      ),
      say(
        "Olena",
        "So a large database, but a great success?",
        "Тобто a large database, але a great success?",
      ),
      say(
        "Mark",
        'Exactly. And "heavy traffic", not "strong traffic".',
        "Саме так. І «heavy traffic», а не «strong traffic».",
      ),
      say(
        "Olena",
        "Collocations again. I'll check them in the dictionary.",
        "Знову колокації. Перевірю у словнику.",
      ),
    ],
    snag: "Олена написала ~~a large success~~. Large — про **фізичний розмір чи кількість** (a large database, a large number). Абстрактне «велике» — **great** (a great success, great importance) або **huge**. Такі пари слів, що «звучать разом», — це **колокації**.",
  },
  theory: [
    h("Синоніми не взаємозамінні"),
    table(
      ["Слова", "Різниця", "Приклади"],
      [
        [
          "big / large / great",
          "big — розмовне, загальне; large — розмір, кількість, формальніше; great — абстрактне, важливість",
          "a big problem, a large dataset, a great success",
        ],
        [
          "error / mistake / fault / bug",
          "error — технічне, формальне; mistake — людська помилка; fault — вина, несправність; bug — дефект у коді",
          "a 404 error, my mistake, a hardware fault, a UI bug",
        ],
        [
          "say / tell / state / claim",
          "say — нейтрально; tell + кому; state — офіційно; claim — без доказів",
          "the docs state that…, the vendor claims that…",
        ],
        [
          "problem / issue / challenge",
          "problem — нейтрально; issue — делікатніше, ділове; challenge — позитивна рамка",
          "a performance issue, a hiring challenge",
        ],
      ],
    ),
    h("Колокації"),
    table(
      ["Правильно", "Неприродно (кальки)"],
      [
        ["heavy traffic, heavy load", "~~strong traffic~~, ~~big load~~"],
        ["make a decision, take a break", "~~do a decision~~, ~~make a break~~"],
        [
          "a strong argument, a sharp increase",
          "~~a powerful argument~~ (можливо, але рідше), ~~a fast increase~~",
        ],
        ["raise a concern, meet a deadline", "~~lift a concern~~, ~~catch a deadline~~"],
        ["high quality, highly recommended", "~~big quality~~, ~~very recommended~~"],
      ],
    ),
    h("Конотація: те саме, але з оцінкою"),
    ex(
      ["slim (+) / thin (0) / skinny (−)", "стрункий / худий / кощавий"],
      ["frugal (+) / economical (0) / stingy (−)", "ощадливий / економний / скупий"],
      [
        "confident (+) / self-assured (0) / arrogant (−)",
        "упевнений / самовпевнений / зарозумілий",
      ],
      ["curious (+) / inquisitive (0) / nosy (−)", "допитливий / цікавий / пхає носа"],
    ),
    tip(
      "Коли сумніваєшся, перевір колокацію: Oxford Collocations Dictionary, ludwig.guru або просто пошук фрази в лапках — порівняй кількість результатів. Носіям «звучить» те, що часто трапляється разом.",
    ),
    falseFriends(
      ["actual", "фактичний, справжній", "актуальний"],
      ["eventually", "зрештою", "евентуально (можливо)"],
      ["sympathetic", "співчутливий", "симпатичний"],
    ),
    trap(
      "Найчастіша помилка на C2 — **кальки колокацій** з української: «сильний трафік» ≠ ~~strong traffic~~ (heavy traffic), «зробити рішення» ≠ ~~do a decision~~, «великий успіх» ≠ ~~large success~~. Граматика правильна, а носій одразу чує «неродне».",
    ),
    rule(
      "Обирай слово за **колокацією** (що з чим звучить), **конотацією** (позитив / негатив) і **регістром** (big — розмовне, large — нейтральне, substantial — формальне).",
    ),
  ],
  exercises: [
    choice(
      "c2-02-e1",
      "The launch was a ___ success.",
      ["large", "great", "tall"],
      1,
      "Абстрактне — great.",
    ),
    choice(
      "c2-02-e2",
      "We expect ___ traffic on Black Friday.",
      ["strong", "heavy", "big"],
      1,
      "Колокація: heavy traffic.",
    ),
    choice(
      "c2-02-e3",
      "Позитивна конотація для людини, яка економить гроші:",
      ["stingy", "frugal", "mean"],
      1,
      "frugal (+); stingy і mean (−).",
    ),
    choice(
      "c2-02-e4",
      "The documentation ___ that the limit is 100 requests per minute. (офіційно)",
      ["tells", "states", "speaks"],
      1,
      "state — офіційне «зазначає».",
    ),
    gap(
      "c2-02-e5",
      "Can we ___ the deadline? (вкластися)",
      ["meet"],
      "meet a deadline — вкластися в дедлайн.",
      [m("Колокація: meet a deadline.", "catch", "make", "keep")],
    ),
    gap(
      "c2-02-e6",
      "She ___ a concern about security. (підняла)",
      ["raised"],
      "raise a concern — висловити занепокоєння.",
      [m("Колокація: raise a concern.", "lifted", "rose", "made")],
    ),
    gap(
      "c2-02-e7",
      "This tool is ___ recommended. (дуже)",
      ["highly"],
      "highly recommended — колокація.",
      [m("Колокація: highly recommended.", "very", "strongly", "high")],
    ),
    gap(
      "c2-02-e8",
      "Is this the ___ version, or is there a newer one? (актуальна)",
      ["current", "latest"],
      "Актуальна — current / latest; actual — «фактична».",
      [m("Actual — хибний друг: «фактичний». Тут current / latest.", "actual")],
    ),
    translate(
      "c2-02-e9",
      "Це великий набір даних.",
      ["This is a large dataset", "It's a large dataset", "This is a large data set"],
      "Розмір — large.",
    ),
    translate(
      "c2-02-e10",
      "Зрештою ми знайшли причину.",
      [
        "Eventually we found the cause",
        "Eventually, we found the cause",
        "In the end we found the cause",
      ],
      "eventually — зрештою (не «можливо»).",
    ),
    write(
      "c2-02-e11",
      "Напиши 4–5 речень відгуку на роботу колеги, точно добираючи слова (колокації, позитивна конотація): вона організувала міграцію, вклалася в дедлайн, висловлювала ризики заздалегідь.",
      45,
      "Anna did an outstanding job on the migration. She met a tight deadline without cutting corners and raised potential risks early, which allowed us to plan around them. Her updates were concise and consistently well structured. She is also remarkably composed under pressure. I would highly recommend her for the tech lead role.",
      "Перевір колокації (meet a deadline, raise risks, highly recommend) і позитивну конотацію (composed, outstanding).",
    ),
  ],
  cards: [
    k02(
      "collocation",
      "collocation",
      "колокація, стале поєднання слів",
      '"Heavy traffic" is a common collocation.',
      "«Heavy traffic» — поширена колокація.",
      undefined,
      "ˌkɑːləˈkeɪʃən",
    ),
    k02(
      "connotation",
      "connotation",
      "конотація, відтінок оцінки",
      '"Stingy" has a negative connotation.',
      "«Stingy» має негативну конотацію.",
      undefined,
      "ˌkɑːnəˈteɪʃən",
    ),
    k02(
      "frugal",
      "frugal",
      "ощадливий",
      "The startup's frugal approach paid off.",
      "Ощадливий підхід стартапу себе виправдав.",
      undefined,
      "ˈfruːɡəl",
    ),
    k02(
      "heavy-traffic",
      "heavy traffic",
      "сильний трафік, велике навантаження",
      "The site slows down under heavy traffic.",
      "Сайт сповільнюється під великим навантаженням.",
    ),
    k02(
      "raise-a-concern",
      "raised a concern",
      "висловив(-ла) занепокоєння",
      "She raised a concern about privacy.",
      "Вона висловила занепокоєння щодо приватності.",
    ),
    k02(
      "nosy",
      "nosy",
      "надто цікавий, що пхає носа",
      "Curious is fine; nosy is not.",
      "Бути допитливим — нормально, пхати носа — ні.",
      "Негативна конотація; нейтрально — inquisitive.",
      "ˈnoʊzi",
    ),
    k02(
      "composed",
      "composed",
      "урівноважений, спокійний",
      "He stayed composed during the outage.",
      "Він зберігав спокій під час збою.",
      undefined,
      "kəmˈpoʊzd",
    ),
    k02(
      "outstanding",
      "outstanding",
      "видатний; невирішений",
      "She did an outstanding job.",
      "Вона чудово впоралася.",
      "Також «невирішений»: outstanding issues.",
      "aʊtˈstændɪŋ",
    ),
  ],
  reading: {
    title: "Why your English sounds 'foreign' even when it's correct",
    text: 'Many advanced learners write sentences that are grammatically flawless yet somehow sound foreign. The reason is rarely grammar. It is collocation: the invisible preferences of native speakers for which words go together.\n\nA native speaker says "heavy rain" but "strong wind", "make a mistake" but "do a favour", "a fast car" but "a quick shower". None of this follows a rule; it is simply what people say. Learners who translate word by word from their first language produce combinations that are understandable but unusual, and readers notice.\n\nThe good news is that collocations can be learned. Reading widely, noting phrases rather than single words, and checking unfamiliar combinations in a collocation dictionary will gradually make your writing sound less translated and more natural.',
    translation:
      "Багато просунутих учнів пишуть граматично бездоганні речення, які все ж звучать «не по-рідному». Причина рідко в граматиці. Вона в колокаціях — невидимих уподобаннях носіїв щодо того, які слова поєднуються.\n\nНосій каже «heavy rain», але «strong wind», «make a mistake», але «do a favour», «a fast car», але «a quick shower». Жодного правила тут немає — просто так кажуть. Учні, що перекладають слово в слово з рідної мови, створюють поєднання зрозумілі, але незвичні, і читачі це помічають.\n\nДобра новина: колокації можна вивчити. Читати багато, записувати фрази, а не окремі слова, і перевіряти незнайомі поєднання в словнику колокацій — і поступово твої тексти звучатимуть менш перекладено й природніше.",
    glossary: [
      { en: "flawless", uk: "бездоганний" },
      { en: "word by word", uk: "слово в слово" },
    ],
    extra: {
      title: "Spot the calques",
      text: "Yesterday we did a decision to make a pause in the project because of strong traffic problems. Our team lead told that the actual version has big quality issues and we must catch the deadline.",
      task: "Знайди всі кальки (6 штук) і заміни їх природними колокаціями.",
    },
    questions: [
      q(
        "c2-02-r1",
        "Why do advanced learners sound foreign, according to the text?",
        ["Grammar mistakes", "Unusual word combinations", "Pronunciation"],
        1,
        "The reason is rarely grammar. It is collocation.",
      ),
      q(
        "c2-02-r2",
        "What does the author recommend?",
        [
          "Memorising grammar rules",
          "Noting phrases and checking collocations",
          "Avoiding reading",
        ],
        1,
        "…noting phrases rather than single words, and checking… in a collocation dictionary.",
      ),
    ],
  },
  speaking: {
    topic: "Точні слова в розмові",
    prompt: tutorPrompt({
      level: "c2",
      topic: "talking about my work and colleagues with precise word choice",
      focus:
        "near-synonyms (big / large / great, error / mistake / fault, problem / issue / challenge), collocations (heavy traffic, meet a deadline, raise a concern), connotation (frugal vs stingy, confident vs arrogant)",
      steps: [
        "Ask me to describe a recent project, a colleague I admire and a problem my team faced.",
        "Whenever I use an unnatural collocation or a calque from Ukrainian, stop and offer the natural version.",
        "Twice, give me a neutral word and ask for a positive and a negative alternative (for example, thin → slim / skinny).",
        "At the end, list the five most useful collocations I used or learned.",
      ],
      watch:
        "calqued collocations (strong traffic, do a decision, catch a deadline), 'actual' meaning 'current', 'eventually' meaning 'possibly', wrong connotation",
      start: "Tell me about the most challenging project you've worked on. What made it hard?",
    }),
    phrases: [
      { en: "It was a great success.", uk: "Це був великий успіх." },
      { en: "We had to meet a tight deadline.", uk: "Нам треба було вкластися в стислий дедлайн." },
      { en: "She raised a concern about…", uk: "Вона висловила занепокоєння щодо…" },
      {
        en: "The site slows down under heavy load.",
        uk: "Під великим навантаженням сайт сповільнюється.",
      },
      {
        en: "I'd describe him as confident rather than arrogant.",
        uk: "Я б назвав його впевненим, а не зарозумілим.",
      },
    ],
  },
  listening: [
    {
      title: "Do schools kill creativity?",
      url: "https://www.ted.com/talks/sir_ken_robinson_do_schools_kill_creativity",
      source: "TED · Ken Robinson",
      note: "Багата, точна мова. Запиши 10 колокацій (прикметник + іменник, дієслово + іменник) і перевір їх у словнику.",
    },
    bc(
      "grammar/c1/unreal-time",
      "Unreal time",
      "граматика C1",
      "Тонкощі вибору форми — додаткова практика точності.",
    ),
  ],
  summary: {
    points: [
      "big — розмовне, large — розмір, great — абстрактне.",
      "Колокації: heavy traffic, make a decision, meet a deadline, raise a concern, highly recommended.",
      "Конотація: slim / thin / skinny; frugal / economical / stingy.",
      "Хибні друзі: actual ≠ актуальний, eventually ≠ евентуально.",
    ],
    bridge: "Далі — редагування: **коротше, ясніше, сильніше**.",
  },
  selfCheck: [
    { q: "Large чи great: a ___ success?", a: "**great**" },
    { q: "Виправ: We must catch the deadline.", a: "**We must meet the deadline.**" },
    { q: "Що означає actual?", a: "Фактичний, справжній (не «актуальний» — current)." },
    { q: "Позитивний і негативний синонім до thin?", a: "**slim** (+), **skinny** (−)." },
  ],
};

/* --------------------------------- c2-03 ------------------------------- */

const k03 = cardsFor("c2-03");

const c2_03: Lesson = {
  id: "c2-03",
  level: "c2",
  title: "Shorter, clearer, stronger",
  goal: "Можу відредагувати текст до ясної, стислої й сильної англійської: прибрати воду, оживити дієслова, вирівняти ритм.",
  goals: [
    "прибирати «воду»: **in order to → to**, **due to the fact that → because**;",
    "замінювати слабкі конструкції сильними дієсловами;",
    "вживати активний стан там, де виконавець важливий;",
    "керувати ритмом: чергувати короткі й довгі речення.",
  ],
  minutes: 35,
  grammar: "Стиль: plain English, ритм речення, прибирання зайвого",
  vocabulary: "Редагування документації",
  dialogue: {
    title: "Editing the README",
    setting: "Олена редагує README. Марк пропонує скоротити перше речення.",
    lines: [
      say(
        "Olena",
        '"In order to be able to make use of this library, it is necessary that you install Node."',
        "«Для того, щоб мати змогу скористатися цією бібліотекою, необхідно, щоб ви встановили Node».",
      ),
      say("Mark", "Nineteen words. Try it in seven.", "Дев'ятнадцять слів. Спробуй за сім."),
      say(
        "Olena",
        '"To use this library, install Node."',
        "«Щоб користуватися бібліотекою, встановіть Node».",
      ),
      say(
        "Mark",
        "Six. Perfect. Every word does work now.",
        "Шість. Ідеально. Тепер кожне слово працює.",
      ),
      say("Olena", "It feels almost rude.", "Звучить майже грубо."),
      say(
        "Mark",
        "In English documentation, it feels respectful — of the reader's time.",
        "В англійській документації це звучить шанобливо — до часу читача.",
      ),
    ],
    snag: "Речення Олени ~~In order to be able to make use of this library, it is necessary that you install Node~~ граматично правильне, але переповнене «водою»: in order to, be able to, make use of, it is necessary that. Plain English: **To use this library, install Node.** В англомовній культурі стислість — ознака поваги до читача.",
  },
  theory: [
    h("Прибираємо воду"),
    table(
      ["Багатослівно", "Стисло"],
      [
        ["in order to", "to"],
        ["due to the fact that", "because"],
        ["at this point in time", "now"],
        ["make use of / utilise", "use"],
        ["it is necessary that you…", "you must… / наказовий"],
        ["in the event that", "if"],
        ["has the ability to", "can"],
        ["a large number of", "many"],
      ],
    ),
    h("Сильні дієслова замість слабких конструкцій"),
    ex(
      ["~~We made a decision to~~ → We **decided** to…", "дієслово замість номіналізації"],
      ["~~There are many users who complain~~ → Many users **complain**.", "без there are … who"],
      [
        "~~The cache is responsible for the speeding up of~~ → The cache **speeds up**…",
        "пряме дієслово",
      ],
      ["~~It was decided by the team~~ → The team **decided**.", "активний стан"],
    ),
    h("Ритм"),
    p(
      "Текст із самих довгих речень утомлює, із самих коротких — смикає. Чергуй: довге речення пояснює, коротке підкреслює. **We rewrote the import pipeline, moved the heavy processing to a background queue and added caching for repeated files. It worked.**",
    ),
    tip(
      "Тест редактора: прочитай уголос. Де збилося дихання — розбий речення. Де повторюється слово — заміни чи прибери. Де є «very», «really», «quite» — спробуй сильніше слово: very big → **huge**, very important → **crucial**.",
    ),
    trap(
      "Українська ділова традиція цінує повноту й формальність («здійснити перевірку», «з метою забезпечення»). Перенесена в англійську, вона дає канцелярит, який носії сприймають як незграбний і навіть підозріло ухильний. Plain English — стандарт для документації, держслужб і великих компаній.",
    ),
    rule(
      "Редагуй так: **прибери воду** → **оживи дієслова** → **активний стан, де виконавець важливий** → **чергуй довгі й короткі речення** → прочитай уголос.",
    ),
  ],
  exercises: [
    choice(
      "c2-03-e1",
      "Найстисліша версія «in order to be able to deploy»:",
      ["so as to have the ability to deploy", "to deploy", "in order to deploy"],
      1,
      "to deploy — усе зайве прибрано.",
    ),
    choice(
      "c2-03-e2",
      "Сильніше: «We made a decision to migrate.»",
      [
        "We took the decision of migrating.",
        "We decided to migrate.",
        "A decision to migrate was made by us.",
      ],
      1,
      "Дієслово замість номіналізації.",
    ),
    choice(
      "c2-03-e3",
      "Активний стан, коли виконавець важливий:",
      [
        "The bug was introduced by the last deploy.",
        "The last deploy introduced the bug.",
        "There was a bug introduced.",
      ],
      1,
      "Підмет — виконавець.",
    ),
    gap(
      "c2-03-e4",
      "Due to the fact that → because. Перепиши: «We postponed it ___ it failed.»",
      ["because"],
      "due to the fact that → because.",
      [m("Стисло — because.", "due to the fact that", "owing to the fact that")],
    ),
    gap(
      "c2-03-e5",
      "Very important → ___ (одне сильне слово)",
      ["crucial", "essential", "vital"],
      "very important → crucial / essential / vital.",
      [m("Одне сильне слово замість very important.", "very important", "really important")],
    ),
    gap("c2-03-e6", "Make use of → ___", ["use"], "make use of → use.", [
      m("Стисло — use.", "utilise", "utilize", "make use of"),
    ]),
    gap(
      "c2-03-e7",
      "In the event that the build fails → ___ the build fails",
      ["If"],
      "in the event that → if.",
      [m("Стисло — if.", "When", "In case")],
    ),
    translate(
      "c2-03-e8",
      "Щоб користуватися бібліотекою, встановіть Node.",
      [
        "To use this library, install Node",
        "To use the library, install Node",
        "To use this library install Node",
      ],
      "Plain English: to + наказовий спосіб.",
    ),
    translate(
      "c2-03-e9",
      "Багато користувачів скаржаться на швидкість.",
      ["Many users complain about speed", "Many users complain about the speed"],
      "Без there are … who.",
    ),
    build(
      "c2-03-e10",
      "Кеш пришвидшує сторінку.",
      "The cache speeds up the page",
      ["responsible", "speeding"],
      "Пряме дієслово.",
    ),
    write(
      "c2-03-e11",
      "Відредагуй абзац, скоротивши його щонайменше на третину: «In order to ensure that the process of deployment is carried out in a successful manner, it is necessary that all of the members of the team make sure that they have run all of the tests at this point in time before the code is merged by them into the main branch.»",
      15,
      "To deploy safely, every team member must run all tests before merging into main.",
      "Порахуй слова до й після. Перевір: немає in order to, it is necessary that, at this point in time, пасиву без причини.",
    ),
  ],
  cards: [
    k03(
      "plain-english",
      "plain English",
      "проста, зрозуміла англійська",
      "Write the docs in plain English.",
      "Пиши документацію простою англійською.",
    ),
    k03(
      "wordiness",
      "wordiness",
      "багатослівність",
      "Cut the wordiness from your intro.",
      "Прибери багатослівність зі вступу.",
      undefined,
      "ˈwɜːrdinəs",
    ),
    k03(
      "cut-the-fluff",
      "cut the fluff",
      "прибрати «воду»",
      "Cut the fluff and get to the point.",
      "Прибери «воду» й переходь до суті.",
    ),
    k03(
      "concision",
      "concision",
      "стислість",
      "Concision is a sign of respect for the reader.",
      "Стислість — ознака поваги до читача.",
      undefined,
      "kənˈsɪʒən",
    ),
    k03(
      "redundant",
      "redundant",
      "зайвий, надлишковий",
      "Remove the redundant words.",
      "Прибери зайві слова.",
      undefined,
      "rɪˈdʌndənt",
    ),
    k03(
      "jargon",
      "jargon",
      "жаргон (професійний)",
      "Avoid jargon in customer emails.",
      "Уникай жаргону в листах клієнтам.",
      undefined,
      "ˈdʒɑːrɡən",
    ),
    k03(
      "rephrase",
      "rephrase",
      "переформулювати",
      "Could you rephrase this sentence?",
      "Можеш переформулювати це речення?",
      undefined,
      "ˌriːˈfreɪz",
    ),
    k03(
      "punchy",
      "punchy",
      "енергійний, влучний (про текст)",
      "The headline should be short and punchy.",
      "Заголовок має бути коротким і влучним.",
      undefined,
      "ˈpʌntʃi",
    ),
  ],
  reading: {
    title: "Before and after: a release note",
    text: 'Before: "We would like to take this opportunity to inform all of our valued users that, as a result of extensive work that has been carried out by our development team over the course of the last several months, a significant number of improvements have been made to the overall performance of the application."\n\nAfter: "The app is now up to twice as fast. Here\'s what changed."\n\nThe first version has 57 words and says one thing. The second has 11 and promises a story. Good editing is not about removing information; it is about removing everything that stands between the reader and the information. Notice what disappeared: the throat-clearing opening, the passive voice, the vague "significant number" and the empty adjectives. What remained is a number and a verb.',
    translation:
      "До: «Ми хотіли б скористатися цією нагодою, щоб повідомити всіх наших шановних користувачів, що внаслідок масштабної роботи, проведеної нашою командою розробників протягом останніх кількох місяців, було здійснено значну кількість покращень загальної продуктивності застосунку».\n\nПісля: «Застосунок тепер до двох разів швидший. Ось що змінилося».\n\nПерша версія — 57 слів і одна думка. Друга — 11 і обіцянка історії. Добре редагування — не про видалення інформації, а про видалення всього, що стоїть між читачем та інформацією. Зверни увагу, що зникло: «прокашлювання» на початку, пасив, розмите «значна кількість» і порожні прикметники. Залишилися число й дієслово.",
    glossary: [
      { en: "throat-clearing", uk: "«прокашлювання» — порожній вступ" },
      { en: "valued users", uk: "шановні користувачі" },
    ],
    extra: {
      title: "A paragraph to edit",
      text: "It should be noted that at the present time there are a number of different issues that are currently being experienced by users of the mobile version of the application, and it is our intention to make every effort to ensure that these issues are resolved in the shortest possible time frame.",
      task: "Скороти абзац до 15 слів або менше, не втративши змісту.",
    },
    questions: [
      q(
        "c2-03-r1",
        "What is good editing about, according to the text?",
        [
          "Removing information",
          "Removing what stands between the reader and the information",
          "Adding adjectives",
        ],
        1,
        "…removing everything that stands between the reader and the information.",
      ),
      q(
        "c2-03-r2",
        "What remained in the edited version?",
        ["A number and a verb", "A long apology", "Passive voice"],
        0,
        "What remained is a number and a verb.",
      ),
    ],
  },
  speaking: {
    topic: "Сказати те саме коротше",
    prompt: tutorPrompt({
      level: "c2",
      topic: "editing spoken explanations: saying the same thing shorter, clearer and stronger",
      focus:
        "removing filler and wordy phrases, strong verbs instead of nominalisations, active voice, rhythm (mixing short and long sentences)",
      steps: [
        "Ask me to explain a technical concept from my work in about one minute.",
        "Then ask me to explain the same thing in 30 seconds, and then in one sentence.",
        "After each version, point out wordy phrases I could cut and weak verbs I could replace.",
        "Finish by reading me a wordy corporate paragraph and asking me to say it in plain English in one or two sentences.",
      ],
      watch:
        "filler phrases (in order to, the fact that, at this point in time), there is / there are … who, unnecessary passives, very + adjective",
      start: "Explain to me, in about a minute, what your team's main product or service does.",
    }),
    phrases: [
      { en: "In short, …", uk: "Коротко, …" },
      { en: "Put simply, …", uk: "Простіше кажучи, …" },
      { en: "The bottom line: …", uk: "Суть: …" },
      { en: "Let me rephrase that.", uk: "Дозволь переформулювати." },
      { en: "Here's what changed.", uk: "Ось що змінилося." },
    ],
  },
  listening: [
    {
      title: "Plain language guidelines",
      url: "https://www.plainlanguage.gov/guidelines/",
      source: "plainlanguage.gov",
      note: "Офіційний посібник США з простої мови. Прочитай розділ про стислі речення й застосуй до свого README.",
    },
    bc(
      "grammar/c1/avoiding-repetition-text",
      "Avoiding repetition in a text",
      "граматика C1",
      "Як уникати повторів без втрати ясності.",
    ),
  ],
  summary: {
    points: [
      "in order to → to; due to the fact that → because; make use of → use; in the event that → if.",
      "Сильні дієслова замість номіналізацій і there are … who.",
      "Активний стан, коли виконавець важливий.",
      "Чергуй довгі й короткі речення; читай уголос.",
    ],
    bridge: "Далі — художній текст: **чий голос і що між рядків**.",
  },
  selfCheck: [
    { q: "Скороти: at this point in time.", a: "**now**" },
    { q: "Сильніше: We made a decision to migrate.", a: "**We decided to migrate.**" },
    { q: "Одне слово замість very important.", a: "**crucial / essential / vital**" },
    { q: "Чому стислість в англійській — повага?", a: "Вона береже час читача." },
  ],
};

/* --------------------------------- c2-04 ------------------------------- */

const k04 = cardsFor("c2-04");

const c2_04: Lesson = {
  id: "c2-04",
  level: "c2",
  title: "Between the lines",
  goal: "Читаю художню прозу й есе англійською, розуміючи голос оповідача, підтекст і невласне пряму мову.",
  goals: [
    "розпізнавати невласне пряму мову (free indirect speech);",
    "відрізняти голос автора, оповідача й персонажа;",
    "розуміти підтекст: що сказано не прямо;",
    "говорити про текст: **The narrator implies…, The tone shifts…**",
  ],
  minutes: 35,
  grammar: "Художній текст: чий голос, підтекст, невласне пряма мова",
  vocabulary: "Оповідання й есе",
  dialogue: {
    title: "Book club",
    setting:
      "Олена й Прія обговорюють оповідання в книжковому клубі. Олена сприйняла слова персонажа як думку автора.",
    lines: [
      say(
        "Olena",
        'The author thinks the job is wonderful — she writes "What a wonderful job it was."',
        "Авторка вважає роботу чудовою — вона пише «Яка ж чудова то була робота».",
      ),
      say(
        "Priya",
        "Hmm, isn't that the character thinking? Right before, he's crying in the car.",
        "Хм, хіба це не думки персонажа? Просто перед цим він плаче в машині.",
      ),
      say(
        "Olena",
        "Oh — so it's ironic. He's trying to convince himself.",
        "О — тобто це іронія. Він намагається себе переконати.",
      ),
      say(
        "Priya",
        "Exactly. That's free indirect speech: his voice inside the narration.",
        "Саме так. Це невласне пряма мова: його голос усередині оповіді.",
      ),
      say("Olena", "I read it too literally.", "Я прочитала це надто буквально."),
    ],
    snag: "Олена приписала авторці фразу ~~What a wonderful job it was~~. Насправді це **невласне пряма мова** — думки персонажа, вплетені в оповідь без лапок і без «he thought». Контекст (він плаче в машині) показує **іронію**: персонаж себе переконує. Читаючи прозу, питай: **чий це голос?**",
  },
  theory: [
    h("Три способи передати думки персонажа"),
    table(
      ["Спосіб", "Приклад"],
      [
        ["Пряма мова", '"What a wonderful job," he thought.'],
        ["Непряма мова", "He thought that it was a wonderful job."],
        [
          "Невласне пряма (free indirect)",
          "What a wonderful job it was. And he had to go back on Monday.",
        ],
      ],
    ),
    p(
      "Невласне пряма мова зберігає **минулий час і третю особу** оповіді, але має **інтонацію й слова персонажа**: вигуки, питання, розмовні слова. Вона дає змогу бачити світ очима героя й водночас лишає місце для іронії автора.",
    ),
    h("Підтекст"),
    ex(
      [
        '"Fine," she said, and closed the door very quietly.',
        "«Fine» + дуже тихо зачинені двері = вона зовсім не в порядку.",
      ],
      [
        "He checked his phone again. Nothing. Of course nothing.",
        "Повтор і «of course» = розчарування, яке він не визнає.",
      ],
      [
        "The office was exactly as they had left it, which was the problem.",
        "Підтекст: нічого не змінилося, хоч мало б.",
      ],
    ),
    h("Як говорити про текст"),
    ex(
      ["The narrator **implies** that…", "Оповідач натякає, що…"],
      ["The tone **shifts** from hopeful to bitter.", "Тон змінюється з надії на гіркоту."],
      ["The repetition **underlines** his frustration.", "Повтор підкреслює його роздратування."],
      [
        "It's an **unreliable narrator**: we can't fully trust her account.",
        "Ненадійний оповідач.",
      ],
    ),
    tip(
      "Як читати художню прозу на C2: спершу для сюжету, вдруге — шукаючи **чий голос** у кожному абзаці й **що не сказано прямо**. Есе й колонки в The Guardian, The New Yorker, The Atlantic — добра практика.",
    ),
    trap(
      "Не плутай автора, оповідача й персонажа. Українські шкільні аналізи часто питають «що хотів сказати автор», але в англомовній традиції спершу питають **хто говорить** і **чи можна йому вірити**.",
    ),
    rule(
      "Читаючи прозу, питай: **чий це голос** (автор, оповідач, персонаж)? **Що сказано між рядків**? Невласне пряма мова — думки персонажа в оповіді без лапок.",
    ),
  ],
  exercises: [
    choice(
      "c2-04-e1",
      "Яке речення — невласне пряма мова?",
      [
        '"I\'m late again," she thought.',
        "She thought that she was late again.",
        "Late again. Of course she was late again.",
      ],
      2,
      "Інтонація персонажа без лапок і без «she thought».",
    ),
    choice(
      "c2-04-e2",
      '"Fine," she said, and slammed the door. Підтекст:',
      ["Вона задоволена", "Вона зла, хоч каже «fine»", "Двері зламані"],
      1,
      "Дія суперечить словам.",
    ),
    choice(
      "c2-04-e3",
      "Ненадійний оповідач — це…",
      ["оповідач, якому не можна повністю вірити", "автор книжки", "перекладач"],
      0,
      "unreliable narrator — оповідач, чия версія сумнівна.",
    ),
    gap(
      "c2-04-e4",
      "The narrator ___ that he regrets leaving. (натякає)",
      ["implies", "suggests"],
      "imply — натякати.",
      [m("Натякати — imply.", "infers", "says")],
    ),
    gap(
      "c2-04-e5",
      "The tone ___ from hopeful to bitter. (змінюється)",
      ["shifts", "changes"],
      "the tone shifts — тон змінюється.",
      [m("Тон — shifts.", "moves", "goes")],
    ),
    gap(
      "c2-04-e6",
      "The repetition ___ his frustration. (підкреслює)",
      ["underlines", "emphasises", "emphasizes", "highlights"],
      "underline / emphasise — підкреслювати.",
      [m("Підкреслювати — underlines.", "shows up", "draws")],
    ),
    translate(
      "c2-04-e7",
      "Оповідач натякає, що героїня самотня.",
      [
        "The narrator implies that the heroine is lonely",
        "The narrator implies the heroine is lonely",
        "The narrator suggests that the heroine is lonely",
      ],
      "imply — натякати.",
    ),
    translate(
      "c2-04-e8",
      "Ми не можемо повністю довіряти її розповіді.",
      [
        "We can't fully trust her account",
        "We cannot fully trust her account",
        "We can't fully trust her story",
      ],
      "account — розповідь, версія подій.",
    ),
    build(
      "c2-04-e9",
      "Чий це голос: автора чи персонажа?",
      "Whose voice is this the author's or the character's",
      ["who", "voices"],
      "Головне запитання до прози.",
    ),
    write(
      "c2-04-e10",
      "Перепиши сцену трьома способами (пряма, непряма й невласне пряма мова): Олена чекає відповіді від клієнта, нервує й думає, що він, мабуть, незадоволений.",
      40,
      'Direct: "He hates it," Olena thought, refreshing her inbox.\nIndirect: Olena thought that the client probably hated it.\nFree indirect: Olena refreshed her inbox. Nothing. Of course nothing — he hated it, obviously. Why else would anyone take three hours to reply?',
      "У невласне прямій — третя особа й минулий час, але інтонація героїні: вигуки, повтори, риторичні питання.",
    ),
  ],
  cards: [
    k04(
      "narrator",
      "narrator",
      "оповідач",
      "The narrator is a teenage boy.",
      "Оповідач — хлопець-підліток.",
      undefined,
      "ˈnæreɪtər",
    ),
    k04(
      "subtext",
      "subtext",
      "підтекст",
      "The subtext of the scene is fear.",
      "Підтекст сцени — страх.",
      undefined,
      "ˈsʌbtekst",
    ),
    k04(
      "free-indirect-speech",
      "free indirect speech",
      "невласне пряма мова",
      "The author uses free indirect speech to show his doubts.",
      "Автор вживає невласне пряму мову, щоб показати його сумніви.",
    ),
    k04(
      "unreliable-narrator",
      "unreliable narrator",
      "ненадійний оповідач",
      "Is she an unreliable narrator?",
      "Чи вона ненадійна оповідачка?",
    ),
    k04(
      "between-the-lines",
      "read between the lines",
      "читати між рядків",
      "You have to read between the lines here.",
      "Тут треба читати між рядків.",
    ),
    k04(
      "poignant",
      "poignant",
      "зворушливий, щемкий",
      "The ending is quiet but poignant.",
      "Фінал тихий, але щемкий.",
      undefined,
      "ˈpɔɪnjənt",
    ),
    k04(
      "wry",
      "wry",
      "іронічний, з гірким гумором",
      "She gave a wry smile.",
      "Вона іронічно всміхнулася.",
      undefined,
      "raɪ",
    ),
    k04(
      "foreshadow",
      "foreshadow",
      "передвіщати",
      "The storm foreshadows the conflict.",
      "Буря передвіщає конфлікт.",
      undefined,
      "fɔːrˈʃædoʊ",
    ),
  ],
  reading: {
    title: "Monday",
    text: 'Daniel parked in the same spot as always, between the pillar and the recycling bins, and sat for a moment with the engine off. Eight years. Eight years of this car park, this pillar, these bins.\n\nInside, everyone was very pleased about the reorganisation. There would be new teams, new managers, a new open-plan floor with plants. Plants! Someone had clearly thought very hard about plants.\n\nHis new manager, a man of perhaps twenty-six, shook his hand warmly and called him "a real asset". Daniel thanked him. It was, after all, a very nice thing to say to an asset.\n\nAt lunch he ate his sandwich at his new desk, next to a fern, and replied to emails with exclamation marks.',
    translation:
      "Деніел припаркувався на тому самому місці, що й завжди, між колоною та контейнерами для сміття, і посидів хвилину з вимкненим двигуном. Вісім років. Вісім років цієї парковки, цієї колони, цих контейнерів.\n\nУсередині всі були дуже задоволені реорганізацією. Будуть нові команди, нові керівники, новий опенспейс із рослинами. Рослинами! Хтось явно дуже старанно подумав про рослини.\n\nЙого новий керівник, чоловік років двадцяти шести, тепло потиснув йому руку й назвав його «справжнім активом». Деніел подякував. Зрештою, це дуже мило — сказати таке активу.\n\nЗа обідом він з'їв сендвіч за новим столом поруч із папороттю й відповідав на листи зі знаками оклику.",
    glossary: [
      { en: "pillar", uk: "колона" },
      { en: "asset", uk: "актив; цінний працівник" },
      { en: "fern", uk: "папороть" },
    ],
    extra: {
      title: "Questions to discuss",
      text: 'Look at three moments: "Eight years." — "Plants!" — "a very nice thing to say to an asset." In each, whose voice do you hear, and what feeling is hidden behind the words? What do the exclamation marks in his emails at the end tell us?',
      task: "Відповідай письмово на питання (5–6 речень), вживаючи implies, the tone shifts, free indirect speech, irony.",
    },
    questions: [
      q(
        "c2-04-r1",
        "How does Daniel really feel about the reorganisation?",
        ["Excited", "Quietly unhappy and sarcastic", "Indifferent"],
        1,
        'Іронія ("Plants!", "to an asset") показує приховане невдоволення.',
      ),
      q(
        "c2-04-r2",
        '"Plants! Someone had clearly thought very hard about plants." Whose voice is this?',
        ["The new manager's", "Daniel's, in free indirect speech", "A neutral narrator's"],
        1,
        "Іронічна інтонація Деніела всередині оповіді.",
      ),
      q(
        "c2-04-r3",
        "What do the exclamation marks at the end suggest?",
        ["He is genuinely happy", "He is performing cheerfulness", "He made a typo"],
        1,
        "Контраст із попереднім — він удає бадьорість.",
      ),
    ],
  },
  speaking: {
    topic: "Обговорити оповідання в книжковому клубі",
    prompt: tutorPrompt({
      level: "c2",
      topic: "a book club discussion of a short story or essay I have read in English",
      focus:
        "talking about literature: narrator vs character, free indirect speech, subtext, irony, tone shifts (the narrator implies, the tone shifts, it underlines, an unreliable narrator)",
      steps: [
        "Ask me which short story, novel or essay I have read recently in English; if none, read me a short paragraph of your own with some irony and subtext.",
        "Ask me about whose voice we hear, what is implied rather than said, and how the tone changes.",
        "Challenge my interpretation once, offering a different reading, and ask me to defend or revise mine.",
        "At the end, ask me to summarise the text's main idea and its effect on me in three sentences.",
      ],
      watch:
        "confusing the author with the narrator or character, retelling the plot instead of interpreting, 'infer' instead of 'imply', vague words (interesting, nice) instead of precise ones (poignant, wry, bitter)",
      start:
        "What have you read in English recently — a story, a novel, an essay? Tell me a little about it.",
    }),
    phrases: [
      { en: "The narrator implies that…", uk: "Оповідач натякає, що…" },
      { en: "The tone shifts from… to…", uk: "Тон змінюється з… на…" },
      {
        en: "This is free indirect speech — we hear his voice.",
        uk: "Це невласне пряма мова — ми чуємо його голос.",
      },
      { en: "There's a lot of subtext here.", uk: "Тут багато підтексту." },
      { en: "I read it differently: …", uk: "Я прочитав це інакше: …" },
    ],
  },
  listening: [
    {
      title: "The danger of a single story",
      url: "https://www.ted.com/talks/chimamanda_ngozi_adichie_the_danger_of_a_single_story",
      source: "TED · Chimamanda Ngozi Adichie",
      note: "Письменниця про голос і точку зору. Відзнач, як вона чергує особисті історії й узагальнення.",
    },
    bc(
      "reading/b1/martian-book-review",
      "A book review",
      "читання B1",
      "Рецензія на книжку: знайди оцінні слова й перепиши їх точнішими (poignant, wry, gripping).",
    ),
  ],
  summary: {
    points: [
      "Пряма, непряма й невласне пряма мова — три способи передати думки.",
      "Невласне пряма: третя особа й минулий час + інтонація персонажа.",
      "Підтекст: дії й деталі суперечать словам.",
      "Мова аналізу: imply, the tone shifts, underline, unreliable narrator.",
    ],
    bridge: "Далі — мова договорів: **shall, hereby, notwithstanding**.",
  },
  selfCheck: [
    {
      q: "Що таке free indirect speech?",
      a: "Думки персонажа в оповіді без лапок і без «he thought», але з його інтонацією.",
    },
    {
      q: "Чим imply відрізняється від infer?",
      a: "Imply — натякає мовець; infer — робить висновок слухач.",
    },
    { q: "Перше запитання до художнього тексту?", a: "Чий це голос?" },
    {
      q: "Що таке ненадійний оповідач?",
      a: "Оповідач, чиїй версії подій не можна повністю довіряти.",
    },
  ],
};

/* --------------------------------- c2-05 ------------------------------- */

const k05 = cardsFor("c2-05");

const c2_05: Lesson = {
  id: "c2-05",
  level: "c2",
  title: "Hereby, shall, notwithstanding",
  goal: "Розумію юридичну англійську договорів, SLA й ліцензій і можу пояснити їхні пункти простими словами.",
  goals: [
    "розуміти **shall / shall not / may / must** у договорах;",
    "розпізнавати юридичну лексику: **hereby, herein, notwithstanding, subject to, provided that**;",
    "читати ліцензії MIT і Apache, SLA й NDA;",
    "перекладати пункти договору простою мовою.",
  ],
  minutes: 40,
  grammar: "Мова договорів: shall, hereby, умови та винятки",
  vocabulary: "SLA, NDA, ліцензії MIT і Apache",
  dialogue: {
    title: "Reading the SLA",
    setting:
      "Клієнтка Сара надіслала договір про рівень обслуговування. Олена читає shall як майбутній час.",
    lines: [
      say(
        "Olena",
        '"The Provider shall ensure 99.9% availability." So maybe they will, in the future?',
        "«Постачальник shall забезпечити доступність 99,9%». Тобто, можливо, забезпечить колись?",
      ),
      say(
        "Mark",
        'No — in contracts, "shall" means "must". It\'s an obligation.',
        "Ні — у договорах «shall» означає «must». Це зобов'язання.",
      ),
      say(
        "Olena",
        'Oh. And "notwithstanding the foregoing"?',
        "О. А «notwithstanding the foregoing»?",
      ),
      say(
        "Mark",
        '"Despite what was said above." It introduces an exception.',
        "«Попри сказане вище». Так вводять виняток.",
      ),
      say(
        "Olena",
        "So the exception is what really matters. I'll read that part twice.",
        "Тобто головне — це виняток. Перечитаю цю частину двічі.",
      ),
    ],
    snag: "Олена сприйняла ~~shall~~ як майбутнє «може колись». У договорах **shall = зобов'язання** («мусить»), **shall not** — заборона, **may** — право (не обов'язок). А **notwithstanding the foregoing** вводить виняток, який часто важливіший за саме правило.",
  },
  theory: [
    h("Модальні дієслова в договорах"),
    table(
      ["Слово", "Значення в договорі", "Приклад"],
      [
        ["shall", "зобов'язання (= must)", "The Provider shall respond within 4 hours."],
        ["shall not", "заборона", "The Client shall not resell the service."],
        [
          "may",
          "право, можливість (не обов'язок)",
          "The Client may terminate with 30 days' notice.",
        ],
        [
          "will",
          "у сучасних договорах — теж зобов'язання або намір",
          "We will notify you of any changes.",
        ],
      ],
    ),
    h("Юридична лексика"),
    table(
      ["Термін", "Простими словами"],
      [
        ["hereby", "цим (документом) — I hereby grant = цим я надаю"],
        ["herein / hereunder", "у цьому договорі / за цим договором"],
        ["notwithstanding (the foregoing)", "попри (сказане вище) — вводить виняток"],
        ["subject to", "за умови, з урахуванням (обмеження)"],
        ["provided that", "за умови, що"],
        ["in the event of", "у разі"],
        ["indemnify", "відшкодувати збитки, захистити від претензій"],
        ["liable / liability", "відповідальний / відповідальність (юридична)"],
        ["terminate", "розірвати (договір)"],
      ],
    ),
    h("Ліцензії, які трапляються щодня"),
    ex(
      [
        '**MIT**: Permission is hereby granted, free of charge… THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY…',
        "Роби що хочеш, збережи копірайт; гарантій немає.",
      ],
      [
        "**Apache 2.0**: …grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free… patent license…",
        "Як MIT, плюс явна патентна ліцензія й вимога позначати зміни.",
      ],
      [
        "**SLA**: 99.9% monthly uptime, excluding scheduled maintenance; service credits if breached.",
        "Гарантована доступність, винятки й компенсація.",
      ],
      [
        "**NDA**: The Recipient shall not disclose Confidential Information…",
        "Не можна розголошувати конфіденційну інформацію.",
      ],
    ),
    tip(
      "Великі літери в ліцензіях (AS IS, WITHOUT WARRANTY) — не крик, а юридична вимога виділяти відмову від гарантій. Читаючи договір, шукай: **хто що мусить (shall)**, **хто що може (may)**, **винятки (notwithstanding, except, excluding)** і **відповідальність (liable, indemnify)**.",
    ),
    falseFriends(["consideration (юр.)", "зустрічне надання, плата за договором", "розгляд"]),
    trap(
      "Українською «зобов'язується» і «може» чітко розрізняються, а в англійському договорі різниця ховається в одному слові: **shall** (мусить) vs **may** (має право). Переплутаєш — і погодишся на зобов'язання, яке вважав правом.",
    ),
    rule(
      "У договорі: **shall** — мусить, **shall not** — заборонено, **may** — має право. **Notwithstanding / except / excluding** — винятки, які читай найуважніше. Наприкінці — перекажи пункт простими словами.",
    ),
  ],
  exercises: [
    choice(
      "c2-05-e1",
      '"The Provider shall respond within 4 hours." Це…',
      ["можливість", "зобов'язання", "побажання"],
      1,
      "shall у договорі = must.",
    ),
    choice(
      "c2-05-e2",
      '"The Client may terminate with 30 days\' notice." Це…',
      ["обов'язок клієнта", "право клієнта", "заборона"],
      1,
      "may — право, не обов'язок.",
    ),
    choice(
      "c2-05-e3",
      '"Notwithstanding the foregoing" означає…',
      ["Згідно з вищесказаним", "Попри сказане вище", "Як зазначено нижче"],
      1,
      "Вводить виняток.",
    ),
    choice(
      "c2-05-e4",
      "Що дає ліцензія MIT?",
      [
        "Заборону комерційного використання",
        "Широкий дозвіл за умови збереження копірайту, без гарантій",
        "Обов'язок відкривати весь код",
      ],
      1,
      "Permission is hereby granted… AS IS.",
    ),
    gap(
      "c2-05-e5",
      "The Recipient ___ not disclose Confidential Information. (заборона)",
      ["shall"],
      "shall not — заборона.",
      [m("Юридична заборона — shall not.", "will", "should")],
    ),
    gap(
      "c2-05-e6",
      "99.9% uptime, ___ scheduled maintenance. (за винятком)",
      ["excluding", "except"],
      "excluding — за винятком.",
      [m("Виняток — excluding.", "including", "with")],
    ),
    gap(
      "c2-05-e7",
      "The license is granted ___ to the terms below. (з урахуванням)",
      ["subject"],
      "subject to — за умови, з урахуванням.",
      [m("Стала фраза: subject to.", "according", "due")],
    ),
    gap(
      "c2-05-e8",
      "Neither party shall be ___ for indirect damages. (відповідальний)",
      ["liable"],
      "liable — юридично відповідальний.",
      [m("Юридично — liable.", "responsible", "guilty")],
    ),
    translate(
      "c2-05-e9",
      "Клієнт має право розірвати договір з повідомленням за 30 днів.",
      [
        "The Client may terminate the agreement with 30 days' notice",
        "The client may terminate the agreement with 30 days notice",
        "The Client may terminate the contract with 30 days' notice",
      ],
      "may — право; terminate — розірвати.",
    ),
    translate(
      "c2-05-e10",
      "Програмне забезпечення надається «як є», без гарантій.",
      [
        "The software is provided as is, without warranty",
        'The software is provided "as is", without warranty',
        "The software is provided as is without warranty",
      ],
      "Стандартна фраза ліцензій.",
    ),
    write(
      "c2-05-e11",
      "Перекажи простою англійською (3–4 речення) для колеги-розробника цей пункт: «The Provider shall use commercially reasonable efforts to make the Service available 99.9% of the time in each calendar month, excluding Scheduled Maintenance. In the event the Provider fails to meet this commitment, the Client shall be entitled to a Service Credit, which shall be the Client's sole and exclusive remedy.»",
      35,
      "The provider promises the service will be up 99.9% of the time each month, not counting planned maintenance. If they miss that target, we get a credit on our bill. That credit is the only compensation we can get — we can't sue them for more. Also note: they only promise reasonable effort, not a guarantee.",
      "Перевір: обов'язок (shall), виняток (excluding), компенсація (service credit) і обмеження (sole and exclusive remedy) передані простими словами.",
    ),
  ],
  cards: [
    k05(
      "shall",
      "shall",
      "мусить (у договорі)",
      "The Provider shall notify the Client within 24 hours.",
      "Постачальник мусить повідомити клієнта протягом 24 годин.",
      "У договорах shall = зобов'язання.",
    ),
    k05(
      "hereby",
      "hereby",
      "цим (документом)",
      "Permission is hereby granted to use the software.",
      "Цим надається дозвіл на використання програми.",
      undefined,
      "ˌhɪrˈbaɪ",
    ),
    k05(
      "notwithstanding",
      "notwithstanding",
      "попри, незважаючи на",
      "Notwithstanding the above, either party may terminate.",
      "Попри вищесказане, будь-яка сторона може розірвати договір.",
      undefined,
      "ˌnɑːtwɪθˈstændɪŋ",
    ),
    k05(
      "herein",
      "herein",
      "у цьому (документі)",
      "Unless otherwise stated herein, all fees are in euros.",
      "Якщо в цьому документі не зазначено інше, усі суми в євро.",
      undefined,
      "ˌhɪrˈɪn",
    ),
    k05(
      "liable",
      "liable",
      "юридично відповідальний",
      "The company is not liable for data loss.",
      "Компанія не несе відповідальності за втрату даних.",
      undefined,
      "ˈlaɪəbəl",
    ),
    k05(
      "indemnify",
      "indemnify",
      "відшкодувати, убезпечити від претензій",
      "The Client shall indemnify the Provider against third-party claims.",
      "Клієнт мусить відшкодувати постачальнику претензії третіх осіб.",
      undefined,
      "ɪnˈdemnɪfaɪ",
    ),
    k05(
      "terminate",
      "terminate",
      "розірвати (договір)",
      "Either party may terminate the agreement.",
      "Будь-яка сторона може розірвати договір.",
      undefined,
      "ˈtɜːrmɪneɪt",
    ),
    k05(
      "warranty",
      "warranty",
      "гарантія",
      "The software comes without warranty.",
      "Програма надається без гарантії.",
      undefined,
      "ˈwɔːrənti",
    ),
  ],
  reading: {
    title: "Excerpts from a SaaS agreement",
    text: "3.1 Availability. The Provider shall make the Service available 99.9% of the time in each calendar month, excluding Scheduled Maintenance announced at least 48 hours in advance.\n\n3.2 Service Credits. If availability falls below 99.9%, the Client shall be entitled to a credit of 10% of the monthly fee for each full 0.5% below the target, up to a maximum of 50%.\n\n7.1 Confidentiality. Each party shall keep the other party's Confidential Information secret and shall not disclose it to any third party, except to employees who need to know it to perform this Agreement.\n\n9.2 Limitation of Liability. Notwithstanding anything to the contrary herein, neither party shall be liable for any indirect or consequential damages, and the Provider's total liability shall not exceed the fees paid in the twelve months preceding the claim.",
    translation:
      "3.1 Доступність. Постачальник мусить забезпечувати доступність Сервісу 99,9% часу щомісяця, за винятком Планового обслуговування, про яке повідомлено щонайменше за 48 годин.\n\n3.2 Сервісні кредити. Якщо доступність падає нижче 99,9%, Клієнт має право на кредит у розмірі 10% місячної плати за кожні повні 0,5% нижче цілі, але не більше 50%.\n\n7.1 Конфіденційність. Кожна сторона мусить зберігати Конфіденційну інформацію іншої сторони в таємниці й не розголошувати її третім особам, за винятком працівників, яким вона потрібна для виконання цього Договору.\n\n9.2 Обмеження відповідальності. Попри будь-що протилежне в цьому договорі, жодна зі сторін не несе відповідальності за непрямі чи похідні збитки, а загальна відповідальність Постачальника не може перевищувати плати, сплаченої за дванадцять місяців до претензії.",
    glossary: [
      { en: "consequential damages", uk: "похідні (непрямі) збитки" },
      { en: "preceding", uk: "що передують" },
      { en: "be entitled to", uk: "мати право на" },
    ],
    extra: {
      title: "The MIT License (excerpt)",
      text: 'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.',
      task: "Перекажи ліцензію MIT колезі двома простими реченнями: що можна і яка єдина умова.",
    },
    questions: [
      q(
        "c2-05-r1",
        "Availability drops to 98.9%. What credit does the Client get?",
        ["10%", "20%", "50%"],
        1,
        "Дві повні частки по 0,5% нижче цілі → 2 × 10% = 20%.",
      ),
      q(
        "c2-05-r2",
        "What is the maximum total liability of the Provider?",
        ["Unlimited", "Fees paid in the previous twelve months", "50% of one month's fee"],
        1,
        "…shall not exceed the fees paid in the twelve months preceding the claim.",
      ),
      q(
        "c2-05-r3",
        "Who may receive Confidential Information?",
        ["Anyone", "Employees who need it to perform the Agreement", "Only lawyers"],
        1,
        "…except to employees who need to know it to perform this Agreement.",
      ),
    ],
  },
  speaking: {
    topic: "Пояснити договір команді простими словами",
    prompt: tutorPrompt({
      level: "c2",
      topic:
        "reading clauses from software contracts, SLAs, NDAs and open-source licences, and explaining them in plain English",
      focus:
        "legal English (shall, shall not, may, hereby, herein, notwithstanding, subject to, provided that, liable, indemnify, terminate) and translating it into plain language",
      steps: [
        "Read me one realistic clause at a time (an SLA, a confidentiality clause, a liability cap, part of the MIT or Apache licence).",
        "Ask me to explain each clause to a developer colleague in plain English, and then to point out any risk for our company.",
        "Ask follow-up questions like 'Is that an obligation or a right?' and 'What's the exception here?'.",
        "At the end, ask me which clause I would try to negotiate and how I would phrase my request politely.",
      ],
      watch:
        "reading 'shall' as future, confusing 'may' with 'must', missing exceptions after 'notwithstanding' or 'excluding', 'responsible' instead of 'liable' in legal context",
      start:
        'Here\'s the first clause: "The Provider shall use commercially reasonable efforts to resolve Priority 1 incidents within four hours." What does that mean for us?',
    }),
    phrases: [
      { en: "In plain English, this means…", uk: "Простими словами, це означає…" },
      { en: "This is an obligation, not just a right.", uk: "Це обов'язок, а не лише право." },
      { en: "The key exception is…", uk: "Ключовий виняток —…" },
      { en: "Their liability is capped at…", uk: "Їхня відповідальність обмежена…" },
      {
        en: "I'd like to propose an amendment to clause 9.2.",
        uk: "Я хотів би запропонувати зміну до пункту 9.2.",
      },
    ],
  },
  listening: [
    {
      title: "The MIT License",
      url: "https://opensource.org/license/mit",
      source: "Open Source Initiative",
      note: "Повний текст ліцензії MIT. Знайди shall, hereby, subject to і перекажи кожне речення простими словами.",
    },
    {
      title: "Apache License 2.0",
      url: "https://www.apache.org/licenses/LICENSE-2.0",
      source: "Apache Software Foundation",
      note: "Прочитай розділи 2–4. Що додає Apache порівняно з MIT? (Підказка: патенти й позначення змін.)",
    },
  ],
  summary: {
    points: [
      "shall — мусить, shall not — заборонено, may — має право.",
      "hereby, herein, notwithstanding, subject to, provided that, in the event of.",
      "liable, indemnify, terminate, warranty — ключові терміни відповідальності.",
      "MIT: усе можна, збережи копірайт, без гарантій; Apache: те саме + патенти й позначення змін.",
    ],
    bridge: "Далі — медіація: **передати думку, а не слова**.",
  },
  selfCheck: [
    { q: "Що означає shall у договорі?", a: "Зобов'язання (= must)." },
    { q: "Право чи обов'язок: The Client may terminate…?", a: "Право." },
    { q: "Що вводить notwithstanding?", a: "Виняток: «попри сказане»." },
    { q: "Єдина умова ліцензії MIT?", a: "Зберігати копірайт і текст дозволу в копіях." },
  ],
};

export const c2Unit1: Lesson[] = [c2_01, c2_02, c2_03, c2_04, c2_05];
