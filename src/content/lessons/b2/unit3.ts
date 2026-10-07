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

const c13 = cardsFor("b2-13");
const b2_13: Lesson = {
  id: "b2-13",
  level: "b2",
  title: "We had the code audited",
  goal: "Можу розповісти, які роботи ми замовляємо в інших людей і компаній, і переказати чутки чи неперевірену інформацію, не називаючи джерела.",
  minutes: 30,
  grammar:
    "Каузатив: have / get something done, have someone do, get someone to do; безособовий пасив: It is said that… / He is said to…",
  vocabulary: "Послуги й підрядники",
  theory: [
    h("Have something done: роблю не сам"),
    p(
      "Коли ми не виконуємо дію самі, а **організовуємо, замовляємо або оплачуємо** її, англійська використовує окрему конструкцію: **have + об'єкт + третя форма**. Порівняй: We **audited** the code (самі) — We **had** the code **audited** (запросили аудиторів). Українською це зазвичай «нам зробили», «ми замовили», «ми віддали на…».",
    ),
    table(
      ["Час", "Приклад", "Переклад"],
      [
        [
          "Present Simple",
          "We **have** the servers **checked** every month.",
          "Нам щомісяця перевіряють сервери.",
        ],
        [
          "Present Continuous",
          "We **are having** the office **painted**.",
          "Нам зараз фарбують офіс.",
        ],
        [
          "Past Simple",
          "We **had** the code **audited** in May.",
          "У травні нам зробили аудит коду.",
        ],
        [
          "Present Perfect",
          "I **have had** my laptop **repaired**.",
          "Мені (вже) полагодили ноутбук.",
        ],
        [
          "Future",
          "We **will have** the contract **translated**.",
          "Ми віддамо договір на переклад.",
        ],
        [
          "модальні, to",
          "You **should have** it **tested**. We need **to have** it **fixed**.",
          "Варто віддати це на тестування. Треба, щоб це полагодили.",
        ],
      ],
    ),
    p(
      "Have тут — звичайне смислове дієслово, тому запитання й заперечення будуються через **do**: **Did** you **have** the site tested? We **didn't have** the logo redesigned. Виконавця за потреби додають через **by**: We had the code audited **by an external firm**.",
    ),
    warn(
      "Порядок слів змінює зміст. We **had the code audited** — нам зробили аудит (каузатив). We **had audited the code** — ми самі провели аудит ще раніше (Past Perfect). Об'єкт у каузативі завжди стоїть **між** have і третьою формою.",
    ),
    h("Get something done і неприємні події"),
    p(
      "**Get** something done означає те саме, що have something done, але звучить розмовніше: I need to **get** my phone **fixed**. Крім того, get something done часто означає «довести справу до кінця» (вже неважливо, хто саме робить): I must **get** this report **finished** by Friday.",
    ),
    p(
      "Конструкцією з **have** описують і неприємності, яких ніхто не замовляв: He **had** his laptop **stolen** on the train. — У нього вкрали ноутбук. We **had** our account **blocked**. — Нам заблокували акаунт.",
    ),
    h("Коли називаємо виконавця: have someone do, get someone to do"),
    table(
      ["Модель", "Відтінок", "Приклад"],
      [
        [
          "have + людина + **do**",
          "доручити; це входить в обов'язки людини",
          "I'll **have** my assistant **send** you the files.",
        ],
        [
          "get + людина + **to do**",
          "умовити, домовитися, домогтися",
          "We finally **got** the client **to sign** the contract.",
        ],
        ["make + людина + **do**", "змусити", "The bank **made** us **change** all the passwords."],
        [
          "have / get + річ + **done**",
          "виконавець неважливий",
          "We **had** the passwords **changed**.",
        ],
      ],
    ),
    warn(
      "Після **have** і **make** — інфінітив **без to**, після **get** — **з to**: ~~I'll have him to call you~~ → I'll have him **call** you. ~~I got him check the code~~ → I got him **to check** the code.",
    ),
    h("Безособовий пасив: кажуть, вважають, повідомляють"),
    p(
      "Щоб передати загальну думку, чутку чи новину без джерела, є дві моделі. Їх уживають із дієсловами **say, think, believe, report, know, expect, consider, claim, allege, rumour**. Перша модель простіша, друга типова для новин і ділового письма.",
    ),
    table(
      ["Модель", "Приклад"],
      [
        [
          "**It is said that** + речення",
          "**It is said that** the library is very fast. **It is reported that** the company has lost two clients.",
        ],
        [
          "підмет + **is said to** + інфінітив",
          "The library **is said to be** very fast. The company **is reported to have lost** two clients.",
        ],
      ],
    ),
    p("У другій моделі форма інфінітива показує час дії відносно моменту, коли «кажуть»:"),
    table(
      ["Інфінітив", "Коли", "Приклад"],
      [
        [
          "**to do / to be**",
          "зараз або взагалі",
          "He is said **to be** a brilliant engineer. She is known **to work** at night.",
        ],
        [
          "**to be doing**",
          "процес триває саме зараз",
          "They are believed **to be working** on a new browser.",
        ],
        [
          "**to have done**",
          "раніше, у минулому",
          "The founder is thought **to have sold** his shares last year.",
        ],
        ["**to be done**", "пасив", "The update is expected **to be released** in June."],
      ],
    ),
    ex(
      ["It is believed that the attack came from abroad.", "Вважають, що атака була з-за кордону."],
      ["The attack is believed to have come from abroad.", "Вважають, що атака була з-за кордону."],
      [
        "The app is said to be one of the most reliable.",
        "Кажуть, що цей застосунок — один із найнадійніших.",
      ],
      ["It was thought that the bug had been fixed.", "Вважалося, що баг уже виправили."],
    ),
    warn(
      "Типові помилки: ~~It is said the library to be fast~~ — моделі не змішують: або It is said **that the library is** fast, або The library is said **to be** fast. ~~The company is said that it lost clients~~ → The company is said **to have lost** clients. ~~He is said to sold~~ → to **have sold**.",
    ),
    tip(
      "У розмові замість безособового пасиву частіше кажуть **They say (that)…**, **People say…** або **Apparently, …**. А **be supposed to** — це той самий «is said to» у розмовному стилі: The new office **is supposed to be** amazing.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "We don't have a security team, so we ___ by an external firm every year.",
      ["audit the code", "have the code audited", "have audited the code"],
      1,
      "Роботу виконує зовнішня фірма, а ми лише замовляємо → have + об'єкт + третя форма.",
      {
        "0": "Audit the code означає, що ми робимо аудит самі; з by an external firm це не поєднується.",
        "2": "Have audited the code — Present Perfect: ми самі провели аудит. Об'єкт має стояти між have і audited.",
      },
    ),
    choice(
      "e2",
      "I'll have the designer ___ the icons by tomorrow.",
      ["to redraw", "redraw", "redrawn"],
      1,
      "Have + людина + інфінітив без to: have the designer redraw.",
      {
        "0": "З to інфінітив стоїть після get: get the designer to redraw.",
        "2": "Третя форма стоїть після речі, а не після виконавця: have the icons redrawn.",
      },
    ),
    choice(
      "e3",
      "It took a week, but we got the client ___ the new budget.",
      ["approve", "approved", "to approve"],
      2,
      "Get + людина + to do: умовити, домогтися.",
    ),
    choice(
      "e4",
      "The startup ___ to have lost two major clients last month.",
      ["is said", "says", "it is said"],
      0,
      "Підмет + is said + to-інфінітив. It is said потребує після себе that + речення.",
    ),
    choice(
      "e5",
      "Poor Andrii ___ at the conference, so he had to borrow a laptop for his talk.",
      ["stole his bag", "had his bag stolen", "had stolen his bag"],
      1,
      "Неприємна подія, що сталася з людиною: have + об'єкт + третя форма.",
      {
        "0": "Stole his bag означає, що Андрій сам украв сумку.",
        "2": "Had stolen his bag — Past Perfect: Андрій сам украв сумку раніше.",
      },
    ),
    gap(
      "e6",
      "We're having the office ___ next week, so everyone will work from home. (paint)",
      ["painted"],
      "Have + річ + третя форма: фарбуватимуть маляри, а не ми.",
      [
        m("Після речі в каузативі стоїть третя форма: painted.", "paint", "to paint"),
        m("Офіс не фарбує сам: потрібна третя форма painted, а не -ing.", "painting"),
      ],
      "paint",
    ),
    gap(
      "e7",
      "The company is believed ___ working on its own browser at the moment.",
      ["to be"],
      "Процес триває зараз → is believed to be working.",
      [
        m("Після is believed потрібен інфінітив із to: to be working.", "be", "being"),
        m(
          "At the moment — дія триває зараз, а to have been показує попередній період.",
          "to have been",
        ),
        m(
          "Моделі не змішують: після підмета + is believed стоїть інфінітив, а не that.",
          "that it is",
          "that is",
        ),
      ],
    ),
    gap(
      "e8",
      "The founder is thought to ___ sold all his shares before the crash.",
      ["have"],
      "Дія відбулася раніше → перфектний інфінітив to have sold.",
      [
        m("Після to стоїть базова форма: to have sold.", "has", "had"),
        m("To be sold означало б, що продали самого засновника.", "be", "been"),
      ],
    ),
    gap(
      "e9",
      "How often ___ you have your car serviced these days? (допоміжне дієслово, Present Simple)",
      ["do"],
      "Have у каузативі — смислове дієслово, тому запитання будується через do.",
      [
        m("Це не Present Perfect: have тут смислове дієслово, і йому потрібне do.", "have"),
        m("Have something done — не форма з be; запитання будується через do.", "are", "is"),
        m("You → do, а не does.", "does"),
      ],
    ),
    build(
      "e10",
      "Кажуть, що цей сервіс дуже надійний.",
      "This service is said to be very reliable",
      ["says", "being"],
      "Підмет + is said + to be.",
    ),
    translate(
      "e11",
      "Мені вчора полагодили ноутбук.",
      [
        "I had my laptop repaired yesterday",
        "I had my laptop fixed yesterday",
        "I got my laptop repaired yesterday",
        "I got my laptop fixed yesterday",
        "Yesterday I had my laptop repaired",
        "Yesterday I had my laptop fixed",
        "Yesterday I got my laptop repaired",
        "Yesterday I got my laptop fixed",
        "My laptop was repaired yesterday",
        "My laptop was fixed yesterday",
        "My laptop got repaired yesterday",
        "My laptop got fixed yesterday",
      ],
      "Лагодив хтось інший → had / got + my laptop + третя форма.",
      [
        m(
          "Had repaired my laptop — Past Perfect: виходить, що ти лагодив сам. Об'єкт має стояти перед третьою формою.",
          "I had repaired my laptop yesterday",
          "I had fixed my laptop yesterday",
        ),
        m(
          "Так виходить, що ти полагодив ноутбук сам. «Мені полагодили» → I had my laptop repaired.",
          "I repaired my laptop yesterday",
          "I fixed my laptop yesterday",
        ),
        m(
          "Після речі — третя форма: repaired.",
          "I had my laptop repair yesterday",
          "I had my laptop to repair yesterday",
          "I had my laptop fix yesterday",
        ),
      ],
    ),
    translate(
      "e12",
      "Вважають, що компанія втрачає клієнтів.",
      [
        "The company is believed to be losing customers",
        "The company is believed to be losing clients",
        "The company is thought to be losing customers",
        "The company is thought to be losing clients",
        "It is believed that the company is losing customers",
        "It is believed that the company is losing clients",
        "It is believed the company is losing customers",
        "It is believed the company is losing clients",
        "It is thought that the company is losing customers",
        "It is thought that the company is losing clients",
        "It is thought the company is losing customers",
        "It is thought the company is losing clients",
        "People believe that the company is losing customers",
        "People believe that the company is losing clients",
        "People believe the company is losing customers",
        "People believe the company is losing clients",
        "People think that the company is losing customers",
        "People think that the company is losing clients",
        "People think the company is losing customers",
        "People think the company is losing clients",
        "They believe that the company is losing customers",
        "They believe the company is losing customers",
        "They think that the company is losing customers",
        "They think the company is losing customers",
        "They believe that the company is losing clients",
        "They believe the company is losing clients",
        "They think that the company is losing clients",
        "They think the company is losing clients",
      ],
      "The company is believed to be losing… або It is believed that the company is losing…",
      [
        m(
          "Моделі не змішують: або It is believed that the company is losing, або The company is believed to be losing.",
          "It is believed the company to be losing customers",
          "It is believed the company to be losing clients",
          "The company is believed that it is losing customers",
          "The company is believed that it is losing clients",
        ),
        m(
          "Після is believed потрібен інфінітив із to: to be losing.",
          "The company is believed be losing customers",
          "The company is believed losing customers",
          "The company is believed losing clients",
        ),
        m(
          "Lose — втрачати; loose — це прикметник «вільний, незакріплений».",
          "The company is believed to be loosing customers",
          "The company is believed to be loosing clients",
          "It is believed that the company is loosing customers",
          "It is believed that the company is loosing clients",
        ),
      ],
    ),
    dictation(
      "e13",
      "We had the contract checked by a lawyer, and it is said to be perfectly safe.",
      "Каузатив had the contract checked і безособовий пасив is said to be.",
    ),
    write(
      "e14",
      "Розкажи, що твоя команда (або ти сам) не робить власноруч, а замовляє в інших: дизайн, тестування, бухгалтерію, ремонт техніки тощо (8–9 речень). Використай щонайменше три конструкції have / get something done, одну have someone do або get someone to do, і дві з безособовим пасивом (is said to…, it is believed that…) про підрядника чи інструмент.",
      80,
      "Our team is small, so we have a lot of things done by other people. We have our illustrations drawn by a freelancer, and we get the texts translated by an agency in Kyiv. Last year we had the whole site tested by an external QA company, which found about forty bugs. I also got a friend of mine to check our contract, because he is a lawyer. We don't do the accounting ourselves either: we have the invoices prepared by an accountant every month. The agency we work with is said to be one of the best in the country. It is believed that they have translated more than a hundred websites. Next month we are going to have the office network upgraded.",
      "Замовляємо роботу — have / get + річ + третя форма. Називаємо виконавця — have him do / get him to do. Чутки — is said to… / it is believed that…",
    ),
  ],
  cards: [
    c13(
      "outsource",
      "outsource",
      "передавати на аутсорс, віддавати підрядникам",
      "Small companies often outsource their accounting.",
      "Малі компанії часто віддають бухгалтерію на аутсорс.",
      "Outsource something to somebody.",
    ),
    c13(
      "contractor",
      "contractor",
      "підрядник",
      "We hired a contractor to set up the servers.",
      "Ми найняли підрядника налаштувати сервери.",
      "Людина чи фірма, що працює за договором, а не в штаті.",
    ),
    c13(
      "quote",
      "quote",
      "кошторис, цінова пропозиція",
      "Ask three agencies for a quote before you decide.",
      "Попроси цінову пропозицію в трьох агенцій, перш ніж вирішувати.",
      "Тут це іменник: конкретна ціна, яку називає виконавець.",
    ),
    c13(
      "in-house",
      "in-house",
      "власними силами, у штаті компанії",
      "We do all the design in-house.",
      "Увесь дизайн ми робимо власними силами.",
      "Антонім до outsourced.",
    ),
    c13(
      "audit",
      "audit",
      "аудит, перевірка; проводити аудит",
      "We have a security audit every year.",
      "Ми щороку проходимо аудит безпеки.",
      undefined,
      "ˈɔːdɪt",
    ),
    c13(
      "renew",
      "renew",
      "продовжувати (договір, підписку, ліцензію)",
      "We need to renew the licence before it expires.",
      "Нам треба продовжити ліцензію, поки вона не закінчилася.",
    ),
    c13(
      "third-party",
      "third-party",
      "сторонній, від зовнішнього постачальника",
      "We use a third-party service for online payments.",
      "Для онлайн-платежів ми користуємося стороннім сервісом.",
      "Як іменник пишеться окремо: a third party — третя сторона.",
    ),
    c13(
      "reportedly",
      "reportedly",
      "як повідомляють, за наявною інформацією",
      "The company is reportedly planning to cut 200 jobs.",
      "Компанія, як повідомляють, планує скоротити 200 робочих місць.",
      "Одне слово замість it is reported that.",
    ),
    c13(
      "allegedly",
      "allegedly",
      "нібито, як стверджують (без доказів)",
      "The data was allegedly sold to a third party.",
      "Дані нібито продали третій стороні.",
      "Так кажуть про звинувачення, які ще не доведено.",
      "əˈledʒɪdli",
    ),
    c13(
      "maintenance",
      "maintenance",
      "обслуговування, підтримка (системи, техніки)",
      "The site will be down for maintenance tonight.",
      "Сьогодні вночі сайт буде недоступний через технічні роботи.",
      undefined,
      "ˈmeɪntənəns",
    ),
  ],
  reading: {
    title: "Who actually built it?",
    text: "When our agency won the contract for a new banking app, the client assumed that everything would be done in-house. In fact, a small team like ours cannot do everything itself, so we have quite a lot done by other people.\n\nWe had the logo and the illustrations designed by a freelancer in Lviv. We got a contractor to set up the cloud infrastructure, and we have the servers monitored around the clock by a third-party service. Before the launch we had the whole codebase audited by a security firm, which cost a fortune but revealed two serious problems. We also had the contract checked by a lawyer, because the first version made us responsible for every delay.\n\nNot everything went smoothly. We tried to get the bank's IT department to give us test accounts, and it took them six weeks. Meanwhile, one of our developers had his laptop stolen on a train, so we had to get all the passwords changed overnight.\n\nThe app is now said to be one of the most reliable in the country. The bank is reported to have doubled the number of its mobile users, and it is rumoured that a second project is on the way. We are expected to hear the news next month.",
    glossary: [
      { en: "around the clock", uk: "цілодобово" },
      { en: "cost a fortune", uk: "коштувати шалених грошей" },
      { en: "it is rumoured that", uk: "ходять чутки, що" },
    ],
    questions: [
      q(
        "r1",
        "Who set up the cloud infrastructure?",
        ["the agency's own developers", "a contractor", "the bank's IT department"],
        1,
        "We got a contractor to set up the cloud infrastructure.",
      ),
      q(
        "r2",
        "Why did all the passwords have to be changed overnight?",
        [
          "Because the security audit revealed two problems.",
          "Because the bank's IT department asked for it.",
          "Because a developer's laptop had been stolen.",
        ],
        2,
        "One of our developers had his laptop stolen on a train, so we had to get all the passwords changed overnight.",
      ),
      q(
        "r3",
        "What is reported about the bank?",
        [
          "It has doubled the number of its mobile users.",
          "It has already signed a second contract.",
          "It audited the code itself.",
        ],
        0,
        "The bank is reported to have doubled the number of its mobile users. Про другий проєкт поки лише ходять чутки.",
      ),
    ],
  },
  speaking: {
    topic: "Що ми робимо самі, а що замовляємо",
    prompt: tutorPrompt({
      level: "b2",
      topic:
        "services and contractors: what my team and I do ourselves and what we have done by other people; rumours about companies and tools",
      focus:
        "causative have / get something done, have someone do, get someone to do; impersonal passive (it is said that…, he is said to be / to have done)",
      steps: [
        "Ask me which jobs my team does in-house and which ones we have done by freelancers, agencies or contractors, and why. Ask follow-up questions about the last time we had something done.",
        "Then ask about my everyday life: where I get my laptop repaired, my hair cut, my car or bike serviced, and whether I have ever had something stolen or lost.",
        "Finally tell me five rumours about tech companies or tools as 'People say that…' sentences, ONE at a time, and ask me to rephrase each one twice: with 'It is said that…' and with '… is said to…'.",
      ],
      watch:
        "the active instead of the causative when someone else did the job ('I repaired my laptop'), wrong word order ('I had repaired my laptop' instead of 'I had my laptop repaired'), 'have him to do', 'get him do', mixing the two impersonal patterns ('it is said the company to be'), and a simple infinitive for an earlier action ('is said to lose' instead of 'is said to have lost')",
      start:
        "Let's talk about how your team works. Which parts of a project do you do yourselves, and which do you have done by other people?",
    }),
    phrases: [
      {
        en: "We have our code reviewed by an external team.",
        uk: "Наш код перевіряє зовнішня команда.",
      },
      { en: "I need to get my laptop fixed.", uk: "Мені треба віддати ноутбук у ремонт." },
      { en: "I'll have someone look into it.", uk: "Я доручу комусь із цим розібратися." },
      { en: "We got them to lower the price.", uk: "Ми вмовили їх знизити ціну." },
      {
        en: "It's said to be the fastest tool on the market.",
        uk: "Кажуть, це найшвидший інструмент на ринку.",
      },
    ],
  },
  listening: [
    bc(
      "grammar/c1/advanced-passives-review",
      "Advanced passives review",
      "граматика C1",
      "Огляд складніших пасивних конструкцій: зверни увагу на моделі на кшталт it is said that… і is said to….",
    ),
    bc(
      "listening/b2/talking-about-rumours",
      "Talking about rumours",
      "аудіювання B2",
      "Розмова про чутки: слухай, якими словами мовці передають неперевірену інформацію.",
    ),
  ],
};

