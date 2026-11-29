import type { ChoiceExercise, Exam } from "../types";

const q = (
  id: string,
  prompt: string,
  options: string[],
  answer: number,
  explain: string,
): ChoiceExercise => ({
  id,
  type: "choice",
  prompt,
  options,
  answer,
  explain,
});

/** Exam-style parts of the B2–C2 level tests (original texts, CEFR-aligned tasks). */
export const b2Exam: Exam = {
  listening: {
    text: "Hi everyone, quick update on the mobile release. We were planning to ship on Thursday, but during final testing we found a problem with push notifications on older Android phones. Roughly one in ten users would have been affected, so we've decided to hold the release until Monday. The fix itself is small; what takes time is testing it on enough devices. In the meantime, the web version will go out as planned, and support has already prepared a short message in case customers ask. If anything changes, I'll post here by Friday afternoon.",
    questions: [
      q(
        "x-l1",
        "Why was the mobile release postponed?",
        [
          "The fix is very large",
          "A notification problem on older Android phones",
          "Support was not ready",
        ],
        1,
        "…we found a problem with push notifications on older Android phones.",
      ),
      q(
        "x-l2",
        "What takes the most time?",
        ["Writing the fix", "Testing it on enough devices", "Preparing the support message"],
        1,
        "The fix itself is small; what takes time is testing it on enough devices.",
      ),
      q(
        "x-l3",
        "What will happen to the web version?",
        [
          "It will also wait until Monday",
          "It will be released as planned",
          "It will be cancelled",
        ],
        1,
        "…the web version will go out as planned.",
      ),
    ],
  },
  reading: {
    title: "Four-day weeks in tech",
    text: 'When a mid-sized software company in Leeds moved to a four-day week last year, sceptics predicted missed deadlines and frustrated clients. Twelve months on, the results are more nuanced than either side expected.\n\nOutput, measured in shipped features, stayed roughly the same. Staff turnover fell by almost half, and sick days dropped noticeably. However, the change was not free. Meetings had to be cut aggressively, and two teams that depended heavily on client calls struggled to fit their work into four days. They eventually moved to a rota, so that someone was always available on Fridays.\n\nThe company\'s CTO admits that the model would not suit every business. "It works because we were forced to be honest about which work actually mattered," she says. "The fifth day had been hiding a lot of waste."',
    questions: [
      q(
        "x-r1",
        "What happened to output after the change?",
        ["It fell by half", "It stayed about the same", "It doubled"],
        1,
        "Output… stayed roughly the same.",
      ),
      q(
        "x-r2",
        "How did the client-facing teams solve their problem?",
        [
          "They worked five days",
          "They introduced a rota for Fridays",
          "They stopped client calls",
        ],
        1,
        "They eventually moved to a rota, so that someone was always available on Fridays.",
      ),
      q(
        "x-r3",
        'What does the CTO mean by "the fifth day had been hiding a lot of waste"?',
        [
          "Friday work was the most productive",
          "Some work had never really been necessary",
          "Staff wasted time at home",
        ],
        1,
        "Вони чесно визначили, яка робота справді важлива.",
      ),
    ],
  },
  writing: {
    task: "Напиши лист (150–180 слів) керівнику з пропозицією спробувати чотириденний робочий тиждень у твоїй команді протягом трьох місяців: аргументи, ризики й як їх зменшити, критерії успіху.",
    minWords: 150,
    checks: [
      "Пропозиція — у першому абзаці.",
      "Щонайменше два аргументи з прикладами й чесно визнаний ризик.",
      "Конкретні критерії успіху й ввічливе прохання наприкінці.",
      "Нейтральний діловий тон, сполучні слова (however, as a result, moreover).",
    ],
  },
  speaking: {
    task: "Говори дві хвилини: «Чи варто компаніям дозволяти повністю віддалену роботу?» Висловлюй свою позицію, наведи приклади, визнай аргумент іншої сторони.",
    checks: [
      "Чітка позиція в перших реченнях.",
      "Два аргументи з прикладами з власного досвіду.",
      "Визнав контраргумент (admittedly, that said).",
      "Говорив без довгих пауз і закінчив висновком.",
    ],
  },
};

