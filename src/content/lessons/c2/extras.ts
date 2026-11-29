import type { LessonExtras } from "../extras";
import { table, tip, warn } from "../kit";

/** C2 lessons are written inline; this adds the points from the book check. */
export const c2Extras: Record<string, LessonExtras> = {
  "c2-01": {
    addTheory: [
      warn(
        "Латинське слово здається надійнішим, бо схоже на українське й звучить «розумно». Звідси повідомлення колезі ~~I will inform you when I arrive~~ — як оголошення на вокзалі. Колезі: **I'll let you know when I get there.** Фразове дієслово (**put off**) нижче за регістром, латинське (**postpone**) нейтрально-офіційне, канцелярське (**defer**) — найвище.",
      ),
      tip(
        "**Please send me the file** — нормальне ввічливе прохання: please пом'якшує наказовий спосіб. Ще м'якше — дистанцією: **Could you send me the file?**, **I was wondering if you could…** Чим вищий регістр, тим більше дистанції.",
      ),
    ],
  },
  "c2-02": {
    addTheory: [
      table(
        ["Слово", "Відтінок", "Приклад"],
        [
          ["**big**", "розмовне, може додавати емоцію", "a **big** mistake"],
          ["**large**", "розмір і кількість, нейтрально", "a **large** dataset"],
          ["**great**", "ступінь, значення, якість", "a **great** deal of time"],
        ],
      ),
      warn(
        "«Сильний» тягне strong усюди: ~~strong rain~~, ~~strong traffic~~, ~~a strong cold~~. Правильно: **heavy rain**, **heavy traffic**, **a bad cold**. Strong працює з **coffee, wind, password, argument**. Колокації з української не виводяться — **high prices**, **a wide selection**, **highly unlikely**.",
      ),
      warn(
        "~~I had a possibility to work in Berlin~~ — калька. Нагода — **opportunity** або **chance**: **I had the opportunity to work in Berlin.** **possibility** — те, що може статися: **There's a possibility of downtime.**",
      ),
      tip(
        "Конотація — оцінка понад значення. **cheap flights** — нейтрально, а **It looks cheap** — «дешевка». Про ціну без оцінки — **inexpensive, affordable**. Так само **slim** хвалить, **thin** описує, **skinny** критикує.",
      ),
    ],
  },
  "c2-03": {
    addTheory: [
      warn(
        "Not only… but also та either… or ставлять перед **однаковими** частинами: ~~She not only writes Go but also Rust~~ (після not only — дієслово, після but also — іменник). Правильно: **She writes not only Go but also Rust.** Так само рівна форма в переліку: **testing, deploying, and monitoring** — усі на -ing.",
      ),
      tip(
        "Канцелярит з української: «у зв'язку з тим, що» — **because / since**, не ~~in connection with the fact that~~; «на даний момент» — **now / currently**; «здійснювати перевірку» — **check**. Дію став у дієслово, діяча — у підмет: не ~~The implementation of the fix was done by the team~~, а **The team fixed it.**",
      ),
      tip(
        "Правиш текст за два проходи: спершу викресли слова, без яких зміст не змінюється, потім перевір останнє слово кожного речення — головне має стояти в кінці.",
      ),
    ],
  },
  "c2-04": {
    addTheory: [
      warn(
        "Звично казати «автор пише, що…», навіть коли це слова героя. ~~The author says he hates meetings~~ приписує письменникові чужі слова. Про голос оповіді: **The narrator says…**, про героя — **The main character feels…** Про сюжет пишуть у теперішньому часі: **In the last scene, she deletes the repo.**",
      ),
      tip(
        "Образ перевіряй за словником, перш ніж перенести: офіс на виду в усіх — **a fishbowl**, не ~~an aquarium~~; «як білка в колесі» — **like a hamster on a wheel**. Невласне пряма мова — думка героя без лапок, у третій особі й з кроком назад у часі, але tomorrow лишається: **Tomorrow was the release. Was she ready?**",
      ),
    ],
  },
  "c2-05": {
    addTheory: [
      table(
        ["Слово", "Що означає"],
        [
          ["**shall** / **must**", "обов'язок: The Contractor **shall** deliver the source code."],
          ["**may**", "право: The Client **may** terminate this Agreement."],
          ["**shall not** / **may not**", "заборона"],
          ["**should**", "лише порада — у договорі не годиться"],
        ],
      ),
      warn(
        "«Виконавець повинен» тягне до should: ~~The Contractor should fix critical bugs within 24 hours~~ — звучить як побажання. Обов'язок — **shall** або **must**.",
      ),
      warn(
        "**Notwithstanding X** — цей пункт головніший за X. **Subject to X** — головніший X. Рука тягнеться прочитати навпаки, тож перевіряй двічі. А hereby і shall у звичайному листі звучать як повістка до суду: колезі достатньо **We'll sign the contract on Friday.**",
      ),
    ],
  },
  "c2-06": {
    addTheory: [
      warn(
        "Українські побажання часто в наказовому способі: «не хворій», «не зникай», «не сумуй». Дослівні ~~Don't be sick~~ і ~~Don't disappear~~ не працюють. Кажи **Get well soon!**, **Keep in touch!**, **Take care!** «Носи на здоров'я» — **I hope you enjoy it!**",
      ),
      tip(
        "Те саме в зворотний бік: з англійської не перенось готові звороти. It makes sense — не «це має сенс», а «логічно»; I'm afraid — не «боюся», а «на жаль»; I'm fine — «усе гаразд». Посередник тримається слухача, а не тексту, і рухає тон в обидва боки: українську прямоту пом'якшує, англійський захват приглушує.",
      ),
    ],
  },
  "c2-07": {
    addTheory: [
      tip(
        "Рівне **Thanks.** без тепла в голосі англійською може прозвучати холодно чи саркастично. Щире — **Thanks!**, **Thanks so much!** У переписці сарказм губиться: якщо не впевнений, що колега зчитає іронію, пиши прямо. На каламбур (dad joke) відповідають стогоном або **I see what you did there**, а не поясненням.",
      ),
    ],
  },
  "c2-08": {
    addTheory: [
      table(
        ["Українською", "Англійською", "Не так"],
        [
          ["сказати тост", "**propose / make / give a toast**", "~~say a toast~~"],
          [
            "піднімаю келих за Мію",
            "**Let's raise a glass to Mia!** / **Here's to Mia!**",
            "~~raise a glass for~~",
          ],
          ["За Мію!", "**To Mia!**", "~~For Mia!~~"],
        ],
      ),
      tip(
        "Американський тост — дві-три хвилини: хто ти, одна історія, побажання і **Please raise your glasses. To the team!** Жарт у тості — над собою або добрий; вік, колишні й жарти «для своїх» лишаються за кадром.",
      ),
    ],
  },
};
