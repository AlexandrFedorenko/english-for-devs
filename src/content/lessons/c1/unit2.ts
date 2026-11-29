import type { Lesson } from "../../types";
import {
  bc,
  build,
  cardsFor,
  choice,
  ex,
  falseFriends,
  gap,
  h,
  m,
  p,
  q,
  rule,
  table,
  tip,
  translate,
  trap,
  tutorPrompt,
  variant,
  write,
} from "../kit";

const say = (speaker: string, en: string, uk: string) => ({ speaker, en, uk });

/* --------------------------------- c1-07 ------------------------------- */

const c107 = cardsFor("c1-07");

const c1_07: Lesson = {
  id: "c1-07",
  level: "c1",
  title: "Gonna, kinda, you know",
  goal: "Розумію швидку розмовну англійську зі скороченнями й «заповнювачами» і сам звучу природно, а не як підручник.",
  goals: [
    "розуміти злиття: **gonna, wanna, gotta, kinda, dunno, lemme**;",
    "вживати слова-заповнювачі й пом'якшувачі: **like, you know, I mean, sort of**;",
    "пропускати очевидне, як носії: **Sounds good. Got it. Want some?**;",
    "розрізняти, де розмовне доречне, а де ні.",
  ],
  minutes: 30,
  grammar: "Розмовна англійська: скорочення, еліпсис, слова-заповнювачі, як говорять, а не пишуть",
  vocabulary: "Стендапи, Slack, неформальні дзвінки",
  dialogue: {
    title: "Quick sync",
    setting:
      "Том говорить швидко й розмовно, а Олена відповідає, як у підручнику. Усе правильно, але звучить надто офіційно.",
    lines: [
      say(
        "Tom",
        "Hey, you gonna be around after lunch? Wanna go over the PR?",
        "Привіт, ти будеш після обіду? Хочеш разом глянути PR?",
      ),
      say(
        "Olena",
        "Yes, I am going to be available. I would like to review the pull request with you.",
        "Так, я буду доступна. Я хотіла б переглянути пул-реквест із тобою.",
      ),
      say(
        "Tom",
        "Haha, cool. Kinda formal, but cool.",
        "Ха-ха, класно. Трохи формально, але класно.",
      ),
      say(
        "Olena",
        "Sorry — I mean, sure, sounds good! Two-ish?",
        "Вибач — тобто, звісно, домовились! Десь о другій?",
      ),
      say("Tom", "Perfect. Gotta run, see ya.", "Ідеально. Мушу бігти, бувай."),
    ],
    snag: "Граматично Олена не помилилася, але ~~Yes, I am going to be available. I would like to review the pull request with you~~ у швидкій розмові колег звучить як офіційний лист. Природно: **Sure, sounds good!** Носії скорочують, пропускають очевидне й пом'якшують.",
  },
  theory: [
    h("Як звучить жива мова"),
    p(
      "У розмові носії зливають слова, пропускають «зайве» й додають заповнювачі. Писати так у листах не варто, але **розуміти** треба обов'язково — інакше дзвінки й стендапи стають важкими.",
    ),
    table(
      ["Чуєш", "Повністю", "Значення"],
      [
        ["gonna", "going to", "збираюся"],
        ["wanna", "want to / want a", "хочу"],
        ["gotta", "(have) got to", "мушу"],
        ["kinda / sorta", "kind of / sort of", "трохи, ніби"],
        ["dunno", "don't know", "не знаю"],
        ["lemme / gimme", "let me / give me", "дай мені"],
        ["y'all, ya", "you all, you", "ви, ти"],
        ["'cause / cuz", "because", "бо"],
      ],
    ),
    h("Еліпсис: пропускаємо очевидне"),
    ex(
      ["(Does that) **Sound good?**", "Домовились?"],
      ["(I've) **Got it.**", "Зрозумів."],
      ["(Do you) **Want some coffee?**", "Хочеш кави?"],
      ["(It's) **Not a problem.** / No worries.", "Без проблем."],
      ["(Are you) **Ready?**", "Готовий?"],
    ),
    h("Заповнювачі й пом'якшувачі"),
    ex(
      ["**I mean**, it works, but it's slow.", "Тобто… (уточнення)"],
      ["It's **kind of** a big change.", "Ніби, певною мірою"],
      ["**You know**, the thing with the cache?", "Ну, ти знаєш…"],
      ["**Basically**, we need more time.", "По суті"],
      ["**-ish**: two-ish, blue-ish", "приблизно, десь"],
    ),
    tip(
      "Твоя мета — **розуміти** все й **вживати** помірно: Sure, sounds good, got it, no worries, I mean, kind of — безпечні й природні. Gonna і wanna краще залишити для вимови, а не для письма.",
    ),
    trap(
      "Українська розмовна мова теж скорочує, але дослівний переклад «правильних» фраз робить англійську штучною: ~~I would like to inform you that I have understood~~ замість **Got it**. У чаті з колегою це звучить холодно.",
    ),
    variant(
      "**Y'all** — південь США; **mate** — Британія й Австралія; **dude** — США, неформально. **Cheers** у британській — і «дякую», і «бувай».",
    ),
    rule(
      "Жива мова: **скорочення** (gonna, wanna), **еліпсис** (Got it. Sounds good.) і **пом'якшувачі** (I mean, kind of). Розуміти — усе; вживати — помірно й лише в неформальному контексті.",
    ),
  ],
  exercises: [
    choice(
      "c1-07-e1",
      '"I dunno" означає…',
      ["I don't know", "I do now", "I'm done"],
      0,
      "dunno = don't know.",
    ),
    choice(
      "c1-07-e2",
      "Природна відповідь колезі на «Let's sync at 3?»",
      ["I confirm my availability at 3 p.m.", "Sure, sounds good!", "Yes, I am agreeing."],
      1,
      "Sure, sounds good — природно й дружньо.",
    ),
    choice(
      "c1-07-e3",
      '"Gotta run" означає…',
      ["Мушу бігти", "Треба бігати", "Біг закінчився"],
      0,
      "gotta = got to: мушу (йти).",
    ),
    choice(
      "c1-07-e4",
      "Де розмовні скорочення недоречні?",
      ["Slack з колегою", "Лист клієнтові", "Дзвінок з другом"],
      1,
      "У діловому листі пиши повні форми.",
    ),
    gap(
      "c1-07-e5",
      "I'm ___ of tired today. (трохи)",
      ["kind", "sort"],
      "kind of / sort of — трохи, ніби.",
      [m("Стала фраза: kind of.", "a bit of", "little")],
    ),
    gap(
      "c1-07-e6",
      "Let's meet at two-___. (десь о другій)",
      ["ish"],
      "-ish = приблизно: two-ish.",
      [m("Приблизність — суфікс -ish.", "about", "around")],
    ),
    gap(
      "c1-07-e7",
      "I ___, it works, but it's really slow. (тобто)",
      ["mean"],
      "I mean — уточнення.",
      [m("Стала фраза: I mean.", "think", "say")],
    ),
    translate(
      "c1-07-e8",
      "Без проблем!",
      ["No worries", "No problem", "Not a problem"],
      "No worries / No problem — розмовні відповіді.",
    ),
    translate(
      "c1-07-e9",
      "Зрозумів.",
      ["Got it", "Understood", "I got it"],
      "Got it — найприродніше в розмові.",
    ),
    build(
      "c1-07-e10",
      "Збираєшся бути після обіду?",
      "You gonna be around after lunch",
      ["going", "will"],
      "Розмовне питання без are: You gonna…?",
    ),
    write(
      "c1-07-e11",
      "Перепиши «офіційне» повідомлення як природне в Slack колезі (1–2 речення): «I would like to inform you that I have finished the review of your pull request and I have no comments.»",
      8,
      "Done with your PR — looks good to me, no comments!",
      "Природно: коротко, без «I would like to inform you», можна LGTM (looks good to me).",
    ),
  ],
  cards: [
    c107(
      "gonna",
      "gonna",
      "збираюся (розмовне going to)",
      "I'm gonna grab a coffee.",
      "Піду візьму каву.",
      "Лише в розмові й неформальних чатах.",
    ),
    c107("got-it", "got it", "зрозумів", "Got it, I'll fix it now.", "Зрозумів, зараз виправлю."),
    c107(
      "no-worries",
      "no worries",
      "без проблем, нічого страшного",
      "No worries, take your time.",
      "Без проблем, не поспішай.",
      "Особливо поширене в Австралії й Британії.",
    ),
    c107(
      "no-biggie",
      "no biggie",
      "дрібниця, нічого страшного",
      "Forgot the link? No biggie.",
      "Забув посилання? Дрібниця.",
    ),
    c107("kind-of", "kind of", "ніби, трохи", "It's kind of complicated.", "Це трохи складно."),
    c107(
      "i-mean",
      "I mean",
      "тобто, я маю на увазі",
      "I mean, it works, but barely.",
      "Тобто воно працює, але ледве.",
    ),
    c107(
      "gotta-run",
      "gotta run",
      "мушу бігти",
      "Sorry, gotta run — call you later!",
      "Вибач, мушу бігти — подзвоню пізніше!",
    ),
    c107(
      "lgtm",
      "LGTM",
      "мені подобається (looks good to me)",
      "LGTM, merging now.",
      "Усе гаразд, мерджу.",
      "Типова абревіатура в код-рев'ю.",
    ),
  ],
  reading: {
    title: "A Slack conversation",
    text: "Tom: hey, u around?\nOlena: yep, what's up\nTom: the staging build's kinda broken again 😅 got a sec to look?\nOlena: sure, gimme 5 min, finishing a call\nTom: no rush. I think it's the env vars thing from yesterday\nOlena: ugh, probably. I'll check and lmk\nTom: lmk = let me know? or did you mean \"I'll let you know\"? 😄\nOlena: haha yeah, I'll let you know. typing too fast\nTom: np. thx!",
    translation:
      "Том: привіт, ти тут?\nОлена: ага, що таке\nТом: збірка на стейджингу знову ніби зламана 😅 є хвилинка глянути?\nОлена: звісно, дай 5 хв, закінчую дзвінок\nТом: не поспішай. Думаю, це та штука зі змінними середовища з учора\nОлена: ох, мабуть. Перевірю й lmk\nТом: lmk — це «дай мені знати»? Чи ти мала на увазі «я дам тобі знати»? 😄\nОлена: ха-ха, так, дам знати. Друкую надто швидко\nТом: без проблем. Дякую!",
    glossary: [
      { en: "u / yep / thx / np", uk: "you / yes / thanks / no problem" },
      { en: "lmk", uk: "let me know — дай мені знати" },
      { en: "got a sec?", uk: "є секунда?" },
    ],
    extra: {
      title: "A voicemail transcript",
      text: "Hey, it's Dan. So, um, I'm kinda running late, like, the train's just stuck outside the station? Dunno how long. Anyway, can you start the meeting without me? I'll, like, jump on the call as soon as I can. Cheers, bye!",
      task: "Перепиши повідомлення Дена повними, нейтральними реченнями, ніби це лист.",
    },
    questions: [
      q(
        "c1-07-r1",
        "What is Tom's problem?",
        ["He can't log in", "The staging build is broken", "He missed a call"],
        1,
        "the staging build's kinda broken again.",
      ),
      q(
        "c1-07-r2",
        "What mistake did Olena make?",
        ["She used lmk instead of I'll let you know", "She was rude", "She forgot the call"],
        0,
        'lmk means "let me know", but she meant "I\'ll let you know".',
      ),
    ],
  },
  speaking: {
    topic: "Невимушена розмова з колегою",
    prompt: tutorPrompt({
      level: "c1",
      topic:
        "a casual chat with a colleague before a meeting: weekend, a small problem at work, quick plans",
      focus:
        "natural spoken English: contractions and reductions (gonna, wanna, gotta), ellipsis (got it, sounds good), fillers and softeners (I mean, kind of, you know) — understanding all of them and using them naturally",
      steps: [
        "Speak to me like a native colleague at natural speed, using reductions, fillers and some slang.",
        "If my answers sound too formal or textbook-like, tell me and suggest a more natural version.",
        "Twice, use an expression I might not know (for example, 'I'm swamped', 'no biggie'), and check I understood.",
        "At the end, list the natural phrases I used well and the ones that sounded too formal.",
      ],
      watch:
        "overly formal phrases in casual chat (I would like to inform you), writing-style full sentences everywhere, overusing 'like' or 'gonna' in an unnatural way",
      start: "Hey! How's it going? Good weekend?",
    }),
    phrases: [
      { en: "Sounds good!", uk: "Домовились!" },
      { en: "Got it, thanks.", uk: "Зрозумів, дякую." },
      { en: "No worries.", uk: "Без проблем." },
      { en: "I'm kind of swamped today.", uk: "Я сьогодні трохи завалений роботою." },
      { en: "Gotta run — talk later!", uk: "Мушу бігти — поговоримо пізніше!" },
    ],
  },
  listening: [
    bc(
      "listening/b2/talking-about-rumours",
      "Talking about rumours",
      "аудіювання B2",
      "Невимушена розмова колег: випиши заповнювачі й скорочення, які почуєш.",
    ),
    bc(
      "listening/b2/office-party-planning",
      "Office party planning",
      "аудіювання B2",
      "Природна розмова з еліпсисом. Знайди фрази, де пропущено підмет чи дієслово.",
    ),
  ],
};

