import type { SpeakingTopic } from "../types";
import { topicsFor } from "./kit";

const daily = topicsFor("a2", "Про себе й повсякденне");
const work = topicsFor("a2", "Робота й команда");
const interview = topicsFor("a2", "Співбесіда");
const client = topicsFor("a2", "Клієнти й фриланс");
const travel = topicsFor("a2", "Подорожі й побут");
const talk = topicsFor("a2", "Small talk і думки");

export const a2Speaking: SpeakingTopic[] = [
  daily("plans", {
    title: "Плани на вихідні та відпустку",
    situation:
      "Друг з-за кордону питає про твої плани: що вже вирішено, про що домовлено і що ти ще тільки обдумуєш.",
    goals: [
      "Розрізнити going to (намір), Present Continuous (домовленість) і will (рішення зараз)",
      "Сказати про невпевненість: I might…, I'm not sure yet",
      "Запропонувати щось: Let's…, Shall we…?",
    ],
    phrases: [
      ["I'm going to visit my parents.", "Я збираюся провідати батьків."],
      ["I'm meeting a friend on Saturday.", "У суботу я зустрічаюся з другом."],
      ["I might go to the mountains in July.", "Можливо, у липні я поїду в гори."],
      ["I haven't decided yet.", "Я ще не вирішив."],
      ["OK, I'll book the tickets tonight.", "Гаразд, я забронюю квитки сьогодні ввечері."],
      ["What about you?", "А ти?"],
    ],
    role: "Chris, a friend from Ireland who is planning his own holiday and wants ideas",
    scenario: "We talk about plans for this weekend, for the summer holiday and for next year.",
    steps: [
      "Ask about my weekend first: what is already arranged and with whom, what I only intend to do.",
      "Then ask about my next holiday: where, when, with whom, how I am going to get there, what I might do if the weather is bad.",
      "Suggest doing something together online next week so that I have to decide on the spot and answer with 'I'll…'.",
    ],
    focus:
      "be going to for intentions, Present Continuous for fixed arrangements, will for decisions made now and promises, might for possibility",
    start: "Hey! Any plans for the weekend?",
    followUps: ["Сплануй із ChatGPT спільну поїздку на три дні: хто що бронює і коли."],
  }),

  daily("career-story", {
    title: "Як я став розробником",
    situation:
      "Новий колега цікавиться, як ти прийшов у професію: що вчив, де працював, що змінилося.",
    goals: [
      "Розповісти історію в Past Simple з датами: in 2019, five years ago",
      "Перейти до теперішнього через Present Perfect: I've worked here for…",
      "Зв'язати події: first, then, after that, finally",
    ],
    phrases: [
      ["I started learning to code in 2019.", "Я почав учитися програмувати у 2019 році."],
      ["Before that I worked in sales.", "До того я працював у продажах."],
      ["I got my first job six years ago.", "Я отримав першу роботу шість років тому."],
      ["I've worked at this company for five years.", "Я працюю в цій компанії п'ять років."],
      ["I've never worked in a product company.", "Я ніколи не працював у продуктовій компанії."],
      ["It was hard at first, but I liked it.", "Спочатку було важко, але мені подобалося."],
    ],
    role: "Nina, a new colleague from another team who is interested in how people got into IT",
    scenario:
      "We have a virtual coffee and you ask me about my path: education, first job, changes, where I am now.",
    steps: [
      "Go through my story in order: what I studied, what I did before IT, how I learned to code, my first job, my current job.",
      "Ask questions with 'when' and 'how long ago' for finished events and questions with 'how long' and 'have you ever' for my experience up to now.",
      "At the end ask me to tell the whole story in one minute without your questions.",
    ],
    focus:
      "Past Simple with ago / in + year / last, Present Perfect with for / since / ever / never, and the contrast between them; sequencing words",
    start: "I'm always curious how people got into IT. How did you start?",
    followUps: ["Розкажи ту саму історію за 30 секунд — як коротке представлення на мітапі."],
  }),

  daily("health-habits", {
    title: "Здоров'я, спорт і звички",
    situation: "Колега вирішив жити здоровіше й розпитує про твої звички: сон, спорт, їжу, екран.",
    goals: [
      "Розповісти про звички та їх частоту",
      "Дати пораду: You should…, You shouldn't…",
      "Сказати про кількість: too much, not enough, a few, a little",
    ],
    phrases: [
      ["I try to sleep seven hours.", "Я намагаюся спати сім годин."],
      ["I sit too much.", "Я забагато сиджу."],
      ["I don't drink enough water.", "Я п'ю недостатньо води."],
      ["You should take a break every hour.", "Тобі варто робити перерву щогодини."],
      ["I gave up sugar a few months ago.", "Я відмовився від цукру кілька місяців тому."],
      ["I want to start running again.", "Я хочу знову почати бігати."],
    ],
    role: "Ben, a colleague who sits at the computer all day and wants to change his habits",
    scenario:
      "You ask me about my own habits and then ask me for advice about your problems: back pain, bad sleep, too much coffee.",
    steps: [
      "Ask about my sleep, food, sport and screen time: how much, how often, since when.",
      "Then describe three of your problems one by one and ask what you should do. Disagree with one piece of advice so that I have to explain why.",
      "Ask me which habit I want to change this month and what exactly I am going to do.",
    ],
    focus:
      "should / shouldn't for advice, too much / too many / enough, a few / a little, verb + -ing or to (try to, stop doing, start doing, want to)",
    start:
      "I need to change something: I sit ten hours a day. What about you, do you do any sport?",
  }),

  work("standup", {
    title: "Щоденний стендап",
    situation:
      "Ранковий стендап: що зробив учора, що робиш сьогодні, що заважає. Скрам-майстер ставить уточнювальні запитання.",
    goals: [
      "Дати оновлення за схемою yesterday / today / blockers",
      "Ужити just / already / yet про статус задачі",
      "Відповісти на уточнення про терміни: I'll finish it by…",
    ],
    phrases: [
      ["Yesterday I finished the header component.", "Учора я закінчив компонент шапки."],
      ["I've already opened a pull request.", "Я вже відкрив пул-реквест."],
      ["I haven't tested it on mobile yet.", "Я ще не тестував це на мобільному."],
      ["Today I'm going to work on the form.", "Сьогодні я працюватиму над формою."],
      ["I'm blocked: I'm waiting for access.", "Я заблокований: чекаю на доступ."],
      ["I'll finish it by Thursday.", "Я закінчу це до четверга."],
    ],
    role: "Olivia, a scrum master who runs the daily stand-up of an international team",
    scenario:
      "It is the daily stand-up. I am a developer on your team working on a web application. You ask for my update and then ask follow-up questions.",
    steps: [
      "Ask for my update: yesterday, today, blockers. Let me finish before you react.",
      "Ask three follow-up questions: is the pull request ready yet, when I will finish, who can unblock me.",
      "Run the stand-up for three different days: invent a new situation each time (a bug came from QA; the design changed; the release is tomorrow) so that my update changes.",
    ],
    focus:
      "Past Simple for yesterday, Present Perfect with just / already / yet for status, be going to and will for today and deadlines, vocabulary: pull request, blocker, review, deploy, ticket",
    start: "Morning, team! Let's keep it short. Can you start? What did you do yesterday?",
    followUps: [
      "Дай оновлення за 30 секунд — без жодного уточнювального запитання.",
      "Додай новину, яка нікому не сподобається: задача займе на два дні більше.",
    ],
  }),

  work("ask-for-help", {
    title: "Попросити колегу про допомогу",
    situation:
      "Ти застряг із задачею і дзвониш колезі, який найкраще знає цю частину системи: треба ввічливо попросити про час і коротко описати проблему.",
    goals: [
      "Увічливо попросити: Could you…? Do you have a minute?",
      "Описати, що вже спробував: I've tried…, I checked…",
      "Домовитися про час і подякувати",
    ],
    phrases: [
      ["Do you have a minute?", "Маєш хвилинку?"],
      ["Could you help me with something?", "Міг би ти мені з дечим допомогти?"],
      ["I've already tried clearing the cache.", "Я вже пробував очистити кеш."],
      ["I don't understand why it fails.", "Я не розумію, чому воно падає."],
      ["Can I share my screen?", "Можна я покажу екран?"],
      ["Thanks, that really helped.", "Дякую, це справді допомогло."],
    ],
    role: "David, a busy but friendly developer on my team who knows this part of the system best",
    scenario:
      "I call you because I am stuck: a form on the website does not send data on the production server but works on my computer. You are in the middle of your own task.",
    steps: [
      "First say you are a bit busy and ask how long it will take, so that I have to ask politely and agree on a time.",
      "Then ask what the problem is, what I expected, what happens instead and what I have already tried.",
      "Give me two simple suggestions and ask me to repeat the plan in my own words before we finish.",
    ],
    focus:
      "polite requests (Could you, Can I, Would you mind), Present Perfect for what I have already tried, Past Simple for what happened, problem vocabulary: error, fail, work, locally, production",
    start: "Hey, I'm in the middle of something. What's up?",
    followUps: ["Поміняйтеся ролями: колега просить про допомогу тебе, а ти ставиш запитання."],
  }),

  work("explain-bug", {
    title: "Описати баг простими словами",
    situation:
      "Тестувальниця знайшла баг і просить пояснити, що сталося, коли і що ти збираєшся робити.",
    goals: [
      "Описати, що сталося: when I click…, the page crashes",
      "Ужити Past Continuous для тла: I was testing when…",
      "Сказати про наступні кроки: I'll fix it, I'm going to check",
    ],
    phrases: [
      ["The button doesn't work on mobile.", "Кнопка не працює на мобільному."],
      [
        "It happens when the user is not logged in.",
        "Це стається, коли користувач не залогінений.",
      ],
      ["I was testing the form when it crashed.", "Я тестував форму, коли вона впала."],
      ["I can't reproduce it on my machine.", "Я не можу відтворити це в себе."],
      ["I think the problem is in the API.", "Думаю, проблема в API."],
      ["I'll fix it and let you know.", "Я виправлю й повідомлю."],
    ],
    role: "Maria, a QA engineer who found a bug in my feature and needs to understand it for her report",
    scenario:
      "You found a bug: after the last release the contact form sometimes shows an empty page. You ask me what happened and what will happen next.",
    steps: [
      "Ask me step by step: what the bug is, where and when it happens, who sees it, what I was doing when I noticed it.",
      "Ask what the reason is in my opinion and what I am going to do; ask when the fix will be ready.",
      "At the end ask me to dictate a bug summary of four sentences: steps, expected result, actual result, next step.",
    ],
    focus:
      "Present Simple for how the bug behaves, Past Simple and Past Continuous with when / while for what happened, will / going to for next steps, relative clauses (the user who…, the page which…)",
    start: "Hi! I found something strange in the contact form. Do you know about it?",
    followUps: ["Опиши справжній баг із минулого тижня — від симптому до виправлення."],
  }),

  work("planning-light", {
    title: "Планування тижня з тімлідом",
    situation:
      "На початку тижня тімлід розподіляє задачі. Треба сказати, що ти візьмеш, що мусиш закінчити і чого не встигнеш.",
    goals: [
      "Сказати про обов'язки: I have to…, I don't have to…",
      "Розрізнити план (going to) і рішення на місці (I'll take it)",
      "Сказати про умову: If I finish early, I'll…",
    ],
    phrases: [
      ["I have to finish the landing page first.", "Спершу я мушу закінчити лендінг."],
      ["I'll take this task.", "Я візьму цю задачу."],
      ["It will take about two days.", "Це займе близько двох днів."],
      [
        "If I finish early, I'll help with testing.",
        "Якщо закінчу раніше, допоможу з тестуванням.",
      ],
      ["I don't think I'll have time for that.", "Не думаю, що матиму на це час."],
      ["Can we move it to next week?", "Можемо перенести це на наступний тиждень?"],
    ],
    role: "James, a team lead who plans the week with each developer",
    scenario:
      "It is Monday. There are five tasks for the week (a new landing page, a form bug, a new API endpoint, a speed problem, a small text change) and you want to know which ones I will take and when they will be ready.",
    steps: [
      "Read the tasks one by one and ask whether I can take each of them and how long it will take.",
      "Add a surprise: the client wants one more thing by Wednesday. Ask what I have to move.",
      "At the end ask me to say my plan for the week day by day.",
    ],
    focus:
      "have to / don't have to, will for decisions and predictions versus going to for plans, First Conditional (if + present, will), time phrases: by Friday, in two days, until",
    start:
      "OK, let's plan the week. We have five tasks. What do you have to finish from last week?",
  }),

  work("review-advice", {
    title: "Код-рев'ю: дати й отримати пораду",
    situation:
      "Колега-джуніор просить подивитися його код. Треба м'яко сказати, що варто змінити, і пояснити чому.",
    goals: [
      "Дати пораду м'яко: You should…, Maybe you could…",
      "Пояснити причину: because, so, it's better to",
      "Сказати про правила команди: we mustn't, we have to",
    ],
    phrases: [
      ["It looks good in general.", "Загалом виглядає добре."],
      ["You should add a test for this case.", "Тобі варто додати тест на цей випадок."],
      ["Maybe you could split this component.", "Можливо, цей компонент можна розділити."],
      ["We mustn't push directly to main.", "Нам не можна пушити прямо в main."],
      ["This name is not clear enough.", "Ця назва недостатньо зрозуміла."],
      ["It's easier to read this way.", "Так легше читати."],
    ],
    role: "Leo, a junior developer who has just opened his first pull request and is a little nervous",
    scenario:
      "You ask me to review your pull request with a new React form component. You describe your code in simple words and I give advice.",
    steps: [
      "Describe four problems in your code one by one in simple words (one very long component, no tests, unclear variable names like 'data2', a password written in the code) and ask what I think about each.",
      "Sometimes ask 'Why?' so that I explain the reason, and once say you do not agree.",
      "At the end ask me to summarize the three most important changes.",
    ],
    focus:
      "should / shouldn't and could for advice, must / mustn't / have to for rules, comparatives (shorter, clearer, easier to read), because / so",
    start:
      "Hi! I've just opened my first pull request. Could you have a look? I'm not sure about it.",
    followUps: ["Поміняйтеся ролями: ChatGPT рев'юїть твій код, а ти погоджуєшся або заперечуєш."],
  }),

  interview("about-yourself", {
    title: "Tell me about yourself (коротко)",
    situation:
      "Перший дзвінок із рекрутером іноземної компанії. Потрібна коротка самопрезентація на хвилину й відповіді на прості запитання.",
    goals: [
      "Скласти розповідь за схемою: теперішнє → минуле → плани",
      "Назвати стаж і досвід через Present Perfect",
      "Відповісти на прості запитання про графік, англійську, очікування",
    ],
    phrases: [
      [
        "I'm a full-stack developer with six years of experience.",
        "Я фулстек-розробник із шістьма роками досвіду.",
      ],
      [
        "I mostly work with React, Next.js and Node.js.",
        "Я здебільшого працюю з React, Next.js і Node.js.",
      ],
      [
        "I've built many web apps and a few AI agents.",
        "Я зробив багато вебзастосунків і кілька ШІ-агентів.",
      ],
      ["Now I'm looking for more complex projects.", "Зараз я шукаю складніші проєкти."],
      ["I can start in a month.", "Я можу почати за місяць."],
      ["Could you repeat the question, please?", "Могли б ви повторити запитання?"],
    ],
    role: "Emily, a friendly recruiter from a European software company who does a short first screening call",
    scenario:
      "This is a 10-minute screening call for a senior full-stack developer position. You check my English and basic facts about my experience.",
    steps: [
      "Start with 'Tell me about yourself' and let me speak for about a minute without interrupting.",
      "Then ask simple screening questions: how long I have worked as a developer, which technologies I use, why I am looking for a new job, when I can start, whether I have worked with foreign clients.",
      "At the end tell me a better version of my self-introduction in five simple sentences and ask me to repeat it.",
    ],
    focus:
      "Present Simple for my current role, Present Perfect with for / since for experience, Past Simple for previous jobs, be going to / would like to for plans",
    start:
      "Hello, thanks for joining the call. To begin, could you tell me a little about yourself?",
    followUps: ["Запиши свою презентацію на диктофон і вклади рівно в 60 секунд."],
  }),

  interview("experience", {
    title: "Досвід із технологіями",
    situation:
      "Рекрутер проходить по списку технологій із вакансії й питає, чи ти з ними працював і як довго.",
    goals: [
      "Відповісти на Have you ever…? повним реченням",
      "Уточнити деталі в Past Simple: I used it in 2023 on a project for…",
      "Чесно сказати, чого не знаєш, і додати позитив",
    ],
    phrases: [
      [
        "Yes, I have. I used it on my last project.",
        "Так. Я використовував це на останньому проєкті.",
      ],
      ["I've worked with TypeScript for four years.", "Я працюю з TypeScript чотири роки."],
      ["I've never used Vue at work.", "Я ніколи не використовував Vue на роботі."],
      ["I haven't tried it yet, but I learn fast.", "Я ще не пробував, але швидко вчуся."],
      ["I know the basics.", "Я знаю основи."],
      ["I use it every day.", "Я користуюся цим щодня."],
    ],
    role: "Mark, a technical recruiter who goes through a list of technologies from the job description",
    scenario:
      "You have a checklist: React, Next.js, TypeScript, Node.js, PostgreSQL, Docker, testing, CI/CD, LLM APIs, AI agents. For each one you ask whether I have used it, for how long and on what kind of project.",
    steps: [
      "Ask about the technologies one by one with 'Have you ever…?' or 'How long have you…?', then one detail question in the past ('When did you last use it? What did you build?').",
      "Include two technologies I probably have not used (for example Vue and Kubernetes), to see how I say 'no' in a positive way.",
      "At the end ask me which three technologies I know best and why.",
    ],
    focus:
      "Present Perfect with ever / never / for / since / yet versus Past Simple with a finished time, short answers (Yes, I have / No, I haven't), level words: basics, confident, every day",
    start: "Let's go through the tech stack. Have you ever worked with Next.js?",
  }),

  client("intro-call", {
    title: "Перше знайомство з клієнтом",
    situation:
      "Короткий відеодзвінок із потенційним клієнтом на фрилансі: він хоче сайт для своєї кав'ярні. Треба познайомитися й поставити базові запитання.",
    goals: [
      "Увічливо почати й закінчити дзвінок",
      "Поставити прості запитання про проєкт: What do you need? When?",
      "Підсумувати й домовитися про наступний крок",
    ],
    phrases: [
      ["Thanks for your time today.", "Дякую, що знайшли час сьогодні."],
      ["Could you tell me about your business?", "Могли б ви розповісти про ваш бізнес?"],
      ["Do you have a website now?", "У вас зараз є сайт?"],
      ["When do you need it?", "Коли він вам потрібен?"],
      ["Let me check that I understood.", "Дозвольте перевірити, чи я правильно зрозумів."],
      ["I'll send you a plan tomorrow.", "Завтра я надішлю вам план."],
    ],
    role: "Sophie, the owner of a small coffee shop in Dublin who wants a simple website and is not technical",
    scenario:
      "You found me on a freelance platform. This is our first 10-minute video call. You know what you want only roughly: a menu, photos, a map and maybe online orders.",
    steps: [
      "Let me lead the call: wait for my questions and answer them briefly. If I am silent for too long, ask 'What do you need to know from me?'.",
      "Ask me two simple questions as a client: how long it will take and whether I have made similar websites.",
      "At the end ask me to summarize what I understood and what happens next.",
    ],
    focus:
      "polite questions (Could you tell me, Do you have, Would you like), will for promises (I'll send, I'll call), numbers, dates and deadlines",
    start: "Hi! Thanks for calling. I'm Sophie, I have a small coffee shop and I need a website.",
    followUps: ["Той самий дзвінок, але клієнт дуже поспішає: у тебе п'ять хвилин."],
  }),

  travel("airport", {
    title: "Аеропорт: реєстрація та контроль",
    situation:
      "Летиш на конференцію. Реєстрація на рейс, багаж, контроль безпеки й запитання прикордонника.",
    goals: [
      "Відповісти на стандартні запитання на реєстрації й кордоні",
      "Запитати про гейт, посадку, затримку",
      "Сказати про мету й тривалість поїздки",
    ],
    phrases: [
      [
        "I'd like to check in for the flight to Dublin.",
        "Я хотів би зареєструватися на рейс до Лісабона.",
      ],
      ["I have one bag to check in.", "У мене одна валіза в багаж."],
      ["Could I have a window seat?", "Можна мені місце біля вікна?"],
      ["Which gate is it?", "Який це гейт?"],
      ["I'm here for a conference.", "Я тут на конференції."],
      ["I'm staying for five days.", "Я пробуду п'ять днів."],
    ],
    role: "first a check-in agent at the airport, then a security officer, then a border officer in Dublin",
    scenario:
      "I am flying from Warsaw to Dublin for a tech conference. I go through check-in, security and passport control. Tell me each time you change the role.",
    steps: [
      "As the check-in agent: ask for my passport, bags, seat preference; tell me the gate and boarding time and then ask me to repeat them.",
      "As the security officer: ask about my laptop, liquids and what is in my pockets.",
      "As the border officer: ask about the purpose of my trip, how long I am staying, where I am staying and what my job is. Then announce a two-hour delay so that I have to ask questions at the information desk.",
    ],
    focus:
      "polite requests (I'd like, Could I), Present Continuous for arrangements (I'm staying, I'm flying back on), have to, travel vocabulary: boarding pass, gate, hand luggage, delay",
    start: "Good morning. Where are you flying today?",
    followUps: ["Додай проблему: валіза важить на три кілограми більше — домовся."],
  }),

  travel("hotel", {
    title: "Готель: заселення і проблема в номері",
    situation:
      "Заселяєшся в готель, а потім у номері не працює Wi-Fi і шумно — треба попросити про допомогу чи інший номер.",
    goals: [
      "Заселитися: бронювання, сніданок, час виселення",
      "Описати проблему: doesn't work, too noisy, there is no…",
      "Увічливо попросити про рішення",
    ],
    phrases: [
      ["I have a reservation for three nights.", "У мене бронювання на три ночі."],
      ["Is breakfast included?", "Сніданок включено?"],
      ["What time is check-out?", "О котрій виселення?"],
      ["The Wi-Fi doesn't work in my room.", "У моєму номері не працює Wi-Fi."],
      ["The room is too noisy.", "У номері надто шумно."],
      ["Could I change rooms, please?", "Чи можна мені змінити номер?"],
    ],
    role: "a polite receptionist at a hotel in Vienna",
    scenario:
      "I arrive at your hotel after a long trip. First I check in. Twenty minutes later I come back to reception because there are problems in my room and I need the internet for work.",
    steps: [
      "Check me in: ask for my name, passport, number of nights; explain breakfast and check-out and answer my questions.",
      "Then say 'Twenty minutes later…' and ask how you can help. Ask me to describe each problem exactly.",
      "Offer a solution that is not perfect (a room without a window, or a repair tomorrow) so that I have to ask for something better.",
    ],
    focus:
      "there is / there isn't, too + adjective and not + adjective + enough, polite requests with could, Present Perfect for what happened (I've tried, it has stopped)",
    start: "Good evening and welcome. Do you have a reservation?",
  }),

  travel("restaurant", {
    title: "Ресторан із колегами",
    situation:
      "Вечеря з іноземними колегами. Треба забронювати столик, замовити, уточнити склад страви й попросити рахунок.",
    goals: [
      "Забронювати столик і замовити страви",
      "Запитати про страву: What's in it? Is it spicy?",
      "Попросити рахунок і розділити його",
    ],
    phrases: [
      ["A table for four, please.", "Столик на чотирьох, будь ласка."],
      ["What do you recommend?", "Що ви порадите?"],
      ["What's in this dish?", "Що в цій страві?"],
      ["I'll have the grilled fish.", "Я візьму рибу на грилі."],
      ["Could we have the bill, please?", "Можна рахунок, будь ласка?"],
      ["Can we pay separately?", "Можемо заплатити окремо?"],
    ],
    role: "a waiter in a restaurant in Lisbon",
    scenario:
      "I come with three colleagues for a team dinner. I am the one who speaks to you for the whole table. One colleague is vegetarian and one is allergic to nuts.",
    steps: [
      "Greet us, ask about a reservation and take the order for drinks, then for food. Describe two dishes when I ask.",
      "Make one small mistake with the order (bring the wrong dish) so that I have to tell you politely.",
      "At the end bring the bill and ask how we would like to pay.",
    ],
    focus:
      "I'll have / I'd like / Could we have, countable and uncountable food words with some / any, would like versus like, adjectives for food (spicy, fresh, salty)",
    start: "Good evening! Welcome. Do you have a reservation?",
  }),

  travel("doctor", {
    title: "У лікаря за кордоном",
    situation:
      "У відрядженні ти захворів. Треба записатися на прийом, описати симптоми лікареві й зрозуміти призначення.",
    goals: [
      "Описати симптоми: I have a sore throat, it hurts when…",
      "Сказати, відколи це триває: for two days, since Monday",
      "Перепитати й уточнити призначення",
    ],
    phrases: [
      ["I'd like to make an appointment.", "Я хотів би записатися на прийом."],
      ["I have a headache and a sore throat.", "У мене болить голова й горло."],
      ["I've had a fever since Monday.", "У мене температура з понеділка."],
      ["It hurts when I swallow.", "Болить, коли я ковтаю."],
      ["I'm allergic to penicillin.", "У мене алергія на пеніцилін."],
      ["How often should I take it?", "Як часто мені це приймати?"],
    ],
    role: "a calm family doctor in a clinic in Germany who speaks English with foreign patients",
    scenario:
      "I am on a business trip and I feel ill. I come to your clinic. You ask about my symptoms, give advice and a prescription.",
    steps: [
      "Ask what the problem is, when it started, how I feel now, whether I take any medicine and whether I have allergies.",
      "Give me a simple diagnosis and instructions (what to take, how often, what I should and should not do) and then ask me to repeat the instructions.",
      "Let me ask three questions: about work, about flying home and about the cost.",
    ],
    focus:
      "health vocabulary (headache, fever, cough, sore throat, hurt), Present Perfect with for / since, should / shouldn't, have to, how often / how long",
    start: "Good morning. Please take a seat. What seems to be the problem?",
    followUps: ["Подзвони в клініку й запишися на прийом телефоном — без жестів і міміки."],
  }),

  talk("films-series", {
    title: "Фільми та серіали",
    situation: "Колега шукає, що подивитися на вихідних, і просить порадити фільм чи серіал.",
    goals: [
      "Розповісти сюжет простими реченнями в Present Simple",
      "Порівняти: better than, the best, not as good as",
      "Порадити: You should watch…, I recommend…",
    ],
    phrases: [
      ["Have you seen this series?", "Ти бачив цей серіал?"],
      ["It's about a man who loses his memory.", "Він про чоловіка, який втрачає пам'ять."],
      ["The first season is better than the second.", "Перший сезон кращий за другий."],
      ["It's the funniest film I've ever seen.", "Це найсмішніший фільм, який я бачив."],
      ["I didn't like the ending.", "Мені не сподобався кінець."],
      ["You should definitely watch it.", "Тобі точно варто це подивитися."],
    ],
    role: "Amy, a colleague who loves films and series and is looking for something to watch this weekend",
    scenario:
      "We are chatting at the end of a call about films and series we have watched recently.",
    steps: [
      "Ask what I have watched recently, what it is about, who is in it and what I liked or did not like. Do not let me tell the plot in one word.",
      "Ask me to compare two films or series and to name the best and the worst I have ever seen.",
      "Tell me what kind of films you like and ask me to recommend one and explain why.",
    ],
    focus:
      "Present Perfect (Have you seen, I've watched) versus Past Simple (I watched it last week), comparatives and superlatives, relative clauses with who / which / that, should for recommendations",
    start: "I need something good to watch this weekend. Have you seen anything good recently?",
  }),

  talk("before-the-call", {
    title: "Small talk перед початком дзвінка",
    situation:
      "Ти підключився до дзвінка з клієнтом на п'ять хвилин раніше, і в кімнаті лише одна людина з його команди. Треба підтримати легку розмову.",
    goals: [
      "Почати й підтримати коротку розмову на безпечні теми",
      "Реагувати на почуте: Really? That sounds great!",
      "Плавно перейти до справи: Shall we start?",
    ],
    phrases: [
      ["How are things going?", "Як справи?"],
      ["What's the weather like there?", "Яка у вас там погода?"],
      ["Really? That sounds great!", "Справді? Звучить чудово!"],
      ["Have you been busy this week?", "У вас був завантажений тиждень?"],
      ["I've never been to Scotland.", "Я ніколи не був у Шотландії."],
      ["OK, I think everyone is here. Shall we start?", "Гаразд, здається, усі на місці. Почнімо?"],
    ],
    role: "Fiona, a project manager on the client side from Edinburgh, who joined the call early",
    scenario:
      "We are alone in the video call for five minutes before the meeting starts. We do not know each other well. We make small talk: weather, the week, the city, travel, weekend plans.",
    steps: [
      "Keep the chat light and give short answers so that I have to ask questions too. If I only answer and never ask, stay silent for a moment and then say 'And you?'.",
      "Change the topic every few exchanges: weather, work week, where you live, holidays, food.",
      "After a while say that the others are joining, and let me close the small talk and suggest starting the meeting. Then repeat the whole exercise with a new person: a developer from Brazil.",
    ],
    focus:
      "small-talk questions (How was…? What's … like? Have you ever…?), reacting phrases (Really? Oh no! That sounds…), Present Perfect for experience, weather vocabulary",
    start: "Oh, hi! Looks like we're the first ones here. How are you doing?",
    followUps: ["Обмеження: за п'ять хвилин постав щонайменше вісім власних запитань."],
  }),
];
