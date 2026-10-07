import type { PhrasePack } from "./types";

/** Phrases for talking about AI systems and agents. */
export const phrasePacksAi: PhrasePack[] = [
  {
    id: "ph-ai-explain",
    title: "Пояснити ШІ простими словами",
    situation:
      "Клієнт або менеджер без технічної освіти питає, як працює ШІ-система і чого від неї чекати.",
    phrases: [
      {
        id: "ph-ai-explain:predicts",
        en: "In simple terms, the model predicts the most likely next word.",
        uk: "Простими словами, модель передбачає найімовірніше наступне слово.",
        note: "In simple terms — зручний початок будь-якого пояснення.",
      },
      {
        id: "ph-ai-explain:not-know",
        en: "It doesn't actually know facts; it has learned patterns from text.",
        uk: "Насправді вона не знає фактів — вона засвоїла закономірності з текстів.",
      },
      {
        id: "ph-ai-explain:agent-is",
        en: "An agent is a model that can take actions, not just answer questions.",
        uk: "Агент — це модель, яка може виконувати дії, а не лише відповідати на запитання.",
      },
      {
        id: "ph-ai-explain:intern",
        en: "Think of it as a fast intern who needs clear instructions.",
        uk: "Уявіть його як швидкого стажера, якому потрібні чіткі інструкції.",
        note: "Think of it as… — готова рамка для аналогії.",
      },
      {
        id: "ph-ai-explain:only-sees",
        en: "It only sees what we put in front of it.",
        uk: "Вона бачить лише те, що ми їй показуємо.",
      },
      {
        id: "ph-ai-explain:sound-confident",
        en: "It can sound confident and still be wrong.",
        uk: "Вона може звучати впевнено і все одно помилятися.",
      },
      {
        id: "ph-ai-explain:your-documents",
        en: "We connect it to your documents so the answers are based on real data.",
        uk: "Ми під'єднуємо її до ваших документів, щоб відповіді спиралися на реальні дані.",
        note: "Так пояснюють RAG без самого терміна.",
      },
      {
        id: "ph-ai-explain:good-bad",
        en: "It's good at drafting and summarising, and weak at exact calculations.",
        uk: "Вона добре пише чернетки й підсумки, але слабка в точних обчисленнях.",
        note: "Good at / weak at + іменник або -ing.",
      },
      {
        id: "ph-ai-explain:not-every-time",
        en: "It won't get it right every time, so we measure how often it does.",
        uk: "Вона не щоразу відповідатиме правильно, тому ми вимірюємо, як часто їй це вдається.",
      },
      {
        id: "ph-ai-explain:approves",
        en: "A person approves anything that costs money or can't be undone.",
        uk: "Усе, що коштує грошей або чого не можна скасувати, підтверджує людина.",
      },
      {
        id: "ph-ai-explain:start-small",
        en: "I'd start with one narrow task and expand from there.",
        uk: "Я б почав з одного вузького завдання, а далі розширював.",
      },
      {
        id: "ph-ai-explain:honest-limits",
        en: "To be honest about the limits, this part can't be fully automated yet.",
        uk: "Якщо чесно про обмеження, цю частину поки що не можна повністю автоматизувати.",
      },
    ],
  },
  {
    id: "ph-ai-team",
    title: "Агенти, промпти й евали в команді",
    situation:
      "Робочі обговорення з колегами: чому агент помилився, що показали евали, що міняти в промпті.",
    phrases: [
      {
        id: "ph-ai-team:wrong-tool",
        en: "The agent picked the wrong tool because the descriptions overlap.",
        uk: "Агент обрав не той інструмент, бо описи перетинаються.",
      },
      {
        id: "ph-ai-team:trace",
        en: "Let's look at the trace and see where it went off track.",
        uk: "Погляньмо на трейс і з'ясуймо, де він збився.",
        note: "Go off track — збитися з курсу.",
      },
      {
        id: "ph-ai-team:reproduce",
        en: "Can you reproduce it with the same input?",
        uk: "Можеш відтворити це з тим самим входом?",
      },
      {
        id: "ph-ai-team:ambiguous",
        en: "I think the instruction is ambiguous here.",
        uk: "Гадаю, інструкція тут неоднозначна.",
      },
      {
        id: "ph-ai-team:eval-case",
        en: "Let's add this failure to the eval set.",
        uk: "Додаймо цей збій до набору евалів.",
        note: "Кожен знайдений баг агента стає тестовим випадком.",
      },
      {
        id: "ph-ai-team:broke-others",
        en: "The new prompt fixes this case but breaks two others.",
        uk: "Новий промпт виправляє цей випадок, але ламає два інші.",
      },
      {
        id: "ph-ai-team:retrieval-problem",
        en: "It's a retrieval problem, not a model problem.",
        uk: "Це проблема пошуку, а не моделі.",
      },
      {
        id: "ph-ai-team:out-of-context",
        en: "It ran out of context halfway through the task.",
        uk: "Йому забракло контексту посеред завдання.",
        note: "Run out of + іменник: закінчитися, забракнути.",
      },
      {
        id: "ph-ai-team:cheaper-model",
        en: "Have we tried a cheaper model for this step?",
        uk: "Ми пробували дешевшу модель для цього кроку?",
      },
      {
        id: "ph-ai-team:hard-rule",
        en: "I'd rather enforce that in code than in the prompt.",
        uk: "Я б радше забезпечив це в коді, ніж у промпті.",
        note: "I'd rather + дієслово без to. Enforce — примусово забезпечити виконання правила.",
      },
      {
        id: "ph-ai-team:one-change",
        en: "Let's change one thing at a time and rerun the evals.",
        uk: "Міняймо по одній речі за раз і перезапускаймо евали.",
      },
      {
        id: "ph-ai-team:sample",
        en: "Ten examples aren't enough to draw a conclusion.",
        uk: "Десяти прикладів замало, щоб робити висновок.",
        note: "Draw a conclusion — дійти висновку.",
      },
    ],
  },
];