/* --------------------------------- c1-08 ------------------------------- */

const c108 = cardsFor("c1-08");

const c1_08: Lesson = {
  id: "c1-08",
  level: "c1",
  title: "One language, many accents",
  goal: "Розумію колег з різних країн і знаю головні відмінності американської, британської та інших варіантів англійської.",
  goals: [
    "знати типові відмінності американської й британської: слова, написання, вимова;",
    "розуміти індійську, австралійську й ірландську англійську в робочих дзвінках;",
    "перепитувати ввічливо, коли не зрозумів акцент;",
    "говорити «міжнародною» англійською, зрозумілою всім.",
  ],
  minutes: 30,
  grammar:
    "Варіанти англійської: американська, британська, індійська, австралійська; міжнародна англійська",
  vocabulary: "Розподілені команди",
  dialogue: {
    title: "A global call",
    setting:
      "Прія з Бангалора, Том з Дубліна й Олена на одному дзвінку. Прія вживає індійський вислів, якого Олена не знає.",
    lines: [
      say(
        "Priya",
        "I'll do the needful and prepone the review to Monday.",
        "Я зроблю необхідне й перенесу рев'ю раніше, на понеділок.",
      ),
      say(
        "Olena",
        'Sorry, "prepone"? Could you clarify what you mean?',
        "Вибач, «prepone»? Можеш уточнити, що ти маєш на увазі?",
      ),
      say(
        "Priya",
        "Oh, move it earlier — the opposite of postpone. It's common in India.",
        "А, перенести на раніше — протилежне до postpone. В Індії це поширене.",
      ),
      say(
        "Tom",
        "Grand, Monday works for me. I'll sort it out with the lads.",
        "Чудово, понеділок мені підходить. Я все залагоджу з хлопцями.",
      ),
      say(
        "Olena",
        "Great. Just to confirm: the review is on Monday, right?",
        "Чудово. Просто щоб підтвердити: рев'ю в понеділок, так?",
      ),
    ],
    snag: "Помилки немає — Олена зробила правильно: не вдала, що зрозуміла, а **ввічливо перепитала** (Could you clarify what you mean?) і **підтвердила** результат (Just to confirm…). **Prepone** — індійське слово, **grand** в ірландській — «чудово». У глобальних командах варіантів англійської багато, і перепитувати — нормально.",
  },
  theory: [
    h("Американська й британська: головне"),
    table(
      ["Американська", "Британська", "Значення"],
      [
        ["apartment, elevator, cell phone", "flat, lift, mobile", "квартира, ліфт, мобільний"],
        ["vacation, check (in a restaurant)", "holiday, bill", "відпустка, рахунок"],
        ["color, center, organize", "colour, centre, organise", "написання"],
        [
          "on the weekend, Monday through Friday",
          "at the weekend, Monday to Friday",
          "вирази часу",
        ],
        ["I just finished.", "I've just finished.", "Past Simple частіше в амер."],
        ["Do you have…?", "Have you got…?", "у тебе є…?"],
      ],
    ),
    h("Інші варіанти у світових командах"),
    table(
      ["Варіант", "Особливості", "Приклади"],
      [
        [
          "Індійська",
          "чіткі приголосні, власні слова",
          "prepone (перенести на раніше), do the needful, revert (відповісти), kindly",
        ],
        [
          "Австралійська",
          "скорочення, неформальність",
          "arvo (afternoon), no worries, heaps (дуже), reckon",
        ],
        [
          "Ірландська",
          "м'яка вимова, власні вирази",
          "grand (чудово), craic (весело), I'm after finishing (щойно закінчив)",
        ],
        ["Шотландська", "розкотисте r, слова", "wee (маленький), aye (так), cannae (can't)"],
      ],
    ),
    h("Міжнародна англійська: як бути зрозумілим усім"),
    ex(
      ["Говори трохи повільніше й чіткіше, без ідіом.", "Clear, not fast."],
      [
        "Замість «Let's touch base offline» — «Let's talk about it after the call».",
        "Прості слова замість жаргону.",
      ],
      [
        "Підтверджуй письмово: «I'll send a short summary after the call.»",
        "Письмове резюме знімає непорозуміння.",
      ],
    ),
    tip(
      "Ввічливі способи перепитати: **Sorry, could you say that again?** · **Could you clarify what you mean by…?** · **Just to make sure I understood: …** · **Do you mean… or…?**",
    ),
    falseFriends(
      ["revert (індійська англ.)", "відповісти на лист", "повернути зміни (як у Git)"],
      ["pants (амер. / брит.)", "штани (амер.) / труси (брит.)", "одне й те саме всюди"],
    ),
    trap(
      "Не вдавай, що зрозумів, коли не зрозумів, — у розподілених командах це головне джерело помилок. Перепитати й підтвердити (**Just to confirm…**) — ознака професіоналізму, а не слабкої англійської.",
    ),
    variant(
      "Курс іде за американською нормою, бо вона найпоширеніша в IT. Але ти маєш **розуміти** британські варіанти й не змішувати їх в одному документі: або colour і organise, або color і organize.",
    ),
    rule(
      "Варіантів англійської багато, і всі правильні. Обирай **одну** норму для письма, **розумій** усі, **перепитуй** ввічливо й **підтверджуй** домовленості письмово.",
    ),
  ],
  exercises: [
    choice(
      "c1-08-e1",
      "Британське слово для elevator:",
      ["lift", "flat", "tube"],
      0,
      "elevator (амер.) = lift (брит.).",
    ),
    choice(
      "c1-08-e2",
      "Колега з Індії пише «I'll revert by EOD». Що він зробить?",
      ["Відкотить зміни", "Відповість до кінця дня", "Повернеться в офіс"],
      1,
      "В індійській англійській revert = відповісти.",
    ),
    choice(
      "c1-08-e3",
      "Ірландець каже «That's grand». Це означає…",
      ["Це величезне", "Чудово, гаразд", "Це дорого"],
      1,
      "Grand в ірландській — «чудово, все гаразд».",
    ),
    choice(
      "c1-08-e4",
      "Найкращий спосіб перепитати незрозумілий вислів:",
      ["Nod and continue.", "Could you clarify what you mean by that?", "Your English is strange."],
      1,
      "Ввічливе прохання уточнити.",
    ),
    gap(
      "c1-08-e5",
      "Just to ___: the deadline is Friday, right? (підтвердити)",
      ["confirm", "clarify"],
      "Just to confirm — перевірити, що всі зрозуміли однаково.",
      [m("Стала фраза: Just to confirm.", "approve", "agree")],
    ),
    gap(
      "c1-08-e6",
      "Американське написання: organi___",
      ["ze"],
      "Амер. -ize: organize; брит. -ise: organise.",
      [m("Американська норма — -ize.", "se")],
    ),
    gap(
      "c1-08-e7",
      "Американці кажуть: on the ___ (вихідні)",
      ["weekend"],
      "on the weekend (амер.) / at the weekend (брит.).",
      [m("Вихідні — weekend.", "weekends", "holiday")],
    ),
    translate(
      "c1-08-e8",
      "Можете сказати це ще раз, будь ласка?",
      [
        "Could you say that again, please",
        "Could you repeat that, please",
        "Can you say that again, please",
      ],
      "Ввічливе прохання повторити.",
    ),
    translate(
      "c1-08-e9",
      "Щоб переконатися, що я зрозумів: рев'ю в понеділок?",
      [
        "Just to make sure I understood: the review is on Monday",
        "Just to make sure I understood, the review is on Monday",
        "Just to confirm: the review is on Monday",
      ],
      "Just to make sure I understood: …",
    ),
    build(
      "c1-08-e10",
      "Я надішлю короткий підсумок після дзвінка.",
      "I'll send a short summary after the call",
      ["will", "resume"],
      "Письмове резюме знімає непорозуміння.",
    ),
    write(
      "c1-08-e11",
      "Перепиши повідомлення «міжнародною» англійською — простими словами, без ідіом (2–3 речення): «Let's circle back on this offline and touch base EOD to make sure we're all on the same page.»",
      20,
      "Let's discuss this after the call. I'll message everyone at the end of the day to make sure we all agree on the next steps.",
      "Без ідіом (circle back, touch base, on the same page) і без абревіатур: так текст зрозуміє колега з будь-якої країни.",
    ),
  ],
  cards: [
    c108(
      "come-again",
      "come again",
      "перепрошую? (повторіть)",
      "Come again? I didn't catch that.",
      "Перепрошую? Я не розчув.",
    ),
    c108(
      "just-to-confirm",
      "just to confirm",
      "просто щоб підтвердити",
      "Just to confirm, the call is at 3 p.m. CET?",
      "Просто щоб підтвердити: дзвінок о 15:00 за CET?",
    ),
    c108(
      "accent",
      "accent",
      "акцент",
      "His Scottish accent was hard to follow at first.",
      "Спершу його шотландський акцент було важко зрозуміти.",
      undefined,
      "ˈæksent",
    ),
    c108(
      "prepone",
      "prepone",
      "перенести на раніше (інд. англ.)",
      "Can we prepone the meeting to 10?",
      "Можемо перенести зустріч на раніше, на 10?",
      "Поширене в Індії; деінде кажуть move it earlier.",
    ),
    c108(
      "revert",
      "revert",
      "повернути (зміни); інд. англ. — відповісти",
      "We had to revert the last commit.",
      "Довелося відкотити останній коміт.",
      "В Індії: I will revert = I will reply.",
    ),
    c108(
      "enunciate",
      "enunciate",
      "чітко вимовляти",
      "Try to enunciate clearly on calls.",
      "Намагайся чітко вимовляти слова на дзвінках.",
      undefined,
      "ɪˈnʌnsieɪt",
    ),
    c108(
      "time-zone",
      "time zone",
      "часовий пояс",
      "We work across five time zones.",
      "Ми працюємо в п'яти часових поясах.",
    ),
    c108(
      "reckon",
      "reckon",
      "вважати, гадати (розм.)",
      "I reckon it'll take two days.",
      "Гадаю, це займе два дні.",
      "Поширене в Британії й Австралії.",
    ),
  ],
  reading: {
    title: "Working across accents",
    text: 'Our engineering team has people from eleven countries, and English is the only language we all share. For most of us, it is a second language. Over time, we have learned a few habits that make calls easier.\n\nFirst, nobody pretends to understand. If someone\'s accent or phrase is unclear, we ask, and we ask without apology. Second, the person running a meeting always sends a short written summary afterwards, so that decisions do not depend on how well everyone followed the conversation. Third, native speakers are asked to slow down and avoid idioms; "let\'s take this offline" is replaced with "let\'s discuss this after the call".\n\nThe result is not perfect English, but it is clear English, and that is what matters.',
    translation:
      "У нашій інженерній команді люди з одинадцяти країн, і англійська — єдина мова, якою ми всі володіємо. Для більшості з нас вона друга. З часом ми виробили кілька звичок, що полегшують дзвінки.\n\nПо-перше, ніхто не вдає, що зрозумів. Якщо чийсь акцент чи вислів незрозумілий, ми перепитуємо — і без вибачень. По-друге, ведучий зустрічі завжди надсилає короткий письмовий підсумок, щоб рішення не залежали від того, наскільки добре кожен устежив за розмовою. По-третє, носіїв мови просять говорити повільніше й уникати ідіом: «let's take this offline» замінюємо на «let's discuss this after the call».\n\nРезультат — не ідеальна англійська, а зрозуміла англійська, і саме це важливо.",
    glossary: [
      { en: "pretend", uk: "вдавати" },
      { en: "without apology", uk: "без вибачень" },
      { en: "take this offline", uk: "обговорити окремо, після зустрічі" },
    ],
    extra: {
      title: "Two emails",
      text: "Email 1 (US): Hi team, I'll be on vacation next week. If anything urgent comes up, please call my cell. The check-in for the conference opens Monday through Friday.\n\nEmail 2 (UK): Hi all, I'm on holiday next week. If anything urgent comes up, please ring my mobile. Registration for the conference is open Monday to Friday.",
      task: "Знайди всі відмінності між американським і британським листом і склади з них таблицю.",
    },
    questions: [
      q(
        "c1-08-r1",
        "What do they do when something is unclear?",
        ["They ignore it", "They ask without apology", "They switch to another language"],
        1,
        "If someone's accent or phrase is unclear, we ask, and we ask without apology.",
      ),
      q(
        "c1-08-r2",
        "Why does the meeting leader send a summary?",
        [
          "To practise writing",
          "So decisions don't depend on how well everyone followed",
          "Because the CEO asks",
        ],
        1,
        "…so that decisions do not depend on how well everyone followed the conversation.",
      ),
    ],
  },
  speaking: {
    topic: "Дзвінок у міжнародній команді",
    prompt: tutorPrompt({
      level: "c1",
      topic: "a call in a distributed team where colleagues speak different varieties of English",
      focus:
        "understanding British, Indian, Australian and Irish expressions; clarifying politely (Could you clarify…, Just to make sure I understood…); speaking clear international English",
      steps: [
        "Play three colleagues in turn: one British, one Indian, one Australian, each using a few typical expressions of their variety.",
        "Discuss planning a release; when I don't understand an expression, I must ask for clarification politely.",
        "At some point, use a very idiomatic phrase and see if I ask about it; if I don't, check my understanding.",
        "At the end, ask me to summarise the decisions in clear, simple international English.",
      ],
      watch:
        "pretending to understand, impolite clarification (What? I don't understand you), mixing US and UK spelling in a summary, idioms in my own summary",
      start:
        "(as a British colleague) Right, shall we crack on? I reckon we can get the release out by the end of the week.",
    }),
    phrases: [
      { en: "Sorry, could you say that again?", uk: "Вибачте, можете повторити?" },
      {
        en: "Could you clarify what you mean by…?",
        uk: "Можете уточнити, що ви маєте на увазі під…?",
      },
      { en: "Just to make sure I understood: …", uk: "Щоб переконатися, що я зрозумів: …" },
      { en: "Do you mean… or…?", uk: "Ви маєте на увазі… чи…?" },
      {
        en: "I'll send a short summary after the call.",
        uk: "Я надішлю короткий підсумок після дзвінка.",
      },
    ],
  },
  listening: [
    bc(
      "listening/b2/getting-advice",
      "Getting advice",
      "аудіювання B2",
      "Британська розмова. Випиши слова, які відрізняються від американської норми.",
    ),
    bc(
      "reading/b2/cultural-expectations-leadership",
      "Cultural expectations and leadership",
      "читання B2",
      "Як культура впливає на робоче спілкування — корисно для міжнародних команд.",
    ),
  ],
};

