import type { SpeakingTopic } from "../types";
import { topicsFor } from "./kit";

const daily = topicsFor("a1", "Про себе й повсякденне");
const work = topicsFor("a1", "Робота й команда");
const travel = topicsFor("a1", "Подорожі й побут");
const talk = topicsFor("a1", "Small talk і думки");

export const a1Speaking: SpeakingTopic[] = [
  daily("about-me", {
    title: "Знайомство: хто я",
    situation:
      "Ти знайомишся з новою людиною на міжнародному онлайн-мітапі. Треба сказати, хто ти, звідки і чим займаєшся, і поставити ті самі запитання у відповідь.",
    goals: [
      "Представитися повними реченнями з to be",
      "Сказати, звідки ти, де живеш і ким працюєш",
      "Поставити зустрічні запитання: And you? Where are you from?",
    ],
    phrases: [
      ["Nice to meet you.", "Приємно познайомитися."],
      ["I'm from Ukraine. I live in Kyiv.", "Я з України. Я живу в Києві."],
      ["I'm a software developer.", "Я розробник програмного забезпечення."],
      ["What do you do?", "Чим ти займаєшся?"],
      ["And you? Where are you from?", "А ти? Звідки ти?"],
      ["Sorry, can you say that again?", "Перепрошую, можеш повторити?"],
    ],
    role: "a friendly designer from Canada called Emma who meets me in the chat room of an online tech meetup",
    scenario:
      "We meet for the first time and get to know each other: names, countries, cities, jobs, languages.",
    steps: [
      "Ask me about my name, country, city, job, the languages I speak and the company I work for. Give a short answer about yourself after each of my answers.",
      "After about five questions, tell me it is my turn and let me ask you five questions. If my question has wrong word order, help me fix it.",
      "At the end ask me to introduce myself in four or five sentences without stopping.",
    ],
    focus:
      "to be (I am, you are, he is), Present Simple with I (I live, I work, I speak), questions with what / where / who, countries and jobs",
    start: "Hi! I'm Emma. I don't think we've met. What's your name?",
    followUps: [
      "Попроси ChatGPT зіграти трьох різних людей поспіль — представишся тричі, щоразу трохи інакше.",
      "Представ не себе, а колегу: he is, he lives, he works.",
    ],
  }),

  daily("my-day", {
    title: "Мій звичайний день",
    situation:
      "Новий знайомий розпитує, як минає твій звичайний робочий день: коли встаєш, де працюєш, що робиш увечері.",
    goals: [
      "Розповісти про розпорядок у Present Simple",
      "Назвати час: at seven, in the morning, after work",
      "Ужити usually, always, sometimes, never на правильному місці",
    ],
    phrases: [
      ["I usually get up at seven.", "Зазвичай я встаю о сьомій."],
      ["I start work at nine.", "Я починаю роботу о дев'ятій."],
      ["I work from home.", "Я працюю з дому."],
      ["I have lunch at one o'clock.", "Я обідаю о першій."],
      ["In the evening I watch a series.", "Увечері я дивлюся серіал."],
      ["I never work on Sundays.", "Я ніколи не працюю в неділю."],
    ],
    role: "Tom, a friendly colleague from the London office who is curious about how people in other countries live",
    scenario:
      "During a coffee break on a video call you ask me about my typical working day, from the morning to the evening.",
    steps: [
      "Go through my day in order: morning, work, lunch, afternoon, evening, weekend. Ask one simple question about each part, with 'what time' and 'how often'.",
      "After each of my answers say one short sentence about your own day so that I hear a model.",
      "At the end ask me to describe my whole day in six sentences, then ask me two questions about a friend or relative so that I use he or she.",
    ],
    focus:
      "Present Simple (I get up, I start, I have, I go), adverbs of frequency before the verb, time expressions with at / in / on, and the -s ending with he / she",
    start: "Coffee time! Tell me, what time do you usually get up?",
    followUps: [
      "Розкажи про день свого друга чи мами: увесь час he / she + -s.",
      "Порівняй будній день і вихідний: On weekdays I…, but on Saturday I…",
    ],
  }),

  daily("family-friends", {
    title: "Родина і друзі",
    situation:
      "Колега показує фото своєї родини й розпитує про твою: хто є, як кого звати, хто чим займається.",
    goals: [
      "Описати близьких: his name is, she is, they live",
      "Ужити have / have got і присвійні my, his, her, their",
      "Назвати вік, професію та характер кількома прикметниками",
    ],
    phrases: [
      ["I have a brother and a sister.", "У мене є брат і сестра."],
      ["My parents live in a small town.", "Мої батьки живуть у маленькому місті."],
      ["His name is Andrii. He is a doctor.", "Його звати Андрій. Він лікар."],
      ["She is very kind and funny.", "Вона дуже добра й весела."],
      ["My best friend lives in Poland.", "Мій найкращий друг живе в Польщі."],
      ["We often talk on the phone.", "Ми часто говоримо по телефону."],
    ],
    role: "Anna, a colleague from Poland who likes talking about family and friends",
    scenario:
      "We are chatting after a team call. You have just shown me a photo of your family and now you ask about mine.",
    steps: [
      "Ask about my parents, brothers or sisters and my best friend: names, ages, jobs, where they live, what they are like.",
      "Ask me to describe one person in detail: what he or she looks like, likes and does every day.",
      "Then let me ask you five questions about your family.",
    ],
    focus:
      "have / have got, possessives (my, his, her, their), he / she + verb with -s, adjectives for people, numbers for age",
    start: "This is my family in the photo. And you? Do you have a big family?",
    followUps: ["Опиши людину з фото на телефоні: зовнішність, одяг, де вона."],
  }),

  daily("my-home-city", {
    title: "Мій дім і моє місто",
    situation:
      "Іноземний знайомий планує приїхати в Україну й розпитує про твоє місто та квартиру.",
    goals: [
      "Описати квартиру й місто через there is / there are",
      "Ужити прийменники місця: next to, near, in, on, between",
      "Сказати, що подобається й що ні: I like…, I don't like…",
    ],
    phrases: [
      ["There is a park near my house.", "Біля мого будинку є парк."],
      ["There are two rooms in my flat.", "У моїй квартирі дві кімнати."],
      ["My desk is next to the window.", "Мій стіл стоїть біля вікна."],
      ["It's a quiet and green city.", "Це тихе й зелене місто."],
      ["There aren't many tourists.", "Тут небагато туристів."],
      ["My favourite place is the river.", "Моє улюблене місце — річка."],
    ],
    role: "Marco, an Italian friend who wants to visit Ukraine next year",
    scenario:
      "You have never been to my city. You ask me about the city, my street and my flat because you want to imagine them.",
    steps: [
      "First ask about my city: is it big, what is there in the centre, what is there near my house, what I like and do not like about it.",
      "Then ask about my flat and my work desk: rooms, furniture, what is on the desk and where things are.",
      "At the end describe my flat back to me with two mistakes and ask me to correct them.",
    ],
    focus:
      "there is / there are (positive, negative, questions), prepositions of place, a / an / some / any, adjectives for places",
    start: "I want to visit Ukraine next year. Tell me about your city. Is it big?",
    followUps: ["Опиши свій робочий стіл так, щоб ChatGPT міг його намалювати."],
  }),

  work("my-job", {
    title: "Моя робота простими словами",
    situation:
      "Знайомий не з ІТ просить пояснити, чим саме ти займаєшся на роботі та з ким працюєш.",
    goals: [
      "Пояснити свою роботу простими словами в Present Simple",
      "Розповісти про команду: she tests, he writes, we use",
      "Сказати, що вмієш: I can…, I can't…",
    ],
    phrases: [
      ["I make websites and apps for companies.", "Я роблю сайти й застосунки для компаній."],
      ["I work in a team of five people.", "Я працюю в команді з п'яти людей."],
      ["We use React and TypeScript.", "Ми використовуємо React і TypeScript."],
      ["Our designer makes the pictures, and I write the code.", "Дизайнер малює, а я пишу код."],
      ["I can fix bugs quickly.", "Я вмію швидко виправляти баги."],
      ["I don't make mobile games.", "Я не роблю мобільних ігор."],
    ],
    role: "Sarah, a teacher who knows nothing about IT and is curious about my job",
    scenario:
      "We meet at a friend's party. You ask what I do at work, who is in my team and which tools I use. You do not understand technical words, so you ask me to explain them simply.",
    steps: [
      "Ask what my job is, what I do every day, who I work with and what each person in my team does.",
      "When I use a technical word (server, bug, deploy), ask: 'Sorry, what is that?' and let me explain it with easy words.",
      "Ask what I can do well and what I cannot do, then what I like and do not like about my job.",
    ],
    focus:
      "Present Simple with I / we / he / she (including -s and don't / doesn't), can / can't, simple job vocabulary",
    start: "So, you work with computers, right? What exactly do you do?",
    followUps: ["Поясни те саме дитині десяти років — ще простішими словами."],
  }),

  work("simple-standup", {
    title: "Перший стендап: що я роблю зараз",
    situation:
      "Щоденний дзвінок команди. Тімлід питає, над чим ти працюєш сьогодні й чи потрібна допомога.",
    goals: [
      "Сказати, що робиш зараз: I'm working on…",
      "Відрізнити «зараз» (I'm fixing) від «зазвичай» (I fix)",
      "Попросити про допомогу: Can you help me with…?",
    ],
    phrases: [
      ["Today I'm working on the login page.", "Сьогодні я працюю над сторінкою входу."],
      ["I'm fixing a bug in the form.", "Я виправляю баг у формі."],
      ["I'm waiting for the design.", "Я чекаю на дизайн."],
      ["I have a problem with the API.", "У мене проблема з API."],
      ["Can you help me after the call?", "Можеш допомогти мені після дзвінка?"],
      ["That's all from me.", "Від мене все."],
    ],
    role: "Kate, a patient team lead who runs the daily stand-up call",
    scenario:
      "It is the morning stand-up. You ask each person what they are working on today. Now it is my turn.",
    steps: [
      "Ask me what I am working on today, which page or task it is, and whether I have any problems.",
      "Ask two questions about my usual work (what I usually do on Mondays, who usually tests my tasks) so that I switch between 'now' and 'usually'.",
      "Tell me about a small problem in the project and ask if I can help; then ask me to give my whole stand-up update again in four sentences.",
    ],
    focus:
      "Present Continuous for now (I'm working on, I'm fixing, I'm waiting for) versus Present Simple for routines, can for requests, stand-up vocabulary: task, bug, page, problem",
    start: "Good morning, everyone! Let's start. What are you working on today?",
    followUps: [
      "Додай учорашній день: Yesterday I fixed…, I finished… (Past Simple).",
      "Проведи стендап сам: постав ті самі запитання трьом вигаданим колегам.",
    ],
  }),

  travel("cafe-order", {
    title: "Замовлення в кав'ярні",
    situation:
      "Ти у відрядженні за кордоном і замовляєш каву та щось поїсти в кав'ярні біля офісу.",
    goals: [
      "Замовити ввічливо: I'd like…, Can I have…?",
      "Запитати про ціну й розмір: How much is…? Small or large?",
      "Розрізнити a / some / any з їжею та напоями",
    ],
    phrases: [
      ["Can I have a cappuccino, please?", "Можна мені капучино, будь ласка?"],
      ["I'd like a cheese sandwich.", "Я б хотів сендвіч із сиром."],
      ["Do you have any oat milk?", "У вас є вівсяне молоко?"],
      ["How much is it?", "Скільки це коштує?"],
      ["To take away, please.", "Із собою, будь ласка."],
      ["Can I pay by card?", "Можна заплатити карткою?"],
    ],
    role: "a barista in a busy café in Berlin who speaks English with customers",
    scenario:
      "I am a customer. I want a drink and something to eat. One thing I ask for is not available, so you offer something else.",
    steps: [
      "Take my order step by step: drink, size, milk, food, here or to take away, payment. Ask one thing at a time.",
      "Say that one item is finished today and offer two other options so that I have to choose and ask about the price.",
      "When we finish, start again as a waiter in a restaurant and take my order for lunch.",
    ],
    focus:
      "polite requests (I'd like, Can I have), a / some / any with food and drink, how much / how many, numbers and prices",
    start: "Hi there! What can I get you?",
    followUps: ["Замов для трьох колег одразу: кожному різне, з уточненнями."],
  }),

  travel("directions", {
    title: "Як пройти до…",
    situation:
      "Ти в незнайомому місті, телефон розрядився. Питаєш у перехожого дорогу до готелю, а потім сам пояснюєш дорогу туристові.",
    goals: [
      "Запитати дорогу: How can I get to…? Is it far?",
      "Зрозуміти й повторити вказівки: turn left, go straight",
      "Самому пояснити маршрут наказовим способом",
    ],
    phrases: [
      ["Excuse me, how can I get to the station?", "Перепрошую, як дістатися до вокзалу?"],
      ["Is it far from here?", "Це далеко звідси?"],
      ["Go straight and turn left at the bank.", "Ідіть прямо й поверніть ліворуч біля банку."],
      ["It's next to the supermarket.", "Це поруч із супермаркетом."],
      ["Can I walk, or do I need a bus?", "Можна дійти пішки чи потрібен автобус?"],
      ["Thank you for your help.", "Дякую за допомогу."],
    ],
    role: "a helpful local person on a street in Amsterdam",
    scenario:
      "I am a tourist and my phone is dead. I ask you how to get to my hotel, then to a pharmacy and to the railway station.",
    steps: [
      "Give me short directions with three steps. Then ask me to repeat the directions back to you to check that I understood.",
      "After two places, change roles: you are a tourist in my city and you ask me how to get from my home to the nearest shop and to the city centre.",
      "Ask extra questions: is it far, how long does it take, is there a bus.",
    ],
    focus:
      "imperatives (go, turn, take, cross), prepositions of place and movement (next to, opposite, along, past), there is / there are, how far / how long",
    start: "Hello! You look a little lost. Can I help you?",
    followUps: ["Поясни маршрут від свого дому до офісу чи коворкінгу — без жодної паузи."],
  }),

  talk("hobbies", {
    title: "Хобі та вільний час",
    situation: "На неформальній зустрічі команди колега питає, що ти любиш робити після роботи.",
    goals: [
      "Розповісти про вподобання: I like / love / hate + -ing",
      "Сказати, як часто й коли ти це робиш",
      "Поставити зустрічне запитання: What about you?",
    ],
    phrases: [
      ["I like playing computer games.", "Мені подобається грати в комп'ютерні ігри."],
      ["I love walking in the forest.", "Я люблю гуляти лісом."],
      ["I don't like cooking.", "Я не люблю готувати."],
      ["I go to the gym twice a week.", "Я ходжу в зал двічі на тиждень."],
      ["What do you do in your free time?", "Що ти робиш у вільний час?"],
      ["Me too!", "Я теж!"],
    ],
    role: "Jake, a cheerful colleague from the US office at an informal online team party",
    scenario: "We are making small talk about free time, hobbies, sport, music and food.",
    steps: [
      "Ask what I like doing after work and at the weekend, how often I do it, who I do it with and why I like it.",
      "Tell me one short thing about your own hobbies after each answer and sometimes say something I can agree or disagree with.",
      "Play a quick game: name ten activities one by one (cooking, running, reading…) and I must say a full sentence with like, love, don't like or hate for each.",
    ],
    focus:
      "like / love / hate / don't like + verb-ing, Present Simple questions with do, frequency expressions (once a week, every day, never)",
    start: "So, what do you like doing when you are not working?",
    followUps: ["Розкажи про хобі друга: he likes…, she doesn't like…"],
  }),

  talk("last-weekend", {
    title: "Як минули вихідні",
    situation:
      "Понеділок, початок дзвінка. Поки всі підключаються, колега питає, як ти провів вихідні.",
    goals: [
      "Розповісти про минуле в Past Simple: went, watched, was",
      "Ужити неправильні дієслова без пауз",
      "Запитати у відповідь: Did you…? How was your weekend?",
    ],
    phrases: [
      ["How was your weekend?", "Як минули вихідні?"],
      ["It was great, thanks.", "Чудово, дякую."],
      ["I went to my parents' house.", "Я їздив до батьків."],
      ["We watched a film and cooked dinner.", "Ми подивилися фільм і приготували вечерю."],
      ["I didn't do anything special.", "Я не робив нічого особливого."],
      ["Did you go anywhere?", "Ти кудись їздив?"],
    ],
    role: "Lucy, a colleague who always starts Monday calls with a friendly chat",
    scenario:
      "It is Monday morning and we are waiting for other people to join the call. You ask about my weekend.",
    steps: [
      "Ask about Saturday and Sunday separately: where I went, what I did, who I was with, what I ate, what the weather was like.",
      "Tell me two sentences about your own weekend, then let me ask you three questions with 'did'.",
      "At the end ask me to tell the whole weekend as a short story of six sentences with first, then, after that.",
    ],
    focus:
      "Past Simple: was / were, regular verbs with -ed, common irregular verbs (went, had, saw, bought, met, ate), negatives with didn't and questions with did",
    start: "Good morning! We have a few minutes before the others join. How was your weekend?",
    followUps: ["Розкажи про останню відпустку: куди їздив, що бачив, що сподобалося."],
  }),
];