export const c1Exam: Exam = {
  listening: {
    text: "So, to sum up where we are with the vendor evaluation. Both shortlisted platforms meet our core requirements, but they differ in ways that matter. The first is noticeably cheaper and the team found it more intuitive in the trial. The second costs about thirty percent more, but it's the only one with a proper audit log, and given the regulatory review coming up next spring, I'm reluctant to treat that as a nice-to-have. My recommendation, then, is the second platform — provided legal confirms that the audit log meets the new requirements. If it doesn't, the price difference becomes very hard to justify and we should revisit the first option.",
    questions: [
      q(
        "x-l1",
        "Why does the speaker favour the more expensive platform?",
        [
          "It was easier to use",
          "It has a proper audit log, important for the regulatory review",
          "The team preferred it",
        ],
        1,
        "…the only one with a proper audit log, and given the regulatory review…",
      ),
      q(
        "x-l2",
        "What is the recommendation conditional on?",
        ["A lower price", "Legal confirming the audit log meets requirements", "Another trial"],
        1,
        "…provided legal confirms that the audit log meets the new requirements.",
      ),
      q(
        "x-l3",
        "How does the speaker describe the audit log?",
        ["As a nice-to-have", "As something he won't treat as optional", "As too expensive"],
        1,
        "I'm reluctant to treat that as a nice-to-have.",
      ),
    ],
  },
  reading: {
    title: "The myth of the 10x engineer",
    text: 'Few ideas in software have proved as durable, or as misleading, as the "10x engineer": the lone developer supposedly ten times more productive than peers. The phrase is usually traced to a small 1968 study that measured how quickly programmers completed tasks under artificial conditions. Its findings, while striking, were never intended to describe stable traits of individuals, let alone to justify hiring strategies decades later.\n\nWhat the research does suggest is that productivity varies enormously by context. The same engineer may be strikingly effective in a codebase she knows well and unremarkable in an unfamiliar one. Teams, too, can multiply or divide individual output: clear ownership, fast reviews and good documentation arguably matter more than any one person\'s talent.\n\nNone of this means that skill is irrelevant. It means that organisations chasing mythical individuals may be neglecting the conditions that make ordinary engineers excellent.',
    questions: [
      q(
        "x-r1",
        "What does the author say about the 1968 study?",
        [
          "It proved 10x engineers exist",
          "It was not meant to describe stable individual traits",
          "It studied modern teams",
        ],
        1,
        "…were never intended to describe stable traits of individuals.",
      ),
      q(
        "x-r2",
        "According to the research, productivity depends mainly on…",
        ["talent alone", "context", "salary"],
        1,
        "…productivity varies enormously by context.",
      ),
      q(
        "x-r3",
        "What is the author's main warning?",
        [
          "Skill doesn't matter",
          "Chasing mythical individuals may lead companies to neglect working conditions",
          "Documentation is overrated",
        ],
        1,
        "…organisations chasing mythical individuals may be neglecting the conditions…",
      ),
    ],
  },
  writing: {
    task: "Напиши статтю для інженерного блогу (220–260 слів): «Що насправді робить команду продуктивною». Заголовок, лід, 2–3 розділи з тематичними реченнями, обережні висновки, практичні поради.",
    minWords: 220,
    checks: [
      "Конкретний заголовок і лід, що обіцяє користь.",
      "Тематичні речення й посилання назад між абзацами.",
      "Обережні формулювання (suggest, appear to) там, де немає повної певності.",
      "Визнаний контраргумент і практичні висновки.",
      "Номіналізація доречна, без ланцюгів іменників.",
    ],
  },
  speaking: {
    task: "Говори три хвилини: представ раді директорів технічне рішення, яке ти пропонуєш (міграція, новий інструмент, зміна процесу), і відповідай на уявні заперечення.",
    checks: [
      "Рекомендація першою, далі доводи з цифрами.",
      "Формальний регістр без зайвого жаргону.",
      "Дипломатично відповів на заперечення (I see your point, however…).",
      "Зважений висновок з умовою (provided that, on balance).",
    ],
  },
};

