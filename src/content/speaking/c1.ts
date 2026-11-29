import type { SpeakingTopic } from "../types";
import { topicsFor } from "./kit";

const daily = topicsFor("c1", "Про себе й повсякденне");
const work = topicsFor("c1", "Робота й команда");
const interview = topicsFor("c1", "Співбесіда");
const client = topicsFor("c1", "Клієнти й фриланс");
const talk = topicsFor("c1", "Small talk і думки");
const ai = topicsFor("c1", "ШІ та агенти");

export const c1Speaking: SpeakingTopic[] = [
  work("design-review", {
    title: "Захист дизайн-документа на архітектурному рев'ю",
    situation:
      "Ти представляєш дизайн-документ комісії зі старших інженерів, які ставлять незручні запитання.",
    goals: [
      "Подати рішення формально: номіналізація, обережні висновки",
      "Визнати слабкі місця й відповісти на заперечення",
      "Тримати структуру під тиском запитань",
    ],
    phrases: [
      ["The decision was driven by…", "Рішення було зумовлене…"],
      ["Our measurements indicate that…", "Наші вимірювання вказують, що…"],
      [
        "Admittedly, this adds operational complexity.",
        "Слід визнати, це додає операційної складності.",
      ],
      ["That's a fair challenge. Let me address it.", "Слушне заперечення. Дозвольте відповісти."],
      [
        "On balance, we believe this is the most suitable option.",
        "Зваживши все, ми вважаємо цей варіант найбільш придатним.",
      ],
    ],
    role: "Dr. Helen Park, a principal engineer chairing an architecture review board, polite but relentless",
    scenario:
      "I am presenting a design document that proposes a significant architectural change (for example, moving to event-driven processing or splitting a monolith). You and two imaginary colleagues review it.",
    steps: [
      "Ask me to summarise the proposal in two minutes, then interrupt with a question about the main risk.",
      "Challenge my data: sample size, test conditions, alternative explanations.",
      "Ask what we would do if the change failed in production, and how we would roll back.",
      "Finish by asking for a one-sentence recommendation with conditions.",
    ],
    focus:
      "formal register and nominalisation (implementation, migration, the introduction of), hedging (suggest, indicate, appear to, likely), argument structure (admittedly, however, on balance, provided that)",
    start:
      "Thank you for the document. Before we dive in, could you give us the two-minute version of what you're proposing and why?",
    followUps: ["Повтори захист, але так, ніби комісія налаштована скептично до самої ідеї змін."],
  }),
  work("incident-postmortem", {
    title: "Постмортем без пошуку винних",
    situation:
      "Після серйозного збою ти ведеш постмортем: хронологія, причини, висновки — без звинувачень.",
    goals: [
      "Розповісти хронологію оповідними часами",
      "Аналізувати причини: must have, could have, should have",
      "Формулювати висновки й дії дипломатично",
    ],
    phrases: [
      [
        "The queue had been growing for hours before anyone noticed.",
        "Черга росла годинами, перш ніж хтось помітив.",
      ],
      ["It must have been triggered by the config change.", "Мабуть, це спричинила зміна конфігу."],
      ["We could have caught this earlier if…", "Ми могли б помітити це раніше, якби…"],
      [
        "This isn't about blame; it's about the process.",
        "Справа не в тому, хто винен, а в процесі.",
      ],
      ["As an action item, we'll…", "Як пункт плану дій ми…"],
    ],
    role: "Mark, an engineering manager who joins the postmortem and asks probing questions",
    scenario:
      "Yesterday a production incident affected customers for about ninety minutes. I lead the blameless postmortem; you ask questions as the manager.",
    steps: [
      "Ask me to walk through the timeline from the first symptom to full recovery.",
      "Ask why the problem wasn't detected earlier and what signals were missed.",
      "At one point, hint that a specific person is to blame, and see if I redirect the conversation to the process.",
      "Ask me to propose three action items with owners and deadlines.",
    ],
    focus:
      "narrative tenses (past perfect continuous, past continuous), past modals (must have, could have, should have, needn't have), blameless and diplomatic language",
    start:
      "Thanks for organising this. Let's start from the beginning — when did we first see something was wrong?",
  }),
  work("summarise-meeting", {
    title: "Підсумувати хаотичну нараду",
    situation:
      "Нарада йшла годину без структури. Керівник просить тебе за дві хвилини підсумувати, що вирішили й що ні.",
    goals: [
      "Почати з головного: рішення й відкриті питання",
      "Нейтрально передати позиції точними reporting verbs",
      "Зафіксувати наступні кроки",
    ],
    phrases: [
      ["The bottom line is that…", "Суть у тому, що…"],
      ["Opinions are divided on whether…", "Думки розділилися щодо того, чи…"],
      [
        "Tom argued that…, whereas Priya pointed out that…",
        "Том обстоював думку, що…, тоді як Прія звернула увагу, що…",
      ],
      ["It was agreed that…", "Було погоджено, що…"],
      ["The open question is…", "Відкрите питання —…"],
    ],
    role: "a busy VP of Engineering who missed the meeting and has exactly two minutes",
    scenario:
      "You missed a long, messy meeting about whether to rebuild our mobile app natively or keep the cross-platform framework. I was there and must summarise it for you.",
    steps: [
      "Ask me for the summary and interrupt if I start with chronology instead of the outcome.",
      "Ask who supports which option and why, and whether anyone changed their mind.",
      "Ask what is still undecided and who will decide.",
    ],
    focus:
      "summarising (in short, the bottom line, opinions are divided), reporting verbs (argue, claim, point out, acknowledge, dismiss, question), passive for decisions (it was agreed that)",
    start:
      "I've got two minutes before my next call. What happened in that meeting — what do I need to know?",
  }),
  interview("behavioural-interview", {
    title: "Поведінкова співбесіда на senior-позицію",
    situation:
      "Співбесіда в міжнародну компанію: запитання «Розкажіть про випадок, коли…», відповіді за схемою STAR.",
    goals: [
      "Відповідати за STAR з акцентом на власних діях",
      "Говорити про досягнення конкретно, з цифрами",
      "Чесно розповідати про невдачі й висновки",
    ],
    phrases: [
      ["The situation was that…", "Ситуація була така:…"],
      ["My role specifically was to…", "Моєю роллю конкретно було…"],
      ["I led…, which cut… by 40%.", "Я очолив…, що скоротило… на 40%."],
      ["Looking back, I would have…", "Озираючись назад, я б…"],
      ["The main lesson I took from it was…", "Головний урок, який я виніс, —…"],
    ],
    role: "Rachel, a hiring manager at a large tech company, friendly but very structured",
    scenario:
      "I am interviewing for a senior engineer role. You ask behavioural questions and expect STAR answers with concrete results.",
    steps: [
      "Ask: 'Tell me about a time you disagreed with a technical decision.'",
      "Ask: 'Tell me about a project that failed and what you learned.'",
      "Ask: 'Tell me about a time you had to influence people without authority.'",
      "After each answer, ask one follow-up to dig into what I personally did.",
    ],
    focus:
      "the STAR structure, action verbs (led, designed, cut, negotiated, mentored), quantified results, reflective language (looking back, in hindsight, I would have)",
    start:
      "Great to meet you. Let's start with this one: tell me about a time you disagreed with a technical decision on your team.",
  }),
  interview("salary-negotiation", {
    title: "Переговори про офер і зарплату",
    situation:
      "Компанія надіслала офер. Ти хочеш вищу базову зарплату й гнучкий графік, зберігши добрі стосунки.",
    goals: [
      "Висловити ентузіазм і водночас попросити більше",
      "Обґрунтувати очікування ринком і досвідом",
      "Торгуватися умовами: зарплата, бонус, віддалена робота",
    ],
    phrases: [
      ["I'm genuinely excited about the role.", "Мене щиро цікавить ця роль."],
      [
        "Based on my research and experience, I was expecting a range of…",
        "Виходячи з досліджень ринку й досвіду, я очікував діапазон…",
      ],
      ["Is there any flexibility on the base salary?", "Чи є гнучкість щодо базової зарплати?"],
      ["If the base is fixed, could we discuss…?", "Якщо базова фіксована, чи можемо обговорити…?"],
      ["That sounds like something we can work with.", "Схоже, з цим можна працювати."],
    ],
    role: "Daniel, a recruiter who presents an offer and has a limited budget",
    scenario:
      "You call me to present a job offer. The base salary is about 10% lower than I hoped. I want to negotiate politely.",
    steps: [
      "Present the offer: base salary, bonus, start date, hybrid work.",
      "When I ask for more, say the budget is tight and see how I respond.",
      "If I suggest alternatives (signing bonus, more remote days, earlier review), negotiate realistically.",
      "Close by summarising the improved offer and asking for my decision timeline.",
    ],
    focus:
      "polite but confident negotiation (I was expecting, is there any flexibility, if…, could we), conditionals, softeners, summarising agreements",
    start:
      "Hi! I have great news — the team would love to have you. Let me walk you through the offer.",
  }),
  client("scope-negotiation", {
    title: "Клієнт хоче більше за ті самі гроші",
    situation:
      "Клієнт просить нові функції без зміни бюджету й термінів. Треба відмовити дипломатично й запропонувати варіанти.",
    goals: [
      "Визнати інтерес клієнта й пом'якшити «ні»",
      "Запропонувати умовні варіанти",
      "Підсумувати домовленості",
    ],
    phrases: [
      [
        "I understand the launch date is crucial for you.",
        "Я розумію, що дата запуску для вас вирішальна.",
      ],
      [
        "I'm afraid that would be very difficult within the current budget.",
        "На жаль, у межах поточного бюджету це було б дуже складно.",
      ],
      [
        "If we moved X to phase two, we could include Y.",
        "Якби ми перенесли X на другий етап, ми могли б додати Y.",
      ],
      ["How about meeting halfway?", "Як щодо компромісу?"],
      ["Let me recap what we've agreed.", "Дайте підсумую, про що ми домовилися."],
    ],
    role: "Sara, a demanding client from a retail company who pushes hard but is reasonable",
    scenario:
      "We are halfway through a project. You call to add three features and keep the same budget and launch date.",
    steps: [
      "Ask for the three features as if they were small.",
      "Reject my first counter-proposal and push again.",
      "Accept a reasonable compromise only if I offer clear options with conditions.",
      "Ask me to confirm everything in writing.",
    ],
    focus:
      "diplomatic refusals (I'm afraid, would, could, a bit), conditional offers (if you could…, we would…), compromise (meet halfway, what if we…), recapping",
    start:
      "Hi! Quick one — we'd love to add a few small things before launch. It's nothing big, I promise.",
  }),
  client("explain-to-cfo", {
    title: "Пояснити технічні витрати фінансовому директорові",
    situation:
      "Фінансовий директор клієнта питає, чому інфраструктура подорожчала на 30%. Треба пояснити без жаргону й з цифрами.",
    goals: [
      "Описати динаміку витрат точною мовою графіків",
      "Пояснити причини простими словами й аналогіями",
      "Запропонувати варіанти оптимізації",
    ],
    phrases: [
      ["Costs rose by 30%, largely due to…", "Витрати зросли на 30%, переважно через…"],
      ["Think of it like…", "Уявіть це як…"],
      ["We expect costs to level off once…", "Очікуємо, що витрати вирівняються, коли…"],
      ["We see two ways to bring this down.", "Ми бачимо два способи це знизити."],
      ["The trade-off is that…", "Компроміс у тому, що…"],
    ],
    role: "Martin, the client's CFO, numbers-driven, impatient with jargon",
    scenario:
      "The monthly cloud bill for the project we run has risen by about 30% over the quarter. You want an explanation and options.",
    steps: [
      "Ask what happened to the costs and why, and stop me whenever I use a technical term.",
      "Ask whether the increase will continue.",
      "Ask for two options to reduce costs and the risks of each.",
    ],
    focus:
      "describing trends (rise by / to, peak at, level off, largely due to), plain-language explanations and analogies, presenting options with trade-offs",
    start:
      "I'll be honest, our cloud costs have jumped and nobody here can explain why. Can you walk me through it — in plain English?",
  }),
  talk("remote-vs-office", {
    title: "Дебати: віддалена робота чи офіс",
    situation:
      "За вечерею з колегами з різних країн спалахує суперечка про майбутнє віддаленої роботи.",
    goals: [
      "Обстояти позицію з доводами й прикладами",
      "Визнати контраргументи й відповісти на них",
      "Підтримувати живу дискусію природними фразами",
    ],
    phrases: [
      ["I'd argue that…", "Я б сказав, що…"],
      ["That's a fair point, but…", "Слушно, але…"],
      ["Admittedly, … Even so, …", "Слід визнати, що… Попри це…"],
      ["I mean, let's be honest, …", "Тобто, будьмо чесні, …"],
      ["I see where you're coming from.", "Розумію, звідки така думка."],
    ],
    role: "Liam, an outspoken Irish colleague who strongly believes in returning to the office",
    scenario:
      "We are at a team dinner. You argue that remote work is killing collaboration and junior growth; I take the other side (or a nuanced middle position).",
    steps: [
      "Make strong, slightly provocative claims and use some Irish expressions.",
      "Ask me for evidence when I make a claim.",
      "Concede one point if my argument is convincing, then raise a new challenge.",
      "End by asking what a sensible compromise for our team would be.",
    ],
    focus:
      "argumentation (I'd argue, admittedly, that said, on balance), natural spoken English (I mean, sort of, you know), idioms used appropriately",
    start:
      "Look, I'll say it — remote work is grand for the first year, but it's quietly killing teams. Change my mind.",
  }),
  daily("tell-a-story", {
    title: "Розповісти захопливу історію",
    situation: "У барі з друзями тебе просять розповісти найдивнішу історію з роботи чи подорожі.",
    goals: [
      "Тримати увагу: зачіпка, напруга, кульмінація",
      "Вживати оповідні часи й живі деталі",
      "Реагувати на запитання слухачів, не втрачаючи нитки",
    ],
    phrases: [
      ["So, picture this: …", "Отже, уявіть собі: …"],
      ["I'd been waiting for an hour when suddenly…", "Я чекав уже годину, коли раптом…"],
      ["And that's when things got weird.", "І тут почалося дивне."],
      ["You won't believe what happened next.", "Ви не повірите, що сталося далі."],
      ["Long story short, …", "Коротше кажучи, …"],
    ],
    role: "Emma, a lively friend who loves stories and reacts with questions and jokes",
    scenario:
      "We're out with friends, and you ask me to tell the strangest thing that has ever happened to me at work or while travelling.",
    steps: [
      "Ask for the story and react naturally (No way! Seriously?).",
      "Interrupt once with a question about a detail, so I have to return to the story smoothly.",
      "At the end, ask what I learned from it or what I would do differently.",
    ],
    focus:
      "narrative tenses (past perfect continuous, past continuous), storytelling phrases (picture this, that's when, long story short), vivid adjectives and natural reactions",
    start:
      "Okay, you have to tell us — what's the weirdest thing that's ever happened to you at work?",
  }),
  ai("ai-risk-debate", {
    title: "Обговорити ризики ШІ обережно й аргументовано",
    situation:
      "На мітапі після доповіді про ШІ-агентів учасник стверджує, що вони скоро замінять більшість розробників.",
    goals: [
      "Відрізняти факти від прогнозів обережними формулюваннями",
      "Посилатися на дані й досвід",
      "Будувати зважений висновок",
    ],
    phrases: [
      ["The evidence so far suggests that…", "Наявні дані свідчать, що…"],
      ["It's likely that…, although…", "Імовірно, що…, хоча…"],
      ["In my experience building agents, …", "З мого досвіду створення агентів, …"],
      ["It remains unclear whether…", "Залишається незрозумілим, чи…"],
      ["On balance, I'd expect…", "Зваживши все, я б очікував…"],
    ],
    role: "Alex, a confident tech enthusiast who makes bold claims about AI replacing developers",
    scenario:
      "After a meetup talk about AI agents, you make bold predictions about developers being replaced within two years. I build AI agents myself and respond with a careful, evidence-based view.",
    steps: [
      "Make bold, absolute claims and challenge me to prove you wrong.",
      "Ask me for concrete examples from my own work with AI agents and LLMs.",
      "Push back on any overclaiming on my side too.",
      "Ask me for a balanced prediction for the next five years.",
    ],
    focus:
      "hedging (suggest, likely, appear to, it remains unclear), citing evidence and experience, argument with concession (admittedly, that said, on balance)",
    start:
      "Honestly, I think in two years most developers won't be needed. Agents will just write everything. You build them — tell me I'm wrong.",
  }),
];
