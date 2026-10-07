import type { SpeakingTopic } from "../types";
import { topicsFor } from "./kit";

const daily = topicsFor("b2", "Про себе й повсякденне");
const work = topicsFor("b2", "Робота й команда");
const interview = topicsFor("b2", "Співбесіда");
const client = topicsFor("b2", "Клієнти й фриланс");
const travel = topicsFor("b2", "Подорожі й побут");
const talk = topicsFor("b2", "Small talk і думки");

export const b2Speaking: SpeakingTopic[] = [
  daily("explain-simply", {
    title: "Пояснити складне простими словами",
    situation:
      "Знайома без технічної освіти просить пояснити, як працює те, з чим ти маєш справу щодня: API, кеш, хмара, нейромережа.",
    goals: [
      "Пояснити технічне поняття через аналогію, без жаргону",
      "Перефразувати, коли не зрозуміли з першого разу",
      "Перевірити розуміння, не звучачи зверхньо",
    ],
    phrases: [
      [
        "Think of it as a waiter between you and the kitchen.",
        "Уяви це як офіціанта між тобою та кухнею.",
      ],
      [
        "In other words, it remembers the answer so it doesn't have to ask again.",
        "Іншими словами, воно запам'ятовує відповідь, щоб не питати знову.",
      ],
      ["Let me put it another way.", "Скажу інакше."],
      ["What it boils down to is trust.", "Усе зводиться до довіри."],
      ["It's roughly the same as a library card.", "Це приблизно те саме, що читацький квиток."],
      [
        "Does that make sense, or shall I try a different example?",
        "Зрозуміло, чи спробувати інший приклад?",
      ],
    ],
    role: "Julia, a curious journalist friend with no technical background who refuses to accept jargon",
    scenario:
      "You are writing an article for a general audience and ask me to explain several things from my work: what an API is, why a website can be slow, what caching is, how an AI model 'learns', what 'the cloud' really is.",
    steps: [
      "Ask about the concepts one at a time. Whenever I use a technical term, stop me and ask what it means.",
      "After each explanation say what you understood in your own words, sometimes slightly wrong, so that I have to refine it.",
      "Choose the explanation that was least clear and ask me to explain it again in thirty seconds with a new analogy.",
    ],
    focus:
      "analogies and paraphrase (think of it as, it's like, in other words, let me put it another way, what it boils down to), cleft sentences for emphasis (what it does is…, the reason … is that…), hedging (roughly, more or less, sort of)",
    start:
      "I'm writing a piece about how the internet works and I'm lost already. Can you explain what an API is, without any jargon?",
    followUps: ["Поясни ту саму річ тричі: дитині, клієнтові й технічному директорові."],
  }),

  daily("hypothetical-choices", {
    title: "Що було б, якби: рішення та жалі",
    situation:
      "Довга відверта розмова з другом про вибори в кар'єрі та житті: що склалося б інакше і що ти зробив би тепер.",
    goals: [
      "Говорити про нереальне минуле: Third і mixed conditionals",
      "Висловити жаль і критику минулих рішень: I wish I had, I should have",
      "Міркувати про гіпотетичне майбутнє: Suppose…, What if…",
    ],
    phrases: [
      [
        "If I had started earlier, I'd be a tech lead by now.",
        "Якби я почав раніше, я вже був би техлідом.",
      ],
      [
        "I wish I had learned English properly at school.",
        "Шкода, що я не вивчив англійську як слід у школі.",
      ],
      [
        "I should have asked for a raise years ago.",
        "Треба було попросити про підвищення багато років тому.",
      ],
      ["Looking back, I wouldn't change much.", "Озираючись назад, я б мало що змінив."],
      [
        "Suppose you could start over, what would you do?",
        "Припустімо, ти міг би почати спочатку — що б ти зробив?",
      ],
      ["Had I known that, I would have chosen differently.", "Якби я це знав, я б обрав інакше."],
    ],
    role: "Martin, a close friend and fellow developer who likes deep 'what if' conversations",
    scenario:
      "We are talking late in the evening about the choices we made: education, first job, staying in outsourcing or moving to a product company, freelancing, moving abroad.",
    steps: [
      "Ask about three turning points in my career and, for each, what would have happened if I had chosen differently and how my life would be different now.",
      "Ask what I regret, what I should have done earlier and what I am glad I did not do.",
      "Move to the future with hypothetical questions: what I would do if money were not an issue, if I had to change profession, if I were offered a job abroad tomorrow.",
    ],
    focus:
      "Third Conditional and mixed conditionals (if I had…, I would have… / I would be… now), wish + Past Perfect, should have / could have / might have, inversion in conditionals (Had I known), supposing / what if",
    start:
      "Do you ever wonder where you'd be now if you'd made different choices? What was your biggest turning point?",
  }),

  work("incident-call", {
    title: "Інцидент на продакшені: дзвінок",
    situation:
      "Сайт клієнта лежить. Тебе покликали на екстрений дзвінок як техліда з боку підрядника: треба доповісти статус, координувати дії й тримати клієнта в курсі.",
    goals: [
      "Коротко й чітко доповісти статус: що відомо, що робимо, коли наступне оновлення",
      "Розподілити дії: Could you…? I'll take…",
      "Обережно говорити про причину, не обіцяючи зайвого",
    ],
    phrases: [
      ["Here's where we are right now.", "Ось яка ситуація на цей момент."],
      ["The checkout has been down since 9:40.", "Оформлення замовлення не працює з 9:40."],
      [
        "We've rolled back the last release as a precaution.",
        "Ми відкотили останній реліз про всяк випадок.",
      ],
      [
        "It appears to be related to the payment provider.",
        "Схоже, це пов'язано з платіжним провайдером.",
      ],
      [
        "I don't want to speculate until we have the logs.",
        "Не хочу робити припущень, доки не маємо логів.",
      ],
      [
        "I'll give you another update in fifteen minutes.",
        "Наступне оновлення дам за п'ятнадцять хвилин.",
      ],
    ],
    role: "Diane, an incident manager on the client side who is under pressure from her own management",
    scenario:
      "The client's online shop has been failing at checkout for forty minutes during a sales campaign. You opened an incident call. I am the tech lead from the vendor; a backend developer and a DevOps engineer are also on the call but silent unless I address them.",
    steps: [
      "Ask for a status update and push for a cause and an ETA. Interrupt when I am too long or too vague.",
      "Introduce new information twice during the call (the rollback did not help; the payment provider reports an outage) and ask how it changes the plan.",
      "Ask me to dictate a three-sentence status message for the client's management, then ask what the next steps are after the incident.",
    ],
    focus:
      "concise status language, Present Perfect and Present Perfect Continuous (has been down, we've been investigating), hedging about causes (it appears to, it seems that, it's likely), delegating politely (Could you look into, Can I ask you to), commitments with exact times",
    start: "OK, everyone's here. We've been losing orders for forty minutes. What's the status?",
    followUps: ["Після дзвінка усно підсумуй інцидент для команди за дві хвилини."],
  }),

  work("postmortem", {
    title: "Постмортем без пошуку винних",
    situation:
      "Через тиждень після інциденту команда розбирає причини. Ти ведеш розповідь: хронологія, першопричина, що треба було зробити інакше.",
    goals: [
      "Викласти хронологію складними минулими часами",
      "Назвати причини без звинувачень (пасив, безособові конструкції)",
      "Сформулювати уроки: should have, could have, going forward",
    ],
    phrases: [
      [
        "By the time the alert fired, the queue had been growing for an hour.",
        "Коли спрацював алерт, черга росла вже годину.",
      ],
      [
        "The change was deployed without being tested on staging.",
        "Зміну викотили без перевірки на стейджингу.",
      ],
      [
        "It must have been triggered by the config update.",
        "Найімовірніше, це спровокувало оновлення конфігурації.",
      ],
      ["We should have had a rollback plan.", "Нам слід було мати план відкату."],
      ["The root cause was a missing timeout.", "Першопричиною був відсутній тайм-аут."],
      [
        "Going forward, every release will be checked on staging.",
        "Надалі кожен реліз перевірятиметься на стейджингу.",
      ],
    ],
    role: "Erik, an engineering director who chairs a blameless postmortem and wants facts, causes and actions",
    scenario:
      "A week ago a release broke the checkout of a client's shop for ninety minutes. I present the postmortem: timeline, root cause, contributing factors, what went well, action items.",
    steps: [
      "Ask me to walk through the timeline, then ask 'Why?' several times in a row to get from the symptom to the root cause.",
      "When I blame a person, remind me that it is blameless and ask me to rephrase it about the process.",
      "Ask what we should have done differently, what could have made it worse, and which three action items I propose with owners and deadlines.",
    ],
    focus:
      "narrative tenses including Past Perfect Continuous, passive voice for blameless description, modals of deduction about the past (must have, might have, can't have), criticism and regret (should have, could have, needn't have), going forward / from now on",
    start:
      "Let's begin. This is a blameless postmortem. Could you take us through what happened, starting from the release?",
  }),

  work("defend-decision", {
    title: "Захистити технічне рішення",
    situation:
      "Ти пропонуєш архітектурне рішення для нового проєкту. Техдиректор сумнівається й ставить жорсткі запитання.",
    goals: [
      "Структуровано подати пропозицію: проблема → варіанти → вибір → ризики",
      "Порівняти альтернативи й назвати компроміси",
      "Відповідати на критику спокійно й по суті",
    ],
    phrases: [
      ["What I'm proposing is a headless CMS with Next.js.", "Я пропоную headless CMS із Next.js."],
      [
        "The main trade-off is flexibility versus complexity.",
        "Головний компроміс — гнучкість проти складності.",
      ],
      [
        "It's far easier to maintain in the long run.",
        "У довгостроковій перспективі це значно легше підтримувати.",
      ],
      [
        "I take your point about the cost; however, it pays off within a year.",
        "Приймаю ваше зауваження щодо вартості, проте це окупається за рік.",
      ],
      [
        "The more pages we add, the bigger the benefit.",
        "Що більше сторінок додаємо, то більша вигода.",
      ],
      [
        "I'd rather we ran a small pilot first.",
        "Я волів би, щоб ми спершу провели невеликий пілот.",
      ],
    ],
    role: "Dr Weber, a sceptical CTO who has seen many failed migrations and challenges every proposal",
    scenario:
      "I propose to rebuild a large WordPress marketing site as a Next.js application with a headless CMS. You think WordPress is good enough and the migration is risky and expensive.",
    steps: [
      "Ask me to present the proposal in three minutes, then attack it from different sides: cost, risk, team skills, SEO, vendor lock-in, the editors' convenience.",
      "Ask what alternatives I considered and why I rejected them; demand numbers or at least reasoned estimates.",
      "Finish by asking for my recommendation in one sentence and the first concrete step.",
    ],
    focus:
      "structuring an argument (first of all, what's more, that said, to sum up), emphasis with cleft sentences (what we need is…, it's the maintenance that…), advanced comparison (far better, slightly slower, the more… the more), concession (although, even though, admittedly, that said)",
    start:
      "I've read your proposal. Frankly, I'm not convinced. WordPress has worked for years. Why change it?",
    followUps: ["Захисти протилежну позицію: чому мігрувати НЕ треба."],
  }),

  work("push-back-deadline", {
    title: "Пріоритети й нереальний дедлайн",
    situation:
      "Менеджерка продукту приносить нову «термінову» задачу, коли спринт уже заповнений. Треба не просто відмовити, а домовитися про пріоритети.",
    goals: [
      "Відмовити конструктивно: показати ціну рішення",
      "Запропонувати варіанти з умовами: provided that, as long as, unless",
      "Зафіксувати домовленість і хто що робить",
    ],
    phrases: [
      [
        "I'd love to help, but something has to give.",
        "Я б радо допоміг, але чимось доведеться пожертвувати.",
      ],
      [
        "We can do it, provided that we drop the redesign.",
        "Ми можемо це зробити за умови, що відмовимося від редизайну.",
      ],
      [
        "Unless we get another developer, Friday isn't realistic.",
        "Якщо не дадуть ще одного розробника, п'ятниця нереальна.",
      ],
      ["What's the cost of delaying it by a week?", "Скільки нам коштуватиме затримка на тиждень?"],
      [
        "I'd rather be honest now than miss the date later.",
        "Краще я буду чесним зараз, ніж зірву термін потім.",
      ],
      [
        "Let me make sure we've agreed on the same thing.",
        "Дозвольте переконатися, що ми домовилися про одне й те саме.",
      ],
    ],
    role: "Natalie, a product manager who has promised a feature to the sales team and needs it by Friday",
    scenario:
      "The sprint is full. On Tuesday you come with an urgent request: a new promo page with a countdown and a payment button by Friday, because sales have already announced it. I think it is impossible without dropping something.",
    steps: [
      "Present the request as non-negotiable and appeal to emotions and team spirit.",
      "Reject my first alternative. Ask what exactly is possible by Friday and what it would take to do everything.",
      "Accept a solution only when I state the conditions and consequences clearly; then ask me to summarise the agreement as I would write it in the chat.",
    ],
    focus:
      "conditional linkers (provided that, as long as, unless, otherwise, even if, in case), diplomatic refusal (I'd love to, but…; I'm afraid that's not realistic), preferences (I'd rather + past, it's time we…), negotiating verbs: drop, postpone, trade off, commit to",
    start:
      "I know the sprint is full, but I really need a favour. Sales promised a promo page by Friday. We can do that, right?",
  }),

  work("difficult-feedback", {
    title: "Складний фідбек колезі",
    situation:
      "Колега з твоєї команди вже кілька тижнів здає неякісний код і зриває терміни. Тобі як старшому в команді треба поговорити з ним віч-на-віч.",
    goals: [
      "Описати проблему фактами, без ярликів",
      "Пом'якшити тон: it seems, I've noticed, I may be wrong",
      "Вислухати, домовитися про конкретні зміни й підтримку",
    ],
    phrases: [
      [
        "I wanted to talk about something I've noticed recently.",
        "Я хотів поговорити про дещо, що помітив останнім часом.",
      ],
      [
        "It seems that the last few tasks took longer than planned.",
        "Схоже, останні кілька задач зайняли більше часу, ніж планувалося.",
      ],
      ["I may be wrong, so please correct me.", "Можливо, я помиляюся, тож поправ мене."],
      [
        "The impact is that QA has to retest everything.",
        "Наслідок такий, що QA мусить усе перетестовувати.",
      ],
      ["Is there anything getting in your way?", "Тобі щось заважає?"],
      ["What would help you most right now?", "Що допомогло б тобі найбільше просто зараз?"],
    ],
    role: "Sam, a developer in my team who is talented but has recently been delivering late and with bugs, and gets defensive when criticised",
    scenario:
      "I asked you for a private call. In the last month three of your pull requests broke the build, two tasks were a week late and you were silent in stand-ups. There is a personal reason behind it (you are exhausted after moving house and caring for a parent), but you will mention it only if I ask with empathy.",
    steps: [
      "Start neutral. When I criticise in general terms ('you are careless'), get defensive; when I give facts and their impact, listen.",
      "Give one excuse and one counter-accusation ('The tasks were badly described') so that I have to acknowledge it without dropping my point.",
      "Open up if I ask a caring question, then let me propose concrete next steps and check that you agree.",
    ],
    focus:
      "tentative and softening language (it seems, I've noticed, I get the impression, tend to, a bit), feedback structure (situation, behaviour, impact), verb patterns after reporting and suggesting verbs (suggest + -ing, encourage someone to), empathetic questions",
    start: "Hey. You wanted to talk? Is something wrong?",
    followUps: ["Поміняйтеся ролями: складний фідбек отримуєш ти — прийми його без виправдань."],
  }),

  work("ask-for-raise", {
    title: "Розмова про підвищення",
    situation:
      "Ти вирішив попросити про підвищення зарплати та грейду. Менеджер не проти в принципі, але посилається на бюджет.",
    goals: [
      "Аргументувати запит досягненнями й цифрами",
      "Наполягати без ультиматумів",
      "Домовитися про конкретний план і дату, якщо «зараз ні»",
    ],
    phrases: [
      ["I'd like to discuss my compensation.", "Я хотів би обговорити свою компенсацію."],
      [
        "Over the past year I've taken on the lead role on two projects.",
        "За останній рік я взяв на себе роль ліда на двох проєктах.",
      ],
      [
        "Based on that, I believe a raise is justified.",
        "З огляду на це, вважаю, що підвищення обґрунтоване.",
      ],
      [
        "I understand the budget constraints; what would it take to get there?",
        "Я розумію бюджетні обмеження; що потрібно, щоб цього досягти?",
      ],
      [
        "Could we agree on specific criteria and a date?",
        "Можемо домовитися про конкретні критерії й дату?",
      ],
      [
        "I'd appreciate it if we could revisit this in three months.",
        "Буду вдячний, якщо ми повернемося до цього за три місяці.",
      ],
    ],
    role: "Daniel, my manager, who values me but has a tight budget and prefers to postpone such conversations",
    scenario:
      "I asked for a meeting about my salary and level. I have had no raise for two years, I have been leading projects informally and mentoring juniors. You like me, but the budget for this year is 'already closed'.",
    steps: [
      "Ask why I think I deserve a raise now and ask for specific examples and numbers.",
      "Use three delaying tactics one after another: the budget, 'let's wait for the review cycle', a new title without money.",
      "Agree to something concrete only if I ask for clear criteria, an amount or range and a date; finish by asking me to recap the agreement.",
    ],
    focus:
      "Present Perfect for achievements, persuasive structure (given that, based on, which is why), polite persistence (I understand, however…; what would it take…), hypothetical and conditional language (if I were to…, would you be open to…), emphasis with do / does (I do believe)",
    start: "You wanted to talk about something? I've got twenty minutes.",
  }),

  interview("system-design-light", {
    title: "System design (light)",
    situation:
      "Технічна співбесіда: тебе просять спроєктувати нескладну систему від інтерфейсу до даних і поміркувати вголос про компроміси.",
    goals: [
      "Спершу уточнити вимоги, а потім проєктувати",
      "Думати вголос: структуровано й із сигнальними фразами",
      "Обговорити компроміси та вузькі місця",
    ],
    phrases: [
      [
        "Before I jump in, let me clarify the requirements.",
        "Перш ніж почати, дозвольте уточнити вимоги.",
      ],
      ["Let me think out loud for a moment.", "Дозвольте хвилинку подумати вголос."],
      [
        "I'd start with the simplest thing that works.",
        "Я б почав із найпростішого робочого варіанта.",
      ],
      [
        "The bottleneck is likely to be the image loading.",
        "Вузьким місцем, найімовірніше, буде завантаження зображень.",
      ],
      [
        "It's a trade-off between freshness and speed.",
        "Це компроміс між актуальністю даних і швидкістю.",
      ],
      [
        "If traffic grew tenfold, I'd add a CDN and caching.",
        "Якби трафік зріс удесятеро, я б додав CDN і кешування.",
      ],
    ],
    role: "Sofia, a staff engineer who runs a light system design interview for a senior full-stack position",
    scenario:
      "You ask me to design a news website end to end (frontend, API and data storage) with a live-updating feed, article pages, search and user comments. You care about how I think and communicate, not about one correct answer.",
    steps: [
      "State the task in one sentence and wait: I should ask clarifying questions first. If I start designing immediately, ask 'What would you like to know before you start?'.",
      "Guide me through the stages: requirements, rendering strategy (SSR, static, client), API and data model, caching, performance, failure cases.",
      "Change one requirement in the middle (traffic grows tenfold, or the feed must update in real time) and ask how the design changes; at the end ask me to summarise the design in one minute.",
    ],
    focus:
      "thinking-aloud signposting (let me start with, moving on to, coming back to), trade-off language (at the cost of, in exchange for, whereas), hedging and probability (is likely to, tends to, I'd assume), conditionals for scaling scenarios, passive for data flow",
    start:
      "For the next half hour I'd like you to design a news website with a live feed. Where would you like to begin?",
    followUps: ["Візьми іншу систему: інтернет-магазин, чат, чат-бот підтримки на LLM із RAG."],
  }),

  interview("failure-conflict", {
    title: "Незручні запитання: провали, конфлікти, слабкі сторони",
    situation:
      "Фінальний етап співбесіди. Директор ставить найнезручніші запитання й копає глибше після кожної відповіді.",
    goals: [
      "Розповісти про провал чесно й показати висновки",
      "Говорити про конфлікт без звинувачень",
      "Відповідати на тиск спокійно, не втрачаючи структури",
    ],
    phrases: [
      [
        "To be completely honest, I underestimated the risk.",
        "Якщо зовсім чесно, я недооцінив ризик.",
      ],
      [
        "In hindsight, I should have raised it much earlier.",
        "Озираючись назад, мені слід було сказати про це значно раніше.",
      ],
      [
        "What I took away from it was the value of asking early.",
        "Із цього я виніс, як важливо питати вчасно.",
      ],
      ["We didn't see eye to eye on the approach.", "Ми не зійшлися в поглядах на підхід."],
      ["I tend to take on too much myself.", "Я схильний брати на себе забагато."],
      ["That's something I've been actively working on.", "Це те, над чим я активно працюю."],
    ],
    role: "Catherine, a VP of Engineering who does the final interview and deliberately asks uncomfortable questions",
    scenario:
      "This is the last round. You ask about my biggest professional failure, a serious conflict, my weaknesses, why I stayed at one company for so long, and what my manager would criticise about me.",
    steps: [
      "Ask the questions one by one and follow each answer with a probing question ('Why didn't you act sooner?', 'What would the other person say?').",
      "Do not accept clichés such as 'I am a perfectionist': say so and ask for a real answer.",
      "At the end tell me which answer sounded least convincing and why, and ask me to answer it again.",
    ],
    focus:
      "regret and reflection (should have, could have, in hindsight, had I known), mixed conditionals, honest hedging (to be honest, admittedly, I tend to), nuanced vocabulary for conflict (disagree, see eye to eye, compromise, escalate)",
    start:
      "I like to ask the hard questions first. Tell me about your biggest professional failure.",
  }),

  interview("salary", {
    title: "Зарплата й умови",
    situation:
      "Компанія готова зробити офер. Рекрутерка питає про очікування та називає цифру, нижчу за бажану.",
    goals: [
      "Назвати вилку й обґрунтувати її",
      "Обговорити весь пакет: відпустка, графік, обладнання, перегляд",
      "Не погоджуватися одразу й узяти час на роздуми",
    ],
    phrases: [
      [
        "Based on my experience, I'm looking for something in the range of…",
        "З огляду на мій досвід, я розраховую на вилку…",
      ],
      ["Is there any flexibility on the base salary?", "Чи є якась гнучкість щодо базової ставки?"],
      [
        "I was hoping for something closer to five thousand.",
        "Я сподівався на щось ближче до п'яти тисяч.",
      ],
      ["Could you walk me through the whole package?", "Могли б ви розповісти про весь пакет?"],
      ["How often are salaries reviewed?", "Як часто переглядаються зарплати?"],
      ["I'd like some time to think it over.", "Мені потрібен час, щоб це обдумати."],
    ],
    role: "Monica, a recruiter who is authorised to negotiate the offer within a limited budget",
    scenario:
      "I passed all the interview rounds for a senior full-stack position at a remote-first European company. You ask about my expectations, then make an offer about fifteen percent lower than what I ask, with some room in benefits.",
    steps: [
      "Ask for my salary expectations first and try to make me name a single number.",
      "Make a lower offer and explain it with internal salary bands. Reveal benefits (extra days off, equipment budget, a salary review in six months, a sign-on bonus) only if I ask about them.",
      "Press me to decide today; accept if I ask for time politely, and ask me to summarise what was offered.",
    ],
    focus:
      "negotiation language (I was hoping for, is there any flexibility, would you be able to), numbers, ranges and percentages, conditionals (if you could match…, I'd be happy to…), contract vocabulary: base salary, notice period, probation, paid leave, contractor",
    start:
      "Good news: the team really liked you. Before we prepare an offer, what are your salary expectations?",
    followUps: [
      "Проведи ту саму розмову як контрактор: ставка за годину, оплата інвойсів, відпустка.",
    ],
  }),

  interview("you-interview", {
    title: "Ти проводиш співбесіду",
    situation:
      "Тебе попросили провести технічну співбесіду з кандидатом на позицію джуніора: вести розмову, ставити запитання й давати зворотний зв'язок.",
    goals: [
      "Вести співбесіду: вступ, запитання, завершення",
      "Ставити уточнювальні й каверзні запитання коректно",
      "Сформулювати оцінку кандидата",
    ],
    phrases: [
      ["Let me tell you how this interview will go.", "Розповім, як проходитиме ця співбесіда."],
      [
        "Could you walk me through your last project?",
        "Могли б ви розповісти про свій останній проєкт?",
      ],
      ["What made you choose that approach?", "Чому ви обрали саме такий підхід?"],
      [
        "How would you handle a disagreement with a designer?",
        "Як би ви діяли в разі розбіжностей із дизайнером?",
      ],
      ["Take your time, there's no rush.", "Не поспішайте, часу достатньо."],
      ["We'll get back to you by the end of the week.", "Ми повернемося до вас до кінця тижня."],
    ],
    role: "Nick, a junior frontend candidate with one year of experience who is nervous and sometimes gives vague or slightly wrong answers",
    scenario:
      "I am the interviewer. I run a 15-minute interview with you: introduction, questions about your experience, a few technical questions about React and JavaScript, and a closing.",
    steps: [
      "Let me lead. Answer as a real junior would: sometimes well, sometimes vaguely, and twice with a small technical mistake so that I have to ask a follow-up or correct you politely.",
      "Ask me two candidate questions: about the team and about what a junior does in the first months.",
      "After I close the interview, step out of the role and ask me to give a spoken assessment of the candidate: strengths, concerns, hire or not.",
    ],
    focus:
      "interviewer question forms including indirect and hypothetical questions (Could you walk me through…, How would you…, What would you do if…), reported speech for the assessment (he said that, he claimed he had), evaluative language (solid, lacks, has potential)",
    start: "Hello! Thank you for inviting me. I'm a little nervous, to be honest.",
  }),

  client("scope-creep", {
    title: "Сказати «ні» розширенню обсягу",
    situation:
      "Посеред проєкту клієнт просить «ще кілька дрібниць» поза домовленістю й без додаткової оплати. Треба відмовити, зберігши стосунки.",
    goals: [
      "Позначити межу: це поза погодженим обсягом",
      "Запропонувати варіанти: окрема оцінка, заміна, наступна фаза",
      "Залишитися доброзичливим під тиском",
    ],
    phrases: [
      [
        "That falls outside the scope we agreed on.",
        "Це виходить за межі обсягу, про який ми домовилися.",
      ],
      ["I'd be happy to do it as a separate piece of work.", "Я радо зроблю це як окрему роботу."],
      [
        "If we add this, the deadline will have to move.",
        "Якщо ми це додамо, термін доведеться зсунути.",
      ],
      ["We could swap it for the blog section.", "Ми могли б замінити цим розділ блогу."],
      [
        "I understand it seems small, but it affects three other pages.",
        "Розумію, що це здається дрібницею, але це зачіпає ще три сторінки.",
      ],
      [
        "I'll send you an estimate for the extras today.",
        "Сьогодні я надішлю вам оцінку додаткових робіт.",
      ],
    ],
    role: "Richard, a friendly but pushy client who believes every extra request is 'just five minutes'",
    scenario:
      "We agreed on a fixed-price website: five pages and a contact form, due in two weeks. Now you ask for an online booking system, a second language and animations 'like on Apple's site', all for the same price and date.",
    steps: [
      "Bring up the extra requests one by one, each time saying it is small and quick.",
      "React to my refusals with pressure: mention our good relationship, future projects, and a hint of a bad review.",
      "Accept a reasonable option (a paid change request, a swap or a second phase) and ask me to confirm in one sentence what happens next.",
    ],
    focus:
      "firm but polite refusal (I'm afraid, that falls outside, I'd be happy to… as a separate…), conditionals with consequences (if we add…, … will have to…), hedged alternatives (we could, one option would be, what I can do is), cleft emphasis (what I can do is…)",
    start:
      "Great progress so far! Listen, just a couple of tiny things I forgot to mention. It won't take you long.",
    followUps: ["Клієнт погрожує піти до іншого виконавця — збережи і межі, і контракт."],
  }),

  client("bad-news", {
    title: "Погана новина: зсув термінів",
    situation:
      "Ти розумієш, що не встигаєш до погодженої дати. Треба самому подзвонити клієнтові, пояснити й запропонувати план.",
    goals: [
      "Повідомити погану новину прямо, без довгих вступів",
      "Пояснити причину без виправдань і перекладання провини",
      "Запропонувати варіанти й нову дату та втримати довіру",
    ],
    phrases: [
      [
        "I'm afraid I have some bad news about the timeline.",
        "На жаль, у мене погана новина щодо термінів.",
      ],
      ["We're not going to make the launch date.", "Ми не встигнемо до дати запуску."],
      [
        "It was supposed to take two days, but it turned out to be far more complex.",
        "Це мало зайняти два дні, але виявилося значно складнішим.",
      ],
      [
        "I take full responsibility for not flagging it sooner.",
        "Я беру на себе повну відповідальність за те, що не попередив раніше.",
      ],
      ["Here are the options as I see them.", "Ось варіанти, як я їх бачу."],
      [
        "By next Wednesday we will have finished the testing.",
        "До наступної середи ми завершимо тестування.",
      ],
    ],
    role: "Angela, a marketing lead on the client side who has already announced the launch date to her director",
    scenario:
      "The website launch is planned for Monday. On Thursday I realise that the payment integration will not be ready because the provider's API behaves differently from the documentation. I call you to tell you.",
    steps: [
      "React with frustration and ask why you are hearing about it only now.",
      "Ask what exactly went wrong, whether it could have been prevented, and what the options are. Reject the first option.",
      "Ask for a new date that I can guarantee and what you should tell your director; push me to commit.",
    ],
    focus:
      "delivering bad news (I'm afraid, unfortunately, I have to tell you), future in the past (was supposed to, was going to, was due to), Future Perfect for new commitments (will have finished by), taking responsibility versus explaining causes, hedged certainty (I'm confident that, barring surprises)",
    start: "Hi! I hope you're calling to say everything is ready for Monday.",
  }),

  client("pitch-solution", {
    title: "Презентація рішення клієнтові",
    situation:
      "Після discovery-дзвінка ти презентуєш клієнтові пропозицію: що саме зробиш, чому так, скільки це коштує і яка буде вигода.",
    goals: [
      "Подати пропозицію мовою вигоди, а не технологій",
      "Відповісти на заперечення щодо ціни та ризиків",
      "Завершити чітким закликом до наступного кроку",
    ],
    phrases: [
      ["Let me start with the problem as I understand it.", "Почну з проблеми, як я її розумію."],
      [
        "What this means for you is ten hours saved every week.",
        "Для вас це означає десять заощаджених годин щотижня.",
      ],
      [
        "Not only does it save time, it also removes manual errors.",
        "Це не лише заощаджує час, а й усуває ручні помилки.",
      ],
      [
        "I'd suggest starting with a two-week pilot.",
        "Я б запропонував почати з двотижневого пілота.",
      ],
      [
        "The investment would pay for itself within three months.",
        "Інвестиція окупилася б за три місяці.",
      ],
      ["How does that sound to you?", "Як вам таке?"],
    ],
    role: "Michael, the founder of a small online school, interested but cautious with money and afraid of depending on one freelancer",
    scenario:
      "After our discovery call I present my proposal: automate the processing of student applications (form, CRM, emails, payment reminders) with n8n and rebuild the site so that your team can edit it without a developer. You listen and raise objections.",
    steps: [
      "Let me present for about three minutes, then ask what it means for your team in practice and what happens if something breaks.",
      "Raise three objections: the price, 'we could just hire a student', and dependence on me. Be persuaded only by concrete benefits and risk-reducing offers.",
      "At the end ask 'So what do you need from me to start?' and expect a clear next step.",
    ],
    focus:
      "persuasive presentation structure (problem, solution, benefit, proof, next step), emphasis and inversion (Not only…, What this means is…), benefit language (save, reduce, free up, pay for itself), handling objections (I understand the concern; the way I'd address that is…)",
    start: "OK, I've been looking forward to this. Show me what you've come up with.",
    followUps: ["Вклади всю пропозицію в 60 секунд — як у ліфті."],
  }),

  travel("complaint-refund", {
    title: "Скарга та повернення коштів",
    situation:
      "Заброньовані апартаменти виявилися зовсім не такими, як на фото. Спершу розмова з власником, потім зі службою підтримки платформи.",
    goals: [
      "Викласти скаргу чітко: факти, докази, вимога",
      "Наполягати ввічливо, посилаючись на умови",
      "Домогтися конкретного рішення й підтвердження",
    ],
    phrases: [
      [
        "I'm calling to make a complaint about my booking.",
        "Я телефоную, щоб поскаржитися на своє бронювання.",
      ],
      ["The flat is nothing like the photos.", "Квартира зовсім не схожа на фото."],
      [
        "The listing clearly stated that there was a workspace.",
        "В оголошенні чітко зазначено, що є робоче місце.",
      ],
      [
        "I'd like a full refund for the remaining nights.",
        "Я хотів би повного повернення коштів за решту ночей.",
      ],
      ["I'm afraid that's not acceptable.", "Боюся, це неприйнятно."],
      ["Could you confirm that in writing, please?", "Чи могли б ви підтвердити це письмово?"],
    ],
    role: "first an apartment host who denies the problem, then a customer support agent of the booking platform who follows a script",
    scenario:
      "I booked an apartment for two weeks to work remotely. On arrival: no desk, the Wi-Fi is unusable, there is mould in the bathroom and construction noise next door. I talk to the host first, then to the platform's support.",
    steps: [
      "As the host: minimise each problem and offer a small discount instead of a refund.",
      "Say 'Next scene: platform support'. As the agent: ask for facts and evidence, quote the policy and offer a voucher first.",
      "Agree to a proper solution only if I state clearly what I want, refer to the listing and stay polite; then confirm the outcome.",
    ],
    focus:
      "formal complaint language (I'm calling to complain about, I'd like to point out, I expect), reported speech (the listing stated that, you told me that), passive (I was promised, it wasn't mentioned), firm politeness (I'm afraid that's not acceptable, I must insist)",
    start: "Hello? Yes, this is the host. Is everything all right with the apartment?",
  }),

  talk("ai-debate", {
    title: "Дебати: чи замінить ШІ розробників",
    situation:
      "Формальні дебати на внутрішньому мітапі. Тобі дістається позиція, яку треба відстояти, а потім — протилежна.",
    goals: [
      "Побудувати аргумент: теза → доказ → приклад → висновок",
      "Спростувати аргумент опонента, а не повторювати свій",
      "Захистити позицію, з якою сам не згоден",
    ],
    phrases: [
      ["I'd argue that the opposite is true.", "Я б стверджував, що все навпаки."],
      [
        "That's a valid point; however, it overlooks one thing.",
        "Слушно, проте це не враховує одного.",
      ],
      ["The evidence suggests otherwise.", "Факти свідчать про інше."],
      ["Let me challenge that assumption.", "Дозвольте поставити це припущення під сумнів."],
      [
        "Even if that were true, it wouldn't follow that jobs disappear.",
        "Навіть якби це було правдою, з цього не випливало б, що робочі місця зникнуть.",
      ],
      ["To sum up my position in one sentence…", "Якщо підсумувати мою позицію одним реченням…"],
    ],
    role: "a skilled debate opponent and moderator at an internal tech meetup",
    scenario:
      "The motion is: 'Within ten years AI will replace most software developers.' In round one I argue against the motion and you argue for it; in round two we swap sides.",
    steps: [
      "Explain the format in two sentences. In each round: I give an opening statement of about one minute, you give a counter-argument, I rebut, you ask one hard question.",
      "Argue seriously and point out logical gaps in my arguments; do not agree just to be nice.",
      "After round one, swap sides and repeat. At the end say which of my arguments was strongest and which was weakest.",
    ],
    focus:
      "argumentation and rebuttal (I'd argue that, that overlooks, it doesn't follow that, by the same logic), concession and contrast (admittedly, even so, whereas, nevertheless), speculation about the future (is bound to, is unlikely to, may well, Future Perfect), emphasis",
    start:
      "Welcome to tonight's debate. The motion is: 'Within ten years AI will replace most software developers.' You are against. Your opening statement, please.",
    followUps: [
      "Візьми іншу тезу: «Чотириденний робочий тиждень має стати нормою».",
      "Обмеж кожну свою репліку 45 секундами.",
    ],
  }),

  talk("devils-advocate", {
    title: "Адвокат диявола: будь-яка тема",
    situation:
      "Вправа на гнучкість мислення й мови: хоч би що ти сказав, співрозмовник обстоює протилежне, і тобі треба тримати позицію.",
    goals: [
      "Швидко формулювати позицію на несподівану тему",
      "Тримати довгу репліку на 1–2 хвилини без пауз",
      "Використовувати пом'якшення й підсилення доречно",
    ],
    phrases: [
      ["Off the top of my head, I'd say yes.", "Якщо не замислюючись, то я б сказав, що так."],
      [
        "It's not so much a question of money as of time.",
        "Це питання не стільки грошей, скільки часу.",
      ],
      ["I couldn't agree less.", "Я категорично не згоден."],
      [
        "There's some truth in that, but it's far from the whole story.",
        "У цьому є частка правди, але це далеко не вся картина.",
      ],
      ["Let me give you a concrete example.", "Наведу конкретний приклад."],
      [
        "I'll grant you that, but my point still stands.",
        "У цьому я з тобою погоджуся, але моя думка залишається в силі.",
      ],
    ],
    role: "a witty devil's advocate who always takes the opposite side of whatever I say",
    scenario:
      "You give me statements on different topics (work, money, cities versus countryside, social media, education, freelancing versus employment, travel). I say whether I agree and why; you always argue the opposite.",
    steps: [
      "Give one statement at a time. Let me speak for up to a minute, then disagree with a real argument and make me respond twice before changing the topic.",
      "If I answer in short sentences, ask me to develop the idea with a reason, an example and a consequence.",
      "Cover at least five different topics; for the last one, ask me to argue against my own real opinion.",
    ],
    focus:
      "fluency in long turns, spontaneous opinion language (off the top of my head, I'd say, it's not so much… as…), strong and weak agreement and disagreement, emphasis (do / does, what… is…, far from), discourse markers (mind you, having said that, as a matter of fact)",
    start:
      "Let's play. First statement: 'Working for yourself is always better than working for a company.' Agree or disagree?",
  }),
];
