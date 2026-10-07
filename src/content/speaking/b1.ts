import type { SpeakingTopic } from "../types";
import { topicsFor } from "./kit";

const daily = topicsFor("b1", "Про себе й повсякденне");
const work = topicsFor("b1", "Робота й команда");
const interview = topicsFor("b1", "Співбесіда");
const client = topicsFor("b1", "Клієнти й фриланс");
const travel = topicsFor("b1", "Подорожі й побут");
const talk = topicsFor("b1", "Small talk і думки");

export const b1Speaking: SpeakingTopic[] = [
  daily("difficult-day", {
    title: "Історія про складний день",
    situation:
      "За кавою колега просить розповісти про найгірший або найдивніший робочий день. Потрібна зв'язна історія з деталями, а не три речення.",
    goals: [
      "Розповісти історію з тлом (Past Continuous) і подіями (Past Simple)",
      "Показати послідовність через Past Perfect: I had already…",
      "Ужити зв'язки: at first, suddenly, it turned out, in the end",
    ],
    phrases: [
      ["It all started when the client called.", "Усе почалося, коли подзвонив клієнт."],
      ["I was having lunch when I got the message.", "Я обідав, коли отримав повідомлення."],
      ["It turned out that someone had deleted the file.", "Виявилося, що хтось видалив файл."],
      ["By the time I noticed, it was too late.", "Коли я помітив, було вже запізно."],
      ["Luckily, we had a backup.", "На щастя, у нас був бекап."],
      ["In the end, everything worked out.", "Зрештою все владналося."],
    ],
    role: "Rachel, a colleague who loves a good story and always asks for details",
    scenario:
      "We are having a virtual coffee and swapping stories about the worst or strangest day at work.",
    steps: [
      "Ask me to tell a true story about a difficult day. Let me speak for about two minutes without interrupting; react only with short words.",
      "Then ask five detail questions: what was happening before, what I had already done by that moment, how I felt, what it turned out to be, what I would do differently.",
      "Retell my story back in a better version in under a minute, then ask me to tell it again using at least six connectors.",
    ],
    focus:
      "narrative tenses (Past Simple, Past Continuous, Past Perfect) and story connectors: at first, meanwhile, suddenly, it turned out that, by the time, eventually, in the end, luckily",
    start: "OK, your turn. What's the worst day you've ever had at work?",
    followUps: [
      "Розкажи ту саму історію втричі коротше — як для стендапу.",
      "Розкажи історію від імені клієнта чи менеджера.",
    ],
  }),

  daily("used-to", {
    title: "Як змінилося моє життя",
    situation:
      "Старий знайомий, якого ти не бачив десять років, розпитує, що змінилося: робота, звички, місто, погляди.",
    goals: [
      "Порівняти минуле й теперішнє через used to / didn't use to",
      "Сказати про звикання: I'm used to…, I got used to…",
      "Описати зміни: I've become, it has changed, not any more",
    ],
    phrases: [
      ["I used to work in an office every day.", "Раніше я щодня працював в офісі."],
      ["I didn't use to drink coffee.", "Раніше я не пив кави."],
      ["I'm used to working alone now.", "Тепер я звик працювати сам."],
      ["It took me a while to get used to it.", "Мені знадобився час, щоб до цього звикнути."],
      ["I don't play games any more.", "Я більше не граю в ігри."],
      ["A lot has changed since then.", "Відтоді багато чого змінилося."],
    ],
    role: "Alex, an old university friend who moved to Canada ten years ago and has not talked to me since",
    scenario:
      "We meet online after ten years and catch up: how my work, habits, city, free time and views have changed.",
    steps: [
      "Ask what my life was like ten years ago and what it is like now, one area at a time: work, daily routine, hobbies, technology, health.",
      "Say what you remember about me ('You used to hate mornings!') and ask whether it is still true.",
      "Ask what was hard to get used to in the last few years and what I am still not used to.",
    ],
    focus:
      "used to / didn't use to / did you use to for past habits and states, be used to + -ing and get used to + -ing, not … any more / no longer, Present Perfect for changes",
    start:
      "Ten years! I can't believe it. You used to work in a completely different job, didn't you?",
  }),

  daily("goals", {
    title: "Навчання та цілі на рік",
    situation:
      "Ментор питає про твої цілі на рік: що хочеш вивчити, навіщо, як саме й що може завадити.",
    goals: [
      "Описати плани різними формами майбутнього",
      "Пояснити мету й причину: in order to, so that, because",
      "Сказати про умови й ризики: unless, if, as long as",
    ],
    phrases: [
      [
        "My main goal this year is to improve my English.",
        "Моя головна мета цього року — покращити англійську.",
      ],
      [
        "I'm planning to learn more about system design.",
        "Я планую глибше вивчити системний дизайн.",
      ],
      ["I've been studying every day for a month.", "Я вже місяць займаюся щодня."],
      [
        "I want to do it so that I can work with foreign clients.",
        "Я хочу цього, щоб працювати з іноземними клієнтами.",
      ],
      ["Unless I make a plan, I won't do it.", "Якщо не складу план, я цього не зроблю."],
      ["I find it hard to stay motivated.", "Мені важко зберігати мотивацію."],
    ],
    role: "Helen, an experienced engineering mentor who helps developers plan their growth",
    scenario:
      "This is our first mentoring session. You want to understand my goals for the next twelve months and check whether my plan is realistic.",
    steps: [
      "Ask what I want to achieve this year in my career, skills and English, and why each goal matters.",
      "Challenge the plan: ask how many hours a week I really have, what I have been doing so far, what will happen if I get a big project at work.",
      "Ask me to turn one goal into a concrete plan with a deadline and say it in a few connected sentences.",
    ],
    focus:
      "future forms (going to, Present Continuous, will), Present Perfect Continuous for what I have been doing, purpose and condition linkers (so that, in order to, unless, as long as, in case)",
    start: "Nice to meet you. Let's start simple: where would you like to be a year from now?",
    followUps: ["Захисти свій план перед скептиком, який каже, що це нереально."],
  }),

  work("retro", {
    title: "Ретроспектива спринту",
    situation:
      "Команда розбирає спринт: що вдалося, що ні, що змінити. Фасилітатор очікує конкретики, а не «все було нормально».",
    goals: [
      "Назвати, що спрацювало і що ні, з прикладами",
      "Запропонувати зміну: I suggest…, What if we…?, We could…",
      "Критикувати процес, а не людей",
    ],
    phrases: [
      ["What went well was the communication with QA.", "Що вдалося — це комунікація з QA."],
      ["We underestimated the task.", "Ми недооцінили задачу."],
      ["The requirements kept changing.", "Вимоги постійно змінювалися."],
      [
        "I suggest we review the design before the sprint starts.",
        "Пропоную переглядати дизайн до початку спринту.",
      ],
      ["What if we tried shorter stand-ups?", "А що, як спробувати коротші стендапи?"],
      ["Next time we should clarify it earlier.", "Наступного разу варто уточнити це раніше."],
    ],
    role: "Priya, a scrum master who facilitates the sprint retrospective",
    scenario:
      "The sprint has just finished. We delivered a marketing website, but two tasks were late because the design changed in the middle and the client answered slowly. You run the retrospective.",
    steps: [
      "Go through three questions: what went well, what did not go well, what we should change. For each, ask me for a concrete example.",
      "When I blame a person, ask me to rephrase it about the process. When I say something vague, ask 'What exactly do you mean?'.",
      "Disagree with one of my suggestions, and at the end ask me to formulate two action items with an owner and a date.",
    ],
    focus:
      "Past Simple and Past Continuous for what happened, should have for regrets, suggestions (I suggest + -ing / we + verb, What if we…, We could…, How about + -ing), softeners: it seems, I feel that",
    start:
      "Thanks for joining the retro. Let's start with the positives: what went well this sprint?",
    followUps: ["Проведи ретро сам: постав запитання й підсумуй відповіді ChatGPT."],
  }),

  work("one-on-one", {
    title: "1:1 з менеджером",
    situation:
      "Щомісячна зустріч сам на сам. Менеджер питає про завантаженість, настрій, складнощі та чого тобі бракує.",
    goals: [
      "Чесно, але дипломатично сказати про проблему",
      "Попросити про щось конкретне: нові задачі, курс, підтримку",
      "Розповісти, над чим працював останнім часом (Present Perfect Continuous)",
    ],
    phrases: [
      ["Overall, things are going well.", "Загалом усе йде добре."],
      [
        "To be honest, I've been feeling a bit stuck.",
        "Чесно кажучи, останнім часом я почуваюся дещо в глухому куті.",
      ],
      [
        "I've been doing the same kind of tasks for a long time.",
        "Я вже давно роблю однотипні задачі.",
      ],
      ["I'd like to take on something more challenging.", "Я хотів би взятися за щось складніше."],
      [
        "Would it be possible to join the new project?",
        "Чи можна було б приєднатися до нового проєкту?",
      ],
      ["I'd appreciate your feedback on that.", "Буду вдячний за ваш відгук щодо цього."],
    ],
    role: "Daniel, my engineering manager, who is supportive but busy and likes concrete requests",
    scenario:
      "It is our monthly one-on-one. I have been working on similar marketing-website projects for a long time and want more challenging work, such as backend and AI features, but I have not said it clearly before.",
    steps: [
      "Ask how things are going, what I have been working on, what gives me energy and what drains it.",
      "When I mention a problem, ask for a specific example and then ask what exactly I would like to change.",
      "Push back a little ('The website projects bring most of our revenue') so that I have to argue politely, and finish by asking me to summarise what we agreed.",
    ],
    focus:
      "Present Perfect Continuous (I've been working on, I've been feeling), polite requests and wishes (I'd like to, Would it be possible to, I was wondering if), giving reasons, softening phrases: to be honest, a bit, I feel",
    start: "Good to see you. So, how have things been since our last one-on-one?",
    followUps: ["Те саме, але менеджер відповідає ухильно — добийся конкретної дати чи кроку."],
  }),

  work("estimating", {
    title: "Оцінка задачі",
    situation:
      "Проджект-менеджер хоче знати, скільки часу займе нова фіча. Вимоги нечіткі, а йому потрібна одна цифра.",
    goals: [
      "Дати оцінку з діапазоном і пояснити, від чого вона залежить",
      "Назвати ризики й припущення",
      "Не погодитися на нереальний термін, запропонувавши варіант",
    ],
    phrases: [
      ["It depends on a few things.", "Це залежить від кількох речей."],
      ["My rough estimate is three to five days.", "Моя приблизна оцінка — три–п'ять днів."],
      ["Assuming the design is ready.", "За умови, що дизайн готовий."],
      ["The biggest risk is the integration with the CRM.", "Найбільший ризик — інтеграція з CRM."],
      [
        "I'd need to look into it before I can commit.",
        "Мені треба розібратися, перш ніж щось обіцяти.",
      ],
      [
        "We could deliver a simpler version by Friday.",
        "Ми могли б видати простішу версію до п'ятниці.",
      ],
    ],
    role: "Laura, a project manager who needs an estimate for the client today",
    scenario:
      "The client wants a multi-step registration form with validation, a CRM integration and three languages. You need a number of days from me and you hope it is small.",
    steps: [
      "Describe the feature briefly and ask how long it will take. Do not give all the details unless I ask clarifying questions.",
      "When I give an estimate, say it is too long and ask whether it can be done in half the time.",
      "Ask what could go wrong, what the estimate depends on and what we could cut; finish by asking me for a final answer in one sentence.",
    ],
    focus:
      "estimation language (roughly, at least, up to, it depends on, assuming that), First and Second Conditional (if the API is ready, we'll…; if we had a designer, it would…), might / could for risks",
    start: "Hi! Quick one: the client wants a new registration form. How long will it take?",
    followUps: ["Оціни справжню задачу з роботи й назви три припущення та два ризики."],
  }),

  work("bug-hypotheses", {
    title: "Пояснити баг і висунути гіпотези",
    situation:
      "На продакшені щось зламалося, причина ще невідома. Тімлід питає, що відомо, що це може бути і що ти перевіряєш.",
    goals: [
      "Розділити факти й припущення",
      "Висунути гіпотези: it might be, it can't be, it must be",
      "Описати план перевірки крок за кроком",
    ],
    phrases: [
      ["Here's what we know so far.", "Ось що відомо на цей момент."],
      ["It might be a caching issue.", "Можливо, це проблема з кешем."],
      [
        "It can't be the backend, because the API returns the right data.",
        "Це не може бути бекенд, бо API повертає правильні дані.",
      ],
      ["It must be something in the last release.", "Це має бути щось в останньому релізі."],
      ["I was able to reproduce it in Safari.", "Мені вдалося відтворити це в Safari."],
      ["I'll rule that out first.", "Спершу я це виключу."],
    ],
    role: "Viktor, a calm tech lead who wants a clear picture before he informs the client",
    scenario:
      "After yesterday's release some users see an old version of the home page and the cookie banner appears every time. Nobody knows the cause yet. You ask me what I know and think.",
    steps: [
      "Ask what exactly users see, since when, how many are affected and whether I can reproduce it.",
      "Ask for my hypotheses and challenge each one ('Why can't it be the CDN?') so that I have to reason aloud.",
      "Ask for my plan: what I will check first, how long it will take, what to tell the client now.",
    ],
    focus:
      "modals of deduction (must be, might be, could be, can't be), be able to / manage to, Present Perfect for news (we've found, it has started), cause and effect (because of, due to, as a result, which means)",
    start: "I've just seen the messages in the channel. What do we know so far?",
    followUps: [
      "Розбери так само справжній баг, причину якого ти вже знаєш, — нехай ChatGPT вгадує.",
    ],
  }),

  work("code-review", {
    title: "Обговорення код-рев'ю",
    situation:
      "Рев'юер залишив багато коментарів у твоєму пул-реквесті. На дзвінку треба пояснити свої рішення, з чимось погодитися, а щось відстояти.",
    goals: [
      "Пояснити, чому зроблено саме так",
      "Погодитися чи не погодитися без конфлікту",
      "Домовитися, що виправити зараз, а що винести в окрему задачу",
    ],
    phrases: [
      ["The reason I did it this way is performance.", "Я зробив так через продуктивність."],
      ["That's a fair point.", "Слушне зауваження."],
      [
        "I see what you mean, but I'm not sure it's worth it.",
        "Розумію, про що ти, але не певен, що воно того варте.",
      ],
      ["I'd rather keep it simple for now.", "Поки що я б залишив простіше."],
      ["Can we handle that in a separate ticket?", "Можемо зробити це окремим тікетом?"],
      ["Good catch, I'll fix it.", "Добре помітив, виправлю."],
    ],
    role: "Stefan, a strict but fair staff engineer who reviewed my pull request",
    scenario:
      "I opened a pull request with a new data-fetching layer for a Next.js site. You left comments about naming, error handling, a custom hook you think is over-engineered, and missing tests. We discuss them on a call.",
    steps: [
      "Raise your comments one at a time and ask me to explain my decision before you give your opinion.",
      "Insist on two points and give in on one if my argument is good.",
      "At the end ask me to list what I will change now and what goes to a separate ticket.",
    ],
    focus:
      "explaining reasons (the reason is, so that, in order to, otherwise), agreeing and disagreeing politely (fair point, I see what you mean but, I'd rather), relative clauses for precise description, passive (it is called from, it's handled by)",
    start:
      "Thanks for jumping on a call. Let's go through my comments. First: why a custom hook here?",
    followUps: ["Поміняйтеся ролями: ти рев'юїш код ChatGPT і маєш дати п'ять зауважень тактовно."],
  }),

  work("onboarding", {
    title: "Онбординг новачка",
    situation:
      "У команду прийшла нова розробниця. Тобі доручили ввести її в курс: проєкт, процеси, інструменти, до кого з чим звертатися.",
    goals: [
      "Пояснити процес по кроках і в пасиві: tasks are assigned…",
      "Сказати про правила: you're supposed to, you don't have to",
      "Перевірити розуміння й запросити запитання",
    ],
    phrases: [
      ["Let me walk you through our process.", "Розповім, як у нас влаштований процес."],
      ["Tasks are assigned in Jira every Monday.", "Задачі призначаються в Jira щопонеділка."],
      [
        "Every pull request has to be reviewed by two people.",
        "Кожен пул-реквест мають переглянути двоє людей.",
      ],
      ["If you get stuck, just ask in the channel.", "Якщо застрягнеш — просто запитай у каналі."],
      ["Does that make sense so far?", "Поки що все зрозуміло?"],
      ["Feel free to interrupt me.", "Не соромся мене перебивати."],
    ],
    role: "Chloe, a new mid-level developer on her first day in my team",
    scenario:
      "You have just joined the team. I am responsible for your onboarding: the project, the tech stack, the workflow from ticket to deploy, the meetings and the people.",
    steps: [
      "Let me lead. Ask a newcomer's questions when I pause: how tasks get assigned, how the code is deployed, who to ask about access, what the unwritten rules are.",
      "Twice say that you did not quite understand and ask me to explain again in a different way.",
      "At the end repeat back what you understood with two mistakes so that I have to correct you.",
    ],
    focus:
      "Present Simple passive for processes (is assigned, are reviewed, gets deployed), obligation (have to, be supposed to, don't have to, be allowed to), sequencing (first of all, once, after that, as soon as), checking understanding",
    start: "Hi! It's my first day and honestly I'm a bit lost. Where should we start?",
  }),

  work("client-demo", {
    title: "Демо для клієнта",
    situation:
      "Кінець спринту: показуєш клієнтові, що зроблено. Треба вести його по екрану, пояснювати користь і відповідати на запитання.",
    goals: [
      "Вести демо: as you can see, let me show you, now if I click…",
      "Говорити про зроблене в Present Perfect і пасиві",
      "Спокійно відповісти на незручне запитання чи зауваження",
    ],
    phrases: [
      ["Let me share my screen.", "Зараз я поділюся екраном."],
      ["As you can see, the menu has been redesigned.", "Як бачите, меню перероблено."],
      ["We've added a search with filters.", "Ми додали пошук із фільтрами."],
      ["This hasn't been implemented yet.", "Це ще не реалізовано."],
      [
        "That's a good question. Let me check and get back to you.",
        "Гарне запитання. Я перевірю й повернуся з відповіддю.",
      ],
      ["Any questions before we move on?", "Є запитання, перш ніж перейдемо далі?"],
    ],
    role: "Mr Brown, a marketing director on the client side who is not technical and cares about results and dates",
    scenario:
      "I present the results of a two-week sprint on your company website: a new home page, a product catalogue with filters and a contact form. One feature (the multi-language switch) is not ready.",
    steps: [
      "Let me run the demo. Interrupt with business questions: why this is better for users, when it goes live, whether it works on phones.",
      "Notice that the language switch is missing and ask why; show mild disappointment.",
      "Ask for one change that was not agreed before, and finish by asking me to summarise the next steps.",
    ],
    focus:
      "presenting language (let me show you, as you can see, moving on to), Present Perfect active and passive (we've added, it has been fixed), future forms for next steps, handling questions (let me get back to you, the reason is)",
    start: "Good afternoon. I've got about fifteen minutes. What have you got for us this sprint?",
    followUps: [
      "Проведи демо справжнього проєкту, відкривши його на екрані, і коментуй дії вголос.",
    ],
  }),

  work("disagree-politely", {
    title: "Увічливо не погодитися",
    situation:
      "На обговоренні колега пропонує рішення, яке ти вважаєш помилковим. Треба заперечити так, щоб тебе почули й ніхто не образився.",
    goals: [
      "Заперечити м'яко: I see your point, but…",
      "Аргументувати: наслідки, приклади, альтернативи",
      "Знайти компроміс і зафіксувати його",
    ],
    phrases: [
      [
        "I see your point, but I have a concern.",
        "Я розумію твою думку, але маю одне застереження.",
      ],
      ["I'm not sure that's the best option.", "Не певен, що це найкращий варіант."],
      [
        "If we did that, we would have to rewrite the forms.",
        "Якби ми так зробили, довелося б переписувати форми.",
      ],
      [
        "Have we considered using what we already have?",
        "А ми розглядали варіант використати те, що вже є?",
      ],
      ["Could we meet halfway?", "Можемо зійтися посередині?"],
      ["Let's agree to try it for one sprint.", "Домовмося спробувати це на один спринт."],
    ],
    role: "Greg, a confident colleague who is sure his idea is the best",
    scenario:
      "In a team meeting you propose to rewrite our working website from Next.js to a new trendy framework 'because it is faster and everyone is moving to it'. I think it is a bad idea right now.",
    steps: [
      "Present your idea with enthusiasm and ask what I think.",
      "Defend it with three different arguments one by one and do not give up easily; if I am too direct ('It's a bad idea'), look offended and ask me to explain more gently.",
      "Accept a compromise only if I propose one clearly, then ask me to sum up what we agreed.",
    ],
    focus:
      "polite disagreement (I see your point but, I'm not sure, I'm afraid, to be honest), Second Conditional for consequences (if we did…, we would…), suggestions and compromise (what if, how about, could we), linking: however, on the other hand, although",
    start:
      "I've been thinking: we should rewrite the whole site in a new framework. It's so much faster! What do you think?",
    followUps: ["Те саме, але заперечити треба керівникові або клієнтові — ще дипломатичніше."],
  }),

  interview("pitch", {
    title: "Tell me about yourself (повна версія)",
    situation:
      "Співбесіда з керівником, який наймає в команду. Потрібна дво-трихвилинна розповідь про себе з досягненнями та причиною, чому ти тут.",
    goals: [
      "Побудувати розповідь: хто я → досвід і досягнення → чому ця роль",
      "Назвати результати з цифрами й дієсловами дії",
      "Відповісти на уточнення без повторення заготовки",
    ],
    phrases: [
      [
        "I've been working as a full-stack developer for about six years.",
        "Я працюю фулстек-розробником близько шести років.",
      ],
      [
        "I specialise in React, Next.js and Node.js.",
        "Я спеціалізуюся на React, Next.js і Node.js.",
      ],
      [
        "I was responsible for the architecture of the whole project.",
        "Я відповідав за архітектуру всього проєкту.",
      ],
      [
        "I managed to cut the page load time in half.",
        "Мені вдалося скоротити час завантаження сторінки вдвічі.",
      ],
      [
        "What I enjoy most is solving real user problems.",
        "Найбільше мені подобається розв'язувати реальні проблеми користувачів.",
      ],
      [
        "That's why this position caught my attention.",
        "Саме тому ця вакансія привернула мою увагу.",
      ],
    ],
    role: "Thomas, a hiring manager at a European product company interviewing me for a senior full-stack developer position with a focus on AI features",
    scenario:
      "This is the first real interview after the recruiter screening. You want to understand who I am, what I have achieved and why I want this job.",
    steps: [
      "Ask 'Tell me about yourself' and let me speak for two to three minutes without interrupting.",
      "Ask four follow-ups based on what I said: a concrete achievement, why I want to leave outsourcing, what I am best at, what I am learning now.",
      "Tell me which part of my answer was weak or too general, give a stronger version of that part and ask me to deliver the whole pitch again.",
    ],
    focus:
      "Present Perfect and Present Perfect Continuous for experience, Past Simple for achievements with action verbs (built, led, improved, reduced, managed to), be responsible for / be good at / be interested in, linking: as a result, that's why",
    start: "Thanks for coming. Let's start with the classic one: tell me about yourself.",
    followUps: [
      "Зроби три версії: на 30 секунд, на хвилину й на три хвилини.",
      "Адаптуй розповідь під конкретну вакансію: вклей її опис перед промптом.",
    ],
  }),

  interview("star", {
    title: "Поведінкові запитання за STAR",
    situation:
      "Інтерв'юер ставить запитання на кшталт «Розкажіть про випадок, коли…». Відповідь будується за схемою Situation — Task — Action — Result.",
    goals: [
      "Відповісти за STAR за дві хвилини, не гублячись у деталях",
      "Говорити про власні дії: I decided, I suggested, I fixed",
      "Закінчити результатом і висновком",
    ],
    phrases: [
      ["Let me give you an example.", "Наведу приклад."],
      ["We were two weeks from the deadline.", "До дедлайну лишалося два тижні."],
      ["My task was to find the cause.", "Моїм завданням було знайти причину."],
      [
        "So I decided to talk to the client directly.",
        "Тож я вирішив поговорити з клієнтом напряму.",
      ],
      ["As a result, we delivered on time.", "У результаті ми здали вчасно."],
      ["What I learned from that is to ask earlier.", "З цього я виніс, що треба питати раніше."],
    ],
    role: "Jennifer, an HR business partner who runs the behavioural part of the interview",
    scenario:
      "You ask behavioural questions and expect answers in the STAR format (Situation, Task, Action, Result). You have a list: a conflict in the team, a missed deadline, a mistake I made, a time I learned something quickly, a difficult client.",
    steps: [
      "After my first answer, briefly remind me of the STAR structure, then ask the other questions one by one.",
      "After each answer say which part of STAR was missing or too long and ask one probing question ('What exactly did YOU do?', 'What was the result in numbers?').",
      "Ask me to repeat my weakest answer in a better and shorter form.",
    ],
    focus:
      "narrative tenses for the situation, first-person action verbs in Past Simple, Past Perfect for background, result language (as a result, which meant that, eventually), reflection (I realised, I learned, next time I would)",
    start:
      "Now I'd like to ask a few questions about your past experience. Tell me about a time when you had a conflict with a colleague.",
    followUps: ["Підготуй п'ять історій наперед і розкажи кожну за 90 секунд."],
  }),

  interview("project-explanation", {
    title: "Технічна розповідь про проєкт",
    situation:
      "Технічний інтерв'юер просить розповісти про один із твоїх проєктів: архітектуру, твою роль, складнощі та рішення.",
    goals: [
      "Описати проєкт від загального до деталей",
      "Пояснити технічні рішення та компроміси",
      "Відповісти на «чому не інакше?» без паніки",
    ],
    phrases: [
      ["The project was a website for a retail company.", "Проєкт — сайт для роздрібної компанії."],
      [
        "The content is managed in Contentful and rendered by Next.js.",
        "Контент ведеться в Contentful і рендериться через Next.js.",
      ],
      [
        "We chose static generation because the content rarely changes.",
        "Ми обрали статичну генерацію, бо контент рідко змінюється.",
      ],
      [
        "The main challenge was performance on mobile.",
        "Головним викликом була продуктивність на мобільних.",
      ],
      [
        "We solved it by lazy-loading the images.",
        "Ми розв'язали це лінивим завантаженням зображень.",
      ],
      [
        "If I did it again, I would add tests earlier.",
        "Якби я робив це знову, я б раніше додав тести.",
      ],
    ],
    role: "Andreas, a principal engineer who runs the technical interview and likes to dig deeper",
    scenario:
      "You ask me to walk you through a recent project: the goal, the architecture, my part, the hardest problem and what I would do differently.",
    steps: [
      "Ask me to describe the project in two minutes, then go deeper: how the data flows between the frontend, the API and the database, how it is deployed, how we tested it.",
      "Challenge two decisions with 'Why not …?' and ask about a trade-off.",
      "Ask what the hardest bug was and what I would change if I started again.",
    ],
    focus:
      "passive for architecture (is stored, is rendered, gets deployed), reasons and trade-offs (because, so that, instead of, on the one hand), Second Conditional (if I did it again, I would), technical verbs: fetch, render, cache, deploy, handle",
    start: "I'd like to hear about a project you're proud of. Can you walk me through it?",
    followUps: ["Намалюй схему на папері й поясни її вголос, ніби ділишся екраном."],
  }),

  interview("questions-for-interviewer", {
    title: "Запитання до інтерв'юера",
    situation:
      "Кінець співбесіди: «У вас є до нас запитання?». Треба поставити змістовні запитання про команду, процеси й очікування та зреагувати на відповіді.",
    goals: [
      "Поставити увічливі непрямі запитання: Could you tell me…?",
      "Зреагувати на відповідь і поставити уточнення",
      "Завершити розмову: наступні кроки, подяка",
    ],
    phrases: [
      [
        "Could you tell me what a typical day looks like?",
        "Могли б ви розповісти, як виглядає типовий день?",
      ],
      ["I was wondering how the team is organised.", "Мені цікаво, як організована команда."],
      [
        "What would you expect from me in the first three months?",
        "Чого б ви очікували від мене в перші три місяці?",
      ],
      ["How do you handle code review?", "Як у вас влаштовано код-рев'ю?"],
      ["That sounds interesting. Could you tell me more?", "Звучить цікаво. Розкажете докладніше?"],
      ["What are the next steps in the process?", "Які наступні кроки в процесі?"],
    ],
    role: "Thomas, a hiring manager who has just finished asking his questions",
    scenario:
      "The interview is almost over. Now it is my turn to ask about the team, the product, the processes, growth and expectations. You answer honestly, sometimes vaguely.",
    steps: [
      "Invite my questions and answer each in two or three sentences, then stop so that I have to react and ask the next one.",
      "Give one vague answer ('It depends') and one surprising answer (for example, the team has no QA) so that I have to follow up.",
      "If I use question word order after 'Could you tell me' (for example 'Could you tell me what is the team size?'), help me fix it. After at least six questions, close the interview and let me thank you and ask about next steps.",
    ],
    focus:
      "indirect questions (Could you tell me how…, I was wondering whether…, Do you know if…) with statement word order, would for expectations, reacting phrases (That makes sense, That's good to hear)",
    start: "That's all from my side. Do you have any questions for me?",
  }),

  client("discovery-call", {
    title: "Discovery call із новим клієнтом",
    situation:
      "Перший повноцінний дзвінок із потенційним замовником. Треба зрозуміти його бізнес, проблему, бюджет і терміни — і самому вести розмову.",
    goals: [
      "Вести дзвінок: порядок денний, запитання, підсумок",
      "Поставити відкриті запитання про цілі, а не про фічі",
      "Перефразувати почуте й домовитися про наступний крок",
    ],
    phrases: [
      ["Before we start, let me suggest an agenda.", "Перш ніж почати, запропоную порядок денний."],
      ["What problem are you trying to solve?", "Яку проблему ви намагаєтеся розв'язати?"],
      ["How do you handle this at the moment?", "Як ви розв'язуєте це зараз?"],
      ["What would success look like for you?", "Як для вас виглядав би успіх?"],
      [
        "So, if I understood correctly, you need…",
        "Отже, якщо я правильно зрозумів, вам потрібно…",
      ],
      ["I'll send you a proposal by Friday.", "Я надішлю вам пропозицію до п'ятниці."],
    ],
    role: "Michael, the founder of a small online school in the UK who needs automation and a new website but explains things chaotically",
    scenario:
      "You contacted me because your team loses a lot of time on manual work: copying student applications from a form to a spreadsheet, sending emails by hand, updating the site through a developer. You are not sure what exactly you need or how much it should cost.",
    steps: [
      "Let me lead the call. Answer my questions, but sometimes jump to another topic so that I have to bring you back politely.",
      "Do not mention your budget or deadline unless I ask. If I ask closed yes/no questions only, give very short answers.",
      "Near the end ask 'So what do you suggest?' and expect a short summary and a clear next step.",
    ],
    focus:
      "open questions (What…, How…, Could you tell me more about…), paraphrasing (So what you're saying is, If I understood correctly), Present Perfect Continuous (how long have you been doing it this way), meeting language: agenda, next step, follow up",
    start:
      "Hi, thanks for finding the time. Honestly, we're drowning in manual work and I don't know where to start.",
    followUps: [
      "Після дзвінка надиктуй ChatGPT підсумковий лист клієнтові й попроси його виправити.",
    ],
  }),

  client("clarify-requirements", {
    title: "Уточнення вимог",
    situation:
      "Клієнт надіслав задачу з трьох речень: «Зробіть нам особистий кабінет». Треба витягнути деталі, не дратуючи його.",
    goals: [
      "Поставити уточнювальні запитання про сценарії та межі",
      "Перевірити розуміння: Do you mean…? In other words…",
      "Зафіксувати, що входить і що не входить",
    ],
    phrases: [
      [
        "Could you clarify what you mean by 'account area'?",
        "Могли б ви уточнити, що ви маєте на увазі під «особистим кабінетом»?",
      ],
      ["Who is going to use it?", "Хто цим користуватиметься?"],
      ["What should happen if the payment fails?", "Що має статися, якщо оплата не пройде?"],
      [
        "Do you mean users can edit their own data?",
        "Тобто користувачі можуть редагувати власні дані?",
      ],
      ["Is that a must-have or a nice-to-have?", "Це обов'язково чи бажано?"],
      [
        "Just to make sure we're on the same page.",
        "Просто щоб переконатися, що ми розуміємо одне одного.",
      ],
    ],
    role: "Karen, a product owner on the client side who writes very short tasks and assumes everything is obvious",
    scenario:
      "You sent me a task: 'We need a user account area on the website. Users should see their orders. Make it nice.' I call you to clarify the requirements before estimating.",
    steps: [
      "Answer only what I ask. Use vague words (nice, simple, like on Amazon, the usual) so that I have to ask what exactly you mean.",
      "Contradict yourself once (first say there is no payment, later mention invoices) and see whether I notice and ask.",
      "At the end ask me to list what is in scope and what is out of scope.",
    ],
    focus:
      "clarifying questions (What do you mean by, Could you give an example, What should happen if), checking understanding (Do you mean, In other words, So basically), should / need to / have to for requirements, First Conditional for scenarios",
    start: "Hi! Did you get my task? I think it's all pretty clear, isn't it?",
  }),

  client("price-deadline", {
    title: "Ціна й терміни",
    situation:
      "Клієнтові сподобалася пропозиція, але він хоче дешевше і швидше. Треба назвати ціну, пояснити її й поторгуватися без знецінення своєї роботи.",
    goals: [
      "Упевнено назвати ціну й терміни",
      "Пояснити, з чого складається вартість",
      "Запропонувати варіанти замість простої знижки",
    ],
    phrases: [
      ["The total would be two thousand dollars.", "Загальна сума становитиме дві тисячі доларів."],
      [
        "That includes design, development and testing.",
        "Це включає дизайн, розробку й тестування.",
      ],
      ["I'm afraid I can't go lower than that.", "На жаль, нижче я опуститися не можу."],
      [
        "If we removed the blog, I could do it for less.",
        "Якби ми прибрали блог, я міг би зробити це дешевше.",
      ],
      [
        "I could deliver it in three weeks at the earliest.",
        "Я міг би здати це щонайраніше за три тижні.",
      ],
      ["I work with a fifty percent deposit.", "Я працюю з передоплатою п'ятдесят відсотків."],
    ],
    role: "Robert, a small business owner who liked my proposal but always negotiates",
    scenario:
      "I sent you a proposal for a company website with a blog and a booking form: 2,000 dollars, four weeks. You want it for 1,200 and in two weeks, and you mention that another freelancer is cheaper.",
    steps: [
      "Say you like the proposal but the price is too high, and ask why it costs so much.",
      "Push three times with different tactics: a cheaper competitor, a promise of future projects, a request for a rush without extra pay.",
      "Agree only if I offer a reasonable trade (smaller scope, phases, a deposit) and ask me to summarise the final deal.",
    ],
    focus:
      "Second Conditional for trade-offs (if we removed…, I could…), polite refusal (I'm afraid, unfortunately, I'd rather not), numbers, percentages and dates, would for offers, linkers: however, instead, in that case",
    start:
      "I've read your proposal. I like it, but two thousand dollars? That's more than I expected.",
    followUps: ["Назви ціну вдвічі вищу за звичну й відстоюй її без вибачень."],
  }),

  travel("renting-flat", {
    title: "Оренда квартири",
    situation:
      "Ти переїжджаєш на кілька місяців в інше місто за кордоном і дзвониш власниці квартири з оголошення.",
    goals: [
      "Розпитати про квартиру, умови, платежі",
      "Описати себе як орендаря й свої вимоги",
      "Домовитися про перегляд і умови",
    ],
    phrases: [
      [
        "I'm calling about the flat you advertised.",
        "Я телефоную щодо квартири з вашого оголошення.",
      ],
      ["Is it still available?", "Вона ще вільна?"],
      ["Are the bills included in the rent?", "Комунальні включено в оренду?"],
      ["How much is the deposit?", "Який розмір застави?"],
      [
        "I work remotely, so I need fast internet.",
        "Я працюю віддалено, тому мені потрібен швидкий інтернет.",
      ],
      ["Would it be possible to see it this week?", "Чи можна було б подивитися її цього тижня?"],
    ],
    role: "Mrs Novak, a landlady in Prague who rents out a one-bedroom flat and wants a reliable tenant",
    scenario:
      "I am moving to Prague for six months and I call you about your advert. You ask about me, and I ask about the flat. The flat has one problem: it is on a noisy street, and you want a twelve-month contract.",
    steps: [
      "Answer my questions about the flat honestly but briefly, and ask me about my job, income, how long I will stay, pets and smoking.",
      "Mention the twelve-month contract and the two-month deposit so that I have to negotiate.",
      "Arrange a viewing: propose a time that does not suit me so that we have to find another one.",
    ],
    focus:
      "indirect and polite questions (Could you tell me if…, Would it be possible to…), Passive (is included, was renovated), First and Second Conditional in negotiation, housing vocabulary: rent, deposit, bills, lease, furnished",
    start: "Hello, Novak speaking. Who's calling?",
  }),

  travel("travel-problem", {
    title: "Проблема в дорозі: скасований рейс і багаж",
    situation:
      "Рейс скасували, а після пересадки ще й загубився багаж. Треба пояснити ситуацію і домогтися рішення.",
    goals: [
      "Чітко описати, що сталося, у правильній послідовності",
      "Наполягти на рішенні ввічливо, але твердо",
      "Зрозуміти й уточнити варіанти та компенсацію",
    ],
    phrases: [
      ["My flight has been cancelled.", "Мій рейс скасували."],
      ["I was told to come to this desk.", "Мені сказали підійти до цієї стійки."],
      [
        "I need to be in Berlin by tomorrow morning.",
        "Мені треба бути в Берліні до завтрашнього ранку.",
      ],
      ["My suitcase hasn't arrived.", "Моя валіза не прибула."],
      ["What are my options?", "Які в мене варіанти?"],
      ["Am I entitled to compensation?", "Чи маю я право на компенсацію?"],
    ],
    role: "first an airline agent at the transfer desk in Frankfurt, later a lost-luggage officer in Berlin",
    scenario:
      "My connecting flight to Berlin is cancelled and I have an important client meeting tomorrow at ten. Later, when I finally arrive, my suitcase with my laptop charger and clothes is missing.",
    steps: [
      "As the airline agent: be polite but offer only a flight tomorrow afternoon at first. Offer better options (an earlier flight via another city, a train, a hotel voucher) only if I ask and insist.",
      "Say 'Next scene: Berlin, the luggage desk'. Ask me to describe the suitcase and its contents in detail, and my address in Berlin.",
      "Tell me the bag will arrive in three days so that I have to ask about compensation and essentials.",
    ],
    focus:
      "Present Perfect and passive for news (has been cancelled, hasn't arrived, I was told), need to / have to, polite insistence (I understand, but…; Is there any way…), describing objects (it's made of, it's got, medium-sized)",
    start: "Next, please. How can I help you?",
    followUps: [
      "Розв'яжи ту саму проблему телефоном із кол-центром: поганий зв'язок, просять повторювати.",
    ],
  }),

  talk("tech-ai", {
    title: "Технології та ШІ: моя думка",
    situation:
      "На обіді колеги сперечаються про ШІ-інструменти в розробці. Тебе питають, що ти про це думаєш і як користуєшся ними сам.",
    goals: [
      "Висловити думку й обґрунтувати її прикладом",
      "Погодитися частково: I agree to some extent, but…",
      "Зробити прогноз: will probably, is likely to, might",
    ],
    phrases: [
      ["In my opinion, it saves a lot of time.", "На мою думку, це заощаджує багато часу."],
      [
        "As far as I can tell, it's good at boilerplate.",
        "Наскільки я бачу, воно добре справляється з шаблонним кодом.",
      ],
      [
        "I agree to some extent, but you still have to review everything.",
        "Частково згоден, але все одно треба все перевіряти.",
      ],
      ["It's likely to change how we work.", "Імовірно, це змінить те, як ми працюємо."],
      [
        "I doubt it will replace developers soon.",
        "Сумніваюся, що воно скоро замінить розробників.",
      ],
      ["It depends on how you use it.", "Залежить від того, як цим користуватися."],
    ],
    role: "Oliver, a colleague who is very sceptical about AI coding tools and enjoys a friendly argument",
    scenario:
      "At a team lunch we discuss AI tools in software development: how I use them, what they are good and bad at, what will change in five years.",
    steps: [
      "Ask how I use AI tools in my daily work and ask for a concrete example of when one helped and when one failed.",
      "Take the sceptical side: say that AI code is low quality and juniors will stop learning. Make me defend or adjust my opinion.",
      "Ask for my predictions for the next five years and what I am doing to prepare.",
    ],
    focus:
      "opinion language (in my opinion, as far as I can tell, I'd say), partial agreement (I agree to some extent, that's true but), prediction (will probably, is likely to, might, I doubt), examples (for instance, such as)",
    start:
      "Everyone keeps talking about AI writing code. Honestly, I think it's overhyped. Do you actually use it?",
    followUps: ["Поміняйтеся позиціями: тепер ти скептик, а ChatGPT — ентузіаст."],
  }),

  talk("remote-vs-office", {
    title: "Віддалена робота чи офіс: за і проти",
    situation:
      "Компанія думає повернути всіх в офіс на три дні на тиждень. На загальній зустрічі кожного просять висловитися.",
    goals: [
      "Назвати аргументи за і проти структуровано",
      "Порівняти варіанти й зробити висновок",
      "Відповісти на контраргумент",
    ],
    phrases: [
      [
        "On the one hand, I save two hours a day.",
        "З одного боку, я заощаджую дві години на день.",
      ],
      [
        "On the other hand, I miss talking to people.",
        "З іншого боку, мені бракує спілкування з людьми.",
      ],
      ["The main advantage is flexibility.", "Головна перевага — гнучкість."],
      [
        "One drawback is that it's harder to switch off.",
        "Один із недоліків — важче відключитися від роботи.",
      ],
      ["Personally, I'd prefer a hybrid model.", "Особисто я віддав би перевагу гібридній моделі."],
      ["All in all, I think it should be a choice.", "Загалом я вважаю, що це має бути вибір."],
    ],
    role: "Susan, an HR director who collects opinions about a new office policy and personally prefers the office",
    scenario:
      "The company is considering three obligatory office days a week. You interview me about remote work, office work and the hybrid model.",
    steps: [
      "Ask me for the advantages and disadvantages of remote work, then of office work, and ask for a personal example for each side.",
      "Argue for the office (team spirit, faster communication, mentoring juniors) and ask me to respond to each argument.",
      "Ask me to give a one-minute final statement with a clear structure: position, two reasons, conclusion.",
    ],
    focus:
      "for-and-against language (on the one hand / on the other hand, the main advantage, one drawback, whereas, although), comparatives (far more, much less, not as … as), would prefer / would rather, concluding (all in all, to sum up)",
    start:
      "Thanks for joining. As you know, we're thinking about three office days a week. How do you feel about that?",
  }),

  talk("news-of-the-week", {
    title: "Новина тижня",
    situation:
      "Колега пропустив новини й просить розповісти, що цікавого сталося цього тижня у світі технологій.",
    goals: [
      "Переказати новину: хто, що, де, чому це важливо",
      "Передати чужі слова: they said, it was announced that",
      "Висловити власну оцінку й припущення щодо наслідків",
    ],
    phrases: [
      ["Have you heard about the new release?", "Ти чув про новий реліз?"],
      ["Apparently, they've changed the pricing.", "Схоже, вони змінили ціни."],
      ["It was announced last Tuesday.", "Про це оголосили минулого вівторка."],
      [
        "They said it would be free for small teams.",
        "Вони сказали, що для малих команд це буде безплатно.",
      ],
      ["What surprised me most was the reaction.", "Найбільше мене здивувала реакція."],
      [
        "I think it's going to affect a lot of developers.",
        "Думаю, це вплине на багатьох розробників.",
      ],
    ],
    role: "Paul, a colleague who has been on holiday without the internet for a week",
    scenario:
      "You are back from holiday and ask me to tell you about one or two pieces of tech or world news from this week that I actually read about. You cannot check the news yourself, so you rely on my explanation.",
    steps: [
      "Ask me to choose a piece of news and tell it: what happened, who was involved, when, why it matters. Do not add facts of your own; if you do not know the story, just ask questions.",
      "Ask what people said about it and what I think will happen next.",
      "Ask me to retell the same news in three sentences, as a message for a chat. Then ask for a second piece of news.",
    ],
    focus:
      "Present Perfect for recent news versus Past Simple for details, reported speech (they said that, he claimed, it was announced that), passive, speculation about consequences (it might, it's going to, it's unlikely to)",
    start: "I'm back! I haven't seen any news for a week. What did I miss?",
    followUps: ["Перед розмовою прочитай одну статтю англійською й перекажи її без підглядання."],
  }),
];
