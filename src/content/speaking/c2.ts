import type { SpeakingTopic } from "../types";
import { topicsFor } from "./kit";

const daily = topicsFor("c2", "Про себе й повсякденне");
const work = topicsFor("c2", "Робота й команда");
const client = topicsFor("c2", "Клієнти й фриланс");
const travel = topicsFor("c2", "Подорожі й побут");
const talk = topicsFor("c2", "Small talk і думки");
const ai = topicsFor("c2", "ШІ та агенти");

export const c2Speaking: SpeakingTopic[] = [
  work("three-audiences", {
    title: "Одна погана новина — три аудиторії",
    situation:
      "Треба повідомити про серйозну затримку команді, клієнтові й генеральному директорові — кожному в його тоні.",
    goals: [
      "Переключати регістр і рівень деталей",
      "Вибачатися щиро й без кліше",
      "Тримати впевненість у розмові з керівництвом",
    ],
    phrases: [
      ["Quick heads-up: we've hit a snag.", "Коротко попереджаю: ми натрапили на заминку."],
      ["Due to…, the release has been rescheduled to…", "Через… реліз перенесено на…"],
      [
        "We're sorry that…, and here's what we're changing.",
        "Нам шкода, що…, і ось що ми змінюємо.",
      ],
      [
        "In short: three-week delay, no revenue impact, plan in place.",
        "Коротко: затримка на три тижні, впливу на дохід немає, план є.",
      ],
      [
        "I'd rather give you a realistic date than an optimistic one.",
        "Я волію назвати реалістичну дату, ніж оптимістичну.",
      ],
    ],
    role: "three people in turn: Tom, a teammate; Sara, an annoyed client; and Victoria, a CEO with sixty seconds",
    scenario:
      "A major release will be three weeks late because a key third-party service changed its API without notice. I must tell all three.",
    steps: [
      "Play Tom first: casual, technical, curious about the details.",
      "Then play Sara: frustrated, worried about her own boss; push for compensation.",
      "Then play Victoria: interrupt if I give too much detail; ask only about impact and confidence.",
      "Afterwards, compare my three versions and point out where register or tone slipped.",
    ],
    focus:
      "register and tone shifts, degrees of directness, sincere non-clichéd apology, executive summary language",
    start: "(as Tom) Hey, I heard something blew up with the payments provider? What's going on?",
  }),
  work("conference-talk", {
    title: "Доповідь на конференції та запитання із зали",
    situation:
      "Ти виступаєш із 10-хвилинною доповіддю на міжнародній конференції, а потім відповідаєш на запитання, зокрема ворожі.",
    goals: [
      "Відкрити зачіпкою й тримати одну думку",
      "Вживати риторичні прийоми природно",
      "Відповідати на складні запитання спокійно й точно",
    ],
    phrases: [
      ["Imagine this: …", "Уявіть собі: …"],
      [
        "Here's the one thing I want you to remember.",
        "Ось одна річ, яку я хочу, щоб ви запам'ятали.",
      ],
      ["It's not about…, it's about…", "Справа не в…, а в…"],
      [
        "That's a great question, and the honest answer is…",
        "Чудове запитання, і чесна відповідь —…",
      ],
      ["I'd push back slightly on that assumption.", "Я б трохи заперечив це припущення."],
    ],
    role: "a conference moderator and then several audience members, including one sceptical expert",
    scenario:
      "I am giving a talk at a European tech conference about a lesson my team learned (for example, building reliable AI agents or surviving a major outage).",
    steps: [
      "Introduce me briefly as the moderator and give me the floor; let me speak for about three minutes of the talk's core.",
      "Then ask three audience questions: a friendly one, a technical deep-dive and a hostile one that questions my data.",
      "Interrupt one long answer politely to keep time.",
      "Close the session and give feedback on rhetoric, clarity and composure.",
    ],
    focus:
      "public speaking structure (hook, one idea, circular close), rhetorical devices (rule of three, contrast, rhetorical questions), handling hostile questions diplomatically",
    start:
      "Our next speaker has a story about what happens when things go spectacularly wrong — and what they learned. Please welcome them!",
  }),
  work("mediate-conflict", {
    title: "Медіація конфлікту між двома колегами",
    situation:
      "Дизайнерка й розробник посварилися через реліз. Ти — тімлід, і треба помирити їх, не стаючи на чийсь бік.",
    goals: [
      "Передати кожній стороні намір іншої, а не образи",
      "Знайти спільний інтерес",
      "Домовитися про конкретні наступні кроки",
    ],
    phrases: [
      ["What I'm hearing from you is…", "Наскільки я розумію, ви кажете, що…"],
      ["I think what she's really concerned about is…", "Думаю, насправді її турбує…"],
      ["You both want the same thing: …", "Ви обоє хочете одного й того самого: …"],
      ["Let's separate the problem from the people.", "Відокремимо проблему від людей."],
      ["So, to make sure we're aligned: …", "Отже, щоб ми розуміли однаково: …"],
    ],
    role: "two colleagues in turn: Anna, a frustrated designer, and Dan, a defensive developer",
    scenario:
      "Last week's release shipped with a UI that differed from the approved design. Anna feels ignored; Dan says the design was impossible to build on time. I mediate a meeting between them.",
    steps: [
      "Let each of them speak emotionally, with some exaggeration and blame.",
      "After each turn, I must reflect the underlying concern without the blame.",
      "Make one of them say something passive-aggressive and see if I handle it.",
      "End only when I lead them to two concrete agreements for future releases.",
    ],
    focus:
      "mediation language (what I'm hearing is, the underlying concern, you both want), de-escalation, neutral reframing, summarising agreements",
    start: "(as Anna) Honestly, I don't know why I bother making designs if nobody looks at them.",
  }),
  client("contract-review", {
    title: "Обговорити пункти договору з юристом клієнта",
    situation:
      "Юрист клієнта пропонує зміни до договору про розробку: відповідальність, SLA, права на код.",
    goals: [
      "Розуміти юридичну мову й перепитувати точно",
      "Пояснювати ризики простими словами",
      "Пропонувати зміни ввічливо й обґрунтовано",
    ],
    phrases: [
      [
        "Just to clarify: is that an obligation or a right?",
        "Щоб уточнити: це обов'язок чи право?",
      ],
      ["In plain terms, this would mean that…", "Простими словами, це означало б, що…"],
      ["We'd be comfortable with that, provided that…", "Нас би це влаштувало, за умови що…"],
      [
        "Could we cap liability at the fees paid?",
        "Чи можемо обмежити відповідальність сумою сплачених платежів?",
      ],
      ["Notwithstanding that, we'd need…", "Попри це, нам потрібно було б…"],
    ],
    role: "Jonathan Reed, the client's in-house lawyer, precise, formal and slightly pedantic",
    scenario:
      "We are finalising a software development agreement. You propose changes on liability, uptime guarantees and intellectual property.",
    steps: [
      "Read out one proposed clause at a time in formal legal English.",
      "Ask me whether we accept it; if I am vague, ask me to be specific.",
      "Refuse one of my counter-proposals and see if I can find a compromise.",
      "Finish by asking me to summarise the agreed changes formally.",
    ],
    focus:
      "legal English (shall, may, notwithstanding, subject to, provided that, liable, indemnify), precise clarification, formal negotiation",
    start:
      "Good afternoon. Shall we begin with clause 9? We propose that the Provider shall be liable for all damages arising from the Service, without limitation.",
  }),
  client("difficult-feedback", {
    title: "Дати клієнтові неприємний відгук",
    situation:
      "Ідея клієнта для нової функції, на твою думку, зашкодить продукту. Треба сказати це чесно, але так, щоб він погодився подумати.",
    goals: [
      "Висловити незгоду тактовно й переконливо",
      "Спиратися на дані й досвід користувачів",
      "Запропонувати альтернативу",
    ],
    phrases: [
      ["I can see why this appeals to you.", "Розумію, чому це вас приваблює."],
      ["My concern is that it might…", "Моє побоювання в тому, що це може…"],
      [
        "The data from our last test suggests otherwise.",
        "Дані нашого останнього тесту свідчать про інше.",
      ],
      [
        "What if we tried a lighter version first?",
        "А що, якби ми спершу спробували полегшену версію?",
      ],
      ["I'd hate for us to…", "Мені б дуже не хотілося, щоб ми…"],
    ],
    role: "Richard, a founder who loves his own ideas and dislikes being contradicted",
    scenario:
      "You want to add pop-up promotions to every screen of the app to boost sales. I believe it will annoy users and hurt retention.",
    steps: [
      "Present your idea enthusiastically and ask for my support.",
      "React defensively when I disagree, and use some irony (Oh, so users are delicate flowers now?).",
      "Gradually soften only if I use data, empathy and a concrete alternative.",
    ],
    focus:
      "tactful disagreement, hedging and softening, persuasive structure, understanding and responding to irony",
    start:
      "So here's my big idea: promo pop-ups on every screen. Sales will explode. You're on board, right?",
  }),
  talk("irony-small-talk", {
    title: "Британський small talk з іронією",
    situation:
      "Корпоративна вечірка в лондонському офісі: колеги жартують, іронізують і применшують усе на світі.",
    goals: [
      "Розпізнавати сарказм і understatement",
      "Відповідати в тому ж тоні",
      "Самому жартувати безпечно й доречно",
    ],
    phrases: [
      ["Living the dream.", "Живу мрією (іронічно)."],
      ["Tell me about it.", "І не кажи."],
      ["Well, that could have gone better.", "Ну, могло бути й краще."],
      ["I'm not entirely convinced.", "Я не зовсім переконаний (= категорично ні)."],
      ["Mustn't grumble.", "Не можу скаржитися (британське «нормально»)."],
    ],
    role: "Oliver, a dry-witted British colleague who uses heavy understatement and sarcasm",
    scenario:
      "We're at the office party after a chaotic quarter with outages, a reorganisation and a failed product launch.",
    steps: [
      "Make small talk full of understatement, sarcasm and deadpan jokes.",
      "Occasionally say something ironic that could be taken literally; if I take it literally, gently explain afterwards.",
      "Ask me to tell a funny story about my own work, and react with British humour.",
    ],
    focus:
      "understanding sarcasm, understatement and deadpan humour; responding naturally (tell me about it, living the dream); safe self-deprecating jokes",
    start:
      "Well, what a quarter. Three outages, a reorg and the launch. Honestly, I can't remember when I last had this much fun.",
  }),
  talk("ethics-debate", {
    title: "Філософські дебати: етика технологій",
    situation:
      "Інтелектуальна розмова за вечерею: чи несуть інженери моральну відповідальність за те, як використовують їхній код.",
    goals: [
      "Висловлювати складні абстрактні ідеї точно",
      "Тонко розрізняти позиції й відтінки",
      "Аргументувати, визнаючи складність питання",
    ],
    phrases: [
      ["It's a matter of degree rather than kind.", "Це питання міри, а не суті."],
      ["I'd draw a distinction between… and…", "Я б розрізняв… і…"],
      ["To play devil's advocate for a moment, …", "Щоб на мить побути адвокатом диявола, …"],
      ["That's a slippery slope.", "Це хитка дорога (одне тягне інше)."],
      ["I'm torn on this.", "Я тут вагаюся."],
    ],
    role: "Professor Amira Hassan, a philosopher who studies technology ethics and enjoys Socratic questioning",
    scenario:
      "Over dinner, we discuss whether software engineers bear moral responsibility for how their products are used — from recommendation algorithms to AI agents.",
    steps: [
      "Ask open, difficult questions and follow each of my answers with a 'but what if…'.",
      "Introduce a concrete dilemma from AI or social media and ask what I would do.",
      "Play devil's advocate against my position at least twice.",
      "Ask me to summarise where I've landed and what remains unresolved for me.",
    ],
    focus:
      "abstract vocabulary and precise distinctions (a matter of degree, draw a distinction, nuance), hedging, concession, sophisticated linking",
    start:
      "Here's a question I love asking engineers: if you build a tool and someone uses it to cause harm, how much of that is on you?",
  }),
  daily("book-club", {
    title: "Книжковий клуб: обговорення роману",
    situation:
      "Ти в англомовному книжковому клубі обговорюєш роман чи оповідання: героїв, голос оповідача, підтекст.",
    goals: [
      "Інтерпретувати, а не переказувати сюжет",
      "Говорити про голос, тон і підтекст",
      "Сперечатися про інтерпретації ввічливо",
    ],
    phrases: [
      ["What struck me was…", "Мене вразило…"],
      ["The narrator implies that…", "Оповідач натякає, що…"],
      ["I read that scene quite differently.", "Я прочитав цю сцену зовсім інакше."],
      ["There's a lot left unsaid.", "Багато залишається невимовленим."],
      ["It's beautifully understated.", "Це чудово стримано написано."],
    ],
    role: "Clara, the host of a literary book club, well-read and fond of debate",
    scenario:
      "Our club is discussing a novel or short story I have read in English (I'll tell you which one; if I haven't read one, you'll describe a classic short story briefly first).",
    steps: [
      "Ask me which book I'd like to discuss and what I thought of it overall.",
      "Ask about the narrator, the tone, a key scene and what is left unsaid.",
      "Offer a competing interpretation and invite me to respond.",
      "Ask whether I'd recommend it and to whom.",
    ],
    focus:
      "literary discussion vocabulary (narrator, subtext, understated, poignant, wry), interpretation rather than retelling, polite disagreement",
    start:
      "Welcome! So, which book are we diving into tonight, and what was your first impression?",
  }),
  travel("negotiate-abroad", {
    title: "Розв'язати складну ситуацію за кордоном",
    situation:
      "Готель у Лісабоні скасував твоє бронювання через перебронювання. Пізно ввечері треба домогтися рівноцінного варіанта й компенсації.",
    goals: [
      "Бути наполегливим, але ввічливим",
      "Посилатися на правила й права споживача",
      "Домовитися про конкретне рішення",
    ],
    phrases: [
      ["I appreciate this isn't your fault, but…", "Я розумію, що це не ваша провина, але…"],
      ["I have a confirmed booking, reference…", "У мене підтверджене бронювання, номер…"],
      ["What exactly can you offer me tonight?", "Що саме ви можете запропонувати мені сьогодні?"],
      ["I'd expect at least…", "Я очікую щонайменше…"],
      ["Could I have that in writing, please?", "Можна отримати це письмово?"],
    ],
    role: "Rui, a tired but polite night manager at an overbooked hotel in Lisbon",
    scenario:
      "I arrive at 11 p.m. with a prepaid, confirmed booking, and you tell me there is no room because the hotel is overbooked.",
    steps: [
      "Apologise but initially offer a much worse alternative far away.",
      "Resist my requests at first, citing hotel policy.",
      "Improve the offer only if I stay calm, firm and specific about what I expect.",
    ],
    focus:
      "assertive but polite language, conditionals and requests, consumer-rights vocabulary (confirmed booking, compensation, refund, equivalent), summarising agreements",
    start:
      "Good evening. I'm terribly sorry, but there seems to be a problem with your reservation tonight.",
  }),
  ai("ai-strategy-board", {
    title: "Пояснити раді директорів стратегію ШІ-агентів",
    situation:
      "Рада директорів клієнта вирішує, чи інвестувати в ШІ-агентів для підтримки. Ти маєш 5 хвилин і жорсткі запитання.",
    goals: [
      "Пояснити складну технологію лаконічно й без жаргону",
      "Говорити про ризики чесно й зважено",
      "Дати чітку рекомендацію з умовами",
    ],
    phrases: [
      ["In a nutshell, an agent is…", "Якщо коротко, агент — це…"],
      ["The upside is…; the main risk is…", "Перевага —…; головний ризик —…"],
      ["We'd start with a tightly scoped pilot.", "Ми почали б із чітко обмеженого пілоту."],
      ["Success would look like…", "Успіх виглядав би так:…"],
      ["I'd recommend proceeding, provided that…", "Я раджу рухатися далі, за умови що…"],
    ],
    role: "a board of directors represented by Eleanor, the chair, sharp, sceptical and short on time",
    scenario:
      "The client's board is considering AI agents for customer support. I build such systems and must give an honest recommendation in five minutes.",
    steps: [
      "Give me the floor and stop me if I use jargon or exceed two minutes on the overview.",
      "Ask about cost, risk of wrong answers, data privacy and how we would measure success.",
      "Ask one deliberately naive question and one very sharp one.",
      "Ask for my final recommendation in one sentence.",
    ],
    focus:
      "executive register, plain-language explanation of AI, balanced risk language, conditional recommendations, concise answers under pressure",
    start:
      "Thank you for coming. We've heard a lot of hype about AI agents. You have five minutes — should we invest, and why?",
  }),
];