const c14 = cardsFor("b2-14");
const b2_14: Lesson = {
  id: "b2-14",
  level: "b2",
  title: "He suggested rewriting it",
  goal: "Можу написати підсумок зустрічі: хто що запропонував, пообіцяв, визнав, заперечив і на чому наполягав, — не повторюючи щоразу said і told.",
  minutes: 30,
  grammar:
    "Дієслова передачі мови та їхні моделі: + to do, + somebody + to do, + -ing, + прийменник + -ing, + that",
  vocabulary: "Підсумки зустрічі",
  theory: [
    h("Одне дієслово замість цілої репліки"),
    p(
      "У підсумку зустрічі ніхто не переказує репліки дослівно. Замість He said: «Let's rewrite it» пишуть He **suggested rewriting** it: дієслово саме називає, що людина зробила своїми словами — запропонувала, відмовилася, пообіцяла, визнала. Складність одна: після кожного такого дієслова стоїть **своя модель**, і її треба знати.",
    ),
    table(
      ["Пряма мова", "Передача"],
      [
        ["«Let's rewrite the module.»", "He **suggested rewriting** the module."],
        ["«I'll send the plan by Friday.»", "She **promised to send** the plan by Friday."],
        ["«I won't sign this.»", "The client **refused to sign** it."],
        ["«Don't deploy on Friday!»", "She **warned us not to deploy** on Friday."],
        ["«Yes, I deleted the branch.»", "He **admitted deleting** the branch."],
        ["«Sorry I'm late.»", "He **apologised for being** late."],
        ["«You broke the build!»", "She **accused him of breaking** the build."],
      ],
    ),
    h("Модель 1: дієслово + to do"),
    p(
      "**agree, refuse, promise, offer, threaten** + **to**-інфінітив. Людини-адресата між дієсловом та інфінітивом немає: He **offered to help**. They **agreed to postpone** the release. She **refused to discuss** it.",
    ),
    h("Модель 2: дієслово + людина + to do"),
    p(
      "**warn, remind, advise, ask, tell, encourage, persuade, urge** + **somebody** + **to**-інфінітив: She **reminded me to update** the estimate. He **advised us to wait**. Тут адресат обов'язковий: ~~She reminded to update~~.",
    ),
    h("Модель 3: дієслово + -ing"),
    p(
      "**suggest, recommend, admit, deny** + **-ing**: He **suggested moving** the deadline. She **denied changing** the config. Якщо хочеш підкреслити, що дія була раніше, можна сказати admitted / denied **having changed**, але зміст той самий.",
    ),
    warn(
      "Найчастіша помилка українців — **suggest**. Після нього не буває ні to-інфінітива, ні адресата без прийменника: ~~He suggested to rewrite it~~, ~~He suggested us to rewrite it~~ → He suggested **rewriting** it або He suggested **(that) we rewrite** it. Якщо адресат потрібен, він іде через to: He suggested **to the team** that we rewrite it.",
    ),
    h("Модель 4: прийменник + -ing"),
    table(
      ["Модель", "Дієслова", "Приклад"],
      [
        [
          "дієслово + прийменник + -ing",
          "**insist on, apologise for, object to, complain about**",
          "The client **insisted on keeping** the old logo. He **apologised for missing** the call.",
        ],
        [
          "дієслово + людина + прийменник + -ing",
          "**accuse sb of, blame sb for, thank sb for, congratulate sb on**",
          "They **blamed us for losing** the data. She **thanked him for staying** late.",
        ],
      ],
    ),
    p(
      "Після прийменника завжди стоїть -ing (або іменник), ніколи не інфінітив: ~~insisted to keep~~, ~~apologised to miss~~. В object **to** слово to — прийменник, тому object to **changing**, а не ~~object to change~~.",
    ),
    h("Модель 5: дієслово + that"),
    p(
      "Багато з цих дієслів мають і варіант із підрядним реченням: **admit, deny, agree, promise, insist, suggest, recommend, complain** + **that**; **warn, remind, tell, persuade, assure** + **somebody** + **that**. Час у підрядному зсувається, як у звичайній непрямій мові: He **admitted that** he **had deleted** the branch. She **promised that** she **would** call.",
    ),
    p(
      "Після **suggest, recommend, insist** у that-реченні стоїть базова форма або should: She suggested that he **wait** / that he **should wait**. The client insisted that the logo **be** kept.",
    ),
    h("Заперечення"),
    p(
      "**Not** ставиться перед to або перед -ing: He promised **not to** be late. She warned us **not to** touch it. He admitted **not testing** the fix. She apologised for **not replying**.",
    ),
    warn(
      "Ще кілька пасток. **Deny** уже містить заперечення: ~~He denied not doing it~~ → He **denied doing** it. Зі **say** і **explain** адресат іде тільки через to: ~~She explained me the problem~~ → She explained the problem **to me**. А **tell** без адресата не вживається: ~~He told that…~~ → He **told us** that… / He **said** that…",
    ),
    tip(
      "У підсумках зустрічей стануть у пригоді ще й нейтральні дієслова з that: **point out** (зауважити), **mention** (згадати), **confirm** (підтвердити), **explain** (пояснити), **stress** (наголосити). Наприклад: Olha **pointed out that** the tests were out of date.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "Ihor suggested ___ the module from scratch.",
      ["to rewrite", "rewriting", "us to rewrite"],
      1,
      "Suggest + -ing. Після suggest не буває ні to-інфінітива, ні адресата.",
    ),
    choice(
      "e2",
      "The client insisted ___ the original release date.",
      ["to keep", "keeping", "on keeping"],
      2,
      "Insist on + -ing: прийменник обов'язковий.",
    ),
    choice(
      "e3",
      "She warned us ___ anything on Friday afternoon.",
      ["not to deploy", "to not deploying", "don't deploy"],
      0,
      "Warn + somebody + not to do.",
    ),
    choice(
      "e4",
      "The manager accused the contractor ___ the deadline on purpose.",
      ["for missing", "of missing", "to miss"],
      1,
      "Accuse somebody of + -ing. For вживається з blame: blamed him for missing.",
    ),
    choice(
      "e5",
      "Nobody admitted ___ the production database.",
      ["to drop", "dropping", "drop"],
      1,
      "Admit + -ing (також можливо admit to dropping, але не admit to drop).",
    ),
    gap(
      "e6",
      "Marta apologised ___ not replying to the email sooner.",
      ["for"],
      "Apologise for + -ing.",
      [
        m("З apologise вживається for: apologise for (not) doing something.", "about", "of", "on"),
        m(
          "Після that потрібне ціле речення з підметом, а тут -ing, тож потрібен прийменник for.",
          "that",
        ),
        m("Apologise to — це перед ким (to the client), а за що — for.", "to"),
      ],
    ),
    gap(
      "e7",
      "He refused ___ the estimate without seeing the requirements. (confirm)",
      ["to confirm"],
      "Refuse + to-інфінітив.",
      [
        m("Після refuse — інфінітив із to, а не -ing.", "confirming"),
        m("Бракує to: refused to confirm.", "confirm"),
      ],
      "confirm",
    ),
    gap(
      "e8",
      "Oleh denied ___ the config file. (change)",
      ["changing", "having changed", "that he had changed", "that he changed"],
      "Deny + -ing.",
      [
        m("Після deny — -ing, а не інфінітив.", "to change", "change"),
        m("Deny уже означає «заперечив»: друге заперечення зайве.", "not changing"),
        m(
          "That потребує цілого речення: denied that he had changed. Тут потрібна форма на -ing.",
          "that changed",
          "changed",
        ),
      ],
      "change",
    ),
    gap(
      "e9",
      "Could you remind me ___ the invoice tomorrow morning? (send)",
      ["to send"],
      "Remind + somebody + to do.",
      [
        m("Після remind somebody — інфінітив із to.", "sending", "send"),
        m(
          "Remind somebody of — це «нагадувати когось / щось» (схожість). Нагадати зробити — remind to do.",
          "of sending",
        ),
      ],
      "send",
    ),
    build(
      "e10",
      "Він запропонував перенести реліз на понеділок.",
      "He suggested moving the release to Monday",
      ["move", "us"],
      "Suggest + -ing: suggested moving.",
    ),
    translate(
      "e11",
      "Вона пообіцяла надіслати звіт до п'ятниці.",
      [
        "She promised to send the report by Friday",
        "She promised that she would send the report by Friday",
        "She promised she would send the report by Friday",
        "She promised to send the report before Friday",
        "She promised that she would send the report before Friday",
        "She promised she would send the report before Friday",
        "She promised to send in the report by Friday",
      ],
      "Promise + to do або promise (that) she would do.",
      [
        m(
          "Після promise — інфінітив із to, а не -ing.",
          "She promised sending the report by Friday",
          "She promised to sending the report by Friday",
        ),
        m(
          "«До п'ятниці» як крайній термін — by Friday. Until означає «аж до п'ятниці (весь цей час)».",
          "She promised to send the report until Friday",
          "She promised to send the report till Friday",
          "She promised to send the report to Friday",
        ),
        m(
          "У непрямій мові will → would: promised that she would send.",
          "She promised that she will send the report by Friday",
          "She promised she will send the report by Friday",
        ),
      ],
    ),
    translate(
      "e12",
      "Він вибачився за те, що запізнився на зустріч.",
      [
        "He apologised for being late for the meeting",
        "He apologized for being late for the meeting",
        "He apologised for being late to the meeting",
        "He apologized for being late to the meeting",
        "He apologised for coming late to the meeting",
        "He apologized for coming late to the meeting",
        "He apologised for arriving late for the meeting",
        "He apologized for arriving late for the meeting",
        "He apologised for arriving late at the meeting",
        "He apologised for arriving late to the meeting",
        "He apologized for arriving late to the meeting",
        "He apologised for having been late for the meeting",
        "He apologised for having been late to the meeting",
        "He apologised for his being late for the meeting",
        "He said sorry for being late for the meeting",
        "He said sorry for being late to the meeting",
      ],
      "Apologise for + -ing: apologised for being late.",
      [
        m(
          "Apologise не вживається з that: потрібно for + -ing.",
          "He apologised that he was late for the meeting",
          "He apologized that he was late for the meeting",
          "He apologised that he was late to the meeting",
          "He apologised that he had been late for the meeting",
        ),
        m(
          "Після прийменника for — форма на -ing: for being late.",
          "He apologised for be late for the meeting",
          "He apologised for to be late for the meeting",
          "He apologised for he was late for the meeting",
          "He apologised to be late for the meeting",
        ),
        m(
          "Запізнитися — be late, а не просто late: for being late.",
          "He apologised for late for the meeting",
          "He apologised for lating for the meeting",
        ),
      ],
    ),
    dictation(
      "e13",
      "The client refused to pay for the changes and insisted on seeing a detailed estimate.",
      "Дві моделі: refused to pay і insisted on seeing.",
    ),
    write(
      "e14",
      "Напиши колегам підсумок робочої зустрічі (8–9 речень): хто що запропонував, з чим погодився чи не погодився, що пообіцяв зробити, про що попередив. Використай щонайменше сім різних дієслів передачі мови (suggest, agree, refuse, promise, offer, warn, remind, admit, deny, insist on, apologise for, accuse of, blame for) і жодного разу не вживай said.",
      80,
      "Here is a summary of today's meeting. Taras admitted that the search page was still too slow and suggested moving it to a separate service. Nadiia objected to the idea and warned us not to change the architecture two weeks before the release. She recommended caching the results instead. The client insisted on keeping the release date and refused to pay for any extra work. After a long discussion, everyone agreed to try Nadiia's solution first. Taras promised to measure the speed by Thursday, and Yurii offered to help him with the tests. Finally, Nadiia reminded everyone to update their tasks in the tracker and apologised for not sending the agenda in advance.",
      "Перевір модель після кожного дієслова: suggest / recommend / admit + -ing; agree / refuse / promise / offer + to do; warn / remind + somebody + to do; insist on / apologise for + -ing.",
    ),
  ],
  cards: [
    c14(
      "object-to",
      "object to",
      "заперечувати проти, бути проти",
      "Does anyone object to moving the meeting to Friday?",
      "Хтось заперечує проти перенесення зустрічі на п'ятницю?",
      "To тут прийменник, тому далі -ing: object to changing.",
    ),
    c14(
      "action-item",
      "action item",
      "завдання за підсумками зустрічі",
      "Every action item must have an owner and a deadline.",
      "Кожне завдання за підсумками зустрічі повинно мати відповідального і термін.",
    ),
    c14(
      "talk-out-of",
      "talk out of",
      "відмовити (когось від чогось)",
      "Once Ihor has made a decision, he is very hard to talk out of it.",
      "Коли Ігор уже щось вирішив, його дуже важко від цього відмовити.",
      "Talk somebody out of (doing) something: We talked the client out of a Friday deploy. Антонім — talk somebody into (doing) something: умовити.",
    ),
    c14(
      "reach-a-consensus",
      "reach a consensus",
      "дійти згоди, досягти консенсусу",
      "It took us two hours to reach a consensus.",
      "Нам знадобилося дві години, щоб дійти згоди.",
      undefined,
      "kənˈsensəs",
    ),
    c14(
      "urge",
      "urge",
      "наполегливо закликати, переконувати",
      "I urge you to back up your data today.",
      "Я наполегливо закликаю вас зробити резервну копію даних сьогодні.",
      "Urge somebody to do something.",
      "ɜːdʒ",
    ),
    c14(
      "sticking-point",
      "sticking point",
      "камінь спотикання, спірне питання",
      "The price was the main sticking point in the talks.",
      "Головним каменем спотикання на переговорах була ціна.",
    ),
    c14(
      "go-along-with",
      "go along with",
      "погодитися з (ідеєю, планом), підтримати",
      "I'm happy to go along with your proposal.",
      "Я охоче підтримаю твою пропозицію.",
    ),
    c14(
      "back-down",
      "back down",
      "поступитися, відмовитися від своєї вимоги",
      "The client refused to back down on the deadline.",
      "Клієнт відмовився поступатися щодо терміну.",
    ),
    c14(
      "accuse",
      "accuse",
      "звинувачувати",
      "You can't accuse him of lying without proof.",
      "Не можна звинувачувати його в брехні без доказів.",
      "Accuse somebody of (doing) something.",
      "əˈkjuːz",
    ),
    c14(
      "take-the-minutes",
      "take the minutes",
      "вести протокол зустрічі",
      "Could you take the minutes at today's meeting?",
      "Можеш вести протокол на сьогоднішній зустрічі?",
      "Minutes тут — протокол, письмовий запис зустрічі (завжди у множині).",
    ),
  ],
  reading: {
    title: "Summary of Thursday's meeting",
    text: "Hi all,\n\nHere is a short summary of Thursday's meeting for those who couldn't attend.\n\nDmytro opened by admitting that the checkout module had become almost impossible to maintain, and he suggested rewriting it from scratch. Iryna objected to the idea: she pointed out that a full rewrite would take at least two months and warned us not to underestimate the testing. She recommended refactoring the module step by step instead.\n\nThe client's representative, Mr Novak, insisted on keeping the release date and refused to discuss any delay. He also blamed our team for the bugs in the last release, although Dmytro denied having changed anything in the payment logic. After some discussion, Mr Novak apologised for raising his voice and agreed to look at the data first.\n\nIn the end, everyone agreed to go along with Iryna's proposal. Dmytro promised to prepare a refactoring plan by Wednesday, and Olha offered to write the missing tests. Iryna reminded everyone to update their estimates in the tracker, and she urged us to raise any concerns before the plan is approved, not after.\n\nThe next meeting is on Thursday at 10:00.\n\nBest,\nSvitlana",
    glossary: [
      { en: "from scratch", uk: "з нуля" },
      { en: "underestimate", uk: "недооцінювати" },
      { en: "raise your voice", uk: "підвищувати голос" },
    ],
    questions: [
      q(
        "r1",
        "What did Iryna recommend?",
        [
          "rewriting the checkout module from scratch",
          "refactoring the module step by step",
          "moving the release date by two months",
        ],
        1,
        "She recommended refactoring the module step by step instead.",
      ),
      q(
        "r2",
        "What did Dmytro deny?",
        [
          "that the module was hard to maintain",
          "that the last release had bugs",
          "having changed anything in the payment logic",
        ],
        2,
        "Dmytro denied having changed anything in the payment logic. А от те, що модуль важко підтримувати, він якраз визнав.",
      ),
      q(
        "r3",
        "Who is going to write the missing tests?",
        ["Olha", "Dmytro", "Mr Novak"],
        0,
        "Olha offered to write the missing tests.",
      ),
    ],
  },
  speaking: {
    topic: "Підсумок зустрічі: хто що сказав",
    prompt: tutorPrompt({
      level: "b2",
      topic:
        "summarising a work meeting: who suggested, promised, refused, admitted or denied what",
      focus:
        "reporting verbs and their patterns: suggest / recommend / admit / deny + -ing; agree / refuse / promise / offer + to-infinitive; warn / remind / advise + somebody + to-infinitive; insist on / apologise for / accuse somebody of / blame somebody for + -ing",
      steps: [
        "Ask me to summarise the last meeting I took part in: who suggested what, who disagreed, what was decided and who promised to do what. Ask follow-up questions that push me to use different reporting verbs.",
        "Then play the meeting game: say eight short direct-speech lines from a project meeting, ONE at a time (for example 'Let's postpone the release', 'I didn't touch the config', 'Sorry I forgot to call the client'), and ask me to report each one with a suitable reporting verb, not with 'said' or 'told'.",
        "Finally ask me to describe a disagreement with a client or a colleague and how it was resolved.",
      ],
      watch:
        "'suggested to do' or 'suggested me to do' instead of 'suggested doing', a missing preposition ('insisted to keep', 'apologised that', 'accused him in'), an infinitive after a preposition ('apologised for be late'), 'denied not doing', 'explained me' instead of 'explained to me', and 'told that' without a person",
      start:
        "Tell me about the last meeting you had at work. What was it about, and what did people suggest?",
    }),
    phrases: [
      { en: "She suggested postponing the release.", uk: "Вона запропонувала відкласти реліз." },
      {
        en: "He promised to look into it by Friday.",
        uk: "Він пообіцяв розібратися з цим до п'ятниці.",
      },
      {
        en: "The client insisted on seeing a demo.",
        uk: "Клієнт наполіг на тому, щоб побачити демо.",
      },
      { en: "Nobody admitted breaking the build.", uk: "Ніхто не зізнався, що зламав збірку." },
      { en: "They warned us not to rush.", uk: "Вони попередили нас, щоб ми не поспішали." },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/reported-speech-reporting-verbs",
      "Reported speech: reporting verbs",
      "граматика",
      "Моделі після дієслів передачі мови з вправами: спершу пройди цю сторінку.",
    ),
    bc(
      "grammar/c1/patterns-reporting-verbs",
      "Patterns with reporting verbs",
      "граматика C1",
      "Розширений перелік дієслів і моделей: добра перевірка після уроку.",
    ),
  ],
};

