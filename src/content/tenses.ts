import type { Tense, TenseContrast } from "./types";

/**
 * Tense guide: one card per tense, in the order the course introduces them.
 * Each card is self-contained so it can be used as a cheat sheet before a call.
 */
export const tenses: Tense[] = [
  {
    id: "present-simple",
    name: "Present Simple",
    nameUk: "Теперішній простий",
    level: "a1",
    lessons: ["a1-01", "a1-02", "a1-03", "a1-04", "a1-05", "a1-06"],
    idea: "Так є взагалі: звички, розклад, факти.",
    forms: {
      plus: "I work · he / she / it works",
      minus: "I don't work · he doesn't work",
      question: "Do you work? · Does he work?",
    },
    uses: [
      {
        text: "Звички й те, що повторюється",
        en: "I check my email every morning.",
        uk: "Я перевіряю пошту щоранку.",
      },
      {
        text: "Факти й постійні речі",
        en: "The app works offline.",
        uk: "Застосунок працює офлайн.",
      },
      {
        text: "Розклад (навіть у майбутньому)",
        en: "The call starts at ten.",
        uk: "Дзвінок починається о десятій.",
      },
      {
        text: "Думки, почуття, знання",
        en: "I think it's a bug. I don't know.",
        uk: "Думаю, це баг. Я не знаю.",
      },
    ],
    markers: [
      "always",
      "usually",
      "often",
      "sometimes",
      "never",
      "every day",
      "on Mondays",
      "once a week",
    ],
    mistakes: [
      { wrong: "She work here.", right: "She works here.", why: "З he / she / it потрібне -s." },
      {
        wrong: "I am work from home.",
        right: "I work from home.",
        why: "To be і дієслово дії разом не стоять.",
      },
      {
        wrong: "He doesn't works.",
        right: "He doesn't work.",
        why: "Після doesn't дієслово без -s.",
      },
      {
        wrong: "Where you work?",
        right: "Where do you work?",
        why: "У запитанні потрібен помічник do / does.",
      },
    ],
    note: "Українською це просто теперішній час. Різниця в тому, що англійська має ще й Present Continuous для «саме зараз», тож Present Simple — це «взагалі», а не «в цю мить».",
    drill: [
      {
        id: "d1",
        type: "choice",
        prompt: "Our client ___ in London.",
        options: ["live", "lives", "is live"],
        answer: 1,
        explain: "Our client = he/she → lives.",
      },
      {
        id: "d2",
        type: "gap",
        prompt: "___ your teammate use TypeScript?",
        answers: ["Does"],
        explain: "Your teammate = he / she → Does.",
        mistakes: [
          { match: ["do"], why: "Your teammate — це he / she → Does." },
          { match: ["is"], why: "Use — дієслово дії → Does." },
        ],
      },
      {
        id: "d3",
        type: "gap",
        prompt: "I ___ work on Sundays. (заперечення)",
        answers: ["don't", "do not", "never"],
        explain: "I → don't work. Або never work.",
        mistakes: [
          { match: ["doesn't"], why: "I → don't." },
          { match: ["am not", "not"], why: "Перед дієсловом дії потрібен помічник: don't." },
        ],
      },
      {
        id: "d4",
        type: "translate",
        promptUk: "Вона пише тести щодня.",
        answers: ["She writes tests every day", "Every day she writes tests"],
        explain: "She → writes. Every day — звичка → Present Simple.",
        mistakes: [
          { match: ["She write tests every day"], why: "З she потрібне -s: writes." },
          {
            match: ["She is write tests every day", "She is writes tests every day"],
            why: "Без is: She writes tests every day.",
          },
          {
            match: ["She is writing tests every day"],
            why: "Every day — звичка, а не «саме зараз» → Present Simple: She writes.",
          },
        ],
      },
    ],
  },
  {
    id: "present-continuous",
    name: "Present Continuous",
    nameUk: "Теперішній тривалий",
    level: "a1",
    lessons: ["a1-13", "a1-14", "a1-15"],
    idea: "Це відбувається саме зараз або тимчасово.",
    forms: {
      plus: "I am working · he is working · they are working",
      minus: "I'm not working · he isn't working",
      question: "Are you working? · Is he working?",
    },
    uses: [
      {
        text: "Дія в момент мовлення",
        en: "I'm sharing my screen.",
        uk: "Я показую екран (зараз).",
      },
      {
        text: "Тимчасова ситуація в ці дні",
        en: "I'm working on the login page this week.",
        uk: "Цього тижня я працюю над сторінкою входу.",
      },
      {
        text: "Домовленість на майбутнє",
        en: "We're meeting the client on Friday.",
        uk: "У п'ятницю ми зустрічаємося з клієнтом.",
      },
    ],
    markers: ["now", "right now", "at the moment", "today", "this week", "currently", "still"],
    mistakes: [
      {
        wrong: "I working on it.",
        right: "I'm working on it.",
        why: "Без to be форма на -ing не є присудком.",
      },
      {
        wrong: "I'm work on it.",
        right: "I'm working on it.",
        why: "Після to be дієслово з -ing.",
      },
      {
        wrong: "I'm knowing the answer.",
        right: "I know the answer.",
        why: "Дієслова стану (know, want, need, like, understand) не вживаються в Continuous.",
      },
      {
        wrong: "What you are doing?",
        right: "What are you doing?",
        why: "У запитанні to be стає перед підметом.",
      },
    ],
    note: "Українською окремої форми немає: «працюю» означає і «взагалі», і «зараз». Англійською це два різні часи. На стендапі майже все про поточні задачі — саме Present Continuous: I'm working on…, I'm fixing…, I'm waiting for…",
    drill: [
      {
        id: "d1",
        type: "choice",
        prompt: "Look! The build ___.",
        options: ["fails", "is failing", "failing"],
        answer: 1,
        explain: "Look! — дія відбувається зараз → is failing.",
      },
      {
        id: "d2",
        type: "gap",
        prompt: "I ___ waiting for the review.",
        hint: "Про цю мить, теперішній час.",
        answers: ["am", "'m"],
        explain: "I + am + waiting.",
        mistakes: [{ match: ["is", "are"], why: "З I вживається am." }],
      },
      {
        id: "d3",
        type: "choice",
        prompt: "I ___ what you mean.",
        options: ["am understanding", "understand", "understanding"],
        answer: 1,
        explain: "Understand — дієслово стану, тому Present Simple навіть про «зараз».",
      },
      {
        id: "d4",
        type: "translate",
        promptUk: "Що ти зараз робиш?",
        answers: [
          "What are you doing now",
          "What are you doing",
          "What are you doing right now",
          "What are you doing at the moment",
        ],
        explain: "What + are + you + doing.",
        mistakes: [
          {
            match: [
              "What you are doing now",
              "What you doing now",
              "What you are doing",
              "What you doing",
            ],
            why: "To be стає перед підметом: What **are you** doing?",
          },
          {
            match: ["What do you do now", "What do you do"],
            why: "What do you do? означає «Ким ти працюєш?». Про цю мить: What are you doing?",
          },
        ],
      },
    ],
  },
  {
    id: "past-simple",
    name: "Past Simple",
    nameUk: "Минулий простий",
    level: "a1",
    lessons: ["a1-19", "a1-20", "a1-21", "a1-22"],
    idea: "Це сталося й закінчилося в минулому. Відомо коли.",
    forms: {
      plus: "I worked · I went (друга форма) · I was / we were",
      minus: "I didn't work · I didn't go · I wasn't",
      question: "Did you work? · Did you go? · Were you?",
    },
    uses: [
      {
        text: "Завершена дія у відомий час",
        en: "I fixed the bug yesterday.",
        uk: "Я виправив баг учора.",
      },
      {
        text: "Послідовність подій",
        en: "I opened the logs, found the error and fixed it.",
        uk: "Я відкрив логи, знайшов помилку й виправив її.",
      },
      { text: "Стан у минулому", en: "I was on a call.", uk: "Я був на дзвінку." },
    ],
    markers: ["yesterday", "last week", "two days ago", "in 2020", "on Monday", "when I was…"],
    mistakes: [
      {
        wrong: "I didn't went.",
        right: "I didn't go.",
        why: "Після didn't — базова форма. Минулий час уже показує did.",
      },
      { wrong: "Did you fixed it?", right: "Did you fix it?", why: "Після did — базова форма." },
      {
        wrong: "I was work yesterday.",
        right: "I worked yesterday.",
        why: "Was — це to be. Дієслово дії саме стає в минулу форму.",
      },
      {
        wrong: "I writed the code.",
        right: "I wrote the code.",
        why: "Write — неправильне дієслово: write – wrote – written.",
      },
    ],
    note: "Одна форма для всіх осіб: I worked, she worked, they worked. Українське розрізнення «робив / зробив» англійська тут не передає: I worked yesterday — «працював», I fixed it — «виправив». Обидва — Past Simple, якщо йдеться про закінчений час у минулому.",
    drill: [
      {
        id: "d1",
        type: "gap",
        prompt: "We ___ the fix last Friday. (deploy)",
        answers: ["deployed"],
        explain: "Правильне дієслово: + ed.",
        mistakes: [{ match: ["deploy", "deploys"], why: "Last Friday → минулий час: deployed." }],
      },
      {
        id: "d2",
        type: "choice",
        prompt: "I ___ to the office yesterday.",
        options: ["didn't went", "didn't go", "not went"],
        answer: 1,
        explain: "Didn't + базова форма: didn't go.",
      },
      {
        id: "d3",
        type: "gap",
        prompt: "___ you see my message yesterday?",
        answers: ["Did"],
        explain: "Запитання в Past Simple починається з Did.",
        mistakes: [
          { match: ["do", "does"], why: "Про минуле → Did." },
          { match: ["were", "was"], why: "See — дієслово дії → Did you see…?" },
        ],
      },
      {
        id: "d4",
        type: "translate",
        promptUk: "Я написав код учора.",
        answers: [
          "I wrote the code yesterday",
          "I wrote code yesterday",
          "Yesterday I wrote the code",
          "Yesterday I wrote code",
        ],
        explain: "Write → wrote. Час — у кінці.",
        mistakes: [
          {
            match: ["I writed the code yesterday", "I write the code yesterday"],
            why: "Неправильне дієслово: write → **wrote**.",
          },
          {
            match: ["I have written the code yesterday"],
            why: "Yesterday — точний час у минулому → Past Simple: I wrote.",
          },
        ],
      },
    ],
  },
  {
    id: "going-to",
    name: "Be going to",
    nameUk: "Збираюся (плани)",
    level: "a1",
    lessons: ["a1-23"],
    idea: "Уже вирішив і збираюся зробити.",
    forms: {
      plus: "I am going to refactor it",
      minus: "I'm not going to change it",
      question: "Are you going to deploy today?",
    },
    uses: [
      {
        text: "План або намір, ухвалений раніше",
        en: "I'm going to rewrite this module.",
        uk: "Я збираюся переписати цей модуль.",
      },
      {
        text: "Прогноз за очевидними ознаками",
        en: "Look at the load. The server is going to crash.",
        uk: "Глянь на навантаження. Сервер зараз впаде.",
      },
    ],
    markers: ["tomorrow", "next week", "tonight", "this weekend", "soon"],
    mistakes: [
      {
        wrong: "I going to fix it.",
        right: "I'm going to fix it.",
        why: "Потрібне to be: am / is / are going to.",
      },
      {
        wrong: "I'm going to fixing it.",
        right: "I'm going to fix it.",
        why: "Після going to — базова форма.",
      },
      { wrong: "I'm going fix it.", right: "I'm going to fix it.", why: "Не пропускай to." },
    ],
    note: "У розмові going to часто звучить як gonna. Розуміти треба, а в роботі краще казати й писати повну форму.",
    drill: [
      {
        id: "d1",
        type: "gap",
        prompt: "We ___ going to release it next week.",
        hint: "План чинний зараз — теперішній час to be.",
        answers: ["are", "'re"],
        explain: "We + are + going to.",
        mistakes: [
          { match: ["is", "am"], why: "We → are." },
          { match: ["will"], why: "Will і going to разом не стоять." },
        ],
      },
      {
        id: "d2",
        type: "choice",
        prompt: "She is going to ___ the client tomorrow.",
        options: ["call", "calls", "calling"],
        answer: 0,
        explain: "Після going to — базова форма: call.",
      },
      {
        id: "d3",
        type: "translate",
        promptUk: "Я збираюся вивчити TypeScript.",
        answers: ["I am going to learn TypeScript", "I'm going to learn TypeScript"],
        explain: "I'm going to + learn.",
        mistakes: [
          { match: ["I going to learn TypeScript"], why: "Пропущено am: I'm going to learn." },
          {
            match: ["I'm going learn TypeScript", "I am going learn TypeScript"],
            why: "Пропущено to: going **to** learn.",
          },
        ],
      },
    ],
  },
  {
    id: "past-continuous",
    name: "Past Continuous",
    nameUk: "Минулий тривалий",
    level: "a2",
    lessons: ["a2-04", "a2-05"],
    idea: "У той момент дія була в процесі. Тло для іншої події.",
    forms: {
      plus: "I was working · they were working",
      minus: "I wasn't working · they weren't working",
      question: "Were you working? · Was he working?",
    },
    uses: [
      {
        text: "Процес у конкретний момент минулого",
        en: "At ten I was debugging the form.",
        uk: "О десятій я дебажив форму.",
      },
      {
        text: "Довга дія, яку перервала коротка",
        en: "I was testing the page when the server crashed.",
        uk: "Я тестував сторінку, коли впав сервер.",
      },
      {
        text: "Дві паралельні дії",
        en: "While I was writing code, Ivan was reviewing my PR.",
        uk: "Поки я писав код, Іван переглядав мій PR.",
      },
    ],
    markers: ["when", "while", "at that moment", "at 5 p.m. yesterday", "all day"],
    mistakes: [
      {
        wrong: "I was work when you called.",
        right: "I was working when you called.",
        why: "Was / were + дієслово з -ing.",
      },
      {
        wrong: "When you called, I worked.",
        right: "When you called, I was working.",
        why: "Дія, що тривала в момент іншої, — Past Continuous.",
      },
      {
        wrong: "I was knowing it.",
        right: "I knew it.",
        why: "Дієслова стану не вживаються в Continuous.",
      },
    ],
    note: "Правило вибору: коротка подія, яка «сталася», — Past Simple; тло, яке «відбувалося», — Past Continuous. Після while зазвичай Continuous, після when — Simple.",
    drill: [
      {
        id: "d1",
        type: "choice",
        prompt: "I ___ the tests when the power went off.",
        options: ["ran", "was running", "am running"],
        answer: 1,
        explain: "Процес, який перервала подія → was running.",
      },
      {
        id: "d2",
        type: "gap",
        prompt: "What ___ you doing at nine yesterday?",
        answers: ["were"],
        explain: "You → were.",
        mistakes: [
          { match: ["was"], why: "You → were." },
          { match: ["did"], why: "Із формою на -ing потрібне to be: were you doing." },
        ],
      },
      {
        id: "d3",
        type: "choice",
        prompt: "While we were talking, the client ___ an email.",
        options: ["sent", "was send", "sends"],
        answer: 0,
        explain: "Коротка завершена подія на тлі процесу → Past Simple: sent.",
      },
    ],
  },
  {
    id: "future-simple",
    name: "Future Simple (will)",
    nameUk: "Майбутній простий",
    level: "a2",
    lessons: ["a2-07", "a2-08"],
    idea: "Вирішую просто зараз, обіцяю або прогнозую.",
    forms: {
      plus: "I will check = I'll check",
      minus: "I will not check = I won't check",
      question: "Will you check?",
    },
    uses: [
      { text: "Рішення в момент розмови", en: "I'll look into it.", uk: "Я гляну." },
      {
        text: "Обіцянка, пропозиція допомоги",
        en: "I'll send you the link.",
        uk: "Я надішлю тобі посилання.",
      },
      {
        text: "Прогноз, думка про майбутнє",
        en: "I think it will take two days.",
        uk: "Думаю, це займе два дні.",
      },
    ],
    markers: ["I think", "probably", "maybe", "I'm sure", "tomorrow", "soon"],
    mistakes: [
      {
        wrong: "I will to check.",
        right: "I will check.",
        why: "Після will — базова форма без to.",
      },
      { wrong: "He wills check.", right: "He will check.", why: "Will не змінюється за особами." },
      {
        wrong: "If it will fail, I'll fix it.",
        right: "If it fails, I'll fix it.",
        why: "Після if — теперішній час, will лише в головній частині.",
      },
      {
        wrong: "I will fix it. (про давній план)",
        right: "I'm going to fix it.",
        why: "Для заздалегідь ухваленого плану — going to.",
      },
    ],
    note: "Найчастіше на мітингах: I'll check, I'll fix it, I'll let you know, I'll get back to you. Це реакція на щойно почуте — саме тому will, а не going to.",
    drill: [
      {
        id: "d1",
        type: "choice",
        prompt: "— The link is broken. — OK, I ___ it now.",
        options: ["am going to fix", "will fix", "fix"],
        answer: 1,
        explain: "Рішення щойно ухвалене → will.",
      },
      {
        id: "d2",
        type: "gap",
        prompt: "I think it ___ take about two hours.",
        hint: "Допоміжне дієслово майбутнього часу.",
        answers: ["will", "'ll"],
        explain: "Прогноз після I think → will.",
        mistakes: [{ match: ["is", "does"], why: "Про майбутнє з думкою I think → will take." }],
      },
      {
        id: "d3",
        type: "translate",
        promptUk: "Я не запізнюся.",
        answers: ["I will not be late", "I won't be late", "I'm not going to be late"],
        explain: "«Запізнитися» = be late. Will not + be.",
        mistakes: [
          {
            match: ["I will not late", "I won't late"],
            why: "Late — прикметник, потрібне be: won't **be** late.",
          },
          { match: ["I don't be late", "I am not late"], why: "Про майбутнє: I won't be late." },
        ],
      },
    ],
  },
  {
    id: "present-perfect",
    name: "Present Perfect",
    nameUk: "Теперішній доконаний",
    level: "a2",
    lessons: ["a2-13", "a2-14", "a2-15", "a2-16"],
    idea: "Важливий результат зараз або досвід. Коли саме — не кажемо.",
    forms: {
      plus: "I have done = I've done · he has done",
      minus: "I haven't done · he hasn't done",
      question: "Have you done? · Has he done?",
    },
    uses: [
      {
        text: "Результат, який видно зараз",
        en: "I've fixed the bug.",
        uk: "Я виправив баг (тепер усе працює).",
      },
      {
        text: "Досвід у житті, без дати",
        en: "I've used Docker, but I've never used Kubernetes.",
        uk: "Я користувався Docker, але ніколи — Kubernetes.",
      },
      {
        text: "Почалося раніше й триває досі",
        en: "I've worked here for five years.",
        uk: "Я працюю тут п'ять років.",
      },
      {
        text: "Щойно, вже, ще ні",
        en: "I've just pushed it. I haven't tested it yet.",
        uk: "Я щойно запушив. Ще не тестував.",
      },
    ],
    markers: ["just", "already", "yet", "ever", "never", "for", "since", "recently", "so far"],
    mistakes: [
      {
        wrong: "I have fixed it yesterday.",
        right: "I fixed it yesterday.",
        why: "Є точний час у минулому — потрібен Past Simple.",
      },
      {
        wrong: "I work here for five years.",
        right: "I've worked here for five years.",
        why: "Почалося в минулому й триває досі → Present Perfect.",
      },
      {
        wrong: "I have wrote it.",
        right: "I have written it.",
        why: "Потрібна третя форма: write – wrote – written.",
      },
      {
        wrong: "Did you ever use Docker?",
        right: "Have you ever used Docker?",
        why: "Про досвід без дати питають у Present Perfect. В американській розмовній мові Did you ever…? трапляється, але стандарт — Have you ever…?",
      },
    ],
    note: "Українською цього часу немає, перекладається минулим («зробив») або теперішнім («працюю п'ять років»). Тест: чи можна додати «і ось результат» або «станом на зараз»? Так → Present Perfect. Є «вчора», «у 2020», «минулого тижня»? → Past Simple.",
    drill: [
      {
        id: "d1",
        type: "choice",
        prompt: "I ___ the PR an hour ago.",
        options: ["have merged", "merged", "have merge"],
        answer: 1,
        explain: "An hour ago — точний час → Past Simple.",
      },
      {
        id: "d2",
        type: "choice",
        prompt: "I ___ already ___ the tests.",
        options: ["have / run", "did / run", "have / ran"],
        answer: 0,
        explain: "Already → Present Perfect. Третя форма run: run – ran – run.",
      },
      {
        id: "d3",
        type: "gap",
        prompt: "She ___ worked here since 2021.",
        answers: ["has", "'s"],
        explain: "She → has. Since 2021 — триває досі.",
        mistakes: [
          { match: ["have"], why: "She → has." },
          { match: ["is"], why: "Present Perfect будується з have / has, а не з is." },
        ],
      },
      {
        id: "d4",
        type: "translate",
        promptUk: "Ти коли-небудь користувався Docker?",
        answers: ["Have you ever used Docker"],
        explain: "Have + you + ever + третя форма.",
        mistakes: [
          {
            match: ["Did you ever use Docker", "Do you ever use Docker"],
            why: "Досвід без дати → Present Perfect: **Have** you ever **used**…?",
          },
          { match: ["Have you ever use Docker"], why: "Потрібна третя форма: used." },
        ],
      },
    ],
  },
  {
    id: "present-perfect-continuous",
    name: "Present Perfect Continuous",
    nameUk: "Теперішній доконано-тривалий",
    level: "b1",
    lessons: ["b1-05", "b1-06"],
    idea: "Триває вже якийсь час і ще не закінчилося. Важливий процес.",
    forms: {
      plus: "I have been working · he has been working",
      minus: "I haven't been working",
      question: "Have you been working? · How long have you been working?",
    },
    uses: [
      {
        text: "Дія почалася раніше й досі триває",
        en: "I've been working on this bug since Monday.",
        uk: "Я працюю над цим багом із понеділка.",
      },
      {
        text: "Щойно закінчений процес із видимим слідом",
        en: "Sorry for the delay, I've been fixing the build.",
        uk: "Вибач за затримку, я лагодив збірку.",
      },
    ],
    markers: ["for", "since", "how long", "all day", "lately", "recently"],
    mistakes: [
      {
        wrong: "I'm working on it since Monday.",
        right: "I've been working on it since Monday.",
        why: "Із since / for про дію, що триває досі, — Perfect Continuous.",
      },
      {
        wrong: "I've been knowing him for years.",
        right: "I've known him for years.",
        why: "Дієслова стану — лише Present Perfect Simple.",
      },
      {
        wrong: "I've been fixing three bugs.",
        right: "I've fixed three bugs.",
        why: "Результат із кількістю → Simple. Continuous — про процес і тривалість.",
      },
    ],
    note: "Simple відповідає на «скільки зроблено?» (I've written five tests), Continuous — на «як довго?» (I've been writing tests all morning).",
    drill: [
      {
        id: "d1",
        type: "choice",
        prompt: "How long ___ on this task?",
        options: ["are you working", "have you been working", "do you work"],
        answer: 1,
        explain: "How long + досі триває → have you been working.",
      },
      {
        id: "d2",
        type: "choice",
        prompt: "I ___ four tickets so far today.",
        options: ["have been closing", "have closed", "am closing"],
        answer: 1,
        explain: "Є кількість і результат → Present Perfect Simple.",
      },
      {
        id: "d3",
        type: "gap",
        prompt: "We have ___ waiting for the design for two weeks.",
        answers: ["been"],
        explain: "Have + been + -ing.",
        mistakes: [{ match: ["be", "being"], why: "Після have — третя форма to be: been." }],
      },
    ],
  },
  {
    id: "past-perfect",
    name: "Past Perfect",
    nameUk: "Передминулий",
    level: "b1",
    lessons: ["b1-03"],
    idea: "Це сталося ще раніше за іншу минулу подію.",
    forms: {
      plus: "I had done = I'd done",
      minus: "I hadn't done",
      question: "Had you done?",
    },
    uses: [
      {
        text: "Дія до іншої дії в минулому",
        en: "When I joined the call, they had already started.",
        uk: "Коли я приєднався, вони вже почали.",
      },
      {
        text: "Пояснення причини в розповіді",
        en: "The deploy failed because someone had changed the config.",
        uk: "Деплой упав, бо хтось змінив конфіг.",
      },
    ],
    markers: ["already", "before", "by the time", "after", "when", "just"],
    mistakes: [
      {
        wrong: "I had fixed it yesterday.",
        right: "I fixed it yesterday.",
        why: "Одна подія в минулому — Past Simple. Past Perfect потрібен лише поруч з іншою минулою подією.",
      },
      {
        wrong: "When I came, they already started.",
        right: "When I came, they had already started.",
        why: "Почали раніше, ніж я прийшов → had started.",
      },
      { wrong: "I had went.", right: "I had gone.", why: "Після had — третя форма." },
    ],
    note: "Якщо події перелічено в тому порядку, як вони відбувалися, досить Past Simple. Past Perfect потрібен, коли ти «повертаєшся назад» у розповіді.",
    drill: [
      {
        id: "d1",
        type: "choice",
        prompt: "By the time QA started, we ___ the bug.",
        options: ["fixed", "had fixed", "have fixed"],
        answer: 1,
        explain: "Виправили раніше, ніж QA почав → had fixed.",
      },
      {
        id: "d2",
        type: "gap",
        prompt: "The site was down because the certificate ___ expired.",
        answers: ["had"],
        explain: "Сертифікат сплив раніше → had expired.",
        mistakes: [
          { match: ["has", "have"], why: "Розповідь у минулому → had, а не has." },
          { match: ["was"], why: "Тут дія, що сталася раніше: had expired." },
        ],
      },
      {
        id: "d3",
        type: "choice",
        prompt: "I opened the laptop, checked the logs and ___ the error.",
        options: ["had found", "found", "have found"],
        answer: 1,
        explain: "Події йдуть по порядку — досить Past Simple.",
      },
    ],
  },

  {
    id: "future-continuous",
    name: "Future Continuous",
    nameUk: "Майбутній тривалий",
    level: "b1",
    lessons: ["b1-12"],
    idea: "У певний момент майбутнього дія буде в процесі.",
    forms: {
      plus: "I will be working = I'll be working",
      minus: "I won't be working",
      question: "Will you be working?",
    },
    uses: [
      {
        text: "Процес у конкретний момент майбутнього",
        en: "At ten tomorrow I'll be presenting the demo.",
        uk: "Завтра о десятій я проводитиму демо.",
      },
      {
        text: "Те, що відбудеться за звичним ходом справ",
        en: "I'll be working from home on Friday.",
        uk: "У п'ятницю я працюватиму з дому.",
      },
      {
        text: "Ввічливе запитання про чужі плани",
        en: "Will you be joining the call?",
        uk: "Ви будете на дзвінку?",
      },
    ],
    markers: [
      "at ten tomorrow",
      "this time tomorrow",
      "this time next week",
      "all day tomorrow",
      "when you arrive",
    ],
    mistakes: [
      {
        wrong: "I will working tomorrow.",
        right: "I will be working tomorrow.",
        why: "Will + be + дієслово з -ing. Без be форма неповна.",
      },
      {
        wrong: "I'll be knowing the answer tomorrow.",
        right: "I'll know the answer tomorrow.",
        why: "Дієслова стану не вживаються в Continuous — досить will know.",
      },
      {
        wrong: "When you will call, I'll be working.",
        right: "When you call, I'll be working.",
        why: "Після when про майбутнє — теперішній час, will лише в головній частині.",
      },
    ],
    note: "Українською це «буду працювати / працюватиму», але та сама форма перекладає і звичайне will work. Future Continuous обирай, коли важливо, що в названий момент дія вже триватиме: At five I'll be driving — «о п'ятій я буду за кермом».",
    drill: [
      {
        id: "d1",
        type: "choice",
        prompt: "This time tomorrow we ___ the new version to the client.",
        options: ["will show", "will be showing", "will be show"],
        answer: 1,
        explain: "This time tomorrow — процес у момент майбутнього → will be showing.",
      },
      {
        id: "d2",
        type: "gap",
        prompt: "At 10 a.m. tomorrow I'll ___ interviewing a candidate.",
        answers: ["be"],
        explain: "Will + be + -ing.",
        mistakes: [
          { match: ["been"], why: "Після will — базова форма: be, а не been." },
          { match: ["am"], why: "Після will to be не змінюється: will be." },
        ],
      },
      {
        id: "d3",
        type: "choice",
        prompt: "Ask me tomorrow. I ___ the answer by then.",
        options: ["will be knowing", "will know", "will knowing"],
        answer: 1,
        explain: "Know — дієслово стану, тому простий will know, без Continuous.",
      },
    ],
  },
  {
    id: "past-perfect-continuous",
    name: "Past Perfect Continuous",
    nameUk: "Передминулий тривалий",
    level: "b2",
    lessons: ["b2-01"],
    idea: "Процес тривав якийсь час до моменту в минулому.",
    forms: {
      plus: "I had been working = I'd been working",
      minus: "I hadn't been working",
      question: "Had you been working? · How long had you been working?",
    },
    uses: [
      {
        text: "Процес, що тривав до іншої минулої події",
        en: "We had been debugging for three hours when we found the cause.",
        uk: "Ми дебажили вже три години, коли знайшли причину.",
      },
      {
        text: "Причина стану в минулому",
        en: "He was exhausted because he had been working all night.",
        uk: "Він був виснажений, бо працював усю ніч.",
      },
    ],
    markers: ["for", "since", "how long", "before", "by the time", "all day", "all night"],
    mistakes: [
      {
        wrong: "We were debugging for three hours when we found the cause.",
        right: "We had been debugging for three hours when we found the cause.",
        why: "Тривалість (for three hours) до моменту в минулому → had been + -ing. Past Continuous показує лише тло, без «скільки вже».",
      },
      {
        wrong: "I had been knowing him for years before we worked together.",
        right: "I had known him for years before we worked together.",
        why: "Дієслова стану — лише Past Perfect Simple.",
      },
      {
        wrong: "By then I had been sending three emails.",
        right: "By then I had sent three emails.",
        why: "Результат із кількістю → Simple. Continuous — про процес і тривалість.",
      },
    ],
    note: "Це Present Perfect Continuous, зсунутий у минуле: I've been waiting for an hour (на зараз) → I'd been waiting for an hour when he came (на той момент). Українською — звичайний минулий час недоконаного виду, часто зі словом «уже»: «я вже годину чекав».",
    drill: [
      {
        id: "d1",
        type: "choice",
        prompt: "By the time we noticed, the service ___ errors for an hour.",
        options: ["was throwing", "had been throwing", "has been throwing"],
        answer: 1,
        explain: "Тривалість до моменту в минулому → had been throwing.",
      },
      {
        id: "d2",
        type: "gap",
        prompt: "How long had you ___ working there before you became a lead?",
        answers: ["been"],
        explain: "Had + been + -ing.",
        mistakes: [{ match: ["be", "being"], why: "Після had — третя форма to be: been." }],
      },
      {
        id: "d3",
        type: "choice",
        prompt: "When I joined the company, they ___ three products.",
        options: ["had been releasing", "had released", "have released"],
        answer: 1,
        explain: "Є кількість і результат → Past Perfect Simple: had released.",
      },
    ],
  },
  {
    id: "future-perfect",
    name: "Future Perfect",
    nameUk: "Майбутній доконаний",
    level: "b2",
    lessons: ["b2-02"],
    idea: "До певного моменту в майбутньому це вже буде зроблено.",
    forms: {
      plus: "I will have finished = I'll have finished",
      minus: "I won't have finished",
      question: "Will you have finished?",
    },
    uses: [
      {
        text: "Дія завершиться до моменту в майбутньому",
        en: "By Friday we'll have shipped the release.",
        uk: "До п'ятниці ми вже випустимо реліз.",
      },
      {
        text: "Підсумок «скільки буде на той момент»",
        en: "By the end of the sprint I'll have closed ten tickets.",
        uk: "До кінця спринту я закрию десять тікетів.",
      },
    ],
    markers: [
      "by Friday",
      "by then",
      "by the end of the sprint",
      "by the time + Present Simple",
      "in two weeks' time",
    ],
    mistakes: [
      {
        wrong: "By Friday we will have ship it.",
        right: "By Friday we will have shipped it.",
        why: "Will have + третя форма.",
      },
      {
        wrong: "We'll have finished until Friday.",
        right: "We'll have finished by Friday.",
        why: "«До п'ятниці» як крайній термін — by. Until означає «аж до» (тривало весь час).",
      },
      {
        wrong: "By the time you will arrive, we'll have finished.",
        right: "By the time you arrive, we'll have finished.",
        why: "Після by the time про майбутнє — теперішній час, без will.",
      },
    ],
    note: "Українською окремої форми немає: це майбутній час доконаного виду зі словом «уже» — «до п'ятниці вже закінчимо». I'll finish it by Friday теж правильно; Future Perfect підкреслює, що на названий момент справу вже буде зроблено.",
    drill: [
      {
        id: "d1",
        type: "choice",
        prompt: "Don't worry: by the time you get back, we ___ the migration.",
        options: ["will have finish", "will have finished", "have finished"],
        answer: 1,
        explain: "До моменту в майбутньому вже буде зроблено → will have + третя форма.",
      },
      {
        id: "d2",
        type: "gap",
        prompt: "By the end of the day I will ___ reviewed all the pull requests.",
        answers: ["have"],
        explain: "Will + have + третя форма.",
        mistakes: [
          { match: ["has"], why: "Після will — базова форма: have, а не has." },
          {
            match: ["be"],
            why: "Will be reviewed — це пасив («мене перевірять»). Тут: will have reviewed.",
          },
        ],
      },
      {
        id: "d3",
        type: "choice",
        prompt: "We'll have fixed it ___ Friday.",
        options: ["until", "by", "to"],
        answer: 1,
        explain: "Крайній термін → by Friday.",
      },
    ],
  },
  {
    id: "future-perfect-continuous",
    name: "Future Perfect Continuous",
    nameUk: "Майбутній доконано-тривалий",
    level: "b2",
    lessons: ["b2-02"],
    idea: "На певний момент майбутнього процес триватиме вже стільки-то часу.",
    forms: {
      plus: "I will have been working = I'll have been working",
      minus: "I won't have been working",
      question: "Will you have been working? · How long will you have been working?",
    },
    uses: [
      {
        text: "Тривалість процесу станом на момент у майбутньому",
        en: "By June I'll have been working here for six years.",
        uk: "У червні буде вже шість років, як я тут працюю.",
      },
      {
        text: "Те саме з by the time",
        en: "By the time the release is out, we'll have been testing it for a month.",
        uk: "Коли реліз вийде, ми тестуватимемо його вже місяць.",
      },
    ],
    markers: ["by … for …", "by the time", "by then", "for", "how long"],
    mistakes: [
      {
        wrong: "By June I will be working here for six years.",
        right: "By June I will have been working here for six years.",
        why: "Тривалість «уже стільки-то» на момент у майбутньому → will have been + -ing.",
      },
      {
        wrong: "By May I'll have been knowing him for ten years.",
        right: "By May I'll have known him for ten years.",
        why: "Дієслова стану — лише Future Perfect Simple.",
      },
      {
        wrong: "By Friday I'll have been writing ten tests.",
        right: "By Friday I'll have written ten tests.",
        why: "Результат із кількістю → Simple. Continuous — про тривалість.",
      },
    ],
    note: "Рідкісний час: майже завжди з парою by … + for …. Українською — «буде вже … як» або «на той момент уже … (стільки часу)». Simple рахує зроблене (I'll have written ten tests), Continuous — час (I'll have been writing tests for a week).",
    drill: [
      {
        id: "d1",
        type: "choice",
        prompt: "By the end of this year, she ___ the team for a decade.",
        options: ["will be leading", "will have been leading", "will have been lead"],
        answer: 1,
        explain: "By … + for … → will have been leading.",
      },
      {
        id: "d2",
        type: "gap",
        prompt: "By ten o'clock we'll have ___ waiting for two hours.",
        answers: ["been"],
        explain: "Will have + been + -ing.",
        mistakes: [{ match: ["be", "being"], why: "Після have — третя форма to be: been." }],
      },
      {
        id: "d3",
        type: "choice",
        prompt: "By Friday I ___ twenty tickets.",
        options: ["will have been closing", "will have closed", "will have close"],
        answer: 1,
        explain: "Є кількість і результат → Future Perfect Simple.",
      },
    ],
  },
];

