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

const c19 = cardsFor("b2-19");
const b2_19: Lesson = {
  id: "b2-19",
  level: "b2",
  title: "I saw it crash",
  goal: "Можу точно описати, що я бачив чи чув (усю дію або лише її частину), і вживати складні форми герундія та інфінітива: being told, to be done, to have crashed.",
  minutes: 30,
  grammar:
    "Дієслова сприйняття: see / hear / watch / notice sb do чи doing; складні форми герундія та інфінітива (being done, having done, to be done, to have done)",
  vocabulary: "Спостереження, звіти про інциденти",
  theory: [
    h("See / hear + додаток + дія"),
    p(
      "Після дієслів сприйняття **see, hear, watch, notice, feel, observe** стоїть додаток, а за ним дія в одній із двох форм. Вибір залежить від того, що саме ти сприйняв: усю дію чи лише її шматок.",
    ),
    table(
      ["Форма", "Що означає", "Приклад"],
      [
        [
          "додаток + **do** (інфінітив без to)",
          "бачив або чув усю дію, від початку до кінця",
          "I **saw** the build **fail**. — Я бачив, як збірка впала.",
        ],
        [
          "додаток + **doing**",
          "застав дію в процесі, бачив лише частину",
          "I **saw** him **talking** to the client. — Я бачив, як він розмовляв із клієнтом.",
        ],
      ],
    ),
    ex(
      [
        "I watched her type the password and press Enter.",
        "Я дивився, як вона ввела пароль і натиснула Enter. (уся послідовність)",
      ],
      [
        "When I came in, I heard them arguing about the deadline.",
        "Коли я зайшов, то почув, як вони сперечалися про дедлайн. (суперечка вже тривала)",
      ],
      ["Did you notice anyone leave the room?", "Ти помітив, щоб хтось вийшов із кімнати?"],
      ["I could feel the laptop getting hotter.", "Я відчував, як ноутбук нагрівається."],
    ),
    p(
      "Короткі миттєві дії (crash, drop, click, fall) зазвичай стоять у формі **do**: I heard the door **slam**. Тривалі або повторювані — у формі **doing**: I could hear someone **knocking** for several minutes.",
    ),
    warn(
      "Тут немає ні **to**, ні **how**, ні форми минулого часу: ~~I saw him to leave~~, ~~I saw how he left~~, ~~I saw him left~~ → I saw him **leave**. Речення I saw **how** he did it означає «я побачив, у який спосіб він це зробив», а не «я бачив, як він це робив».",
    ),
    h("Пасив і особливі випадки"),
    table(
      ["Конструкція", "Приклад", "Коментар"],
      [
        [
          "be seen / heard **to do**",
          "He was seen **to leave** the office at nine.",
          "у пасиві **to** повертається",
        ],
        [
          "be seen / heard **doing**",
          "He was seen **leaving** the office.",
          "форма на -ing не змінюється",
        ],
        [
          "catch / find / smell + **doing**",
          "I caught him **reading** my messages. I can smell something **burning**.",
          "тільки -ing",
        ],
        [
          "see / hear + **that**",
          "I see (that) you've **updated** the ticket. I hear you're leaving.",
          "не сприйняття, а «я зрозумів / дізнався»",
        ],
      ],
    ),
    h("Складні форми герундія"),
    table(
      ["Форма", "Будова", "Приклад"],
      [
        ["проста", "doing", "I enjoy **working** with her."],
        [
          "пасивна",
          "**being** + V3",
          "I hate **being interrupted**. — Ненавиджу, коли мене перебивають.",
        ],
        [
          "перфектна",
          "**having** + V3",
          "He denied **having seen** the email. — Він заперечив, що бачив листа.",
        ],
        [
          "перфектна пасивна",
          "**having been** + V3",
          "She mentioned **having been promoted**. — Вона згадала, що її підвищили.",
        ],
      ],
    ),
    p(
      "Пасивний герундій потрібен там, де дію виконують **над підметом**: I don't mind **being asked** (мене питають), порівняй I don't mind **asking** (питаю я). Він стоїть після тих самих дієслів і прийменників, що й звичайний: without **being told**, after **being rejected**, I remember **being warned**. Перфектний герундій підкреслює, що дія відбулася раніше; після remember, deny, admit, regret проста форма означає те саме: He denied **seeing** it = He denied **having seen** it.",
    ),
    h("Складні форми інфінітива"),
    table(
      ["Форма", "Будова", "Приклад"],
      [
        ["проста", "to do", "It seems **to work**."],
        ["тривала", "to **be doing**", "It seems **to be working** now. — Схоже, зараз працює."],
        [
          "пасивна",
          "to **be** + V3",
          "The bug needs **to be fixed**. I'd like **to be informed**.",
        ],
        ["перфектна", "to **have** + V3", "It seems **to have crashed**. — Схоже, воно впало."],
        [
          "перфектна пасивна",
          "to **have been** + V3",
          "The file appears **to have been deleted**. — Схоже, файл видалили.",
        ],
      ],
    ),
    p(
      "Перфектний інфінітив показує, що дія відбулася **раніше**, ніж основне дієслово. Найчастіше він стоїть після **seem, appear, claim, pretend, happen**, після пасивів **be said / believed / thought / known** і після прикметників: She claims **to have sent** the invoice. He is said **to have left** the company. I'm sorry **to have kept** you waiting.",
    ),
    warn(
      "Типові помилки: ~~I hate when me interrupt~~ → I hate **being interrupted**. ~~It seems to crashed~~, ~~It seems that crashed~~ → It seems **to have crashed**. ~~The bug needs to fixed~~ → needs **to be fixed**. ~~He was seen leave~~ → He was seen **to leave** / **leaving**. ~~I remember to be told~~ → I remember **being told** (спогад — це герундій).",
    ),
    tip(
      "Українські «мені сказали», «мене попросили» всередині речення — це сигнал пасивної форми: «Я не люблю, коли мені кажуть, що робити» → I don't like **being told** what to do. «Я хочу, щоб мене повідомили» → I want **to be informed**.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "I saw the build ___ and then restart automatically a few seconds later.",
      ["fail", "to fail", "failed"],
      0,
      "Бачив усю дію від початку до кінця → додаток + інфінітив без to: saw the build fail.",
      {
        "1": "Після see в активі to не ставлять.",
        "2": "Після додатка — базова форма, а не минулий час.",
      },
    ),
    choice(
      "e2",
      "As I walked past the meeting room, I heard them ___ about the budget, but I didn't stop to listen.",
      ["argued", "to argue", "arguing"],
      2,
      "Застав дію в процесі й почув лише частину → heard them arguing.",
    ),
    choice(
      "e3",
      "He was seen ___ the building at about nine o'clock.",
      ["leave", "to leave", "left"],
      1,
      "У пасиві після be seen повертається to: was seen to leave (або was seen leaving).",
      { "0": "Без to — тільки в активі: I saw him leave." },
    ),
    choice(
      "e4",
      "I hate ___ by notifications when I'm trying to concentrate.",
      ["interrupting", "being interrupted", "to interrupt"],
      1,
      "Перебивають мене (by notifications) → пасивний герундій being interrupted.",
    ),
    choice(
      "e5",
      "The server seems ___ during the night: there are no logs after 2 a.m.",
      ["to crash", "crashing", "to have crashed"],
      2,
      "Дія відбулася раніше, ніж ми це помітили → перфектний інфінітив to have crashed.",
      { "0": "Seems to crash означало б «схоже, воно (регулярно) падає»." },
    ),
    gap(
      "e6",
      "This vulnerability needs to ___ fixed before the release.",
      ["be", "get"],
      "Пасивний інфінітив: to be + третя форма.",
      [
        m("Після to — базова форма be; been буває лише після have.", "been"),
        m("Після to стоїть be, а не being.", "being"),
      ],
    ),
    gap(
      "e7",
      "I remember ___ told about this change, but I can't find the email. (be)",
      ["being", "having been"],
      "Спогад про минуле → remember + герундій; сказали мені → пасивний герундій being told.",
      [
        m(
          "Remember to do — «не забути зробити». Спогад — це remember + -ing: being told.",
          "to be",
        ),
        m("Після remember потрібна форма на -ing: being.", "be", "been"),
      ],
      "be",
    ),
    gap(
      "e8",
      "She apologized for not ___ replied sooner.",
      ["having"],
      "Після прийменника — герундій; дія відбулася раніше → перфектний герундій having replied.",
      [
        m("Після прийменника for — форма на -ing: having.", "have", "to have"),
        m(
          "Being replied — це пасив («їй відповіли»), а відповідала вона сама: having replied.",
          "being",
        ),
      ],
    ),
    gap(
      "e9",
      "We could hear someone ___ on the door for several minutes. (knock)",
      ["knocking"],
      "Тривала, повторювана дія (for several minutes) → hear someone knocking.",
      [
        m("Після hear в активі to не ставлять.", "to knock"),
        m("Стукали кілька хвилин — це процес, тому -ing: knocking.", "knock"),
        m("Після додатка не буває минулого часу.", "knocked"),
      ],
      "knock",
    ),
    build(
      "e10",
      "Я бачив, як він видалив файл.",
      "I saw him delete the file",
      ["to", "deletes"],
      "See + додаток + інфінітив без to: без how і без to.",
    ),
    translate(
      "e11",
      "Я чув, як вона розмовляла з клієнтом.",
      [
        "I heard her talking to the client",
        "I heard her talking with the client",
        "I heard her speaking to the client",
        "I heard her speaking with the client",
        "I heard her talk to the client",
        "I heard her talk with the client",
        "I heard her speak to the client",
        "I heard her speak with the client",
        "I heard her talking to the customer",
        "I heard her speaking to the customer",
        "I could hear her talking to the client",
        "I could hear her speaking to the client",
        "I heard her talking to a client",
        "I heard her speaking to a client",
        "I heard her talking with a client",
        "I heard her talk to a client",
        "I heard her speak to a client",
      ],
      "Hear + додаток + -ing: розмова тривала, ти чув її частину.",
      [
        m(
          "Heard how she talked означає «почув, у який спосіб вона розмовляла». Потрібно heard her talking.",
          "I heard how she talked to the client",
          "I heard how she was talking to the client",
          "I heard how she spoke to the client",
          "I heard how she talked with the client",
        ),
        m(
          "Після hear в активі to не ставлять: heard her talking / talk.",
          "I heard her to talk to the client",
          "I heard her to speak to the client",
        ),
        m(
          "Після додатка не буває минулого часу: heard her talking.",
          "I heard her talked to the client",
          "I heard her spoke to the client",
        ),
        m(
          "I heard she talked означає «я чув (від когось), що вона розмовляла». Якщо чув саму розмову: heard her talking.",
          "I heard she talked to the client",
          "I heard that she talked to the client",
        ),
      ],
    ),
    translate(
      "e12",
      "Схоже, хтось змінив пароль.",
      [
        "Someone seems to have changed the password",
        "Somebody seems to have changed the password",
        "Someone appears to have changed the password",
        "Somebody appears to have changed the password",
        "It seems that someone has changed the password",
        "It seems someone has changed the password",
        "It seems that somebody has changed the password",
        "It seems somebody has changed the password",
        "It seems that someone changed the password",
        "It seems someone changed the password",
        "It appears that someone has changed the password",
        "It appears someone has changed the password",
        "It looks like someone has changed the password",
        "It looks like somebody has changed the password",
        "It looks like someone changed the password",
        "It looks as if someone has changed the password",
        "The password seems to have been changed",
        "The password appears to have been changed",
      ],
      "Пароль змінили раніше → seem + перфектний інфінітив: seems to have changed.",
      [
        m(
          "Seems to change — про теперішнє або регулярне. Дія вже відбулася: to have changed.",
          "Someone seems to change the password",
          "Somebody seems to change the password",
        ),
        m(
          "Після seems потрібен інфінітив: seems to have changed.",
          "Someone seems changed the password",
          "Someone seems have changed the password",
          "Someone seems to changed the password",
          "Somebody seems to changed the password",
        ),
        m(
          "Після it seems that потрібен підмет і повне речення: someone has changed.",
          "It seems that changed the password",
          "It seems changed the password",
        ),
      ],
    ),
    dictation(
      "e13",
      "I noticed the page flickering, and it appears to have been caused by the latest update.",
      "Notice + додаток + -ing і перфектний пасивний інфінітив: to have been caused.",
    ),
    write(
      "e14",
      "Напиши короткий звіт про інцидент (справжній або вигаданий): що ти помітив, побачив чи почув і що, схоже, сталося. Використай щонайменше три конструкції з дієсловами сприйняття (saw / heard / noticed / watched + додаток + do чи doing), два перфектні інфінітиви (seems / appears to have…) і один пасивний герундій (being + V3).",
      80,
      "Yesterday afternoon I noticed the checkout page loading very slowly. I opened the monitoring dashboard and watched the response time climb from one second to nine. A few minutes later I saw the payment service restart, and I heard a colleague complaining about the same problem on a call. The database appears to have run out of connections, and the limit seems to have been lowered during last week's migration. Nobody remembers being told about that change. I raised the limit and watched the response time drop back to normal. The setting needs to be documented so that this does not happen again.",
      "Уся дія — saw it restart; процес — noticed it loading. Те, що сталося раніше, — seems to have + V3.",
    ),
  ],
  cards: [
    c19(
      "catch-sight-of",
      "catch sight of",
      "помітити, побачити на мить",
      "I happened to catch sight of the error before the page reloaded.",
      "Я випадково помітив помилку, перш ніж сторінка перезавантажилася.",
      "Catch – caught – caught.",
    ),
    c19(
      "overhear",
      "overhear",
      "випадково почути (чужу розмову)",
      "I didn't mean to overhear your conversation.",
      "Я не хотів підслухати вашу розмову.",
      "Overhear sb say / saying sth — як і після hear.",
    ),
    c19(
      "catch-a-glimpse-of",
      "catch a glimpse of",
      "побачити мигцем",
      "We only managed to catch a glimpse of the new design during the demo.",
      "Під час демо ми лише мигцем побачили новий дизайн.",
    ),
    c19(
      "spot",
      "spot",
      "помітити, виявити",
      "A good reviewer can spot this kind of mistake in seconds.",
      "Добрий рев'ювер може помітити таку помилку за лічені секунди.",
      "Часто про те, що важко помітити: spot a bug, spot the difference.",
    ),
    c19(
      "witness",
      "witness",
      "бути свідком; свідок",
      "I've never had to witness such a chaotic release.",
      "Мені ще не доводилося бути свідком такого хаотичного релізу.",
    ),
    c19(
      "keep-an-eye-on",
      "keep an eye on",
      "наглядати за, стежити за",
      "Could you keep an eye on the error rate while I deploy?",
      "Можеш простежити за рівнем помилок, поки я деплою?",
    ),
    c19(
      "at-a-glance",
      "at a glance",
      "з першого погляду, одразу",
      "The dashboard lets you see the status of every service at a glance.",
      "Дашборд дає змогу з першого погляду побачити стан кожного сервісу.",
    ),
    c19(
      "stare-at",
      "stare at",
      "витріщатися, пильно дивитися на",
      "There's no point in continuing to stare at the same stack trace.",
      "Немає сенсу й далі витріщатися на той самий стек-трейс.",
    ),
    c19(
      "turn-a-blind-eye-to",
      "turn a blind eye to",
      "заплющувати очі на",
      "We can't turn a blind eye to failing tests any longer.",
      "Ми більше не можемо заплющувати очі на тести, що падають.",
    ),
    c19(
      "resent",
      "resent",
      "обурюватися, ображатися через",
      "People tend to resent being left out of important decisions.",
      "Люди зазвичай ображаються, коли їх не залучають до важливих рішень.",
      "Resent + -ing: resent being told, resent having to do it.",
    ),
  ],
  reading: {
    title: "Incident report: Tuesday evening",
    text: "On Tuesday evening I was working late when I noticed the dashboard flickering. At first I assumed it was my browser, so I refreshed the page and watched it load again. This time I saw the error rate jump from zero to forty per cent in under a minute.\n\nI called Marta, who was on duty. I could hear alarms going off in the background while we were talking. Neither of us remembered being warned about any maintenance, and nobody admitted to having touched the production config that day.\n\nWe looked at the logs together. The payment service appeared to have been restarted three times, and each time we watched it start, run for a few seconds and crash. The certificate seemed to have expired at 6 p.m. It should have been renewed automatically, but the renewal job turned out to have been disabled months earlier.\n\nMarta renewed the certificate by hand, and we saw the error rate drop back to zero. I don't mind being called in the evening, but I do resent having to fix something that was meant to be automated. The job has now been switched back on, and a reminder is going to be added to the team calendar as well.",
    glossary: [
      { en: "flicker", uk: "блимати, мерехтіти" },
      { en: "be on duty", uk: "чергувати" },
      { en: "go off (about an alarm)", uk: "спрацювати (про сигнал тривоги)" },
    ],
    questions: [
      q(
        "r1",
        "What did the author see after refreshing the page?",
        [
          "The dashboard stopped loading completely.",
          "The error rate rose sharply within a minute.",
          "A maintenance warning appeared.",
        ],
        1,
        "This time I saw the error rate jump from zero to forty per cent in under a minute.",
      ),
      q(
        "r2",
        "Why was the certificate not renewed automatically?",
        [
          "The renewal job had been disabled months earlier.",
          "Marta had changed the production config that day.",
          "The payment service had been restarted three times.",
        ],
        0,
        "The renewal job turned out to have been disabled months earlier.",
      ),
      q(
        "r3",
        "What does the author resent?",
        [
          "Being called in the evening.",
          "Not being warned about the maintenance.",
          "Having to fix by hand something that should be automated.",
        ],
        2,
        "I don't mind being called in the evening, but I do resent having to fix something that was meant to be automated.",
      ),
    ],
  },
  speaking: {
    topic: "Що я бачив і чув: розповідаю про інцидент",
    prompt: tutorPrompt({
      level: "b2",
      topic:
        "describing what I saw, heard and noticed during an incident at work or an unusual event",
      focus:
        "verbs of perception with object + bare infinitive (I saw it crash) versus object + -ing (I saw it loading); passive gerunds (being told), perfect and passive infinitives (seems to have crashed, needs to be fixed)",
      steps: [
        "Ask me to describe a recent incident, outage or strange bug step by step: what I noticed first, what I saw and heard next. Ask follow-up questions such as 'Did you see it happen or was it already happening?'",
        "Then ask what seems to have caused it, so that I use 'seems / appears to have + past participle', and ask what needs to be done now.",
        "Finally ask about my preferences at work with questions that need passive gerunds: what I hate, don't mind, enjoy or remember (being interrupted, being asked for help, being praised, being told what to do).",
      ],
      watch:
        "'to' after perception verbs ('I saw him to leave'), 'I saw how he left' instead of 'I saw him leave', a past form after the object ('I heard her said'), 'seems to crashed' instead of 'seems to have crashed', a missing 'be' in passive infinitives ('needs to fixed'), and active gerunds where the passive is needed ('I hate interrupting' meaning 'being interrupted')",
      start:
        "Tell me about the last time something went wrong at work or at home. What was the first thing you noticed?",
    }),
    phrases: [
      { en: "I saw the whole thing happen.", uk: "Я бачив усе від початку до кінця." },
      {
        en: "I noticed the page loading slowly.",
        uk: "Я помітив, що сторінка повільно завантажується.",
      },
      { en: "It seems to have been caused by the update.", uk: "Схоже, це спричинило оновлення." },
      { en: "I don't remember being told about it.", uk: "Не пам'ятаю, щоб мені про це казали." },
      {
        en: "I don't mind being asked for help.",
        uk: "Я не проти, коли мене просять про допомогу.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/verbs-followed-ing-or-infinitive-change-meaning",
      "Verbs followed by '-ing' or infinitive to change meaning",
      "граматика",
      "Дієслова, після яких -ing та інфінітив означають різне (remember, stop, try): зверни увагу на remember doing.",
    ),
    bc(
      "grammar/c1/advanced-passives-review",
      "Advanced passives review",
      "граматика C1",
      "Складні пасиви на кшталт is said to have done: шукай у прикладах перфектні та пасивні інфінітиви.",
    ),
  ],
};

const c20 = cardsFor("b2-20");
const b2_20: Lesson = {
  id: "b2-20",
  level: "b2",
  title: "It seems to be working",
  goal: "Можу висловити критику, сумнів чи незгоду м'яко й дипломатично — на код-рев'ю та в розмові з клієнтом.",
  minutes: 30,
  grammar:
    "Пом'якшення: seem / appear (+ to be, to have done, It seems that), tend to, be likely to, might want to, I'm afraid, a bit / slightly / somewhat, would; обережна незгода",
  vocabulary: "Дипломатична мова",
  theory: [
    h("Навіщо пом'якшувати"),
    p(
      "Пряме твердження англійською часто звучить різкіше, ніж українською: This is wrong або You must change it сприймаються як наказ чи докір. Тому в рев'ю, листах і розмовах із клієнтом твердження **пом'якшують** (це називають hedging): показують, що це твоя оцінка, а не остаточний вирок, і залишають співрозмовникові простір для відповіді.",
    ),
    table(
      ["Прямо", "Дипломатично"],
      [
        ["This is wrong.", "This **doesn't seem** quite right. / I'm **not sure** this is right."],
        ["It's slow.", "It **seems a bit** slow. / It **tends to be** slow on mobile."],
        ["You must add tests.", "You **might want to** add some tests."],
        ["I disagree.", "**I'm not sure I agree.** / **I see your point, but**…"],
        ["We can't do it by Friday.", "**I'm afraid** we won't be able to do it by Friday."],
      ],
    ),
    h("Seem і appear"),
    table(
      ["Конструкція", "Приклад"],
      [
        ["seem + прикметник", "The page **seems slow**. He **seems (to be) tired**."],
        ["seem + to do / to be", "It **seems to work**. There **seems to be** a problem."],
        ["seem + to be doing", "The cache **seems to be working** now."],
        ["seem + to have done", "The server **appears to have restarted**."],
        ["It seems (that) + речення", "**It seems that** the client has changed their mind."],
        ["It seems as if / like + речення", "**It seems as if** nobody has read the brief."],
      ],
    ),
    p(
      "**Appear** означає те саме, що seem, але звучить формальніше й типове для письма. Заперечення зазвичай ставлять на початку: It **doesn't seem to** work (частіше, ніж It seems not to work). Seem — дієслово стану, тож у Continuous воно не вживається: ~~It is seeming~~.",
    ),
    warn(
      "Після seem іде **інфінітив**, а не -ing і не that: ~~It seems working~~ → It seems **to be working**. ~~He seems that he is tired~~ → **He seems** tired / **It seems that** he is tired. Після It seems that обов'язковий підмет: ~~It seems that is broken~~ → It seems that **it** is broken.",
    ),
    h("Tend to, be likely to, might want to"),
    table(
      ["Вислів", "Значення", "Приклад"],
      [
        [
          "**tend to** + do",
          "зазвичай, має схильність (замість always)",
          "Large pull requests **tend to** take longer to review.",
        ],
        [
          "**be likely to** + do",
          "імовірно (замість will)",
          "The release **is likely to** be delayed.",
        ],
        [
          "**be unlikely to** + do",
          "навряд чи (замість won't)",
          "This **is unlikely to** solve the problem.",
        ],
        [
          "**might / may want to** + do",
          "м'яка порада (замість should / must)",
          "You **might want to** rename this variable.",
        ],
        ["**could / might** + do", "обережне припущення", "This **could** cause problems later."],
      ],
    ),
    h("Would і минулий час як пом'якшувачі"),
    ex(
      ["I'd say it's a little too complicated.", "Я б сказав, що це трохи заскладно."],
      [
        "I would suggest splitting this into two functions.",
        "Я б запропонував розбити це на дві функції.",
      ],
      ["It would be better to discuss this on a call.", "Було б краще обговорити це на дзвінку."],
      [
        "Wouldn't it be simpler to use the existing hook?",
        "Хіба не простіше було б узяти наявний хук?",
      ],
      [
        "I was wondering if we could move the deadline.",
        "Я хотів запитати, чи не могли б ми перенести дедлайн.",
      ],
    ),
    p(
      "**Would** перетворює твердження на думку (I'd say, I'd argue, I'd suggest, I wouldn't recommend), а минулий час (I **was wondering**, I **wanted** to ask) робить прохання менш наполегливим. Після suggest і recommend стоїть **-ing** або that: I'd suggest **adding** / that we **add** — але не ~~suggest to add~~.",
    ),
    h("Маленькі слова, що знижують градус"),
    table(
      ["Слово", "Як уживати", "Приклад"],
      [
        ["a bit / a little", "+ прикметник, розмовно", "It's **a bit** confusing."],
        ["slightly", "+ прикметник, нейтрально", "The text is **slightly** too long."],
        ["somewhat", "+ прикметник, формально", "The results were **somewhat** disappointing."],
        ["a bit of a + іменник", "перед іменником", "That's **a bit of a** problem."],
        [
          "not very / not quite / not entirely",
          "замість прямого негативу",
          "It's **not quite** what we agreed. I'm **not entirely** convinced.",
        ],
      ],
    ),
    p(
      "**I'm afraid** пом'якшує погану новину чи відмову і стоїть на початку або наприкінці речення: **I'm afraid** that's not possible. We've run out of budget, **I'm afraid**. Короткі відповіді: **I'm afraid so** (на жаль, так) і **I'm afraid not** (на жаль, ні).",
    ),
    h("Обережна незгода"),
    ex(
      [
        "I see your point, but I'm not sure it will scale.",
        "Я розумію твою думку, але не впевнений, що це масштабуватиметься.",
      ],
      [
        "I'm not convinced that this is the best approach.",
        "Я не переконаний, що це найкращий підхід.",
      ],
      [
        "I may be wrong, but this looks like a race condition.",
        "Можливо, я помиляюся, але це схоже на стан гонитви.",
      ],
      ["I'm afraid I can't agree with that.", "Боюся, я не можу з цим погодитися."],
      ["That's true to some extent, but…", "Певною мірою це так, але…"],
    ),
    warn(
      "Типові помилки: ~~I am not agree~~ → I **don't agree** / I'm **not sure I agree**. ~~I afraid~~ → **I'm** afraid. ~~I'm afraid, but we can't~~ → I'm afraid we can't (без but). ~~It is likely that will fail~~ → It **is likely to fail** / It is likely that **it** will fail. ~~It tends being slow~~ → It tends **to be** slow.",
    ),
    tip(
      "Не перестарайся: один-два пом'якшувачі на речення достатньо. I think it might possibly perhaps be a bit slow звучить невпевнено. А от факти, цифри й дедлайни називай прямо: The build takes 14 minutes.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "The cache ___ to be working: the response time has dropped by half.",
      ["seems", "seems like", "is seeming"],
      0,
      "Seem + to-інфінітив: seems to be working.",
      {
        "1": "Seems like потребує речення або іменника: It seems like the cache is working.",
        "2": "Seem — дієслово стану, Continuous не вживається.",
      },
    ),
    choice(
      "e2",
      "___ that the client has changed their mind again.",
      ["He seems", "It seems", "There seems"],
      1,
      "Перед that-реченням стоїть формальний підмет it: It seems that…",
    ),
    choice(
      "e3",
      "You ___ want to double-check the figures before you send the report.",
      ["ought", "are likely", "might"],
      2,
      "Might want to — м'яка порада замість should.",
    ),
    choice(
      "e4",
      "Which comment is the most diplomatic way to point out a problem in a code review?",
      [
        "This is wrong. Rewrite it.",
        "I'm not sure this handles an empty list. It might be worth adding a check.",
        "You forgot about the empty list again.",
      ],
      1,
      "I'm not sure… і it might be worth… пом'якшують зауваження й водночас пропонують рішення.",
    ),
    choice(
      "e5",
      "'Can you deliver it by Friday?' — '___. We need at least another week.'",
      ["I'm afraid so", "I'm not afraid", "I'm afraid not"],
      2,
      "Ввічлива відмова: I'm afraid not — «на жаль, ні».",
      { "0": "I'm afraid so означає «на жаль, так»." },
    ),
    gap(
      "e6",
      "Large pull requests ___ to take much longer to review. (tend)",
      ["tend"],
      "Pull requests — множина, загальна закономірність → tend to take.",
      [
        m("Підмет у множині, тому без -s: tend.", "tends"),
        m(
          "Tend — звичайне дієслово, be перед ним не потрібне: requests tend to.",
          "are tend",
          "are tending",
        ),
      ],
      "tend",
    ),
    gap(
      "e7",
      "The server appears to have ___ restarted during the night. (be)",
      ["been"],
      "Сервер перезапустили → перфектний пасивний інфінітив: to have been restarted.",
      [
        m("Після have — третя форма been, а не being.", "being"),
        m("Після have потрібна третя форма: been.", "be", "was"),
      ],
      "be",
    ),
    gap(
      "e8",
      "To be honest, the new layout is a ___ confusing on mobile.",
      ["bit", "little", "tad", "touch"],
      "A bit / a little + прикметник пом'якшує критику.",
      [
        m(
          "A few вживають зі злічуваними іменниками, а не з прикметниками: a bit confusing.",
          "few",
        ),
        m(
          "Slightly і somewhat уживаються без артикля a: slightly confusing.",
          "slightly",
          "somewhat",
        ),
      ],
    ),
    gap(
      "e9",
      "The release is likely ___ delayed, I'm afraid: two testers are off sick. (be)",
      ["to be"],
      "Be likely + to-інфінітив; реліз відкладуть → пасив: likely to be delayed.",
      [
        m("Після likely потрібен інфінітив із to: to be.", "be", "being"),
        m(
          "Will be можливе лише в конструкції It is likely that the release will be delayed.",
          "will be",
          "that",
        ),
      ],
      "be",
    ),
    build(
      "e10",
      "Здається, є проблема з автентифікацією.",
      "There seems to be a problem with authentication",
      ["seem", "are"],
      "There seems to be + іменник в однині.",
    ),
    translate(
      "e11",
      "Боюся, я не можу з цим погодитися.",
      [
        "I'm afraid I can't agree with that",
        "I'm afraid I can't agree with this",
        "I'm afraid that I can't agree with that",
        "I'm afraid that I can't agree with this",
        "I'm afraid I can't agree",
        "I'm afraid I can't agree with it",
        "I'm afraid I don't agree with that",
        "I'm afraid I don't agree with this",
        "I'm afraid I have to disagree with that",
        "I'm afraid I have to disagree",
        "I'm afraid I disagree",
        "I'm afraid I disagree with that",
        "I'm afraid I disagree with this",
        "I'm afraid I don't agree",
      ],
      "I'm afraid + повне речення, без but.",
      [
        m(
          "Agree — дієслово, тому can't agree / don't agree, а не am not agree.",
          "I'm afraid I am not agree with that",
          "I'm afraid I am not agree with this",
          "I'm afraid I am not agree",
        ),
        m(
          "Потрібне дієслово be: I'm afraid.",
          "I afraid I can't agree with that",
          "I afraid I can't agree with this",
          "I afraid I can't agree",
        ),
        m(
          "Після I'm afraid не ставлять but.",
          "I'm afraid but I can't agree with that",
          "I'm afraid but I can't agree with this",
        ),
      ],
    ),
    translate(
      "e12",
      "Схоже, сервер працює повільніше, ніж зазвичай.",
      [
        "The server seems to be running slower than usual",
        "The server seems to be running more slowly than usual",
        "The server seems to be working slower than usual",
        "The server seems to be working more slowly than usual",
        "The server appears to be running slower than usual",
        "The server appears to be running more slowly than usual",
        "The server appears to be working slower than usual",
        "The server seems to run slower than usual",
        "The server seems slower than usual",
        "It seems that the server is running slower than usual",
        "It seems the server is running slower than usual",
        "It seems that the server is running more slowly than usual",
        "It seems that the server is working slower than usual",
        "It seems the server is working slower than usual",
        "It appears that the server is running slower than usual",
        "It looks like the server is running slower than usual",
        "It looks like the server is working slower than usual",
        "It looks as if the server is running slower than usual",
        "The server appears to be working more slowly than usual",
        "The server seems to be slower than usual",
        "The server seems to work slower than usual",
        "The server seems to run more slowly than usual",
        "It seems the server is running more slowly than usual",
        "It seems that the server is working more slowly than usual",
        "It seems the server is working more slowly than usual",
        "It seems that the server is slower than usual",
        "It seems the server is slower than usual",
        "It appears the server is running slower than usual",
        "It looks like the server is running more slowly than usual",
        "It looks like the server is working more slowly than usual",
        "It looks like the server is slower than usual",
      ],
      "Процес триває зараз → seems to be running; або It seems (that) + повне речення.",
      [
        m(
          "Після seems — інфінітив: seems to be running, а не seems running.",
          "The server seems running slower than usual",
          "The server seems working slower than usual",
        ),
        m(
          "Seem не вживається в Continuous: The server seems…",
          "The server is seeming to run slower than usual",
          "The server is seeming to be running slower than usual",
        ),
        m(
          "З that потрібен підмет it: It seems that the server is…",
          "The server seems that is running slower than usual",
          "The server seems that it is running slower than usual",
        ),
      ],
    ),
    dictation(
      "e13",
      "I may be wrong, but this approach seems to be slightly more complicated than it needs to be.",
      "Три пом'якшувачі: I may be wrong, seems to be, slightly.",
    ),
    write(
      "e14",
      "Колега надіслав пул-реквест, у якому тобі не подобаються три речі (наприклад, завелика функція, немає тестів, незрозумілі назви). Напиши ввічливий коментар до рев'ю: почни з того, що зроблено добре, а потім м'яко вислови зауваження. Використай seem або appear, tend to, might want to, would, I'm afraid і щонайменше два пом'якшувальні слова (a bit, slightly, somewhat, not quite).",
      80,
      "Thanks for this, the feature seems to be working well and the UI looks great. I have a few small comments. The submit handler is a bit long, so you might want to split it into two smaller functions. Functions like this tend to become hard to test later. Some of the variable names are slightly confusing: I'd suggest renaming 'data2' to something more descriptive. There don't seem to be any tests for the error state. I may be wrong, but it looks as if an empty response would break the form. I'm afraid I can't approve it just yet, but it would be easy to fix. Happy to discuss it on a call if that's easier.",
      "Спочатку позитив, потім зауваження через seem, might want to, I'd suggest, a bit / slightly — і завжди з пропозицією рішення.",
    ),
  ],
  cards: [
    c20(
      "not-necessarily",
      "not necessarily",
      "не обов'язково",
      "A bigger team is not necessarily a faster one.",
      "Більша команда — не обов'язково швидша.",
      "М'яка незгода однією фразою: 'So it's a bug?' — 'Not necessarily.'",
    ),
    c20(
      "be-inclined-to",
      "be inclined to",
      "схилятися до (думки, рішення)",
      "I would be inclined to wait for the next release.",
      "Я б радше почекав наступного релізу.",
      "Ще м'якше, ніж I think: I'm inclined to agree.",
    ),
    c20(
      "have-reservations-about",
      "have reservations about",
      "мати сумніви щодо",
      "I still have reservations about moving everything to one server.",
      "У мене досі є сумніви щодо перенесення всього на один сервер.",
    ),
    c20(
      "with-all-due-respect",
      "with all due respect",
      "з усією повагою (перед незгодою)",
      "Well, with all due respect, I don't think the data supports that.",
      "Що ж, з усією повагою, я не думаю, що дані це підтверджують.",
      "Сигнал сильної незгоди: вживай обережно, може звучати холодно.",
    ),
    c20(
      "come-across-as",
      "come across as",
      "справляти враження, видаватися",
      "Short messages can come across as rude.",
      "Короткі повідомлення можуть видаватися грубими.",
    ),
    c20(
      "constructive-criticism",
      "constructive criticism",
      "конструктивна критика",
      "She is always open to constructive criticism of her designs.",
      "Вона завжди відкрита до конструктивної критики своїх дизайнів.",
      "Criticism незлічуване: some criticism, а не ~~a criticism~~ у цьому значенні.",
    ),
    c20(
      "tactful",
      "tactful",
      "тактовний",
      "Try to be tactful when you comment on someone's code.",
      "Намагайся бути тактовним, коли коментуєш чийсь код.",
    ),
    c20(
      "blunt",
      "blunt",
      "прямолінійний, різкий",
      "Sorry to be blunt, but this estimate is unrealistic.",
      "Вибач за прямоту, але ця оцінка нереалістична.",
      "To be blunt, … — «скажу прямо».",
    ),
    c20(
      "soften-the-blow",
      "soften the blow",
      "пом'якшити удар (погану новину)",
      "He started with some praise to soften the blow.",
      "Він почав із похвали, щоб пом'якшити удар.",
    ),
    c20(
      "as-far-as-i-can-tell",
      "as far as I can tell",
      "наскільки я можу судити",
      "The issue only affects Safari, as far as I can tell.",
      "Наскільки я можу судити, проблема стосується лише Safari.",
    ),
  ],
  reading: {
    title: "Feedback on the first prototype",
    text: "Hi Daniel,\n\nThanks for sending the prototype so quickly. Overall it looks very promising, and the team seems to have understood the brief well.\n\nI have a few comments, if that's all right. The home page appears to load somewhat slowly on mobile. It might be worth compressing the images, as large photos tend to be the main cause. The menu is also a bit confusing: I'm not entirely sure users would find the pricing page without help. You might want to move it to the top level.\n\nAs for the colors, I see your point about making the brand look modern, but I'm afraid the bright green is not quite what our clients would expect. They tend to be fairly conservative, so a slightly darker shade would probably work better. I may be wrong, of course, and I'd be happy to look at alternatives.\n\nFinally, the deadline. It seems that the legal texts are unlikely to be ready before the end of the month, so I was wondering if we could move the launch by a week. I realize this is a bit of a nuisance, and I'm sorry about that.\n\nWould Thursday suit you for a short call?\n\nBest regards,\nHelen",
    glossary: [
      { en: "promising", uk: "багатонадійний, перспективний" },
      { en: "shade", uk: "відтінок" },
      { en: "nuisance", uk: "прикрість, незручність" },
    ],
    questions: [
      q(
        "r1",
        "What does Helen think is probably making the home page slow?",
        ["the confusing menu", "large images", "the bright colors"],
        1,
        "It might be worth compressing the images, as large photos tend to be the main cause.",
      ),
      q(
        "r2",
        "Why does Helen object to the bright green?",
        [
          "It does not look modern enough.",
          "It is hard to read on mobile.",
          "Her clients are fairly conservative and would not expect it.",
        ],
        2,
        "The bright green is not quite what our clients would expect. They tend to be fairly conservative.",
      ),
      q(
        "r3",
        "What does Helen ask for at the end of the email?",
        [
          "To postpone the launch by a week.",
          "To have the legal texts ready sooner.",
          "To cancel Thursday's call.",
        ],
        0,
        "I was wondering if we could move the launch by a week.",
      ),
    ],
  },
  speaking: {
    topic: "Дипломатично: критикую, сумніваюся й не погоджуюся",
    prompt: tutorPrompt({
      level: "b2",
      topic: "giving diplomatic feedback in a code review and disagreeing politely with a client",
      focus:
        "hedging and softening: seem / appear + to-infinitive, It seems that, tend to, be likely to, might want to, I'm afraid, a bit / slightly / somewhat, would (I'd say, I'd suggest), tentative disagreement (I see your point, but… / I'm not sure I agree)",
      steps: [
        "Give me six blunt sentences ONE at a time (for example 'This code is bad', 'You are wrong', 'We can't do it', 'Your design is ugly') and ask me to say each of them diplomatically.",
        "Then role-play: you are a client who wants an unrealistic deadline and several extra features for free. I have to refuse and disagree politely. Push back two or three times so that I need different softening phrases.",
        "Finally ask my honest opinion about a tool or a trend in web development and gently disagree with me, so that I defend my view without sounding rude.",
      ],
      watch:
        "'I am not agree' instead of 'I don't agree', 'it seems working' instead of 'it seems to be working', 'he seems that…', 'I afraid' without 'am', 'I'm afraid, but…', 'suggest to do' instead of 'suggest doing', and statements that are too direct for a professional context ('you must', 'this is wrong')",
      start:
        "Let's practice diplomatic English. I'll give you a very direct sentence, and you make it softer. Here is the first one: 'Your code is too complicated.'",
    }),
    phrases: [
      { en: "It seems to be working now.", uk: "Схоже, зараз це працює." },
      { en: "You might want to add a few tests.", uk: "Можливо, варто додати кілька тестів." },
      {
        en: "I see your point, but I'm not sure I agree.",
        uk: "Я розумію твою думку, але не впевнений, що згоден.",
      },
      { en: "I'm afraid that won't be possible.", uk: "Боюся, це буде неможливо." },
      {
        en: "I may be wrong, but it looks a bit risky.",
        uk: "Можливо, я помиляюся, але це виглядає трохи ризиковано.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/future-degrees-certainty",
      "Future: degrees of certainty",
      "граматика",
      "Як говорити про майбутнє з різним ступенем упевненості: likely to, might, probably.",
    ),
    bc(
      "reading/b2/cultural-expectations-leadership",
      "Cultural expectations and leadership",
      "читання B2",
      "Текст рівня B2 про культурні відмінності в роботі: звертай увагу на обережні формулювання.",
    ),
  ],
};

const c21 = cardsFor("b2-21");
const b2_21: Lesson = {
  id: "b2-21",
  level: "b2",
  title: "Far better, slightly slower",
  goal: "Можу точно порівняти два рішення: сказати, наскільки одне краще за інше, показати залежність (the more… the more) і не плутати as та like.",
  minutes: 30,
  grammar:
    "Порівняння: підсилення й послаблення (far / much / a lot / slightly / a bit, by far the best, nowhere near as… as, not nearly as), the more… the more, twice as fast as, as / like",
  vocabulary: "Порівняння рішень",
  theory: [
    h("Наскільки більший: слова перед компаративом"),
    p(
      "Сам компаратив (faster, more reliable) каже лише, що різниця є. Щоб показати, **яка вона завбільшки**, перед ним ставлять підсилювач або послаблювач.",
    ),
    table(
      ["Різниця", "Слова", "Приклад"],
      [
        [
          "велика",
          "**much, far, a lot, considerably, significantly**; розмовне way",
          "The new parser is **far** faster. It's **a lot** more reliable.",
        ],
        [
          "мала",
          "**slightly, a bit, a little, marginally**",
          "It's **slightly** cheaper. The build is **a bit** slower.",
        ],
        ["«ще»", "**even**", "The second version is **even** worse."],
        [
          "жодної / чи є взагалі",
          "**no, any** (у запитаннях і запереченнях)",
          "It's **no** better than before. Is it **any** faster?",
        ],
      ],
    ),
    warn(
      "**Very** перед компаративом не стоїть: ~~very faster~~, ~~very more expensive~~ → **much** faster, **far** more expensive. І не подвоюй компаратив: ~~more better~~, ~~much more easier~~ → much **better**, much **easier**.",
    ),
    p(
      "З іменниками: **far more** options, **many more** users (злічувані), **much more** time (незлічувані), **far fewer** bugs, **much less** memory.",
    ),
    h("Суперлатив: by far the best"),
    ex(
      [
        "This is by far the best library we've tried.",
        "Це безперечно найкраща бібліотека з тих, що ми пробували.",
      ],
      ["It's easily the fastest option.", "Це однозначно найшвидший варіант."],
      ["It's the second largest city in the country.", "Це друге за величиною місто в країні."],
      ["It's one of the most common mistakes.", "Це одна з найпоширеніших помилок."],
    ),
    p(
      "Суперлатив підсилюють **by far** та **easily**, а не very чи much: ~~the much best~~, ~~far the best~~ → **by far** the best. Після **one of the** + суперлатив іменник стоїть у множині: one of the best **tools**.",
    ),
    h("As… as: однаково, майже, зовсім не"),
    table(
      ["Значення", "Форма", "Приклад"],
      [
        [
          "так само",
          "(just) **as** + прикметник + **as**",
          "Vue is **just as** capable **as** React.",
        ],
        [
          "майже так само",
          "**almost / nearly as**… as",
          "It's **nearly as** fast **as** the native app.",
        ],
        ["трохи менш", "**not quite as**… as", "It's **not quite as** stable **as** I hoped."],
        [
          "набагато менш",
          "**not nearly as**… as, **nowhere near as**… as",
          "Staging is **nowhere near as** powerful **as** production.",
        ],
        [
          "у стільки-то разів",
          "**twice / three times / half as**… as",
          "It's **twice as** fast **as** the old one. It costs **half as** much.",
        ],
      ],
    ),
    p(
      "У середині конструкції стоїть **звичайна** форма прикметника чи прислівника, а друга частина — завжди **as**, не than: ~~as faster as~~, ~~as fast than~~, ~~twice as fast than~~ → **as fast as**. З кількістю: twice **as many** users, three times **as much** traffic.",
    ),
    warn(
      "«Удвічі швидший» — це **twice as fast as**, а не ~~twice faster than~~. Після three times, ten times компаратив уже можливий: three times **as fast as** = three times **faster than**. Із twice і half — тільки as… as.",
    ),
    h("The more… the more"),
    p(
      "Залежність «що (чим)… то (тим)…» передають двома частинами з **the + компаратив** на початку кожної. Порядок слів прямий: the + компаратив + підмет + присудок.",
    ),
    ex(
      ["The more I read, the less I understand.", "Що більше я читаю, то менше розумію."],
      ["The longer we wait, the harder it will be.", "Що довше ми чекаємо, то важче буде."],
      [
        "The more complex the code, the harder it is to maintain.",
        "Що складніший код, то важче його підтримувати.",
      ],
      [
        "The more tests we write, the fewer bugs we get.",
        "Що більше тестів ми пишемо, то менше багів маємо.",
      ],
      ["The sooner, the better.", "Що швидше, то краще."],
    ),
    warn(
      "Артикль **the** потрібен в обох частинах, а прикметник стоїть одразу після нього: ~~More you practice, you get better~~, ~~The more the code is complex~~ → **The more** you practice, **the better** you get. **The more complex** the code is…",
    ),
    h("As чи like"),
    table(
      ["Слово", "Значення", "Приклад"],
      [
        [
          "**like** + іменник / займенник",
          "схожий на, подібно до",
          "It works **like** a spreadsheet. She codes **like** a senior.",
        ],
        [
          "**as** + іменник",
          "у ролі, як (ким чи чим це справді є)",
          "He works **as** a QA engineer. We use it **as** a fallback.",
        ],
        [
          "**as** + речення",
          "як (так, як)",
          "**As** I said, the deadline hasn't changed. Do **as** you like.",
        ],
        [
          "**like** / **such as** + приклади",
          "наприклад, такі як",
          "Frameworks **like** Next.js and Remix…",
        ],
        ["**as if / as though** + речення", "наче, ніби", "It looks **as if** the cache is empty."],
        ["the same **as**", "такий самий, як", "The API is the same **as** before."],
      ],
    ),
    p(
      "Порівняй: He works **as** a manager — він і є менеджер. He works **like** a manager — він не менеджер, але поводиться схоже. У розмовній мові like перед реченням трапляється часто (Like I said…), проте в листах і документації пиши **as**.",
    ),
    warn(
      "Типові помилки: ~~the same like~~ → the same **as**. ~~I work like a developer~~ (про свою посаду) → I work **as** a developer. ~~How I said~~, ~~How you know~~ → **As** I said, **As** you know. ~~Like for me~~ → **As** for me.",
    ),
    tip(
      "У технічному порівнянні називай і напрям, і розмір різниці: не просто Option B is faster, а Option B is **slightly** faster but **considerably** more expensive. Так читач одразу бачить, чи варта різниця уваги.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "The new parser is ___ faster than the old one.",
      ["very", "far", "too"],
      1,
      "Компаратив підсилюють far / much / a lot, але не very.",
      { "0": "Very стоїть лише перед звичайною формою: very fast." },
    ),
    choice(
      "e2",
      "This is ___ the best charting library we've tried so far.",
      ["more", "a lot", "by far"],
      2,
      "Суперлатив підсилює by far: by far the best.",
    ),
    choice(
      "e3",
      "Our staging server is ___ as powerful as the production one.",
      ["nowhere near", "far", "much"],
      0,
      "Nowhere near as… as — «і близько не такий… як».",
      { "1": "Far і much підсилюють компаратив (far more powerful), а не as… as." },
    ),
    choice(
      "e4",
      "She has been working here ___ a QA engineer since 2022.",
      ["like", "as", "how"],
      1,
      "Посада, справжня роль → work as.",
      {
        "0": "Work like a QA engineer означало б «працює подібно до тестувальника», не будучи ним.",
      },
    ),
    choice(
      "e5",
      "The more tests we write, ___ bugs reach production.",
      ["fewer", "the fewest", "the fewer"],
      2,
      "В обох частинах потрібне the + компаратив: the more…, the fewer…",
    ),
    gap(
      "e6",
      "The new build is ___ as fast as the previous one: 40 seconds instead of 80. (×2)",
      ["twice", "two times"],
      "Удвічі → twice as fast as.",
      [
        m("Double не вживається в конструкції as… as: twice as fast.", "double"),
        m("Перед as… as стоїть лише множник: twice, без more.", "twice more", "two times more"),
      ],
      "×2",
    ),
    gap(
      "e7",
      "The longer we wait, the ___ it will be to migrate. (hard)",
      ["harder"],
      "The + компаратив у другій частині: the harder.",
      [
        m("Hard — короткий прикметник: harder, а не more hard.", "more hard", "more harder"),
        m("Тут потрібен компаратив, а не суперлатив: the harder.", "hardest"),
        m("Після the тут стоїть компаратив: harder.", "hard"),
      ],
      "hard",
    ),
    gap(
      "e8",
      "___ I mentioned in my last email, the deadline hasn't changed.",
      ["As"],
      "Перед реченням (I mentioned) у письмі стоїть as: As I mentioned…",
      [
        m("Like перед реченням — лише розмовний варіант; у листі пиши as.", "Like"),
        m("How означає «яким чином». «Як я вже згадував» — As I mentioned.", "How"),
      ],
    ),
    gap(
      "e9",
      "Remote meetings are not nearly as productive ___ face-to-face ones.",
      ["as"],
      "Конструкція as… as: друга частина — завжди as.",
      [
        m(
          "Than стоїть після компаратива (more productive than). Після as + прикметник — as.",
          "than",
        ),
        m("У конструкції as… as друга частина — as, а не like.", "like"),
      ],
    ),
    build(
      "e10",
      "Що складніший код, то важче його підтримувати.",
      "The more complex the code the harder it is to maintain",
      ["than", "hard"],
      "The + компаратив + підмет, the + компаратив + підмет + присудок.",
      [
        "The more complex the code the harder to maintain",
        "The more complex the code is the harder to maintain",
      ],
    ),
    translate(
      "e11",
      "Цей підхід набагато простіший за попередній.",
      [
        "This approach is much simpler than the previous one",
        "This approach is far simpler than the previous one",
        "This approach is a lot simpler than the previous one",
        "This approach is way simpler than the previous one",
        "This approach is considerably simpler than the previous one",
        "This approach is significantly simpler than the previous one",
        "This approach is much easier than the last one",
        "This approach is a lot simpler than the previous approach",
        "This approach is much easier than the previous one",
        "This approach is far easier than the previous one",
        "This approach is a lot easier than the previous one",
        "This approach is much more simple than the previous one",
        "This approach is much simpler than the last one",
        "This approach is far simpler than the last one",
        "This approach is a lot simpler than the last one",
        "This approach is much simpler than the previous approach",
        "This approach is far simpler than the previous approach",
      ],
      "Велика різниця → much / far / a lot + компаратив + than.",
      [
        m(
          "Very не стоїть перед компаративом: much simpler.",
          "This approach is very simpler than the previous one",
          "This approach is very easier than the previous one",
        ),
        m(
          "Подвійний компаратив: або simpler, або more simple.",
          "This approach is much more simpler than the previous one",
          "This approach is more simpler than the previous one",
          "This approach is much more easier than the previous one",
        ),
        m(
          "Пропущено «набагато»: much / far / a lot simpler.",
          "This approach is simpler than the previous one",
          "This approach is easier than the previous one",
        ),
      ],
    ),
    translate(
      "e12",
      "Новий сервер удвічі швидший за старий.",
      [
        "The new server is twice as fast as the old one",
        "The new server is two times as fast as the old one",
        "The new server is twice as quick as the old one",
        "The new server is two times faster than the old one",
        "The new server is twice as fast as the old server",
        "The new server is twice as fast as the old",
      ],
      "Удвічі → twice as + прикметник + as.",
      [
        m(
          "Із twice компаратив не вживають: twice as fast as.",
          "The new server is twice faster than the old one",
          "The new server is twice faster than the old server",
          "The new server is twice quicker than the old one",
          "The new server is twice more fast than the old one",
        ),
        m(
          "Друга частина конструкції — as, а не than: as fast as.",
          "The new server is twice as fast than the old one",
          "The new server is two times as fast than the old one",
        ),
        m(
          "У середині as… as — звичайна форма: as fast as.",
          "The new server is twice as faster as the old one",
          "The new server is twice as faster than the old one",
        ),
      ],
    ),
    dictation(
      "e13",
      "The second option is slightly cheaper, but it is nowhere near as reliable as the first one.",
      "Мала різниця — slightly cheaper; велика — nowhere near as reliable as.",
    ),
    write(
      "e14",
      "Порівняй два інструменти, фреймворки або підходи, з якими ти працював (наприклад, два редактори, дві CMS, REST і GraphQL). Використай щонайменше два підсилені компаративи (far / much / a lot), один послаблений (slightly / a bit), by far + суперлатив, конструкцію (not) nearly as… as або twice as… as, одне речення з the more… the more і слова as та like.",
      80,
      "I have worked with both WordPress and a headless CMS, and they are very different. WordPress is far easier to set up, and it is by far the most popular option among our clients. However, a headless CMS is much more flexible and slightly faster once caching is configured. Pages built with it load almost twice as fast as the same pages in WordPress. On the other hand, it is not nearly as friendly for editors, who expect it to work like a visual page builder. The more content types a project has, the more sense a headless approach makes. As I often tell clients, the best choice depends on who will use the system as their main tool.",
      "Розмір різниці: far / much / slightly + компаратив, by far + суперлатив, twice as… as. As — роль і речення, like — схожість.",
    ),
  ],
  cards: [
    c21(
      "considerably",
      "considerably",
      "значно, суттєво",
      "The new plan is considerably more expensive.",
      "Новий тариф значно дорожчий.",
      "Формальніший синонім much перед компаративом.",
    ),
    c21(
      "marginally",
      "marginally",
      "ледь, незначно",
      "The second build was only marginally faster.",
      "Друга збірка була лише ледь швидшою.",
    ),
    c21(
      "outperform",
      "outperform",
      "перевершувати (за показниками)",
      "In our tests the new engine can outperform the old one by 30 per cent.",
      "У наших тестах новий рушій може перевершити старий на 30 відсотків.",
      "Префікс out- = «краще, ніж»: outnumber, outlive, outgrow.",
    ),
    c21(
      "by-a-wide-margin",
      "by a wide margin",
      "із великим відривом",
      "The first design won the user test by a wide margin.",
      "Перший дизайн переміг у тестуванні на користувачах із великим відривом.",
    ),
    c21(
      "on-a-par-with",
      "on a par with",
      "на одному рівні з",
      "Its performance is now on a par with native apps.",
      "Його продуктивність тепер на одному рівні з нативними застосунками.",
    ),
    c21(
      "superior-to",
      "superior to",
      "кращий за, вищий за",
      "The new compression algorithm is clearly superior to the old one.",
      "Новий алгоритм стиснення явно кращий за старий.",
      "Тільки to, не than: ~~superior than~~. Так само inferior to.",
    ),
    c21(
      "by-comparison",
      "by comparison",
      "порівняно з цим, для порівняння",
      "Our old server looks tiny by comparison.",
      "Порівняно з цим наш старий сервер видається крихітним.",
    ),
    c21(
      "have-the-edge-over",
      "have the edge over",
      "мати перевагу над",
      "When it comes to documentation, they have the edge over their competitors.",
      "Щодо документації, вони мають перевагу над конкурентами.",
    ),
    c21(
      "a-fraction-of",
      "a fraction of",
      "мала частка від",
      "The tool does the same job at a fraction of the cost.",
      "Інструмент виконує ту саму роботу за малу частку вартості.",
    ),
    c21(
      "fall-short-of",
      "fall short of",
      "не дотягувати до, не виправдати",
      "The results may fall short of the client's expectations.",
      "Результати можуть не виправдати очікувань клієнта.",
    ),
  ],
  reading: {
    title: "Two laptops for the new developer",
    text: "Hi Tom,\n\nYou asked me to compare the two laptops for our new developer, so here is a short summary.\n\nThe ProBook is by far the cheaper of the two: it costs almost half as much as the Zenith. It is also slightly lighter, which matters if she travels a lot. However, it is nowhere near as powerful. In my tests the Zenith built our main project twice as fast, and the more containers I started, the bigger the gap became. With six containers running, the ProBook was a lot slower and considerably louder, like a small vacuum cleaner.\n\nBattery life is the one area where the ProBook has the edge: it lasted a bit longer, although not nearly as long as the manufacturer claims. The screens are almost as good as each other, and the keyboards feel the same as on our current machines.\n\nAs I said on Monday, she will be working as a full-stack developer, so she will run the whole stack locally every day. For that kind of work the Zenith is easily the better choice. It is much more expensive, but the time it saves should outweigh the extra cost within a year.\n\nLet me know what you think.\n\nOlena",
    glossary: [
      { en: "gap", uk: "розрив, різниця" },
      { en: "vacuum cleaner", uk: "пилосос" },
      { en: "manufacturer", uk: "виробник" },
    ],
    questions: [
      q(
        "r1",
        "How do the prices of the two laptops compare?",
        [
          "The Zenith costs slightly more than the ProBook.",
          "The ProBook costs almost half as much as the Zenith.",
          "The ProBook costs twice as much as the Zenith.",
        ],
        1,
        "The ProBook is by far the cheaper of the two: it costs almost half as much as the Zenith.",
      ),
      q(
        "r2",
        "What happened when Olena started more containers?",
        [
          "The difference in speed between the laptops grew.",
          "Both laptops became equally slow.",
          "The Zenith became louder than the ProBook.",
        ],
        0,
        "The more containers I started, the bigger the gap became.",
      ),
      q(
        "r3",
        "In which area is the ProBook better?",
        ["screen quality", "build speed", "battery life"],
        2,
        "Battery life is the one area where the ProBook has the edge: it lasted a bit longer.",
      ),
    ],
  },
  speaking: {
    topic: "Що краще й наскільки: порівнюю рішення",
    prompt: tutorPrompt({
      level: "b2",
      topic:
        "comparing tools, frameworks, devices and ways of working, and recommending one of them",
      focus:
        "modified comparatives (far / much / a lot / slightly / a bit + comparative), by far + superlative, (not) nearly as… as, nowhere near as… as, twice as… as, the more… the more, as versus like",
      steps: [
        "Ask me to compare two tools or frameworks I know well and to say exactly how big each difference is. If I only say 'better' or 'faster', ask 'How much better?'",
        "Then give me pairs to compare quickly, ONE pair at a time (office work and remote work, a laptop and a desktop, a big company and a start-up) and ask for three differences each, including one with 'as… as'.",
        "Finally start five sentences with 'The more…' or 'The longer…' (for example 'The more meetings we have, …') and ask me to finish each one. Then ask what I work as and what my job is like.",
      ],
      watch:
        "'very' before a comparative ('very faster'), double comparatives ('more better', 'much more easier'), 'twice faster than' instead of 'twice as fast as', 'as fast than', 'the same like' instead of 'the same as', 'work like a developer' instead of 'work as a developer', and a missing 'the' in 'the more… the more'",
      start:
        "Think of two tools or frameworks you have used for the same job. Which one do you prefer, and how much better is it?",
    }),
    phrases: [
      { en: "It's far more reliable than the old one.", uk: "Це набагато надійніше, ніж старе." },
      {
        en: "It's by far the best option we have.",
        uk: "Це безперечно найкращий варіант із тих, що маємо.",
      },
      {
        en: "It's not nearly as fast as I expected.",
        uk: "Це далеко не так швидко, як я очікував.",
      },
      {
        en: "The more I use it, the more I like it.",
        uk: "Що більше я цим користуюся, то більше воно мені подобається.",
      },
      {
        en: "As I said, it's the same as before.",
        uk: "Як я вже казав, усе так само, як і раніше.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/modifying-comparatives",
      "Modifying comparatives",
      "граматика",
      "Саме ця тема: much / far / slightly + компаратив і (not) nearly as… as, з вправами.",
    ),
    bc(
      "grammar/b1-b2-grammar/using-as-like",
      "Using 'as' and 'like'",
      "граматика",
      "Різниця між as і like з прикладами та вправами.",
    ),
  ],
};

export const b2Unit4: Lesson[] = [b2_19, b2_20, b2_21];