/* --------------------------------- c1-09 ------------------------------- */

const c109 = cardsFor("c1-09");

const c1_09: Lesson = {
  id: "c1-09",
  level: "c1",
  title: "Piece of cake, ballpark figure",
  goal: "Розумію поширені робочі ідіоми й доречно вживаю кілька з них, не звучачи штучно.",
  goals: [
    "розуміти 25+ поширених робочих ідіом;",
    "не перекладати ідіоми дослівно;",
    "вживати ідіоми доречно: з колегами, а не в документації;",
    "пояснювати значення ідіоми простими словами.",
  ],
  minutes: 30,
  grammar: "Ідіоми й сталі вирази: розуміти та вживати доречно",
  vocabulary: "Робочі ідіоми",
  dialogue: {
    title: "Ballpark figure",
    setting: "Марк просить приблизну оцінку. Олена розуміє ідіому дослівно.",
    lines: [
      say(
        "Mark",
        "Can you give me a ballpark figure for the redesign?",
        "Можеш дати приблизну оцінку редизайну?",
      ),
      say(
        "Olena",
        "A ballpark? Sorry, is it about a sports project?",
        "Ballpark? Вибач, це про спортивний проєкт?",
      ),
      say(
        "Mark",
        "Ha, no — just a rough estimate. Weeks, not days.",
        "Ха, ні — просто приблизна оцінка. Тижні, а не дні.",
      ),
      say(
        "Olena",
        "Ah, got it. Ballpark: six to eight weeks. But don't hold me to it.",
        "А, зрозуміла. Приблизно шість–вісім тижнів. Але не лови мене на слові.",
      ),
      say(
        "Mark",
        "Fair enough. Let's touch base on Friday.",
        "Справедливо. Зв'яжімося в п'ятницю.",
      ),
    ],
    snag: "Олена зрозуміла ~~ballpark~~ буквально (бейсбольний стадіон). **A ballpark figure** — ідіома: приблизна оцінка. Значення ідіом не виводиться зі слів — їх треба знати як окремі одиниці. А **don't hold me to it** вона вжила вдало: «не лови мене на слові».",
  },
  theory: [
    h("Чому ідіоми важливі"),
    p(
      "Носії постійно вживають ідіоми на зустрічах і в чатах. Не розуміючи їх, легко втратити суть розмови. Вживати ж їх варто обережно: одна-дві доречні ідіоми звучать природно, а п'ять у реченні — як пародія.",
    ),
    table(
      ["Ідіома", "Значення", "Приклад"],
      [
        ["a ballpark figure", "приблизна оцінка", "Give me a ballpark figure."],
        ["a piece of cake", "дуже легко", "The migration was a piece of cake."],
        ["on the same page", "однаково розуміємо", "Let's make sure we're on the same page."],
        ["touch base", "коротко зв'язатися", "Let's touch base tomorrow."],
        [
          "the elephant in the room",
          "очевидна проблема, про яку мовчать",
          "The budget is the elephant in the room.",
        ],
        ["low-hanging fruit", "легкі швидкі перемоги", "Let's start with the low-hanging fruit."],
        [
          "back to the drawing board",
          "почати спочатку",
          "The test failed, so it's back to the drawing board.",
        ],
        ["cut corners", "халтурити, економити на якості", "We can't cut corners on security."],
        ["get the ball rolling", "почати процес", "Let's get the ball rolling on the hiring."],
        ["a steep learning curve", "важко освоїти спочатку", "Rust has a steep learning curve."],
      ],
    ),
    table(
      ["Ідіома", "Значення"],
      [
        ["bite off more than you can chew", "взяти на себе забагато"],
        ["go the extra mile", "зробити більше, ніж треба"],
        ["call it a day", "закінчити на сьогодні"],
        ["in the loop / keep sb in the loop", "в курсі / тримати в курсі"],
        ["think outside the box", "мислити нестандартно"],
        ["a game changer", "щось, що змінює правила гри"],
        ["hit the ground running", "одразу ефективно почати"],
        ["the bottom line", "суть; фінальний результат"],
        ["on the back burner", "відкладено на потім"],
        ["don't hold me to it", "не лови мене на слові"],
      ],
    ),
    tip(
      "Де вживати: у розмові, на зустрічах, у Slack — так. У документації, специфікаціях, листах клієнтам із різних країн — краще прості слова: ідіоми важко перекладати й легко неправильно зрозуміти.",
    ),
    trap(
      "Дослівний переклад українських ідіом не працює: «вішати локшину на вуха» ≠ ~~hang noodles on ears~~ (англійською **pull someone's leg** — жартома дурити). «Як дві краплі води» = **like two peas in a pod**. Шукай відповідник за змістом.",
    ),
    rule(
      "Ідіому вчи **цілою фразою** зі значенням і прикладом. **Розумій** багато, **вживай** кілька — і лише в неформальному контексті.",
    ),
  ],
  exercises: [
    choice(
      "c1-09-e1",
      '"Let\'s start with the low-hanging fruit" означає…',
      ["Почнімо з фруктів", "Почнімо з легких швидких задач", "Почнімо з найважчого"],
      1,
      "low-hanging fruit — легкі швидкі перемоги.",
    ),
    choice(
      "c1-09-e2",
      '"We\'re back to the drawing board" означає…',
      ["Ми малюємо схему", "Треба починати спочатку", "Ми повернулися до офісу"],
      1,
      "back to the drawing board — почати заново.",
    ),
    choice(
      "c1-09-e3",
      "Де ідіома найменш доречна?",
      ["Розмова на стендапі", "Технічна специфікація для міжнародного підрядника", "Чат з колегою"],
      1,
      "У документації — прості слова.",
    ),
    choice(
      "c1-09-e4",
      '"The budget is the elephant in the room" означає…',
      ["Бюджет величезний", "Усі уникають говорити про бюджет", "Бюджет схвалено"],
      1,
      "the elephant in the room — очевидна проблема, про яку мовчать.",
    ),
    gap(
      "c1-09-e5",
      "Can you give me a ___ figure? Just roughly. (приблизна)",
      ["ballpark"],
      "a ballpark figure — приблизна оцінка.",
      [m("Ідіома: a ballpark figure.", "round", "approximate")],
    ),
    gap(
      "c1-09-e6",
      "We can't cut ___ on security. (халтурити)",
      ["corners"],
      "cut corners — економити на якості.",
      [m("Ідіома: cut corners.", "costs", "edges")],
    ),
    gap(
      "c1-09-e7",
      "Please keep me in the ___. (в курсі)",
      ["loop"],
      "keep sb in the loop — тримати в курсі.",
      [m("Ідіома: in the loop.", "know", "picture")],
    ),
    gap(
      "c1-09-e8",
      "It's late — let's call it a ___. (закінчити на сьогодні)",
      ["day"],
      "call it a day — закінчити на сьогодні.",
      [m("Ідіома: call it a day.", "night", "end")],
    ),
    translate(
      "c1-09-e9",
      "Переконаймося, що ми однаково це розуміємо.",
      [
        "Let's make sure we're on the same page",
        "Let's make sure we are on the same page",
        "Let's make sure everyone is on the same page",
      ],
      "on the same page — однаково розуміємо.",
    ),
    translate(
      "c1-09-e10",
      "У Rust складний поріг входу.",
      ["Rust has a steep learning curve"],
      "a steep learning curve — важко освоїти.",
    ),
    write(
      "c1-09-e11",
      "Напиши повідомлення колезі (3–4 речення), доречно вживши 2–3 ідіоми з уроку: ви закінчили складну частину проєкту, але бюджет — відкрите питання.",
      30,
      "Great news: the hardest part of the migration is done, and the rest should be a piece of cake. That said, the budget is still the elephant in the room — we need to discuss it before we get the ball rolling on phase two. Let's touch base tomorrow morning?",
      "Перевір: ідіоми доречні, не більше трьох, і повідомлення залишається зрозумілим.",
    ),
  ],
  cards: [
    c109(
      "ballpark",
      "a ballpark figure",
      "приблизна оцінка",
      "Can you give me a ballpark figure for the project?",
      "Можеш дати приблизну оцінку проєкту?",
    ),
    c109(
      "piece-of-cake",
      "a piece of cake",
      "дуже легко",
      "The setup was a piece of cake.",
      "Налаштування було дуже легким.",
    ),
    c109(
      "elephant",
      "the elephant in the room",
      "очевидна проблема, про яку мовчать",
      "The budget is the elephant in the room.",
      "Бюджет — очевидна проблема, про яку всі мовчать.",
    ),
    c109(
      "touch-base",
      "touch base",
      "коротко зв'язатися",
      "Let's touch base after lunch.",
      "Зв'яжімося після обіду.",
    ),
    c109(
      "low-hanging-fruit",
      "low-hanging fruit",
      "легкі швидкі перемоги",
      "Let's go for the low-hanging fruit first.",
      "Спершу візьмімося за легкі задачі.",
    ),
    c109(
      "drawing-board",
      "back to the drawing board",
      "починати спочатку",
      "The test failed, so it's back to the drawing board.",
      "Тест провалився, тож починаємо спочатку.",
    ),
    c109(
      "in-the-loop",
      "in the loop",
      "у курсі (справ)",
      "Please keep me in the loop.",
      "Будь ласка, тримай мене в курсі.",
    ),
    c109(
      "game-changer",
      "a game changer",
      "те, що змінює правила гри",
      "Automated testing was a game changer for us.",
      "Автоматичне тестування змінило для нас усе.",
    ),
  ],
  reading: {
    title: "Meeting notes, translated",
    text: "Mark opened the meeting by saying the redesign had been on the back burner for too long and it was time to get the ball rolling. Tom warned the team not to bite off more than they could chew: the first version should focus on the low-hanging fruit. Priya raised the elephant in the room — nobody had a clear budget — and asked for a ballpark figure. Olena estimated six to eight weeks but asked the team not to hold her to it. Everyone agreed not to cut corners on accessibility. Mark promised to keep everyone in the loop and suggested they touch base again on Friday.",
    translation:
      "Марк почав зустріч, сказавши, що редизайн надто довго відкладали і час його запускати. Том застеріг команду не брати на себе забагато: перша версія має зосередитися на легких задачах. Прія підняла незручне питання — ні в кого не було чіткого бюджету — і попросила приблизну оцінку. Олена оцінила роботу в шість–вісім тижнів, але попросила не ловити її на слові. Усі погодилися не економити на доступності. Марк пообіцяв тримати всіх у курсі й запропонував знову зв'язатися в п'ятницю.",
    glossary: [
      { en: "raise (an issue)", uk: "підняти (питання)" },
      { en: "accessibility", uk: "доступність (для людей з інвалідністю)" },
    ],
    extra: {
      title: "Too many idioms",
      text: "At the end of the day, we need to think outside the box and move the needle, so let's circle back, take this offline, and run it up the flagpole to see if it's a game changer that will help us hit the ground running.",
      task: "Перепиши це речення простою мовою (2–3 речення). Що насправді хоче сказати автор?",
    },
    questions: [
      q(
        "c1-09-r1",
        "What did Priya raise?",
        ["A design problem", "The lack of a clear budget", "A bug"],
        1,
        "Priya raised the elephant in the room — nobody had a clear budget.",
      ),
      q(
        "c1-09-r2",
        "What should the first version focus on?",
        ["Everything at once", "Easy, quick wins", "Accessibility only"],
        1,
        "…the first version should focus on the low-hanging fruit.",
      ),
    ],
  },
  speaking: {
    topic: "Ідіоми в робочій розмові",
    prompt: tutorPrompt({
      level: "c1",
      topic: "a team planning conversation full of common workplace idioms",
      focus:
        "understanding and appropriately using idioms (ballpark figure, low-hanging fruit, on the same page, touch base, cut corners, back to the drawing board, the elephant in the room, keep someone in the loop)",
      steps: [
        "Have a planning conversation with me as my manager, naturally using one or two idioms in each turn.",
        "From time to time, ask me what an idiom you used means, and I explain it in simple English.",
        "Encourage me to use at least five idioms from the focus list in my answers, but tell me if I overdo it.",
        "At the end, list the idioms I used correctly and any I used in the wrong context.",
      ],
      watch:
        "literal translations of Ukrainian idioms, idioms used in the wrong form (cut the corners, on the same pages), too many idioms in one sentence",
      start:
        "So, the redesign has been on the back burner for months. Can you give me a ballpark figure for getting it done?",
    }),
    phrases: [
      {
        en: "Ballpark, I'd say six to eight weeks.",
        uk: "Приблизно, я б сказав, шість–вісім тижнів.",
      },
      { en: "Let's start with the low-hanging fruit.", uk: "Почнімо з легких задач." },
      { en: "We can't cut corners on this.", uk: "Тут не можна халтурити." },
      { en: "Just so we're on the same page: …", uk: "Щоб ми розуміли однаково: …" },
      { en: "I'll keep you in the loop.", uk: "Триматиму тебе в курсі." },
    ],
  },
  listening: [
    bc(
      "listening/b2/business-interview",
      "A business interview",
      "аудіювання B2",
      "Ділова розмова: випиши всі ідіоми й сталі вирази, які почуєш.",
    ),
    bc(
      "listening/b1/making-decision",
      "Making a decision",
      "аудіювання B1",
      "Як команда ухвалює рішення: знайди фрази, які можна замінити ідіомами з уроку.",
    ),
  ],
};

