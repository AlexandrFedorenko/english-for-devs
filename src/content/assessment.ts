import { z } from "zod";
import { PracticeSkill } from "./practice";
import { levelIds, type LevelId } from "./types";

/** Skills measured by the skill check (all practice skills except fluency). */
export const AssessmentSkill = PracticeSkill.exclude(["fluency"]);
export type AssessmentSkill = z.infer<typeof AssessmentSkill>;

export const TaskRating = z.enum(["independent", "supported", "not-yet"]);
export type TaskRating = z.infer<typeof TaskRating>;

export const taskRatings: Record<TaskRating, string> = {
  independent: "Виконав самостійно",
  supported: "Виконав із підказками",
  "not-yet": "Поки не вдалося",
};

type Question = {
  prompt: string;
  options: readonly [string, string, string];
  correct: 0 | 1 | 2;
};
type InputTask = { text: string; questions: readonly [Question, Question] };
type OutputTask = { prompt: string; checks: readonly string[] };

type Assessment = {
  listening: InputTask;
  reading: InputTask;
  writing: OutputTask;
  speaking: OutputTask;
};

function question(
  prompt: string,
  options: Question["options"],
  correct: Question["correct"],
): Question {
  return { prompt, options, correct };
}

export const assessments: Record<LevelId, Assessment> = {
  a0: {
    listening: {
      text: "Hi! I'm Tom. I am from London. My phone number is six, zero, two.",
      questions: [
        question("Де живе чи звідки Том?", ["З Парижа", "З Лондона", "З Рима"], 1),
        question("Який номер він назвав?", ["602", "620", "206"], 0),
      ],
    },
    reading: {
      text: "My name is Anna. I work in a café. My sister works in a school.",
      questions: [
        question("Де працює Анна?", ["У школі", "У лікарні", "У кав'ярні"], 2),
        question("Хто працює в школі?", ["Анна", "Її сестра", "Її друг"], 1),
      ],
    },
    writing: {
      prompt: "Новий колега просить тебе представитися в чаті. Напиши 2–3 прості речення.",
      checks: ["Назви своє ім'я.", "Напиши, звідки ти або ким працюєш."],
    },
    speaking: {
      prompt: "Ти вперше зустрів колегу. Привітайся й представся вголос.",
      checks: ["Скажи привітання й своє ім'я.", "Постав просте запитання про ім'я співрозмовника."],
    },
  },
  a1: {
    listening: {
      text: "Hi, Alex. The team meeting is on Tuesday at ten. We usually meet upstairs, but this time please wait in the main hall.",
      questions: [
        question(
          "Коли зустріч?",
          ["У четвер о десятій", "У вівторок об одинадцятій", "У вівторок о десятій"],
          2,
        ),
        question("Де треба зачекати?", ["Нагорі", "У головному холі", "Біля входу"], 1),
      ],
    },
    reading: {
      text: "The office kitchen closes at two today. After two, you can get tea and coffee in the meeting room. Please bring your own cup.",
      questions: [
        question("Що зачиняється о другій?", ["Кухня", "Переговорна", "Офіс"], 0),
        question("Що треба взяти із собою?", ["Чай", "Картку доступу", "Чашку"], 2),
      ],
    },
    writing: {
      prompt: "Напиши колезі коротке повідомлення. Запропонуй зустрітися після обіду.",
      checks: ["Вкажи час і місце.", "Попроси підтвердити, що час підходить."],
    },
    speaking: {
      prompt: "Опиши вголос типовий робочий ранок у трьох-чотирьох реченнях.",
      checks: [
        "Назви щонайменше дві звичні дії.",
        "Скажи, коли робиш одну з них.",
        "Постав співрозмовнику одне запитання на цю тему.",
      ],
    },
  },
  a2: {
    listening: {
      text: "I booked a table for six on Friday, but Marta can’t get there before seven. I called the restaurant and moved the booking to half past seven. It’s still the same place on Market Street.",
      questions: [
        question(
          "Чому перенесли бронювання?",
          [
            "Марта не встигає до початкового часу",
            "Ресторан зачиняється о сьомій",
            "Змінилася адреса",
          ],
          0,
        ),
        question("На котру зараз заброньовано столик?", ["18:00", "19:00", "19:30"], 2),
      ],
    },
    reading: {
      text: "Please use the side entrance on Wednesday. Workers are replacing the front doors, so the main entrance will be closed until four. If you need a visitor pass, call reception when you arrive.",
      questions: [
        question(
          "Чому треба зайти збоку?",
          ["Ресепшн переїхав", "Замінюють вхідні двері", "Бічний вхід зачиниться о четвертій"],
          1,
        ),
        question(
          "Що зробити, якщо потрібна перепустка?",
          ["Зателефонувати на ресепшн", "Прийти після четвертої", "Передати її колезі"],
          0,
        ),
      ],
    },
    writing: {
      prompt:
        "Домовлену зустріч доводиться перенести. Напиши повідомлення з поясненням і новою пропозицією.",
      checks: [
        "Назви коротку причину.",
        "Запропонуй новий час.",
        "Попроси відповісти, чи підходить він.",
      ],
    },
    speaking: {
      prompt: "Розкажи колезі про невелику проблему, яку ти вирішив учора.",
      checks: [
        "Опиши, що сталося.",
        "Розкажи, що ти зробив.",
        "Назви результат і постав одне уточнювальне запитання.",
      ],
    },
  },
  b1: {
    listening: {
      text: "Quick update. The export works for small reports, but large files still time out. Nadia is testing a fix this afternoon. If it passes, we’ll release it tomorrow morning. Until then, please ask customers to split their reports by month.",
      questions: [
        question(
          "На чому ще виникає помилка?",
          ["На малих звітах", "На великих файлах", "На всіх звітах"],
          1,
        ),
        question(
          "Що запропонувати клієнтам зараз?",
          ["Зачекати до ранку", "Змінити формат файлу", "Розділити звіти за місяцями"],
          2,
        ),
      ],
    },
    reading: {
      text: "We planned to roll out the new dashboard to all users on Monday. During the pilot, several users on older phones said that charts took too long to load. The team will keep the pilot open for another week while it improves loading times. Existing participants can continue using the dashboard.",
      questions: [
        question(
          "Чому відклали загальний запуск?",
          [
            "Нові користувачі втратили доступ",
            "Виникла проблема із завантаженням графіків",
            "Команда закриває пілот",
          ],
          1,
        ),
        question(
          "Що буде з учасниками пілоту?",
          [
            "Вони збережуть доступ",
            "Їх попросять змінити телефони",
            "Вони отримають доступ у понеділок",
          ],
          0,
        ),
      ],
    },
    writing: {
      prompt: "Напиши короткий коментар у задачі про затримку. Адресат ще нічого про неї не знає.",
      checks: [
        "Поясни проблему та її наслідок для користувача.",
        "Назви наступний крок або час нового оновлення.",
        "Попроси про одну конкретну дію, якщо вона потрібна.",
      ],
    },
    speaking: {
      prompt: "За хвилину підсумуй команді два варіанти вирішення проблеми й порекомендуй один.",
      checks: [
        "Стисло представ обидва варіанти.",
        "Назви перевагу чи недолік кожного.",
        "Поясни свій вибір і запроси запитання.",
      ],
    },
  },
  b2: {
    listening: {
      text: "I wouldn’t say the migration is blocked. We can move the low-traffic accounts on Thursday as planned. What concerns me is switching enterprise accounts before we rehearse the rollback. If we can’t book a rehearsal this week, I’d rather delay that part than ask the support team to improvise.",
      questions: [
        question(
          "Що спікер пропонує зробити в четвер?",
          ["Перенести всі акаунти", "Скасувати весь перехід", "Перенести акаунти з малим трафіком"],
          2,
        ),
        question(
          "За якої умови він готовий відкласти частину переходу?",
          [
            "Якщо не буде репетиції відкату",
            "Якщо малий трафік зросте",
            "Якщо підтримка попросить допомоги",
          ],
          0,
        ),
      ],
    },
    reading: {
      text: "The support team welcomed the new search tool because it surfaced relevant articles more quickly. However, satisfaction rose only in teams whose articles were already up to date. Rather than rolling the tool out everywhere, the proposal recommends improving article ownership first and then repeating the trial in a more representative group.",
      questions: [
        question(
          "Чим обмежений позитивний результат?",
          [
            "Пошук пришвидшився лише на старих пристроях",
            "Задоволеність зросла лише в окремих командах",
            "Команди користувалися різними інструментами",
          ],
          1,
        ),
        question(
          "Що пропонують зробити перед новим випробуванням?",
          [
            "Розгорнути інструмент для всіх",
            "Замінити групу підтримки",
            "Налагодити відповідальність за актуальність статей",
          ],
          2,
        ),
      ],
    },
    writing: {
      prompt:
        "Напиши коротку рекомендацію щодо запуску нової функції. Продуктова команда хоче запуск цього тижня, а в тебе є сумніви.",
      checks: [
        "Визнай аргумент команди.",
        "Поясни конкретний ризик і компроміс.",
        "Запропонуй критерій або умову, за якої можна запускати.",
      ],
    },
    speaking: {
      prompt:
        "На обговоренні пропонують відразу замінити інструмент команди. Аргументовано запропонуй поетапний перехід.",
      checks: [
        "Визнай причину, з якої хочуть швидкої заміни.",
        "Назви суттєвий компроміс і запропонуй план.",
        "Відповідай вголос на заперечення «це займе більше часу».",
      ],
    },
  },
  c1: {
    listening: {
      text: "To be fair, the outage wasn’t caused by the deploy itself. What tipped us over was a retry storm: every client backed off at the same interval, so the load came in waves. We’ve since added jitter, and while I wouldn’t call the problem solved, the peaks are now a fraction of what they were.",
      questions: [
        question(
          "Що стало безпосередньою причиною збою?",
          ["Сам деплой", "Одночасні повторні запити клієнтів", "Нестача серверів"],
          1,
        ),
        question(
          "Як спікер оцінює ситуацію зараз?",
          [
            "Проблему повністю розв'язано",
            "Стало значно краще, але це ще не остаточне рішення",
            "Нічого не змінилося",
          ],
          1,
        ),
      ],
    },
    reading: {
      text: "Although the pilot reported a 30% reduction in onboarding time, the figure should be treated with caution. Participants were volunteers who were arguably more motivated than average, and the comparison group used an older version of the documentation. A controlled rollout to two randomly selected teams would allow a far more reliable estimate.",
      questions: [
        question(
          "Чому авторові бракує довіри до результату?",
          [
            "Цифру взяли з іншого дослідження",
            "Учасники й умови порівняння не були репрезентативними",
            "Пілот тривав надто довго",
          ],
          1,
        ),
        question(
          "Що автор пропонує?",
          [
            "Скасувати новий онбординг",
            "Опублікувати результат як є",
            "Контрольований запуск у випадково обраних командах",
          ],
          2,
        ),
      ],
    },
    writing: {
      prompt:
        "Напиши резюме (120–150 слів) суперечки в команді: одні хочуть переписати сервіс, інші — поступово рефакторити.",
      checks: [
        "Нейтрально перекажи обидві позиції своїми словами.",
        "Закінчи обережною рекомендацією з умовою.",
        "Абзаци зв'язані: тематичні речення й посилання назад.",
      ],
    },
    speaking: {
      prompt:
        "За дві хвилини переконай скептичного колегу, що команді потрібні code review з двома погодженнями.",
      checks: [
        "Теза, два доводи з прикладами, відповідь на заперечення.",
        "Природні розмовні зв'язки й пом'якшення, без зачитаного тексту.",
      ],
    },
  },
  c2: {
    listening: {
      text: "Oh, it’s a brilliant plan — provided nobody needs to sleep for the next three weeks. Look, I’m not saying we shouldn’t ship it. I’m saying that if we promise the client everything by the twelfth, we’ll be spending January apologizing for what we cut. Let’s promise less and actually deliver it.",
      questions: [
        question(
          "Як спікер насправді оцінює план?",
          ["Щиро захоплюється ним", "Вважає його нереалістичним", "Байдужий до нього"],
          1,
        ),
        question(
          "Що він пропонує?",
          ["Скасувати реліз", "Обіцяти менше й виконати обіцяне", "Найняти більше людей"],
          1,
        ),
      ],
    },
    reading: {
      text: "The Licensee shall not, save as expressly permitted herein, sublicense the Software. Notwithstanding the foregoing, the Licensee may make the Software available to its affiliates, provided that such affiliates are bound by obligations no less protective than those set out in this Agreement.",
      questions: [
        question(
          "Чи може ліцензіат передати програму афілійованим компаніям?",
          [
            "Ні, ніколи",
            "Так, якщо вони дотримуються не менш суворих умов",
            "Так, без жодних умов",
          ],
          1,
        ),
        question(
          "Що означає save as expressly permitted herein?",
          [
            "За винятком того, що прямо дозволено в цьому договорі",
            "Після збереження копії договору",
            "Лише з письмового дозволу суду",
          ],
          0,
        ),
      ],
    },
    writing: {
      prompt:
        "Перепиши технічне пояснення збою (дано тобою самим) у три версії: для команди, клієнта й ради директорів, по 60–80 слів.",
      checks: [
        "Той самий зміст, різні регістр і рівень деталей.",
        "Точний вибір слів без повторів і канцеляризмів.",
        "Кожна версія закінчується чітким наступним кроком.",
      ],
    },
    speaking: {
      prompt:
        "Проведи двохвилинний виступ на командному заході: подякуй команді за складний реліз із легким гумором.",
      checks: [
        "Структура: зачіпка, головна думка, сильний кінець.",
        "Доречний гумор або іронія, природний темп і паузи.",
      ],
    },
  },
};

export function recommendedLevel(level: LevelId, rating: TaskRating): LevelId {
  const index = levelIds.indexOf(level);
  return rating === "independent" ? level : levelIds[Math.max(0, index - 1)];
}
