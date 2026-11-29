import { drills, type LessonExtras } from "../extras";
import { ex, h, table, tip, warn } from "../kit";

export const c1Extras: Record<string, LessonExtras> = {
  "c1-01": {
    addTheory: [
      h("Іменник тягне свій прийменник"),
      table(
        ["Українською", "Англійською", "Не так"],
        [
          ["зростання цін / затримок", "an **increase in** prices", "~~an increase of prices~~"],
          ["попит на розробників", "**demand for** developers", "~~demand on developers~~"],
          ["причина збою", "the **reason for** the outage", "~~the reason of the outage~~"],
          [
            "вплив на продуктивність",
            "an **impact / effect on** performance",
            "~~influence to performance~~",
          ],
          ["рішення проблеми", "a **solution to** the problem", "~~a solution of the problem~~"],
          ["потреба в тестах", "a **need for** tests", "~~a need in tests~~"],
        ],
      ),
      warn(
        "Український родовий відмінок нанизується без кінця: «покращення якості обслуговування користувачів сервісу». Дослівно вийде ~~the improvement of the quality of the service of the users of the service~~. Розплутай дієсловом: **We want to serve our users better.** Іменний стиль доречний у звіті, а в повідомленні колезі звучить як канцелярит.",
      ),
    ],
    summary: {
      points: [
        "Номіналізація: decide → decision, fail → failure, available → availability.",
        "Легкі дієслова: carry out, lead to, result in, be driven by.",
        "Не більше 1–2 номіналізацій на речення; ланцюги іменників розплутуй.",
        "Дизайн-документ — формально; чат — розмовно; той самий зміст.",
      ],
      bridge: "Далі — обережні формулювання академічного стилю: **The results suggest that…**",
    },
    selfCheck: [
      { q: "Номіналізуй: We tested it carefully.", a: "**Careful testing was carried out.**" },
      {
        q: "Розплутай: the user permission configuration update process.",
        a: "Наприклад: **the process of updating user permissions**.",
      },
      {
        q: "Чим result in відрізняється від result from?",
        a: "result in + наслідок; result from + причина.",
      },
      {
        q: "Коли номіналізація шкодить?",
        a: "Коли утворює ланцюги іменників і робить текст довшим і важчим.",
      },
    ],
    drills: drills(
      "c1-01",
      "Дія стає іменником + легке дієслово (carry out, lead to, result in).",
      [
        "Ми провели перевірку безпеки.",
        "We carried out a security review",
        "We carried out a security audit",
      ],
      [
        "Рішення було зумовлене відгуками користувачів.",
        "The decision was driven by user feedback",
      ],
      [
        "Баг призвів до втрати даних.",
        "The bug resulted in data loss",
        "The bug resulted in a loss of data",
      ],
      [
        "Проблему вирішили оперативно.",
        "The issue was resolved promptly",
        "The problem was resolved promptly",
      ],
    ),
  },
  "c1-02": {
    addTheory: [
      h("Сила дієслова = сила даних"),
      table(
        ["Дані", "Дієслово", "Приклад"],
        [
          ["однозначні", "**show**", "The logs **show** that the job failed at 02:14."],
          ["переконливі, але непрямі", "**indicate**", "The metrics **indicate** a memory leak."],
          ["часткові", "**suggest**", "The survey **suggests** that users prefer dark mode."],
          ["майже ніколи в IT", "**prove**", "Тільки для математичного доведення."],
        ],
      ),
      warn(
        "Шкільні «очевидно, що…», «всім відомо…», «це доводить…» перекладаються як ~~It is obvious that~~, ~~Everybody knows~~, ~~This proves~~ — і читач чує тиск замість доводу. Покажи дані: **The benchmark shows a 30% drop.** Сильні дані заслуговують сильних слів: **The data clearly show…** — не пом'якшуй факт зайвими may.",
      ),
      warn(
        "«На мою думку» — не ~~according to me~~: according to посилається на **іншу** людину чи джерело (**According to the Stack Overflow survey (2024), …**). Свою позицію в тексті пиши **In my view, …** або **I argue that…**, у розмові — **I think…**.",
      ),
      tip(
        "«У статті розглядається…» — не ~~In this article is considered…~~ Підметом сміливо роби сам текст: **This article examines…**, **This report compares…**, **This RFC proposes…**",
      ),
    ],
    summary: {
      points: [
        "Факти — прямо, висновки — обережно: suggest, indicate, appear to, may, likely.",
        "Безособово: It is assumed that…, There is evidence that…, It remains unclear whether…",
        "Джерела: According to…, As X points out…",
        "prove — лише для беззаперечних доказів.",
      ],
      bridge: "Далі — як стисло й нейтрально переказати довгу дискусію.",
    },
    selfCheck: [
      {
        q: "Пом'якши: This proves the cache works.",
        a: "**This suggests that the cache is effective.**",
      },
      { q: "Як сказати «Залишається незрозумілим, чи…»?", a: "**It remains unclear whether…**" },
      { q: "Як послатися на документацію?", a: "**According to the documentation, …**" },
      {
        q: "Що краще в звіті: «It will fail» чи «It is likely to fail»?",
        a: "**It is likely to fail** — якщо немає повної певності.",
      },
    ],
    drills: drills(
      "c1-02",
      "Обережно: suggest / indicate / appear to / likely; безособово: It is… that.",
      [
        "Дані вказують, що користувачі віддають перевагу новому макету.",
        "The data indicate that users prefer the new layout",
        "The data suggest that users prefer the new layout",
        "The data indicate users prefer the new layout",
      ],
      [
        "Збій, схоже, спричинили повторні запити.",
        "The outage appears to have been caused by retries",
        "The outage seems to have been caused by retries",
      ],
      [
        "Загальновизнано, що невеликі релізи зменшують ризик.",
        "It is widely accepted that small releases reduce risk",
      ],
      ["Нова версія, ймовірно, стабільніша.", "The new version is likely to be more stable"],
    ),
  },
  "c1-03": {
    addTheory: [
      h("Дієслова переказу: відтінок і схема"),
      table(
        ["Дієслово", "Що додає", "Схема"],
        [
          ["**said / stated**", "нейтрально", "She said (that)…"],
          ["**pointed out**", "і ти з цим згоден", "He pointed out that the API was deprecated."],
          ["**claimed**", "можливо, це неправда", "The vendor claimed 99.99% uptime."],
          [
            "**admitted / denied**",
            "визнав неприємне / заперечив",
            "He admitted breaking the build. / She denied deleting the branch.",
          ],
          [
            "**suggested**",
            "запропонував",
            "She **suggested using** a queue. / She **suggested that we use** a queue.",
          ],
          [
            "**refused / agreed**",
            "відмовився / погодився",
            "They refused **to pay** for the upgrade.",
          ],
          ["**accused … of**", "звинуватив", "He accused me **of breaking** prod."],
        ],
      ),
      warn(
        "Українське «запропонував мені», «пояснив мені» тягне ~~He suggested me to come~~ і ~~She explained me the rule~~. Правильно: **He suggested that I come** / **He suggested coming**, **She explained the rule to me** — у explain людина йде через **to**.",
      ),
      warn(
        "«Заявив» в українських новинах нейтральне. Англійське **claimed** може додати сумнів, якого не було. Нейтрально — **said, stated, announced**. Бери claim, insist, admit лише тоді, коли маєш на увазі саме їхній відтінок.",
      ),
    ],
    summary: {
      points: [
        "Резюме: головне першим → позиції сторін → наступні кроки.",
        "Точні дієслова: argue, claim, point out, acknowledge, dismiss, question.",
        "Рамки: In short, The bottom line is, Opinions are divided on, It was agreed that.",
        "Своїми словами й без власної оцінки.",
      ],
      bridge: "Далі — цифри й графіки: **Latency rose sharply.**",
    },
    selfCheck: [
      {
        q: "З чого починається TL;DR?",
        a: "З головного: рішення, суперечки чи відкритого питання.",
      },
      {
        q: "Чим claim відрізняється від point out?",
        a: "claim — стверджувати (часто без доказів); point out — звернути увагу на факт.",
      },
      {
        q: "Як сказати «Думки розділилися щодо того, чи…»?",
        a: "**Opinions are divided on whether…**",
      },
      { q: "Чому повторюване said that — погано?", a: "Монотонно й не передає ставлення мовця." },
    ],
    drills: drills(
      "c1-03",
      "Головне першим; точні reporting verbs.",
      [
        "Коротко: реліз затримується.",
        "In short, the release is delayed",
        "In short the release is delayed",
      ],
      [
        "Прія звертає увагу, що ліцензії дорогі.",
        "Priya points out that the licenses are expensive",
        "Priya points out that the licenses are expensive",
        "Priya points out that licenses are expensive",
      ],
      ["Марк відкинув ідею як надто ризиковану.", "Mark dismissed the idea as too risky"],
      ["Спільної думки поки немає.", "There is no consensus yet"],
    ),
  },
  "c1-04": {
    addTheory: [
      h("by, to, at: різниця, відмітка, рівень"),
      ex(
        ["Latency fell **by** 15%.", "Затримка впала **на** 15% (різниця)."],
        ["Latency fell **to** 120 ms.", "Затримка впала **до** 120 мс (нова відмітка)."],
        [
          "Traffic peaked **at** 1,250 requests per second.",
          "Трафік досяг піку **на рівні** 1250 запитів/с.",
        ],
      ),
      warn(
        "«Виросли на 10%» — не ~~rose on 10%~~, а **rose by 10%**. «Виросли до 1200» — **rose to 1,200**, не ~~until 1,200~~: until — про час.",
      ),
      warn(
        "Дробову частину англійською відділяє **крапка**: **12.5%** (twelve point five percent). Кома відділяє тисячі: **1,050** — тисяча п'ятдесят, а не «одна ціла п'ятдесят». Перевіряй це в кожному звіті з цифрами.",
      ),
      tip(
        "«Утричі менше» дослівно дає ~~three times less~~ — у звіті це виправлять. Кажи через частку: **a third as many errors**, «удвічі менше» — **half as many users**, «удвічі більше» — **twice as many**.",
      ),
    ],
    summary: {
      points: [
        "Тенденції: rise, fall, peak, level off, fluctuate, double, halve.",
        "Швидкість: sharply, steadily, slightly — після дієслова; a sharp rise — прикметник.",
        "by — на скільки, to — до якого значення, at — пік, from … to — діапазон.",
        "Приблизно: roughly, just under, nearly doubled, well above.",
      ],
      bridge: "Далі — як побудувати переконливий аргумент.",
    },
    selfCheck: [
      { q: "200 → 250 мс. Rose by чи rose to 50 ms?", a: "**rose by 50 ms** (і **to 250 ms**)." },
      { q: "Як сказати «досягла піку 310 мс»?", a: "**It peaked at 310 ms.**" },
      {
        q: "Прислівник чи прикметник: There was a ___ (sharp) rise.",
        a: "Прикметник: **a sharp rise**.",
      },
      { q: "Як сказати «трохи менше 1%»?", a: "**just under 1%**" },
    ],
    drills: drills(
      "c1-04",
      "Дієслово тенденції + прислівник; by / to / at / from … to.",
      [
        "Затримка різко зросла на 40%.",
        "Latency rose sharply by 40%",
        "Latency increased sharply by 40%",
      ],
      [
        "Трафік досяг піку 9500 запитів на секунду.",
        "Traffic peaked at 9,500 requests per second",
        "Traffic peaked at 9500 requests per second",
      ],
      [
        "Наприкінці місяця зростання вирівнялося.",
        "Growth leveled off at the end of the month",
        "Growth leveled off at the end of the month",
      ],
      [
        "Частка помилок упала з 4% до 2%.",
        "The error rate fell from 4% to 2%",
        "The error rate dropped from 4% to 2%",
      ],
    ),
  },
  "c1-05": {
    addTheory: [
      warn(
        "Українське «, тому» тягне кому перед therefore: ~~Tests are slow, therefore we run them at night.~~ Therefore — прислівник, а не сполучник, і два речення комою не скріплює. Правильно: **…, so we run them at night.** або **Tests are slow. Therefore, we run them at night.** (чи крапка з комою: **slow; therefore, we…**).",
      ),
      warn(
        "«З іншого боку» в українській часто додає ще один плюс: «з одного боку, дешево, з іншого — зручно». Після **on the other hand** читач чекає **заперечення**. Для ще одного плюса: **It's cheap. In addition, it's easy to set up.**",
      ),
      tip(
        "Теза — одне речення з позицією, з якою можна сперечатися, наприкінці вступу. «У цьому есе я розгляну монорепозиторії» — тема без позиції. Позиція: **Monorepos make code reuse easier, but they demand strict tooling.** І замість кальки ~~As for me, I think~~ пиши **In my view, …**",
      ),
    ],
    summary: {
      points: [
        "Теза → довід → приклад → Admittedly (контраргумент) → However (відповідь) → On balance.",
        "Сильний довід — конкретний результат, слабкий — «всі так роблять».",
        "That said, Even so — утім, попри це.",
        "Висновок з умовою: provided that…, unless…",
      ],
      bridge: "Далі — як написати довгий зв'язний текст.",
    },
    selfCheck: [
      {
        q: "Чому «Everyone uses it» — слабкий довід?",
        a: "Це апеляція до популярності, а не доказ користі.",
      },
      { q: "Як чесно визнати контраргумент?", a: "**Admittedly, … However, …**" },
      { q: "Як почати зважений висновок?", a: "**On balance, …**" },
      { q: "Що означає outweigh?", a: "Переважувати: the benefits outweigh the costs." },
    ],
    drills: drills(
      "c1-05",
      "Admittedly — поступка; However / That said — відповідь; On balance — висновок.",
      [
        "Слід визнати, новий інструмент дорожчий.",
        "Admittedly, the new tool is more expensive",
        "Admittedly the new tool is more expensive",
      ],
      [
        "Утім, ризики керовані.",
        "That said, the risks are manageable",
        "That said the risks are manageable",
      ],
      [
        "Зваживши все, переваги переважають витрати.",
        "On balance, the benefits outweigh the costs",
        "On balance the benefits outweigh the costs",
      ],
      [
        "Інструмент окупиться за місяць.",
        "The tool will pay for itself in a month",
        "The tool will pay for itself within a month",
      ],
    ),
  },
  "c1-06": {
    addTheory: [
      warn(
        "Український рід підказує, на що вказує «він», і it ставлять так само впевнено: ~~The audit covered the new API, and it was successful.~~ Успішний аудит чи API? Коли є два кандидати, повтори іменник: **…, and the audit was successful.**",
      ),
      warn(
        "Канцелярит курсових не перекладають дослівно: «у даній роботі» — не ~~in the given paper~~, а **in this paper**; «вищезазначений» — не ~~the above-mentioned~~, а **this** + іменник; «в рамках даного дослідження» — **in this study**.",
      ),
      tip(
        "Одна річ — одна назва. Термін визначай при першій згадці, скорочення вводь у дужках: **Service Level Objective (SLO)**, далі тільки **SLO**. Шкільна звичка міняти слово на синонім (the survey → the study → the research) змушує читача думати, що це три різні документи.",
      ),
    ],
    summary: {
      points: [
        "Тематичне речення на початку кожного абзацу.",
        "Посилання назад: this approach, such issues, the former / the latter.",
        "Відоме → нове в кожному реченні.",
        "Переходи: Having covered…, This brings us to…, As mentioned above…",
      ],
      bridge: "Далі — жива розмовна англійська: **gonna, kinda, you know**.",
    },
    selfCheck: [
      { q: "Що таке тематичне речення?", a: "Перше речення абзацу, яке каже, про що він." },
      { q: "the former чи the latter — другий із двох?", a: "**the latter**" },
      { q: "Як перейти до наступного розділу?", a: "**Having covered X, we now turn to Y.**" },
      {
        q: "Чому повтори іменника — погано в англійському тексті?",
        a: "Звучить незграбно; заміни на it, this component, the API.",
      },
    ],
    drills: drills(
      "c1-06",
      "Тематичні речення, посилання назад, переходи.",
      [
        "Такий підхід зменшує навантаження на базу.",
        "This approach reduces the load on the database",
        "This approach reduces database load",
      ],
      [
        "Як згадано вище, усі секрети зберігаються у сховищі.",
        "As mentioned above, all secrets are stored in the vault",
        "As mentioned above all secrets are stored in the vault",
      ],
      [
        "Це підводить нас до питання безпеки.",
        "This brings us to the question of security",
        "This brings us to security",
      ],
      [
        "Docker — попередня умова для цього туторіалу.",
        "Docker is a prerequisite for this tutorial",
      ],
    ),
  },
  "c1-07": {
    addTheory: [
      warn(
        "**wanna** = want to, тому ~~She wanna go~~ — помилка: **She wants to go**. У **gonna** і **gotta** to вже всередині: ~~I'm gonna to call~~, ~~I gotta to go~~ — зайве to. І пам'ятай: gonna, wanna, lol — тільки для мовлення й чату, у листі клієнту пиши повністю.",
      ),
      table(
        ["Фраза", "Що означає насправді"],
        [
          ["**I'm good**, thanks. (на «Want some more pizza?»)", "ввічлива відмова: «ні, дякую»"],
          ["**Tell me about it.**", "«І не кажи!» — згода, а не прохання розповісти"],
          ["**Sounds good.** / **Works for me.**", "«Згода, підходить»"],
          ["**I'd love to.**", "«Залюбки» — to в кінці лишається"],
        ],
      ),
      tip(
        "Українські «е-е» і «ну» видають акцент раніше, ніж граматика. Заміни їх на **um, uh, well**. «Типу» в розмові — **like**, «коротше» — **anyway** або **long story short**.",
      ),
    ],
    summary: {
      points: [
        "gonna, wanna, gotta, kinda, dunno, lemme — розуміти всі.",
        "Еліпсис: Got it. Sounds good. Want some?",
        "Пом'якшувачі: I mean, kind of, you know, -ish.",
        "Розмовне — у чатах і дзвінках; у листах — повні форми.",
      ],
      bridge: "Далі — варіанти англійської й міжнародні команди.",
    },
    selfCheck: [
      { q: "Що означає dunno?", a: "don't know" },
      { q: "Природна відповідь на «Let's sync at 3?»", a: "**Sure, sounds good!**" },
      { q: "Що означає LGTM?", a: "Looks good to me — мені подобається (у код-рев'ю)." },
      { q: "Де не варто писати gonna?", a: "У ділових листах і документації." },
    ],
    drills: drills(
      "c1-07",
      "Природні розмовні відповіді.",
      ["Домовились!", "Sounds good", "Sounds good to me"],
      ["Мушу бігти.", "Gotta run", "I've got to run", "I have to run"],
      [
        "Це трохи складно.",
        "It's kind of complicated",
        "It's a bit complicated",
        "It's kinda complicated",
      ],
      [
        "Тобто воно працює, але повільно.",
        "I mean, it works, but it's slow",
        "I mean, it works but it's slow",
        "I mean it works, but it's slow",
      ],
    ),
  },
  "c1-08": {
    addTheory: [
      warn(
        "Не змішуй варіанти в одному тексті: **colour** і **center**, **organise** і **realized** — кожне слово правильне, а разом текст виглядає недбало. Обери один варіант (у нас — американський) і тримайся його. Перевірку орфографії в редакторі постав на **English (US)**.",
      ),
      tip(
        "«Туалет» в американському офісі — **restroom** (у кафе, офісі) або **bathroom** (удома): **Where's the restroom?** Слово toilet в США означає сам унітаз. Британці спокійно кажуть **toilet**, у розмові — **loo**.",
      ),
    ],
    summary: {
      points: [
        "Амер. vs брит.: apartment / flat, vacation / holiday, -ize / -ise, on / at the weekend.",
        "Індійська: prepone, revert (відповісти); ірландська: grand; австралійська: arvo, heaps.",
        "Перепитуй ввічливо: Could you clarify…? Just to make sure I understood…",
        "Одна норма в документі; міжнародна англійська — без ідіом.",
      ],
      bridge: "Далі — поширені робочі ідіоми.",
    },
    selfCheck: [
      { q: "Британське слово для apartment?", a: "**flat**" },
      { q: "Що означає «I'll revert» у листі колеги з Індії?", a: "Відповім." },
      { q: "Як ввічливо перепитати?", a: "**Could you clarify what you mean by…?**" },
      {
        q: "Як підтвердити домовленість?",
        a: "**Just to confirm: …** і письмовий підсумок після дзвінка.",
      },
    ],
    drills: drills(
      "c1-08",
      "Ввічливо перепитати, підтвердити, говорити просто.",
      [
        "Можете уточнити, що ви маєте на увазі?",
        "Could you clarify what you mean",
        "Can you clarify what you mean",
      ],
      [
        "Просто щоб підтвердити: дзвінок о третій?",
        "Just to confirm, the call is at three",
        "Just to confirm: the call is at three",
        "Just to confirm, the call is at 3",
      ],
      [
        "Вибачте, я не зрозумів останню частину.",
        "Sorry, I didn't follow the last part",
        "Sorry, I didn't catch the last part",
      ],
      [
        "Ми працюємо в п'яти часових поясах.",
        "We work across five time zones",
        "We work in five time zones",
      ],
    ),
  },
  "c1-09": {
    addTheory: [
      warn(
        "Огірок є в обох мовах, але означає різне. **as cool as a cucumber** — «незворушний, коли довкола паніка»: **She was as cool as a cucumber during the outage.** Це не «свіжий як огірочок».",
      ),
      warn(
        "Артиклі — частина ідіоми: **a piece of cake** (з a), **break the ice**, **under the weather** (з the). Друга часта помилка — злиття двох ідіом: ~~It's not my piece of cake~~ замість **It's not my cup of tea** («не моє»). Форму ідіоми не вигадуй — перевір у словнику.",
      ),
      tip(
        "Багато наших ідіом мають англійську пару з іншою картинкою: «коли рак на горі свисне» — **when pigs fly**, «убити двох зайців» — **kill two birds with one stone**, «голодний як вовк» — **I could eat a horse**. Перекладай зміст, а не образ.",
      ),
    ],
    summary: {
      points: [
        "Ідіому вчи цілою фразою зі значенням і прикладом.",
        "Розумій багато, вживай кілька — у розмові, не в документації.",
        "Не перекладай українські ідіоми дослівно.",
        "ballpark, low-hanging fruit, on the same page, cut corners, in the loop, back to the drawing board.",
      ],
      bridge: "Далі — кар'єрна англійська: резюме й співбесіда.",
    },
    selfCheck: [
      { q: "Що означає a ballpark figure?", a: "Приблизна оцінка." },
      { q: "Що означає back to the drawing board?", a: "Почати спочатку." },
      { q: "Як сказати «тримай мене в курсі»?", a: "**Keep me in the loop.**" },
      {
        q: "Чому ідіоми — погана ідея в специфікації для підрядника з іншої країни?",
        a: "Їх важко перекласти й легко неправильно зрозуміти.",
      },
    ],
    drills: drills(
      "c1-09",
      "Робочі ідіоми — цілою фразою.",
      [
        "Можеш дати приблизну оцінку?",
        "Can you give me a ballpark figure",
        "Could you give me a ballpark figure",
      ],
      [
        "Почнімо з легких задач.",
        "Let's start with the low-hanging fruit",
        "Let's go for the low-hanging fruit first",
      ],
      [
        "На тестуванні не можна халтурити.",
        "We can't cut corners on testing",
        "We cannot cut corners on testing",
      ],
      [
        "Редизайн поки відкладено.",
        "The redesign is on the back burner for now",
        "The redesign is on the back burner",
      ],
    ),
  },
  "c1-10": {
    addTheory: [
      warn(
        "«Комунікабельний» — не ~~communicable~~ (це «заразний»: a communicable disease), а **good at communicating with clients**. «Стресостійкий» — не ~~stress-resistant~~ (звучить як властивість чохла для телефона), а **I stay calm under pressure** — і краще з прикладом.",
      ),
      table(
        ["Слабко", "Сильно: дієслово дії + результат"],
        [
          [
            "Responsible for testing.",
            "**Automated** 300 regression tests, **cutting** release time by two days.",
          ],
          ["Worked with new developers.", "**Mentored** three junior developers."],
          ["I just helped with the migration.", "**I led** the migration of 40 services."],
        ],
      ),
      tip(
        "Резюме в США — одна-дві сторінки без фото, віку й сімейного стану. На співбесіді говори **I**, а не we, і розповідай історії з результатом. **just** («I just fixed some bugs») звучить як вибачення — прибери його.",
      ),
    ],
    summary: {
      points: [
        "Рядок резюме: сильне дієслово + що + результат у цифрах.",
        "led, built, designed, launched, cut, automated, mentored, delivered.",
        "STAR: Situation, Task, Action (найдовша), Result.",
        "Зарплата: діапазон + обґрунтування; Is there any flexibility on…?",
      ],
      bridge: "Далі — переговори й дипломатія.",
    },
    selfCheck: [
      {
        q: "Перепиши сильніше: Responsible for performance.",
        a: "Наприклад: **Cut page load time by 40% by introducing caching.**",
      },
      { q: "Яка частина STAR найдовша?", a: "Action — що зробив саме ти." },
      { q: "Минуле від lead?", a: "**led**" },
      {
        q: "Як упевнено назвати очікування щодо зарплати?",
        a: "**Based on my experience, I'm looking for a range of…**",
      },
    ],
    drills: drills(
      "c1-10",
      "Сильне дієслово + що + результат.",
      [
        "Я скоротив час завантаження на 40%.",
        "I cut load time by 40%",
        "I reduced load time by 40%",
        "I cut the load time by 40%",
      ],
      [
        "Я був наставником для двох джуніорів.",
        "I mentored two junior developers",
        "I mentored two juniors",
      ],
      [
        "Ми здали проєкт на два тижні раніше.",
        "We delivered the project two weeks early",
        "We delivered the project two weeks ahead of schedule",
      ],
      ["Чи є гнучкість щодо дати початку?", "Is there any flexibility on the start date"],
    ),
  },
  "c1-11": {
    summary: {
      points: [
        "Визнати → пом'якшити → умова → запитати.",
        "I'm afraid that would be difficult; That's a bit more than we'd budgeted for.",
        "If you could…, we would…; provided that…; What if we…?",
        "Наприкінці — recap і письмове підтвердження.",
      ],
      bridge: "Останній урок C1 — технічна стаття й повторення рівня.",
    },
    selfCheck: [
      {
        q: "Дипломатично скажи «ні».",
        a: "Наприклад: **I'm afraid that would be very difficult within this timeline.**",
      },
      {
        q: "Побудуй умовну пропозицію.",
        a: "**If you could extend the deadline, we would include the chat.**",
      },
      { q: "Як запропонувати компроміс?", a: "**How about meeting halfway?**" },
      {
        q: "Чим закінчити переговори?",
        a: "**Let me just recap what we've agreed** — і письмове підтвердження.",
      },
    ],
    drills: drills(
      "c1-11",
      "Пом'якшення, умовні пропозиції, компроміс.",
      [
        "Чи можемо переглянути обсяг робіт?",
        "Could we revisit the scope",
        "Can we revisit the scope",
      ],
      [
        "На жаль, це буде неможливо.",
        "I'm afraid that won't be possible",
        "I'm afraid that will not be possible",
        "I'm afraid it won't be possible",
      ],
      [
        "Як щодо компромісу щодо ціни?",
        "How about meeting halfway on the price",
        "Could we meet halfway on the price",
      ],
      ["Зафіксуймо домовленість письмово.", "Let's put the agreement in writing"],
    ),
  },
  "c1-12": {
    summary: {
      points: [
        "Конкретний заголовок і лід — що читач дізнається.",
        "Розділи з тематичними реченнями, цифри з правильними прийменниками.",
        "Обережні висновки й визнаний контраргумент.",
        "C1 пройдено: регістр, номіналізація, обережність, дані, аргументація, зв'язність, жива мова, кар'єра, переговори.",
      ],
      bridge: "Наступний крок — тест рівня C1. Далі C2: **Same news, three tones**.",
    },
    selfCheck: [
      { q: "Що таке лід?", a: "Перші 1–2 речення статті: що читач дізнається й навіщо." },
      {
        q: "Назви три пункти чекліста C1.",
        a: "Наприклад: регістр, обережність висновків, зв'язність.",
      },
      {
        q: "Найчастіша помилка україномовних авторів на C1?",
        a: "Довгий вступ і головна думка наприкінці.",
      },
      { q: "Чим закінчити технічну статтю?", a: "Практичними порадами (takeaways)." },
    ],
    drills: drills(
      "c1-12",
      "Лід, тематичні речення, обережні висновки.",
      [
        "Головний висновок — почати з малого.",
        "The key takeaway is to start small",
        "The main takeaway is to start small",
      ],
      [
        "Завжди вичитуй текст перед публікацією.",
        "Always proofread before publishing",
        "Always proofread your text before publishing",
      ],
      ["Пиши для аудиторії, а не для себе.", "Write for your audience, not for yourself"],
      [
        "Можеш переглянути мою першу чернетку?",
        "Can you review my first draft",
        "Could you review my first draft",
      ],
    ),
  },
};