/* --------------------------------- c1-10 ------------------------------- */

const c110 = cardsFor("c1-10");

const c1_10: Lesson = {
  id: "c1-10",
  level: "c1",
  title: "Led the migration of 40 services",
  goal: "Можу написати резюме й розповісти про досягнення на співбесіді впевнено, конкретно й без зайвої скромності.",
  goals: [
    "описувати досягнення дієсловами дії: **led, designed, cut, built, launched**;",
    "додавати цифри й результат: **cut load time by 40%**;",
    "розповідати історію за схемою STAR;",
    "говорити про зарплату й умови ввічливо, але впевнено.",
  ],
  minutes: 35,
  grammar: "Кар'єрна англійська: резюме, досягнення з дієсловами дії, співбесіда без скромності",
  vocabulary: "CV, LinkedIn, співбесіда, переговори про зарплату",
  dialogue: {
    title: "Tell me about yourself",
    setting:
      "На співбесіді Марк просить Олену розповісти про досягнення. Перша відповідь — надто скромна й розмита.",
    lines: [
      say(
        "Mark",
        "Tell me about a project you're proud of.",
        "Розкажіть про проєкт, яким пишаєтеся.",
      ),
      say(
        "Olena",
        "Well, I was a part of the team that tried to help with the new design system. It was quite OK.",
        "Ну, я була частиною команди, яка намагалася допомогти з новою дизайн-системою. Вийшло досить непогано.",
      ),
      say("Mark", "What exactly did you do?", "Що саме робили ви?"),
      say(
        "Olena",
        "Actually, I led it. I designed 60 components and cut UI bugs by half in six months.",
        "Насправді я її очолювала. Спроєктувала 60 компонентів і за пів року вдвічі скоротила баги інтерфейсу.",
      ),
      say(
        "Mark",
        "Now that's impressive. Why didn't you start with that?",
        "Оце вражає. Чому ви не почали з цього?",
      ),
    ],
    snag: "Перша відповідь Олени — ~~I was a part of the team that tried to help… It was quite OK~~ — це типова українська скромність, яка на англомовній співбесіді звучить як «я мало що зробила». Говори **конкретно**: що саме **ти** зробила (**I led, I designed**) і з яким **результатом у цифрах** (**cut UI bugs by half**).",
  },
  theory: [
    h("Дієслова дії замість «відповідав за»"),
    table(
      ["Слабко", "Сильно"],
      [
        [
          "I was responsible for the migration.",
          "I **led** the migration of 40 services to Kubernetes.",
        ],
        ["I worked on performance.", "I **cut** page load time **by 40%**."],
        ["I helped with hiring.", "I **interviewed** 30 candidates and **hired** 5 engineers."],
        ["I did some automation.", "I **automated** releases, **saving** 6 hours a week."],
      ],
    ),
    p(
      "Сильні дієслова: **led, built, designed, launched, cut, reduced, increased, automated, migrated, mentored, introduced, negotiated, delivered**. Формула рядка в резюме: **дієслово + що + результат (цифра)**.",
    ),
    h("STAR: історія на співбесіді"),
    table(
      ["Крок", "Що сказати", "Частка"],
      [
        ["Situation", "контекст одним-двома реченнями", "~15%"],
        ["Task", "твоє завдання чи проблема", "~15%"],
        ["Action", "що саме **ти** зробив — найдовша частина", "~50%"],
        ["Result", "результат, бажано в цифрах, і висновок", "~20%"],
      ],
    ),
    h("Зарплата й умови"),
    ex(
      [
        "Based on my research and experience, I'm looking for **a range of** $X to $Y.",
        "Виходячи з досліджень ринку й досвіду, я орієнтуюся на діапазон…",
      ],
      ["Is there **any flexibility** on the base salary?", "Чи є гнучкість щодо базової зарплати?"],
      [
        "I'm very interested in the role. **Could we discuss** the equity / remote options?",
        "Мене дуже цікавить роль. Чи можемо обговорити…",
      ],
    ),
    tip(
      "У резюме англійською не пишуть фото, вік, сімейний стан і «I». Рядок починається одразу з дієслова: **Led** a team of 6… Минулий час — для минулих посад, теперішній — для поточної.",
    ),
    falseFriends(
      ["CV / résumé", "резюме (документ для роботодавця)", "короткий підсумок тексту"],
      ["summary", "короткий підсумок (у резюме — блок «Про мене»)", "резюме як документ"],
    ),
    trap(
      "Українська культура цінує скромність, а англомовна співбесіда — **конкретику**. Фрази ~~I tried to help~~, ~~it was quite OK~~, ~~we did~~ (коли зробив ти) роблять тебе невидимим. Кажи **I** про свій внесок і **we** — про командний результат.",
    ),
    rule(
      "Досягнення = **сильне дієслово + що + результат у цифрах**. На співбесіді — **STAR**, з найдовшою частиною про **твої дії**. Без зайвої скромності й без перебільшень.",
    ),
  ],
  exercises: [
    choice(
      "c1-10-e1",
      "Найсильніший рядок у резюме:",
      [
        "Responsible for performance.",
        "Cut API response time by 35% by introducing caching.",
        "Worked on some performance tasks.",
      ],
      1,
      "Дієслово + що + результат.",
    ),
    choice(
      "c1-10-e2",
      "Яка частина STAR має бути найдовшою?",
      ["Situation", "Action", "Result"],
      1,
      "Action — що саме зробив ти.",
    ),
    choice(
      "c1-10-e3",
      "Ввічливо й упевнено про зарплату:",
      [
        "I want more money.",
        "I'm looking for a range of $90k to $100k, based on my experience.",
        "Whatever you think is fine.",
      ],
      1,
      "Діапазон + обґрунтування.",
    ),
    choice(
      "c1-10-e4",
      "Що не пишуть у англомовному резюме?",
      ["Досягнення з цифрами", "Фото й сімейний стан", "Посилання на GitHub"],
      1,
      "Фото, вік і сімейний стан не пишуть.",
    ),
    gap(
      "c1-10-e5",
      "___ a team of six engineers. (очолював)",
      ["Led"],
      "Резюме починається з дієслова: Led.",
      [m("Сильне дієслово: Led.", "Leaded", "Was leading")],
    ),
    gap("c1-10-e6", "Reduced cloud costs ___ 25%. (на)", ["by"], "by — на скільки.", [
      m("На скільки — by.", "to", "on"),
    ]),
    gap(
      "c1-10-e7",
      "Is there any ___ on the base salary? (гнучкість)",
      ["flexibility"],
      "Is there any flexibility on…?",
      [m("Іменник: flexibility.", "flexible", "flex")],
    ),
    gap(
      "c1-10-e8",
      "I ___ 30 candidates and hired five engineers. (провів співбесіди)",
      ["interviewed"],
      "interview — проводити співбесіду.",
      [m("Дієслово: interviewed.", "talked", "spoke")],
    ),
    translate(
      "c1-10-e9",
      "Я автоматизував релізи, заощадивши шість годин на тиждень.",
      [
        "I automated releases, saving six hours a week",
        "I automated releases, saving 6 hours a week",
        "I automated the releases, saving six hours a week",
      ],
      "Дієслово + що + результат через -ing.",
    ),
    translate(
      "c1-10-e10",
      "Я очолив міграцію 40 сервісів.",
      ["I led the migration of 40 services", "I led the migration of forty services"],
      "led — минуле від lead.",
    ),
    write(
      "c1-10-e11",
      "Розкажи історію за STAR (90–120 слів): складна ситуація на роботі, яку ти розв'язав. Найдовша частина — твої дії; результат — у цифрах.",
      80,
      "Situation: Last year, our checkout page was losing customers because it took over six seconds to load on mobile. Task: I was asked to bring it under two seconds before the holiday season. Action: I profiled the page and found that three heavy libraries were loaded on every visit. I replaced two of them with lighter alternatives, lazy-loaded the third and set up image compression in our build pipeline. I also added performance budgets to CI so the problem couldn't quietly come back. Result: load time dropped to 1.7 seconds, and mobile conversion rose by 12% during the holidays.",
      "Перевір: «I» у частині Action, конкретні дії, цифри в Result.",
    ),
  ],
  cards: [
    c110(
      "spearhead",
      "spearhead",
      "очолювати (ініціативу)",
      "She spearheaded the move to the cloud.",
      "Вона очолила перехід у хмару.",
      undefined,
      "ˈspɪrhed",
    ),
    c110(
      "quantify",
      "quantify",
      "виразити в цифрах",
      "Quantify your results wherever possible.",
      "Виражай результати в цифрах, де тільки можна.",
      undefined,
      "ˈkwɑːntɪfaɪ",
    ),
    c110(
      "resume",
      "résumé",
      "резюме (документ)",
      "Keep your résumé to two pages.",
      "Обмеж резюме двома сторінками.",
      "Брит. — CV. Пишуть і resume.",
      "ˈrezəmeɪ",
    ),
    c110(
      "salary-range",
      "salary range",
      "діапазон зарплати",
      "What is the salary range for this role?",
      "Який діапазон зарплати для цієї ролі?",
    ),
    c110(
      "flexibility",
      "flexibility",
      "гнучкість",
      "Is there any flexibility on the start date?",
      "Чи є гнучкість щодо дати початку?",
      undefined,
      "ˌfleksəˈbɪləti",
    ),
    c110(
      "mentor",
      "mentor",
      "наставник; бути наставником",
      "I mentored two junior developers.",
      "Я був наставником для двох джуніорів.",
      undefined,
      "ˈmentɔːr",
    ),
    c110(
      "headhunter",
      "headhunter",
      "рекрутер, хедхантер",
      "A headhunter contacted me on LinkedIn.",
      "Зі мною зв'язався хедхантер у LinkedIn.",
      undefined,
      "ˈhedhʌntər",
    ),
    c110(
      "track-record",
      "track record",
      "досвід успіхів, репутація",
      "She has a strong track record in fintech.",
      "У неї сильний послужний список у фінтеху.",
    ),
  ],
  reading: {
    title: "A strong résumé summary",
    text: "Senior frontend engineer with eight years of experience building fast, accessible web applications for fintech and e-commerce.\n\nExperience\nLead Frontend Engineer, PayFlow (2022–present)\n• Lead a team of five engineers building the merchant dashboard used by 40,000 businesses.\n• Cut dashboard load time by 45% by introducing code splitting and server-side rendering.\n• Designed and launched a component library now used across four products.\n\nFrontend Engineer, ShopNow (2018–2022)\n• Migrated the checkout from jQuery to React, reducing checkout errors by 30%.\n• Mentored three junior developers, two of whom were promoted within a year.\n• Introduced end-to-end tests that caught 80% of regressions before release.",
    translation:
      "Старший фронтенд-інженер із восьмирічним досвідом створення швидких і доступних вебзастосунків для фінтеху й e-commerce.\n\nДосвід\nПровідний фронтенд-інженер, PayFlow (2022 — дотепер)\n• Керую командою з п'яти інженерів, яка створює дашборд для 40 000 продавців.\n• Скоротив час завантаження дашборду на 45%, запровадивши розбиття коду й серверний рендеринг.\n• Спроєктував і запустив бібліотеку компонентів, якою зараз користуються чотири продукти.\n\nФронтенд-інженер, ShopNow (2018–2022)\n• Переніс оплату з jQuery на React, скоротивши помилки під час оплати на 30%.\n• Був наставником трьох джуніорів, двох із яких підвищили протягом року.\n• Запровадив end-to-end тести, які виявляли 80% регресій до релізу.",
    glossary: [
      { en: "present", uk: "дотепер (у датах роботи)" },
      { en: "promote", uk: "підвищити (на посаді)" },
      { en: "regression", uk: "регресія (повернення старого бага)" },
    ],
    extra: {
      title: "A weak résumé to fix",
      text: "I was responsible for frontend tasks. I worked on the website and helped with some performance problems. I also participated in code reviews and sometimes helped new people. I am a hard-working and motivated team player.",
      task: "Перепиши кожне речення як рядок резюме: сильне дієслово + що + результат (вигадай правдоподібні цифри).",
    },
    questions: [
      q(
        "c1-10-r1",
        "Why does the current job use present tense?",
        ["It's a mistake", "It's the current position", "To sound more modern"],
        1,
        "Поточна посада (2022–present) — теперішній час: Lead, Cut…",
      ),
      q(
        "c1-10-r2",
        "What did the end-to-end tests achieve?",
        [
          "They replaced code reviews",
          "They caught 80% of regressions before release",
          "They doubled speed",
        ],
        1,
        "…caught 80% of regressions before release.",
      ),
    ],
  },
  speaking: {
    topic: "Співбесіда: досягнення й зарплата",
    prompt: tutorPrompt({
      level: "c1",
      topic: "a job interview for a senior role, focusing on achievements and salary expectations",
      focus:
        "action verbs (led, built, cut, launched, automated), quantified results, the STAR structure, confident but polite salary negotiation",
      steps: [
        "Act as a hiring manager. Ask me to introduce myself in one minute, then ask two behavioural questions (for example, 'Tell me about a time you solved a hard problem').",
        "Whenever I am vague or too modest (I tried to help, we did some things), ask me what exactly I did and what the result was in numbers.",
        "Then ask about my salary expectations and push back once ('That's above our budget'), so I practise negotiating politely.",
        "At the end, rate each answer on structure, specificity and confidence, and suggest one stronger phrase for each.",
      ],
      watch:
        "excessive modesty, 'we' when I mean 'I', missing numbers, 'leaded', vague verbs (do, make, work on), apologising when negotiating",
      start:
        "Thanks for joining. To start, could you tell me a bit about yourself and what you're most proud of in your career?",
    }),
    phrases: [
      {
        en: "I led a team of five engineers to…",
        uk: "Я очолював команду з п'яти інженерів, щоб…",
      },
      {
        en: "As a result, we cut load time by 40%.",
        uk: "У результаті ми скоротили час завантаження на 40%.",
      },
      { en: "My role was specifically to…", uk: "Моєю роллю конкретно було…" },
      {
        en: "Based on my experience, I'm looking for a range of…",
        uk: "Виходячи з досвіду, я орієнтуюся на діапазон…",
      },
      { en: "Is there any flexibility on…?", uk: "Чи є гнучкість щодо…?" },
    ],
  },
  listening: [
    bc(
      "listening/b2/business-interview",
      "A business interview",
      "аудіювання B2",
      "Послухай, як кандидат будує відповіді: де Situation, Action і Result?",
    ),
    bc(
      "reading/a2/professional-profile-summaries",
      "Professional profile summaries",
      "читання A2",
      "Прості профілі: перепиши один у стилі C1 — сильні дієслова й цифри.",
    ),
  ],
};