export const c2Exam: Exam = {
  listening: {
    text: "I'll be honest: when the board first floated the idea of merging the two product teams, I was, shall we say, less than enthusiastic. We'd spent three years building a culture of small, autonomous squads, and the proposal read rather like a spreadsheet's idea of efficiency. What changed my mind wasn't the projected savings, which I still regard as optimistic, but a conversation with our newest engineers. They told me, quite politely, that they had no idea who to ask about half the codebase. That, more than any slide, convinced me the boundaries we'd drawn had outlived their usefulness. So yes, we'll merge — but on our terms, and slowly.",
    questions: [
      q(
        "x-l1",
        "How did the speaker originally feel about the merger?",
        ["Very excited", "Quite negative, expressed through understatement", "Neutral"],
        1,
        "less than enthusiastic — understatement для сильного несхвалення.",
      ),
      q(
        "x-l2",
        "What changed the speaker's mind?",
        [
          "The projected savings",
          "A conversation with new engineers about unclear ownership",
          "Pressure from the board",
        ],
        1,
        "…a conversation with our newest engineers…",
      ),
      q(
        "x-l3",
        '"The proposal read rather like a spreadsheet\'s idea of efficiency" suggests the proposal was…',
        [
          "creative and inspiring",
          "driven by numbers rather than understanding of people",
          "well researched",
        ],
        1,
        "Іронія: план думає таблицями, а не людьми.",
      ),
    ],
  },
  reading: {
    title: "On being understood",
    text: "There is a particular loneliness in speaking a second language well. Strangers compliment your fluency, colleagues forget you were not born to it, and yet some small part of you is always translating — not words, by now, but selves. The joke that lands at home falls flat in the meeting room; the warmth you mean comes out as formality; the irony you intended is taken, with great sincerity, at face value.\n\nIt would be easy to call this a deficiency, a final stage of learning not yet reached. I am no longer sure it is. Living between two languages makes you a reader of tone in a way that monolingual speakers rarely need to be. You notice what is implied, what is withheld, what is said too carefully. You become, almost against your will, an expert in the distance between what people say and what they mean.\n\nPerhaps that is the real proficiency: not the absence of an accent, but the presence of an ear.",
    questions: [
      q(
        "x-r1",
        'What does the author mean by "translating — not words, by now, but selves"?',
        [
          "She still translates every word",
          "She adapts her personality and tone between languages",
          "She works as a translator",
        ],
        1,
        "Переклад уже не слів, а себе — тону, гумору, теплоти.",
      ),
      q(
        "x-r2",
        "How has the author's view of this 'loneliness' changed?",
        [
          "She sees it only as a weakness",
          "She now sees it as a source of a special sensitivity to tone",
          "She has stopped noticing it",
        ],
        1,
        "Living between two languages makes you a reader of tone…",
      ),
      q(
        "x-r3",
        '"Not the absence of an accent, but the presence of an ear" means real proficiency is…',
        [
          "sounding like a native speaker",
          "a fine sensitivity to meaning and tone",
          "listening to music",
        ],
        1,
        "Тонкий слух до значення й тону важливіший за відсутність акценту.",
      ),
    ],
  },
  writing: {
    task: "Напиши есе (250–300 слів) у відповідь на текст «On being understood»: чи погоджуєшся ти з авторкою, спираючись на власний досвід життя між мовами. Тон — особистий, але точний; одна головна думка.",
    minWords: 250,
    checks: [
      "Одна головна думка, сформульована на початку чи наприкінці.",
      "Точний вибір слів і природні колокації.",
      "Ритм: чергуються довгі й короткі речення.",
      "Посилання на текст авторки без дослівного переказу.",
      "Сильний фінал, що повертає до початку.",
    ],
  },
  speaking: {
    task: "Говори три хвилини як на конференції: «Чого мене навчило життя між двома мовами». Зачіпка, одна думка, особиста історія, риторичний прийом і запам'ятовуваний фінал.",
    checks: [
      "Зачіпка в перших 15 секундах.",
      "Одна головна думка, підкріплена історією.",
      "Щонайменше один риторичний прийом (контраст, трійка, пауза).",
      "Природний тон, доречний гумор чи іронія.",
      "Фінал, який хочеться запам'ятати.",
    ],
  },
};
