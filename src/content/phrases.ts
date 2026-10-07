import { phrasePacksAi } from "./phrases-ai";
import type { PhrasePack } from "./types";

/**
 * Phrasebook: ready-made chunks for real situations at work and around it.
 * Phrases are learned whole (not word by word), so they can be used on a call
 * long before the grammar behind them is covered in lessons.
 */
const corePhrasePacks: PhrasePack[] = [
  {
    id: "ph-survival",
    title: "Коли не розумію",
    situation: "Перше, що треба вміти сказати на дзвінку: перепитати, уточнити, виграти час.",
    phrases: [
      {
        id: "ph-survival:catch",
        en: "Sorry, I didn't catch that.",
        uk: "Вибачте, я не розчув.",
        note: "Ввічливіше й природніше за «What?».",
      },
      {
        id: "ph-survival:repeat",
        en: "Could you repeat that, please?",
        uk: "Чи могли б ви повторити?",
      },
      {
        id: "ph-survival:slowly",
        en: "Could you speak more slowly, please?",
        uk: "Чи могли б ви говорити повільніше?",
      },
      { id: "ph-survival:mean", en: "What do you mean?", uk: "Що ви маєте на увазі?" },
      {
        id: "ph-survival:do-you-mean",
        en: "Do you mean the login page?",
        uk: "Ви маєте на увазі сторінку входу?",
        note: "Do you mean + те, що ти зрозумів. Найкращий спосіб перевірити себе.",
      },
      {
        id: "ph-survival:how-say",
        en: "How do you say it in English?",
        uk: "Як це сказати англійською?",
      },
      {
        id: "ph-survival:not-sure",
        en: "I'm not sure I understand.",
        uk: "Не впевнений, що розумію.",
      },
      {
        id: "ph-survival:chat",
        en: "Could you write it in the chat, please?",
        uk: "Чи могли б ви написати це в чат?",
        note: "Рятує, коли не розчув назву, число чи посилання.",
      },
      {
        id: "ph-survival:get-back",
        en: "Let me check and get back to you.",
        uk: "Я перевірю й повернуся з відповіддю.",
        note: "Чесний спосіб не відповідати одразу.",
      },
      { id: "ph-survival:one-moment", en: "One moment, please.", uk: "Хвилинку, будь ласка." },
    ],
  },
  {
    id: "ph-standup",
    title: "Стендап і статус",
    situation: "Щоденний звіт: що зробив, що роблю, що заважає.",
    phrases: [
      {
        id: "ph-standup:yesterday",
        en: "Yesterday I worked on the login form.",
        uk: "Учора я працював над формою входу.",
      },
      {
        id: "ph-standup:today",
        en: "Today I'm going to fix the layout bug.",
        uk: "Сьогодні я збираюся виправити баг верстки.",
      },
      { id: "ph-standup:still", en: "I'm still working on it.", uk: "Я ще працюю над цим." },
      {
        id: "ph-standup:finished",
        en: "I finished the task yesterday.",
        uk: "Я завершив завдання вчора.",
      },
      { id: "ph-standup:almost", en: "It's almost done.", uk: "Майже готово." },
      { id: "ph-standup:review", en: "It's in review.", uk: "Це на рев'ю." },
      { id: "ph-standup:testing", en: "It's ready for testing.", uk: "Готово до тестування." },
      {
        id: "ph-standup:blocked",
        en: "I'm blocked by the API.",
        uk: "Мене блокує API.",
        note: "I'm blocked by + те, що заважає: by the design, by the backend.",
      },
      { id: "ph-standup:no-blockers", en: "No blockers.", uk: "Блокерів немає." },
      {
        id: "ph-standup:need-help",
        en: "I need help with the deployment.",
        uk: "Мені потрібна допомога з деплоєм.",
      },
      {
        id: "ph-standup:by-friday",
        en: "I'll finish it by Friday.",
        uk: "Я закінчу це до п'ятниці.",
        note: "By Friday = не пізніше п'ятниці. On Friday = саме в п'ятницю.",
      },
    ],
  },
  {
    id: "ph-calls",
    title: "Онлайн-дзвінки",
    situation: "Технічні й організаційні фрази для Zoom, Meet і Teams.",
    phrases: [
      { id: "ph-calls:hear", en: "Can you hear me?", uk: "Мене чути?" },
      { id: "ph-calls:mute", en: "You're on mute.", uk: "У вас вимкнений мікрофон." },
      { id: "ph-calls:see-screen", en: "Can you see my screen?", uk: "Ви бачите мій екран?" },
      { id: "ph-calls:share", en: "Let me share my screen.", uk: "Зараз покажу свій екран." },
      {
        id: "ph-calls:connection",
        en: "Sorry, I have a bad connection.",
        uk: "Вибачте, у мене поганий зв'язок.",
      },
      { id: "ph-calls:interrupt", en: "Sorry to interrupt.", uk: "Вибачте, що перебиваю." },
      { id: "ph-calls:add", en: "Can I add something?", uk: "Можна я дещо додам?" },
      {
        id: "ph-calls:go-ahead",
        en: "Go ahead.",
        uk: "Прошу, кажіть.",
        note: "Коли двоє заговорили водночас і ти поступаєшся.",
      },
      {
        id: "ph-calls:after",
        en: "Let's discuss it after the call.",
        uk: "Обговорімо це після дзвінка.",
      },
      {
        id: "ph-calls:drop",
        en: "Sorry, I have to drop.",
        uk: "Вибачте, мушу відключитися.",
        note: "Розмовне; офіційніше — I have to leave.",
      },
      {
        id: "ph-calls:thanks",
        en: "Thanks, everyone. Have a good day!",
        uk: "Дякую всім. Гарного дня!",
      },
    ],
  },
  {
    id: "ph-opinion",
    title: "Згода, незгода, думка",
    situation: "Як висловитися на обговоренні й не прозвучати різко.",
    phrases: [
      {
        id: "ph-opinion:agree",
        en: "I agree.",
        uk: "Я згоден.",
        note: "Не «I am agree» — agree вже дієслово.",
      },
      {
        id: "ph-opinion:not-sure",
        en: "I'm not sure about that.",
        uk: "Я не впевнений щодо цього.",
        note: "М'яка форма незгоди. «I disagree» звучить жорстко.",
      },
      { id: "ph-opinion:think", en: "I think it's a good idea.", uk: "Думаю, це гарна ідея." },
      {
        id: "ph-opinion:dont-think",
        en: "I don't think it's a good idea.",
        uk: "Не думаю, що це гарна ідея.",
        note: "Заперечення ставлять у think, а не в другу частину.",
      },
      { id: "ph-opinion:makes-sense", en: "That makes sense.", uk: "Це логічно." },
      { id: "ph-opinion:good-point", en: "Good point.", uk: "Слушне зауваження." },
      {
        id: "ph-opinion:sounds-good",
        en: "Sounds good.",
        uk: "Звучить добре.",
        note: "Найчастіша відповідь на пропозицію в робочому чаті.",
      },
      { id: "ph-opinion:depends", en: "It depends.", uk: "Залежить від обставин." },
      {
        id: "ph-opinion:in-my-opinion",
        en: "In my opinion, it's too complex.",
        uk: "На мою думку, це надто складно.",
      },
      { id: "ph-opinion:what-think", en: "What do you think?", uk: "Що ви думаєте?" },
    ],
  },
  {
    id: "ph-review",
    title: "Завдання й код-рев'ю",
    situation: "Обговорення задач, пул-реквестів і багів.",
    phrases: [
      {
        id: "ph-review:take-look",
        en: "Could you take a look at my PR?",
        uk: "Чи могли б ви глянути мій PR?",
        note: "Take a look at = швидко переглянути.",
      },
      {
        id: "ph-review:comments",
        en: "I left a few comments.",
        uk: "Я залишив кілька коментарів.",
      },
      {
        id: "ph-review:lgtm",
        en: "Looks good to me.",
        uk: "Як на мене, все добре.",
        note: "Звідси скорочення LGTM.",
      },
      {
        id: "ph-review:explain",
        en: "Could you explain this part?",
        uk: "Чи могли б ви пояснити цю частину?",
      },
      { id: "ph-review:bug-here", en: "I think there's a bug here.", uk: "Здається, тут баг." },
      { id: "ph-review:works", en: "It works on my machine.", uk: "У мене локально працює." },
      { id: "ph-review:reproduce", en: "I can't reproduce it.", uk: "Не можу це відтворити." },
      {
        id: "ph-review:looking",
        en: "I'm looking into it.",
        uk: "Я з цим розбираюся.",
        note: "Look into = досліджувати проблему.",
      },
      { id: "ph-review:fixed", en: "It's fixed now.", uk: "Уже виправлено." },
      { id: "ph-review:priority", en: "What's the priority?", uk: "Який пріоритет?" },
      { id: "ph-review:deadline", en: "Is there a deadline?", uk: "Чи є дедлайн?" },
    ],
  },
  {
    id: "ph-time",
    title: "Час і оцінки",
    situation: "Скільки це займе, коли буде готово, що пішло не за планом.",
    phrases: [
      {
        id: "ph-time:takes",
        en: "It takes about two hours.",
        uk: "Це займає близько двох годин.",
        note: "It takes + час. Не «It needs two hours».",
      },
      { id: "ph-time:how-long", en: "How long does it take?", uk: "Скільки часу це займає?" },
      { id: "ph-time:more-time", en: "I need more time.", uk: "Мені потрібно більше часу." },
      {
        id: "ph-time:complex",
        en: "It's more complex than I thought.",
        uk: "Це складніше, ніж я думав.",
      },
      { id: "ph-time:on-track", en: "We're on track.", uk: "Ми йдемо за планом." },
      {
        id: "ph-time:behind",
        en: "We're a bit behind schedule.",
        uk: "Ми трохи відстаємо від графіка.",
      },
      { id: "ph-time:any-updates", en: "Any updates?", uk: "Є новини?" },
      {
        id: "ph-time:asap",
        en: "I'll do it as soon as possible.",
        uk: "Зроблю якомога швидше.",
        note: "У чаті скорочують до ASAP. Коли просиш про щось інших, ASAP звучить як вимога, тож обережно з клієнтами.",
      },
      { id: "ph-time:no-rush", en: "No rush.", uk: "Не поспішайте." },
      { id: "ph-time:take-time", en: "Take your time.", uk: "Не квапся, часу достатньо." },
    ],
  },
  {
    id: "ph-writing",
    title: "Чат і листи",
    situation: "Початок, кінець і типові звороти робочого листування.",
    phrases: [
      { id: "ph-writing:hi-team", en: "Hi team,", uk: "Привіт, командо," },
      { id: "ph-writing:quick-question", en: "Quick question:", uk: "Коротке запитання:" },
      { id: "ph-writing:thanks-update", en: "Thanks for the update.", uk: "Дякую за новини." },
      { id: "ph-writing:got-it", en: "Got it, thanks.", uk: "Зрозумів, дякую." },
      { id: "ph-writing:link-below", en: "Please find the link below.", uk: "Посилання нижче." },
      {
        id: "ph-writing:clarify",
        en: "Could you clarify the requirements?",
        uk: "Чи могли б ви уточнити вимоги?",
      },
      {
        id: "ph-writing:late-reply",
        en: "Sorry for the late reply.",
        uk: "Вибачте за пізню відповідь.",
      },
      {
        id: "ph-writing:get-back",
        en: "I'll get back to you tomorrow.",
        uk: "Я відповім вам завтра.",
      },
      {
        id: "ph-writing:let-know",
        en: "Let me know if you have any questions.",
        uk: "Дайте знати, якщо будуть запитання.",
      },
      { id: "ph-writing:in-advance", en: "Thanks in advance.", uk: "Заздалегідь дякую." },
      { id: "ph-writing:regards", en: "Best regards,", uk: "З найкращими побажаннями," },
    ],
  },
  {
    id: "ph-smalltalk",
    title: "Small talk",
    situation: "Перші дві хвилини будь-якого дзвінка та розмови не про роботу.",
    phrases: [
      { id: "ph-smalltalk:how-doing", en: "How are you doing?", uk: "Як справи?" },
      {
        id: "ph-smalltalk:good",
        en: "I'm good, thanks. And you?",
        uk: "Добре, дякую. А ви?",
        note: "Це ритуал, а не запитання про здоров'я: відповідай коротко й питай у відповідь.",
      },
      { id: "ph-smalltalk:not-bad", en: "Not bad.", uk: "Непогано." },
      { id: "ph-smalltalk:weekend", en: "How was your weekend?", uk: "Як минули вихідні?" },
      { id: "ph-smalltalk:weather", en: "What's the weather like there?", uk: "Яка у вас погода?" },
      { id: "ph-smalltalk:same-here", en: "Same here.", uk: "У мене так само." },
      { id: "ph-smalltalk:really", en: "Really? That's great!", uk: "Справді? Чудово!" },
      {
        id: "ph-smalltalk:vacation",
        en: "I'm on vacation next week.",
        uk: "Наступного тижня я у відпустці.",
        note: "British: on holiday.",
      },
      { id: "ph-smalltalk:nice-day", en: "Have a nice day!", uk: "Гарного дня!" },
      { id: "ph-smalltalk:see-you", en: "See you tomorrow.", uk: "До завтра." },
      { id: "ph-smalltalk:good-weekend", en: "Have a good weekend!", uk: "Гарних вихідних!" },
    ],
  },
  {
    id: "ph-polite",
    title: "Прохання і ввічливість",
    situation: "Попросити, подякувати, вибачитися, відмовити.",
    phrases: [
      { id: "ph-polite:minute", en: "Do you have a minute?", uk: "Маєте хвилинку?" },
      {
        id: "ph-polite:help",
        en: "Could you help me with this?",
        uk: "Чи могли б ви допомогти мені з цим?",
        note: "Could you — ввічливіше за Can you. Help me with, а не help me in.",
      },
      {
        id: "ph-polite:send",
        en: "Could you send me the link?",
        uk: "Чи могли б ви надіслати мені посилання?",
      },
      { id: "ph-polite:sure", en: "Sure, no problem.", uk: "Звісно, без проблем." },
      {
        id: "ph-polite:afraid",
        en: "I'm afraid I can't.",
        uk: "На жаль, не можу.",
        note: "I'm afraid тут не «боюся», а ввічливе «на жаль».",
      },
      { id: "ph-polite:thanks-help", en: "Thanks for your help.", uk: "Дякую за допомогу." },
      {
        id: "ph-polite:welcome",
        en: "You're welcome.",
        uk: "Будь ласка (у відповідь на подяку).",
        note: "Please у відповідь на thank you не кажуть.",
      },
      {
        id: "ph-polite:my-bad",
        en: "Sorry, my bad.",
        uk: "Вибачте, моя помилка.",
        note: "Розмовне. Нейтральніше: My mistake.",
      },
      { id: "ph-polite:no-worries", en: "No worries.", uk: "Нічого страшного." },
      { id: "ph-polite:well-done", en: "Well done!", uk: "Чудова робота!" },
    ],
  },
];

export const phrasePacks: PhrasePack[] = [...corePhrasePacks, ...phrasePacksAi];