/* --------------------------------- c1-11 ------------------------------- */

const c111 = cardsFor("c1-11");

const c1_11: Lesson = {
  id: "c1-11",
  level: "c1",
  title: "Could we revisit the scope?",
  goal: "Можу вести переговори про обсяг робіт, терміни й бюджет дипломатично: пом'якшувати, пропонувати умови й знаходити компроміс.",
  goals: [
    "пом'якшувати «ні»: **I'm not sure that would work for us**;",
    "пропонувати умовні угоди: **If you could…, we would…**;",
    "шукати компроміс: **What if we…? How about meeting halfway?**;",
    "підсумовувати домовленості.",
  ],
  minutes: 35,
  grammar: "Переговори й дипломатія: пом'якшення, умовні пропозиції, компроміс",
  vocabulary: "Обсяг робіт, дедлайни, бюджет",
  dialogue: {
    title: "Scope creep",
    setting: "Клієнтка Сара хоче додати функції без зміни термінів. Олена відповідає надто прямо.",
    lines: [
      say(
        "Sara",
        "We'd like to add a chat feature, but the launch date stays the same.",
        "Ми хочемо додати чат, але дата запуску залишається тією самою.",
      ),
      say(
        "Olena",
        "No, that's impossible. You can't have both.",
        "Ні, це неможливо. Обидва варіанти не вийде.",
      ),
      say(
        "Mark",
        "What Olena means is that it would be very difficult. Could we revisit the scope?",
        "Олена має на увазі, що це було б дуже складно. Чи можемо переглянути обсяг робіт?",
      ),
      say(
        "Olena",
        "Yes — if we moved the export feature to phase two, we could fit the chat in.",
        "Так — якби ми перенесли експорт на другий етап, то змогли б вмістити чат.",
      ),
      say(
        "Sara",
        "That could work. Let me check with my team.",
        "Це може спрацювати. Дайте мені узгодити з командою.",
      ),
    ],
    snag: "Олена сказала ~~No, that's impossible. You can't have both.~~ — для англомовного клієнта це звучить як закриті двері. Дипломатично: пом'якшити (**That would be very difficult**), запропонувати умову (**If we moved X, we could…**) і залишити простір для рішення.",
  },
  theory: [
    h("Дипломатія через граматику"),
    table(
      ["Прямо", "Дипломатично"],
      [
        ["No, that's impossible.", "I'm afraid that would be very difficult."],
        ["That's too expensive.", "That's a bit more than we'd budgeted for."],
        ["You're wrong.", "I see it slightly differently."],
        ["We need more time.", "Would it be possible to extend the deadline?"],
        ["We won't do that.", "I'm not sure that would work for us."],
      ],
    ),
    p(
      "Пом'якшують **would / could / might**, минулий час (**I was wondering if…**), заперечні запитання (**Wouldn't it be better to…?**), слова **slightly, a bit, perhaps** і заперечення позитивного (**not ideal** замість bad).",
    ),
    h("Умовні пропозиції"),
    ex(
      [
        "**If you could** extend the deadline, **we would** include the chat.",
        "Якщо ви продовжите дедлайн, ми додамо чат.",
      ],
      [
        "**We'd be happy to** add it, **provided that** the budget is adjusted.",
        "Ми охоче додамо, за умови що бюджет скоригують.",
      ],
      [
        "**What if we** delivered the core first and the extras in phase two?",
        "А що, якби ми спершу зробили основне, а решту — на другому етапі?",
      ],
    ),
    h("Компроміс і підсумок"),
    ex(
      [
        "How about **meeting halfway**: three weeks instead of four?",
        "Як щодо компромісу: три тижні замість чотирьох?",
      ],
      ["**Let me just recap** what we've agreed: …", "Дайте підсумую, про що ми домовилися: …"],
      [
        "**I'll put this in writing** and send it over today.",
        "Я зафіксую це письмово й надішлю сьогодні.",
      ],
    ),
    tip(
      "Структура переговорної відповіді: **визнати** інтерес співрозмовника (I understand the launch date is important) → **пояснити** обмеження → **запропонувати** умовний варіант → **запитати** про реакцію.",
    ),
    trap(
      "Українська ділова культура допускає пряме «ні» й «це неможливо». Для англомовного партнера це звучить грубо й агресивно. Те саме «ні» можна сказати так, щоб зберегти стосунки: **I'm afraid that won't be possible within the current budget, but here's what we could do…**",
    ),
    rule(
      "Дипломатія = **визнати → пом'якшити (would, could, a bit) → умова (If you…, we would…) → запитати**. Наприкінці — **recap** і письмове підтвердження.",
    ),
  ],
  exercises: [
    choice(
      "c1-11-e1",
      "Найдипломатичніше «ні»:",
      [
        "No way.",
        "I'm afraid that would be very difficult within this timeline.",
        "That's a bad idea.",
      ],
      1,
      "I'm afraid + would + пояснення.",
    ),
    choice(
      "c1-11-e2",
      "Умовна пропозиція:",
      [
        "Extend the deadline.",
        "If you could extend the deadline, we would include the chat.",
        "You must extend the deadline.",
      ],
      1,
      "If you could…, we would…",
    ),
    choice(
      "c1-11-e3",
      "Як запропонувати компроміс?",
      ["Take it or leave it.", "How about meeting halfway?", "We never compromise."],
      1,
      "meet halfway — піти назустріч одне одному.",
    ),
    gap(
      "c1-11-e4",
      "That's a bit more than we'd ___ for. (заклали в бюджет)",
      ["budgeted"],
      "budget for — закладати в бюджет.",
      [m("Дієслово: budgeted for.", "planned", "paid")],
    ),
    gap(
      "c1-11-e5",
      "I was ___ if we could revisit the scope. (хотів запитати)",
      ["wondering"],
      "I was wondering if… — дуже ввічливо.",
      [m("Стала фраза: I was wondering if.", "thinking", "asking")],
    ),
    gap(
      "c1-11-e6",
      "We'd be happy to add it, ___ that the budget is adjusted. (за умови)",
      ["provided", "providing"],
      "provided that — за умови, що.",
      [m("Умова: provided that.", "if", "unless")],
    ),
    gap(
      "c1-11-e7",
      "Let me just ___ what we've agreed. (підсумувати)",
      ["recap", "summarise", "summarize"],
      "recap — коротко підсумувати.",
      [m("Підсумувати — recap.", "repeat", "resume")],
    ),
    translate(
      "c1-11-e8",
      "Чи можна було б продовжити дедлайн?",
      [
        "Would it be possible to extend the deadline",
        "Could we extend the deadline",
        "Would it be possible to move the deadline",
      ],
      "Would it be possible to…? — ввічливе прохання.",
    ),
    translate(
      "c1-11-e9",
      "Я бачу це трохи інакше.",
      [
        "I see it slightly differently",
        "I see it a bit differently",
        "I see things slightly differently",
      ],
      "slightly — пом'якшення.",
    ),
    build(
      "c1-11-e10",
      "А що, якби ми спершу зробили основне?",
      "What if we delivered the core first",
      ["will", "would"],
      "What if we + Past Simple — пропозиція.",
    ),
    write(
      "c1-11-e11",
      "Напиши відповідь клієнтові (70–100 слів): він просить знижку 30% і той самий обсяг робіт. Ти не можеш погодитися, але пропонуєш 10% або менший обсяг.",
      60,
      "Thank you for your message. I understand that the budget is tight this quarter. I'm afraid a 30% discount wouldn't be possible for the full scope, as it would put the quality of the work at risk. However, there are two options we'd be happy to consider. We could offer a 10% discount on the current scope, or, if you were willing to move the reporting module to a later phase, we could reduce the price by around 25%. Would either of these work for you?",
      "Перевір структуру: визнати → пом'якшене «ні» → дві умовні пропозиції → запитання.",
    ),
  ],
  cards: [
    c111(
      "revisit",
      "revisit",
      "переглянути (рішення, план)",
      "Could we revisit the scope?",
      "Чи можемо переглянути обсяг робіт?",
      undefined,
      "riːˈvɪzɪt",
    ),
    c111(
      "non-negotiable",
      "non-negotiable",
      "не підлягає обговоренню",
      "Security is non-negotiable for us.",
      "Безпека для нас не обговорюється.",
    ),
    c111(
      "bottom-line-price",
      "walk-away point",
      "межа, за якою відмовляєшся від угоди",
      "Know your walk-away point before the call.",
      "Знай свою межу, за якою відмовишся від угоди, ще до дзвінка.",
    ),
    c111(
      "im-afraid",
      "I'm afraid",
      "на жаль (ввічливе «ні»)",
      "I'm afraid that won't be possible.",
      "На жаль, це буде неможливо.",
    ),
    c111(
      "recap",
      "recap",
      "коротко підсумувати",
      "Let me recap the main points.",
      "Дайте підсумую головне.",
      undefined,
      "ˈriːkæp",
    ),
    c111(
      "budget-for",
      "budget for",
      "закладати в бюджет",
      "We need to budget for extra servers.",
      "Треба закласти в бюджет додаткові сервери.",
    ),
    c111(
      "sweeten-the-deal",
      "sweeten the deal",
      "зробити пропозицію привабливішою",
      "We offered extra support to sweeten the deal.",
      "Ми запропонували додаткову підтримку, щоб зробити угоду привабливішою.",
    ),
    c111(
      "put-in-writing",
      "in writing",
      "письмово",
      "Let's put the agreement in writing.",
      "Зафіксуймо домовленість письмово.",
    ),
  ],
  reading: {
    title: "Negotiation notes",
    text: "The client opened by asking for three additional features without changing the launch date. Rather than refusing outright, Mark acknowledged that the date mattered for their marketing campaign and explained that the team was already at full capacity.\n\nHe then proposed two alternatives. If the client could accept a two-week delay, all three features would be included. Alternatively, if the launch date was fixed, the team could deliver one feature at launch and the other two a month later.\n\nThe client said a delay was a deal-breaker but agreed to the phased approach, provided that the most important feature, the dashboard, was delivered first. Mark recapped the agreement at the end of the call and put it in writing the same afternoon.",
    translation:
      "Клієнт почав із прохання додати три функції без зміни дати запуску. Замість того щоб одразу відмовити, Марк визнав, що дата важлива для їхньої маркетингової кампанії, і пояснив, що команда вже завантажена повністю.\n\nПотім він запропонував два варіанти. Якби клієнт погодився на двотижневу затримку, усі три функції увійшли б до релізу. Або ж, якщо дата запуску фіксована, команда могла б надати одну функцію на запуск, а дві інші — через місяць.\n\nКлієнт сказав, що затримка неприйнятна, але погодився на поетапний підхід за умови, що найважливішу функцію — дашборд — нададуть першою. Марк підсумував домовленість наприкінці дзвінка й того ж дня зафіксував її письмово.",
    glossary: [
      { en: "outright", uk: "одразу, категорично" },
      { en: "at full capacity", uk: "на повну потужність, повністю завантажені" },
      { en: "phased approach", uk: "поетапний підхід" },
    ],
    extra: {
      title: "A blunt email",
      text: "We can't do this. Your deadline is unrealistic and the budget is too low. If you want all these features, you need to pay more and wait longer. Let us know what you decide.",
      task: "Перепиши лист дипломатично: визнай інтерес клієнта, пом'якши «ні», запропонуй два умовні варіанти.",
    },
    questions: [
      q(
        "c1-11-r1",
        "How did Mark react to the request at first?",
        [
          "He refused outright",
          "He acknowledged the client's interest and explained constraints",
          "He agreed immediately",
        ],
        1,
        "Rather than refusing outright, Mark acknowledged…",
      ),
      q(
        "c1-11-r2",
        "What did they agree on?",
        [
          "A two-week delay",
          "A phased approach with the dashboard first",
          "Cancelling the project",
        ],
        1,
        "…agreed to the phased approach, provided that… the dashboard was delivered first.",
      ),
    ],
  },
  speaking: {
    topic: "Переговори з клієнтом про обсяг і терміни",
    prompt: tutorPrompt({
      level: "c1",
      topic: "negotiating scope, deadline and budget with a demanding client",
      focus:
        "diplomatic language (I'm afraid, would, could, slightly), conditional offers (If you could…, we would…), compromise (meet halfway, what if we…), recapping",
      steps: [
        "Play a demanding client who wants more features, an earlier deadline and a lower price.",
        "Be persistent: refuse my first offer, and only accept a reasonable compromise.",
        "Whenever I sound too direct or aggressive, stop and suggest a more diplomatic version.",
        "At the end, ask me to recap what we agreed, then give me feedback on diplomacy and clarity.",
      ],
      watch:
        "blunt refusals (No, impossible), missing conditionals in offers, 'If you will…', forgetting to recap, apologising too much",
      start:
        "Hi! Great news — our board loved the demo. We'd like to add three more features, and ideally launch two weeks earlier. That's doable, right?",
    }),
    phrases: [
      {
        en: "I understand that the date is important to you.",
        uk: "Я розумію, що дата для вас важлива.",
      },
      { en: "I'm afraid that would be very difficult.", uk: "На жаль, це було б дуже складно." },
      { en: "If you could…, we would be able to…", uk: "Якби ви могли…, ми змогли б…" },
      { en: "How about meeting halfway?", uk: "Як щодо компромісу?" },
      { en: "Let me just recap what we've agreed.", uk: "Дайте підсумую, про що ми домовилися." },
    ],
  },
  listening: [
    bc(
      "listening/b2/design-presentation",
      "A design presentation",
      "аудіювання B2",
      "Послухай, як спікер реагує на заперечення: які фрази пом'якшують незгоду?",
    ),
    bc(
      "speaking/b1/agreeing-disagreeing",
      "Agreeing and disagreeing",
      "говоріння B1",
      "Базові фрази згоди й незгоди — перетвори їх на дипломатичніші версії C1.",
    ),
  ],
};

