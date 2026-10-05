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
        prompt: "___ your team use TypeScript?",
        answers: ["Does"],
        explain: "Your team = it → Does.",
        mistakes: [
          { match: ["do"], why: "Team — однина (it) → Does." },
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
        promptUk: "Вона пише тести.",
        answers: ["She writes tests"],
        explain: "She → writes.",
        mistakes: [
          { match: ["She write tests"], why: "З she потрібне -s: writes." },
          {
            match: ["She is write tests", "She is writes tests"],
            why: "Без is: She writes tests.",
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
        answers: ["What are you doing now", "What are you doing", "What are you doing right now"],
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
    note: "Одна форма для всіх осіб: I worked, she worked, they worked. Українське розрізнення «робив / зробив» англійська тут не передає — обидва варіанти це Past Simple, якщо дія в минулому завершена.",
    drill: [
      {
        id: "d1",
        type: "gap",
        prompt: "We ___ the fix on Friday. (deploy)",
        answers: ["deployed"],
        explain: "Правильне дієслово: + ed.",
        mistakes: [
          { match: ["deploy", "deploys"], why: "On Friday (минулої) → минулий час: deployed." },
        ],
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
        prompt: "___ you see my message?",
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
        answers: ["will", "'ll"],
        explain: "Прогноз після I think → will.",
        mistakes: [{ match: ["is", "does"], why: "Про майбутнє з думкою I think → will take." }],
      },
      {
        id: "d3",
        type: "translate",
        promptUk: "Я не запізнюся.",
        answers: ["I will not be late", "I won't be late"],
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
        en: "I've fixed the bug. (воно працює)",
        uk: "Я виправив баг.",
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
        why: "Про досвід без дати питають у Present Perfect.",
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
        prompt: "I ___ four tickets today.",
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