/** Pairs that learners mix up: one question that decides between them. */
export const tenseContrasts: TenseContrast[] = [
  {
    id: "ps-pc",
    title: "Present Simple чи Present Continuous",
    question: "Це «взагалі» чи «саме зараз / тимчасово»?",
    rows: [
      ["Взагалі, регулярно", "Present Simple", "I work from home."],
      ["Зараз, цими днями", "Present Continuous", "I'm working from the office this week."],
      ["Дієслово стану (know, want, need)", "Present Simple завжди", "I need your help now."],
    ],
  },
  {
    id: "past-pp",
    title: "Past Simple чи Present Perfect",
    question: "Чи сказано (або зрозуміло), коли саме це було?",
    rows: [
      ["Є час: yesterday, last week, in 2020, ago", "Past Simple", "I deployed it yesterday."],
      ["Часу немає, важливий результат", "Present Perfect", "I've deployed it."],
      ["Досвід: ever, never", "Present Perfect", "I've never used Vue."],
      ["Триває досі: for, since", "Present Perfect", "I've lived here since 2019."],
    ],
  },
  {
    id: "will-going",
    title: "Will чи going to",
    question: "Рішення ухвалено щойно чи раніше?",
    rows: [
      ["Вирішую просто зараз, обіцяю", "will", "OK, I'll fix it."],
      ["Уже планував", "going to", "I'm going to fix it this sprint."],
      ["Домовлено, є в календарі", "Present Continuous", "I'm meeting the client at three."],
      ["Прогноз-думка", "will", "I think it'll work."],
    ],
  },
  {
    id: "past-pcont",
    title: "Past Simple чи Past Continuous",
    question: "Це подія чи тло?",
    rows: [
      ["Коротка завершена подія", "Past Simple", "The server crashed."],
      ["Процес, що тривав у той момент", "Past Continuous", "I was testing the form."],
      [
        "Разом",
        "when + Simple, while + Continuous",
        "I was testing the form when the server crashed.",
      ],
    ],
  },
];