/* --------------------------------- c1-12 ------------------------------- */

const c112 = cardsFor("c1-12");

const c1_12: Lesson = {
  id: "c1-12",
  level: "c1",
  title: "C1 review",
  goal: "Можу написати технічну статтю чи пост для блогу команди: правильний регістр, зв'язна структура, переконлива й обережна аргументація.",
  goals: [
    "поєднати номіналізацію, обережні формулювання й аргументацію в одному тексті;",
    "структурувати статтю: заголовок, лід, розділи, висновок;",
    "редагувати власний текст за чеклістом C1;",
    "підсумувати рівень C1.",
  ],
  minutes: 40,
  grammar: "Повторення рівня: регістр, зв'язність, аргументація",
  vocabulary: "Технічна стаття",
  dialogue: {
    title: "Blog post draft",
    setting: "Олена пише статтю для інженерного блогу. Марк читає вступ.",
    lines: [
      say(
        "Mark",
        "The intro is three paragraphs about the history of the project.",
        "Вступ — це три абзаци про історію проєкту.",
      ),
      say(
        "Olena",
        "I wanted to give context before the main idea.",
        "Хотіла дати контекст перед головною думкою.",
      ),
      say(
        "Mark",
        "Readers decide in two sentences whether to keep reading. What's the one thing they'll learn?",
        "Читачі за два речення вирішують, чи читати далі. Що головне вони дізнаються?",
      ),
      say(
        "Olena",
        '"How we cut our CI time from 40 minutes to 8 — and what we\'d do differently."',
        "«Як ми скоротили час CI з 40 хвилин до 8 — і що зробили б інакше».",
      ),
      say("Mark", "That's your title and your first line.", "Ось твій заголовок і перший рядок."),
    ],
    snag: "Олена почала статтю з ~~трьох абзаців історії~~. Англомовна стаття чи пост починається з **ліду** — одного-двох речень, які кажуть читачеві, що він дізнається й чому це варто прочитати. Контекст — уже після.",
  },
  theory: [
    h("Структура технічної статті"),
    table(
      ["Частина", "Що робить", "Приклад"],
      [
        ["Title", "обіцяє конкретну користь", "How we cut CI time from 40 to 8 minutes"],
        [
          "Lead",
          "1–2 речення: що й навіщо",
          "We made our pipeline five times faster. Here's how, and what we'd do differently.",
        ],
        ["Context", "коротко проблема", "By last spring, every PR waited 40 minutes for CI…"],
        [
          "Sections",
          "кожна — одна ідея з тематичним реченням",
          "1. Caching dependencies 2. Splitting tests 3. Removing flaky tests",
        ],
        [
          "Results",
          "цифри, обережні висновки",
          "Median CI time fell to 8 minutes, which suggests…",
        ],
        ["Takeaways", "що читач може застосувати", "If you try one thing, start with caching."],
      ],
    ),
    h("Чекліст C1 для власного тексту"),
    ex(
      ["Регістр: чи підходить тон читачам (блог ≠ RFC ≠ Slack)?", "c1-01, c1-07"],
      ["Обережність: чи не перебільшую (prove, always, best)?", "c1-02"],
      ["Цифри: by / to / from … to, точні дієслова тенденцій?", "c1-04"],
      ["Аргумент: чи визнано контраргумент?", "c1-05"],
      ["Зв'язність: тематичні речення, посилання назад, відоме → нове?", "c1-06"],
      ["Стислість: чи немає ланцюгів іменників і канцеляриту?", "c1-01"],
    ),
    tip(
      "Перечитай текст уголос: якщо речення важко вимовити на одному подиху — розбий його. Носії цінують ясність вище за складність.",
    ),
    trap(
      "Найпоширеніша помилка україномовних авторів на C1 — не граматика, а **довжина й порядок**: довгий вступ, головна думка наприкінці, речення на 40 слів. Англійською: головне — першим, одна думка — одне речення.",
    ),
    rule(
      "Технічна стаття: **конкретний заголовок → лід із користю → коротко контекст → розділи з тематичними реченнями → результати з обережними висновками → практичні поради**.",
    ),
  ],
  exercises: [
    choice(
      "c1-12-e1",
      "Найкращий заголовок статті:",
      [
        "Some thoughts about CI",
        "How we cut CI time from 40 to 8 minutes",
        "Our CI: a history from 2015",
      ],
      1,
      "Конкретна користь із цифрами.",
    ),
    choice(
      "c1-12-e2",
      "Найкращий лід:",
      [
        "In 2015, our company was founded in Kyiv.",
        "We made our pipeline five times faster. Here's how, and what we'd do differently.",
        "CI is an important part of software development.",
      ],
      1,
      "Лід каже, що читач дізнається.",
    ),
    choice(
      "c1-12-e3",
      "Обережний висновок:",
      [
        "This proves caching is always the answer.",
        "These results suggest that caching was the biggest single improvement.",
        "Caching is the best.",
      ],
      1,
      "suggest + конкретика.",
    ),
    choice(
      "c1-12-e4",
      "Стиль для інженерного блогу:",
      ["Дуже формальний, як RFC", "Нейтральний, дружній, конкретний", "Як чат у Slack"],
      1,
      "Блог — нейтральний і дружній, але без сленгу.",
    ),
    gap("c1-12-e5", "Median CI time fell ___ 40 to 8 minutes.", ["from"], "from … to …", [
      m("З … до … — from … to.", "since", "of"),
    ]),
    gap(
      "c1-12-e6",
      "___, splitting tests made debugging harder. However, … (слід визнати)",
      ["Admittedly", "Granted"],
      "Поступка — Admittedly.",
      [m("Поступка — Admittedly.", "Obviously", "Clearly")],
    ),
    gap(
      "c1-12-e7",
      "If you try one thing, start ___ caching.",
      ["with"],
      "start with — почати з.",
      [m("Почати з — start with.", "from", "by")],
    ),
    translate(
      "c1-12-e8",
      "Ось як ми це зробили і що зробили б інакше.",
      [
        "Here's how we did it and what we'd do differently",
        "Here is how we did it and what we would do differently",
      ],
      "Here's how… — типовий лід блогу.",
    ),
    translate(
      "c1-12-e9",
      "Результати свідчать, що кешування дало найбільше покращення.",
      [
        "The results suggest that caching gave the biggest improvement",
        "The results suggest that caching was the biggest improvement",
        "The results suggest caching gave the biggest improvement",
      ],
      "suggest — обережний висновок.",
    ),
    build(
      "c1-12-e10",
      "Кожен розділ починається з тематичного речення.",
      "Each section starts with a topic sentence",
      ["every", "begin"],
      "topic sentence — тематичне речення.",
    ),
    write(
      "c1-12-e11",
      "Напиши початок технічної статті (130–170 слів): заголовок, лід, короткий контекст і перший розділ про одне покращення у твоїй роботі. Перевір текст за чеклістом C1.",
      120,
      "How we halved our onboarding time\n\nNew engineers used to need ten days before their first meaningful pull request. Today it takes five. Here is what changed, and what we would do differently.\n\nContext\nBy last year, our setup guide had grown to forty pages, and most of it was outdated. New hires spent their first week fighting environment issues instead of learning the codebase.\n\n1. A single setup script\nThe biggest improvement came from replacing the guide with one script. Running it installs every dependency, configures access and starts the app locally. Admittedly, the script took two weeks to build and needs regular maintenance. However, it has reduced setup questions in our help channel by roughly 70%, which suggests the investment has already paid for itself.",
      "Перевір: конкретний заголовок, лід, тематичні речення, цифри з правильними прийменниками, Admittedly / However, обережний висновок.",
    ),
  ],
  cards: [
    c112(
      "hook",
      "hook",
      "зачіпка (на початку тексту)",
      "Start with a hook, not a history.",
      "Почни із зачіпки, а не з історії.",
      undefined,
      "hʊk",
    ),
    c112(
      "call-to-action",
      "call to action",
      "заклик до дії",
      "End the post with a call to action.",
      "Закінчи пост закликом до дії.",
    ),
    c112(
      "headline",
      "headline",
      "заголовок",
      "Write the headline last.",
      "Пиши заголовок останнім.",
      undefined,
      "ˈhedlaɪn",
    ),
    c112(
      "wordy",
      "wordy",
      "багатослівний",
      "The intro is too wordy.",
      "Вступ надто багатослівний.",
      undefined,
      "ˈwɜːrdi",
    ),
    c112(
      "proofread",
      "proofread",
      "вичитати (текст)",
      "Always proofread before publishing.",
      "Завжди вичитуй текст перед публікацією.",
      undefined,
      "ˈpruːfriːd",
    ),
    c112(
      "draft",
      "draft",
      "чернетка; писати чернетку",
      "Can you review my first draft?",
      "Можеш переглянути мою першу чернетку?",
    ),
    c112(
      "skim",
      "skim",
      "переглядати побіжно",
      "Most readers skim the article first.",
      "Більшість читачів спершу побіжно переглядають статтю.",
      undefined,
      "skɪm",
    ),
    c112(
      "subheading",
      "subheading",
      "підзаголовок",
      "Add a subheading every few paragraphs.",
      "Додавай підзаголовок через кожні кілька абзаців.",
      undefined,
      "ˈsʌbhedɪŋ",
    ),
  ],
  reading: {
    title: "Engineering blog: Why we stopped chasing 100% test coverage",
    text: "For three years, our team treated 100% test coverage as a goal. Last year, we dropped it. Here is why, and what we track instead.\n\nThe original idea was reasonable: more tests should mean fewer bugs. In practice, however, the last 10–15% of coverage came from tests that checked trivial code and broke whenever we refactored. Engineers spent hours maintaining them while real bugs slipped through in untested edge cases.\n\nWe now focus on two metrics. The first is coverage of critical paths, such as payments and authentication, which we keep close to 100%. The second is the number of bugs that reach production. Since the change, overall coverage has fallen from 98% to 84%, yet production bugs have dropped by roughly a third.\n\nAdmittedly, our data cover only one year and one product. Even so, they suggest that where you test matters more than how much.",
    translation:
      "Три роки наша команда вважала 100% покриття тестами метою. Торік ми від неї відмовилися. Ось чому — і що ми відстежуємо натомість.\n\nПочаткова ідея була слушною: більше тестів має означати менше багів. Однак на практиці останні 10–15% покриття давали тести, які перевіряли тривіальний код і ламалися при кожному рефакторингу. Інженери витрачали години на їх підтримку, тоді як справжні баги прослизали в непротестованих граничних випадках.\n\nТепер ми зосереджуємося на двох метриках. Перша — покриття критичних шляхів, як-от оплати й автентифікації, яке ми тримаємо близько 100%. Друга — кількість багів, що потрапляють у продакшен. Відтоді загальне покриття впало з 98% до 84%, проте кількість багів у продакшені скоротилася приблизно на третину.\n\nСлід визнати, наші дані охоплюють лише один рік і один продукт. Попри це вони свідчать, що важливіше, де тестувати, ніж скільки.",
    glossary: [
      { en: "test coverage", uk: "покриття тестами" },
      { en: "edge case", uk: "граничний випадок" },
      { en: "slip through", uk: "прослизнути" },
    ],
    extra: {
      title: "An introduction to rewrite",
      text: "In this article, which I decided to write after a lot of consideration and discussions with colleagues over several months, I would like to tell you about the experience that our team, which consists of seven people working in three countries, had during the implementation of the process of migration of our database infrastructure.",
      task: "Перепиши вступ як лід C1: не більше двох речень, головне — першим, без ланцюгів іменників.",
    },
    questions: [
      q(
        "c1-12-r1",
        "What happened to production bugs after the change?",
        ["They doubled", "They dropped by about a third", "They stayed the same"],
        1,
        "…production bugs have dropped by roughly a third.",
      ),
      q(
        "c1-12-r2",
        "What limitation do the authors acknowledge?",
        [
          "Their tests are slow",
          "Their data cover only one year and one product",
          "Coverage is too low",
        ],
        1,
        "Admittedly, our data cover only one year and one product.",
      ),
      q(
        "c1-12-r3",
        "What is the main conclusion?",
        [
          "Tests are useless",
          "Where you test matters more than how much",
          "100% coverage is essential",
        ],
        1,
        "…where you test matters more than how much.",
      ),
    ],
  },
  speaking: {
    topic: "Презентувати статтю на внутрішньому мітапі",
    prompt: tutorPrompt({
      level: "c1",
      topic:
        "presenting the main idea of a technical article or blog post I wrote (or would write) at an internal meetup, then answering questions",
      focus:
        "all of C1: register, nominalisation, hedging, describing numbers, argument with concession, cohesion and signposting",
      steps: [
        "Ask me to present the main idea of a technical article in three minutes: a strong opening, context, two or three points with numbers, and takeaways.",
        "Then ask three audience questions: one friendly, one sceptical about my data, one asking me to simplify for a non-technical listener.",
        "After my answers, give feedback using a C1 checklist: register, structure, hedging, numbers, concession, cohesion.",
        "Finish by asking me to give the one-sentence takeaway of my talk.",
      ],
      watch:
        "a long introduction before the main point, overclaiming, wrong prepositions with numbers, no concession, losing structure in long answers",
      start:
        "Welcome to our meetup! You have three minutes. What's your talk about, and why should we care?",
    }),
    phrases: [
      {
        en: "In the next three minutes, I'll show you how we…",
        uk: "За наступні три хвилини я покажу, як ми…",
      },
      { en: "The key takeaway is…", uk: "Головний висновок —…" },
      {
        en: "Admittedly, our data are limited. Even so, …",
        uk: "Слід визнати, наші дані обмежені. Попри це…",
      },
      { en: "To put it simply, …", uk: "Простіше кажучи, …" },
      { en: "That's a great question — let me clarify.", uk: "Чудове запитання — дайте уточню." },
    ],
  },
  listening: [
    {
      title: "What's wrong with your pa$$w0rd?",
      url: "https://www.ted.com/talks/lorrie_faith_cranor_what_s_wrong_with_your_pa_w0rd",
      source: "TED · Lorrie Faith Cranor",
      note: "Доповідь на основі дослідження. Відзнач структуру: проблема → дані → висновки → поради. Запиши три обережні формулювання.",
    },
    bc(
      "reading/b1/robot-teachers",
      "Robot teachers",
      "читання B1",
      "Перепиши текст як пост для блогу C1: лід, тематичні речення, обережний висновок.",
    ),
  ],
};

export const c1Unit2: Lesson[] = [c1_07, c1_08, c1_09, c1_10, c1_11, c1_12];