const c15 = cardsFor("b2-15");
const b2_15: Lesson = {
  id: "b2-15",
  level: "b2",
  title: "The tool with which we work",
  goal: "Можу точно описати річ, людину, місце чи ситуацію за допомогою складних підрядних речень — у розмові й у формальному тексті.",
  minutes: 30,
  grammar:
    "Підрядні означальні: прийменник у підрядному (which we work with / with which we work), whom, which про все речення, what = the thing that, where / when / why, all / most / none of which / whom",
  vocabulary: "Точний опис",
  theory: [
    h("Де стоїть прийменник"),
    p(
      "Якщо дієслово в підрядному реченні потребує прийменника (work **with**, depend **on**, talk **about**), у нього є два місця. У розмові й звичайному письмі прийменник лишається **в кінці**, а which / that / who можна взагалі пропустити. У формальному стилі прийменник переходить **на початок**, перед which або whom.",
    ),
    table(
      ["Стиль", "Річ", "Людина"],
      [
        [
          "розмовний, нейтральний",
          "the tool (**which / that**) we work **with**",
          "the client (**who / that**) I talked **to**",
        ],
        ["формальний", "the tool **with which** we work", "the client **to whom** I talked"],
      ],
    ),
    warn(
      "Після прийменника можливі тільки **which** (речі) і **whom** (люди). ~~the tool with that we work~~, ~~the client to who I talked~~. Пропустити займенник після прийменника теж не можна: ~~the tool with we work~~. І не дублюй прийменник: ~~the tool with which we work with~~.",
    ),
    p(
      "**Whom** — формальна форма для людини-додатка. Без прийменника її майже завжди замінюють на who або пропускають: the developer (**who / whom**) we hired. Після прийменника whom обов'язкове: the developer **with whom** we worked.",
    ),
    h("Which про все попереднє речення"),
    p(
      "**Which** після коми може стосуватися не одного іменника, а **всієї попередньої думки**. Українською це «що» або «і це»: The build failed again, **which means** we can't release today. — Збірка знову впала, а це означає, що сьогодні релізу не буде.",
    ),
    ex(
      [
        "He never writes tests, which annoys the whole team.",
        "Він ніколи не пише тестів, і це дратує всю команду.",
      ],
      [
        "She replied within an hour, which was a nice surprise.",
        "Вона відповіла за годину, що було приємною несподіванкою.",
      ],
      [
        "The server crashed twice, at which point we called the client.",
        "Сервер упав двічі, і тоді ми подзвонили клієнтові.",
      ],
    ),
    warn(
      "У цьому значенні не можна вжити ні what, ні that: ~~He was late, what surprised me~~, ~~He was late, that surprised me~~ → He was late, **which** surprised me. Кома перед which обов'язкова.",
    ),
    h("What = the thing(s) that"),
    p(
      "**What** уже містить у собі іменник: what = **the thing that** / **the things that**. Тому перед ним **немає іменника**, до якого воно відноситься: **What** I like about this framework is its documentation. Show me **what** you've done. That's exactly **what** we need.",
    ),
    table(
      ["Є іменник чи займенник перед пропуском?", "Що ставити", "Приклад"],
      [
        [
          "так",
          "that / which або нічого",
          "the thing **(that)** I need; everything **(that)** you said",
        ],
        ["ні", "what", "**what** I need; **what** you said"],
        ["ні, після коми, про всю думку", "which", "He agreed, **which** was a relief."],
      ],
    ),
    warn(
      "Українське «що» підштовхує до what усюди: ~~everything what you need~~, ~~all what I know~~, ~~the thing what I like~~ → everything **(that)** you need, all **(that)** I know, the thing **(that)** I like.",
    ),
    h("Where, when, why"),
    p(
      "Після іменників місця, часу й причини можна вжити **where**, **when**, **why**: the office **where** I work, the day **when** we launched, the reason **why** it failed. Це те саме, що прийменник + which: the office **in which** I work, the day **on which** we launched, the reason **for which** it failed. When і why в означальних реченнях часто пропускають: the day we launched, the reason it failed.",
    ),
    warn(
      "**Where** уже містить прийменник, тому не додавай його вдруге: ~~the office where I work in~~ → the office **where** I work або the office (**which**) I work **in**. І якщо місце — це підмет чи прямий додаток підрядного речення, потрібне which / that, а не where: the city **which** I visited (visit не потребує прийменника); the office **which** has no windows.",
    ),
    p(
      "Where вживають і з «абстрактними місцями»: a **situation where** nobody is responsible, a **case where** the cache doesn't help, a **stage where** changes are expensive.",
    ),
    h("All of which, most of whom"),
    p(
      "Щоб уточнити кількість, у підрядному після коми ставлять **кількісне слово + of which** (речі) або **of whom** (люди): all, both, most, many, some, several, half, two, neither, none.",
    ),
    ex(
      [
        "We have forty modules, most of which are covered by tests.",
        "У нас сорок модулів, більшість із яких покрито тестами.",
      ],
      [
        "She manages twelve people, two of whom work remotely.",
        "Вона керує дванадцятьма людьми, двоє з яких працюють віддалено.",
      ],
      [
        "He offered three solutions, none of which worked.",
        "Він запропонував три рішення, жодне з яких не спрацювало.",
      ],
    ),
    warn(
      "Після коми не можна просто поставити them: ~~We have forty modules, most of them are covered by tests~~ — це два окремі речення, з'єднані лише комою. Варіанти: …, most **of which** are covered; або …, **and** most of them are covered. І не ~~most of who~~, ~~most of that~~.",
    ),
    tip(
      "Форми with which, to whom, most of which роблять текст точним і формальним — вони доречні в документації, звітах, супровідних листах. У розмові на стендапі природніше звучить прийменник наприкінці: That's the library we were talking about.",
    ),
  ],
  exercises: [
    choice(
      "e1",
      "This is the library ___ we built the whole dashboard.",
      ["which", "with which", "with that"],
      1,
      "Build something with a library: прийменника в кінці немає, отже він стоїть перед which. Після прийменника that неможливе.",
    ),
    choice(
      "e2",
      "The build failed again, ___ means we can't release today.",
      ["what", "that", "which"],
      2,
      "Після коми про всю попередню думку — тільки which.",
    ),
    choice(
      "e3",
      "___ I like most about this framework is its documentation.",
      ["What", "Which", "That"],
      0,
      "Перед пропуском немає іменника: what = the thing that.",
    ),
    choice(
      "e4",
      "We interviewed ten candidates, most of ___ had no experience with React.",
      ["who", "whom", "them"],
      1,
      "Кількісне слово + of whom (про людей). Them після коми дало б два речення без сполучника.",
    ),
    choice(
      "e5",
      "That's the office ___ I worked in for three years.",
      ["where", "which", "in which"],
      1,
      "Прийменник in уже стоїть у кінці, тому потрібне which. Where і in which містять прийменник — вийшло б двічі.",
    ),
    gap(
      "e6",
      "The designer, with ___ we have worked since 2020, is moving to Canada.",
      ["whom"],
      "Після прийменника про людину — тільки whom.",
      [
        m("Після прийменника потрібна форма whom, а не who.", "who"),
        m("That не вживається ні після прийменника, ні в реченнях із комами.", "that"),
        m("Which — про речі, а дизайнер — людина: whom.", "which"),
      ],
    ),
    gap(
      "e7",
      "The demo was impressive, but it didn't show ___ the client had actually asked for.",
      ["what"],
      "Перед пропуском немає іменника → what (= the things that).",
      [
        m(
          "That і which потребують іменника перед собою (the features that…). Тут його немає → what.",
          "that",
          "which",
        ),
        m("Тут ідеться про річ, а не про людину.", "who", "whom"),
      ],
    ),
    gap(
      "e8",
      "The team released three updates last month, none of ___ fixed the login issue.",
      ["which"],
      "None of which: кількісне слово + of which (про речі).",
      [
        m("Після коми them утворює окреме речення без сполучника. Потрібне of which.", "them"),
        m("Whom — про людей, а оновлення — речі.", "whom", "who"),
        m("Після прийменника of можливе тільки which, не that і не what.", "that", "what"),
      ],
    ),
    gap(
      "e9",
      "Everything ___ you need to run the project is described in the README.",
      ["that"],
      "Після everything, all, anything, nothing — that (або нічого), але не what.",
      [
        m(
          "What уже означає the thing that, тому після everything воно зайве: everything that you need.",
          "what",
        ),
        m("Після everything, all, something природно вживати that, а не which.", "which"),
      ],
    ),
    build(
      "e10",
      "Це інструмент, з яким ми працюємо щодня.",
      "This is the tool with which we work every day",
      ["whom", "who"],
      "Формально — with which we work; розмовно — (which) we work with.",
      ["This is the tool which we work with every day", "This is the tool we work with every day"],
    ),
    translate(
      "e11",
      "Вона запізнилася, що мене здивувало.",
      [
        "She was late, which surprised me",
        "She came late, which surprised me",
        "She arrived late, which surprised me",
        "She was late, which was a surprise to me",
        "She was late, which was a surprise for me",
        "She was late, and that surprised me",
        "She was late, and it surprised me",
        "She was late and that surprised me",
        "She was late and it surprised me",
      ],
      "«Що» про всю попередню думку → кома + which.",
      [
        m(
          "What не може стосуватися попереднього речення. Потрібне which.",
          "She was late, what surprised me",
          "She came late, what surprised me",
          "She arrived late, what surprised me",
        ),
        m(
          "That не вживається після коми в такому підрядному. Або which, або and that.",
          "She was late, that surprised me",
          "She came late, that surprised me",
          "She arrived late, that surprised me",
        ),
        m(
          "Без сполучника це два окремі речення. З'єднай їх через which.",
          "She was late, it surprised me",
          "She came late, it surprised me",
        ),
      ],
    ),
    translate(
      "e12",
      "Те, що ти сказав, — правда.",
      [
        "What you said is true",
        "What you have said is true",
        "What you said was true",
        "What you said is the truth",
        "What you told me is true",
        "What you were saying is true",
        "The thing you said is true",
        "The thing that you said is true",
      ],
      "«Те, що» без іменника попереду → what: What you said is true.",
      [
        m(
          "That на початку речення означає «той факт, що…» (That you said it is true). «Те, що ти сказав» (зміст) — what you said.",
          "That you said is true",
          "That you have said is true",
        ),
        m(
          "What уже містить «те»: that what — зайве подвоєння.",
          "That what you said is true",
          "It what you said is true",
          "That, what you said, is true",
        ),
        m(
          "Після the thing — that або нічого, але не what.",
          "The thing what you said is true",
          "This what you said is true",
        ),
      ],
    ),
    dictation(
      "e13",
      "We tested five libraries, two of which were too slow, which is why we wrote our own.",
      "Two of which — про бібліотеки; друге which — про всю попередню думку.",
    ),
    write(
      "e14",
      "Опиши проєкт, інструмент або команду так точно, як у супровідному листі чи документації (8–9 речень). Використай: одне формальне підрядне з прийменником перед which або whom, одне розмовне з прийменником у кінці, which про все речення, what на початку речення, where або why, і два звороти на кшталт most of which / some of whom.",
      80,
      "The project I am working on now is an online shop for a furniture company. It consists of about thirty pages, most of which were built with Next.js. The framework with which we started was much older, which is why the first version was so slow. What I like most about the new version is the speed. The team is small: there are six of us, two of whom work remotely. The designer I work with lives in Poland, so we talk online. The office where the rest of the team sits is in the city centre. The client changes the requirements almost every week, which makes planning rather difficult. That is the main reason why we release in small steps.",
      "Перевір: після прийменника — which / whom, а не that; про всю думку — кома + which; без іменника попереду — what; після коми — of which / of whom, а не of them.",
    ),
  ],
  cards: [
    c15(
      "the-extent-to-which",
      "the extent to which",
      "те, наскільки; міра, якою",
      "It is hard to measure the extent to which users trust the app.",
      "Важко виміряти, наскільки користувачі довіряють застосунку.",
      "Формальний зворот із прийменником перед which.",
    ),
    c15(
      "with-respect-to",
      "with respect to",
      "щодо, стосовно",
      "The two tools are similar with respect to speed.",
      "Ці два інструменти схожі щодо швидкості.",
      "Формальний відповідник about / regarding.",
    ),
    c15(
      "in-which-case",
      "in which case",
      "і в такому разі",
      "The test may fail, in which case we will roll back.",
      "Тест може не пройти, і в такому разі ми відкотимося.",
      "Which тут стосується всієї попередньої думки.",
    ),
    c15(
      "at-which-point",
      "at which point",
      "і тоді, після чого",
      "The memory ran out, at which point the app crashed.",
      "Пам'ять закінчилася, і тоді застосунок упав.",
    ),
    c15(
      "the-majority-of",
      "the majority of",
      "більшість (із)",
      "We fixed the majority of the bugs before the release.",
      "Ми виправили більшість багів до релізу.",
      "Формальніше за most of.",
      "məˈdʒɒrəti",
    ),
    c15(
      "by-means-of",
      "by means of",
      "за допомогою, шляхом",
      "The data is protected by means of encryption.",
      "Дані захищено за допомогою шифрування.",
      "Формальний відповідник using / with.",
    ),
    c15(
      "whereby",
      "whereby",
      "за яким, за допомогою якого",
      "We use a process whereby every change is reviewed twice.",
      "Ми користуємося процесом, за яким кожну зміну перевіряють двічі.",
      "Формальне слово: whereby = by which.",
      "weəˈbaɪ",
    ),
    c15(
      "be-capable-of",
      "be capable of",
      "бути здатним (на щось)",
      "The server should be capable of handling 500 requests a second.",
      "Сервер має бути здатний обробляти 500 запитів на секунду.",
      "Після of — форма на -ing.",
    ),
    c15(
      "be-compatible-with",
      "be compatible with",
      "бути сумісним із",
      "The plugin must be compatible with the latest version.",
      "Плагін має бути сумісним з останньою версією.",
      undefined,
      "kəmˈpætəbl",
    ),
    c15(
      "be-tailored-to",
      "be tailored to",
      "бути пристосованим до, адаптованим під",
      "The interface can be tailored to the needs of each team.",
      "Інтерфейс можна адаптувати під потреби кожної команди.",
    ),
  ],
  reading: {
    title: "The project we inherited",
    text: "Last spring our team inherited a project which nobody had touched for three years. What surprised us most was not the age of the code but the lack of any documentation, which meant that we had to work everything out ourselves.\n\nThe application consists of about forty modules, most of which depend on a library that is no longer maintained. The developer by whom the original architecture was designed left the company long ago, and the colleague to whom we were told to write never replied. There are two databases, neither of which had been backed up for months.\n\nThe first month, during which we changed almost nothing, was spent reading the code. We found the place where passwords were checked, the reason why the reports were so slow, and several functions whose purpose is still a mystery. Olena, with whom I share the project, drew a diagram of everything we understood.\n\nIn June the server crashed twice in one day, at which point the client finally agreed to give us time for a rewrite. That was exactly what we had been asking for. We now have twelve new modules, all of which are covered by tests, and a README in which every decision is explained.",
    glossary: [
      { en: "inherit", uk: "успадкувати, отримати у спадок" },
      { en: "work out", uk: "з'ясувати, розібратися" },
      { en: "no longer maintained", uk: "більше не підтримується" },
    ],
    questions: [
      q(
        "r1",
        "What surprised the team most?",
        [
          "how old the code was",
          "that there was no documentation",
          "that the library was no longer maintained",
        ],
        1,
        "What surprised us most was not the age of the code but the lack of any documentation.",
      ),
      q(
        "r2",
        "What did the team do during the first month?",
        [
          "They rewrote twelve modules.",
          "They wrote to the original developer.",
          "They read the code and changed almost nothing.",
        ],
        2,
        "The first month, during which we changed almost nothing, was spent reading the code.",
      ),
      q(
        "r3",
        "When did the client agree to a rewrite?",
        [
          "after the server crashed twice in one day",
          "after Olena drew a diagram",
          "as soon as the team asked for it",
        ],
        0,
        "The server crashed twice in one day, at which point the client finally agreed to give us time for a rewrite.",
      ),
    ],
  },
  speaking: {
    topic: "Точно описую проєкт, інструменти й людей",
    prompt: tutorPrompt({
      level: "b2",
      topic:
        "describing a project, tools, places and colleagues precisely, as in a cover letter or technical documentation",
      focus:
        "advanced relative clauses: prepositions in relative clauses (the tool we work with / with which we work), whom after prepositions, which referring to a whole clause, what = the thing that, where / when / why clauses, quantifier + of which / of whom",
      steps: [
        "Ask me to describe my current project, the tools I work with and the people I work with. After each answer ask for one more precise detail, so that I have to add a relative clause.",
        "Then play the joining game: give me eight pairs of short sentences, ONE pair at a time (for example 'We tested five libraries. Two of them were too slow.' or 'He was late again. It annoyed everyone.'), and ask me to join each pair into one sentence with a relative clause.",
        "Finally ask me to finish these sentences about my work: 'What I like most about my job is…', 'The reason why I chose frontend is…', 'The place where I work best is…'.",
      ],
      watch:
        "'what' or 'that' instead of 'which' for a whole clause ('he was late, what surprised me'), 'everything what' and 'all what', 'that' or 'who' after a preposition ('with that', 'to who'), a doubled preposition ('the office where I work in', 'with which we work with'), and 'most of them' after a comma instead of 'most of which'",
      start:
        "Tell me about the project you're working on at the moment. What is it, and which tools do you work with?",
    }),
    phrases: [
      {
        en: "That's the library we were talking about.",
        uk: "Це та бібліотека, про яку ми говорили.",
      },
      {
        en: "What I like most about it is the speed.",
        uk: "Найбільше мені в цьому подобається швидкість.",
      },
      {
        en: "The tests failed, which means we can't deploy.",
        uk: "Тести не пройшли, а це означає, що деплоїти не можна.",
      },
      {
        en: "We have six developers, two of whom work remotely.",
        uk: "У нас шість розробників, двоє з яких працюють віддалено.",
      },
      { en: "That's the reason why I chose this stack.", uk: "Саме тому я обрав цей стек." },
    ],
  },
  listening: [
    bc(
      "grammar/b1-b2/relative-clauses-non-defining-relative-clauses",
      "Relative clauses: non-defining relative clauses",
      "граматика",
      "Підрядні з комами — основа для which про все речення і для most of which / of whom.",
    ),
    bc(
      "grammar/b1-b2/relative-clauses-defining-relative-clauses",
      "Relative clauses: defining relative clauses",
      "граматика",
      "Повтори, коли займенник можна пропустити, — це потрібно для речень із прийменником у кінці.",
    ),
  ],
};

export const b2Unit3: Lesson[] = [b2_13, b2_14, b2_15];
