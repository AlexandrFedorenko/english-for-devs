import { z } from "zod";

/** CEFR-aligned level ids. A0 is a short "starter" level before A1. */
export const levelIds = ["a0", "a1", "a2", "b1", "b2", "c1", "c2"] as const;
export const LevelId = z.enum(levelIds);
export type LevelId = z.infer<typeof LevelId>;

/* ----------------------------- Flashcards ----------------------------- */

export const CardSchema = z.object({
  /** Globally unique, stable id: "<lessonId>:<slug>". Progress is keyed by it. */
  id: z.string().min(3),
  en: z.string().min(1),
  uk: z.string().min(1),
  /** Simplified pronunciation hint (IPA). */
  ipa: z.string().optional(),
  /** Example sentence that contains `en` exactly once (used as a cloze). */
  example: z.string().min(1),
  exampleUk: z.string().min(1),
  /** Memory hook: association, false friend warning, collocation. */
  note: z.string().optional(),
});
export type Card = z.infer<typeof CardSchema>;

/* ------------------------------ Phrasebook ---------------------------- */

export const PhraseSchema = z.object({
  /** "<packId>:<slug>" — doubles as the flashcard id. */
  id: z.string().min(3),
  en: z.string().min(1),
  uk: z.string().min(1),
  note: z.string().optional(),
});
export type Phrase = z.infer<typeof PhraseSchema>;

export const PhrasePackSchema = z.object({
  id: z.string().regex(/^ph-[a-z-]+$/),
  title: z.string(),
  situation: z.string(),
  phrases: z.array(PhraseSchema).min(5),
});
export type PhrasePack = z.infer<typeof PhrasePackSchema>;

/* ------------------------------ Word packs ---------------------------- */

export const WordPackSchema = z.object({
  id: z.string().regex(/^w-[a-z0-9-]+$/),
  level: LevelId,
  title: z.string(),
  description: z.string(),
  words: z.array(CardSchema).min(10),
});
export type WordPack = z.infer<typeof WordPackSchema>;

/* --------------------------- Speaking practice ------------------------ */

/** A stand-alone conversation scenario for ChatGPT voice mode, not tied to a lesson. */
export const SpeakingTopicSchema = z.object({
  id: z.string().regex(/^sp-[a-z0-9-]+$/),
  level: LevelId,
  category: z.string().min(1),
  title: z.string().min(1),
  /** What the scenario is, in one or two sentences. */
  situation: z.string().min(1),
  /** What exactly is practised. */
  goals: z.array(z.string().min(1)).min(2).max(4),
  usefulPhrases: z.array(z.object({ en: z.string().min(1), uk: z.string().min(1) })).min(5),
  /** Ready-to-paste, fully self-contained prompt in English. */
  prompt: z.string().min(1),
  /** How to make the same scenario harder. */
  followUps: z.array(z.string().min(1)).optional(),
});
export type SpeakingTopic = z.infer<typeof SpeakingTopicSchema>;

/** A universal practice format: works with any topic the learner brings. */
export const SpeakingModeSchema = z.object({
  id: z.string().regex(/^mode-[a-z-]+$/),
  title: z.string().min(1),
  description: z.string().min(1),
  prompt: z.string().min(1),
});
export type SpeakingMode = z.infer<typeof SpeakingModeSchema>;

/* ------------------------------ Exercises ----------------------------- */

/**
 * A predictable wrong answer with a targeted explanation.
 * This is how the app explains *why* an answer is wrong without AI.
 */
export const MistakeSchema = z.object({
  match: z.array(z.string().min(1)).min(1),
  why: z.string().min(1),
});
export type Mistake = z.infer<typeof MistakeSchema>;

const base = { id: z.string().min(1), explain: z.string().min(1) };

export const ChoiceExercise = z.object({
  ...base,
  type: z.literal("choice"),
  prompt: z.string(),
  options: z.array(z.string()).min(2),
  answer: z.number().int().nonnegative(),
  /** Optional per-option explanations keyed by option index. */
  wrong: z.record(z.string(), z.string()).optional(),
});

export const GapExercise = z.object({
  ...base,
  type: z.literal("gap"),
  /** Sentence with a single `___` placeholder. */
  prompt: z.string().includes("___"),
  hint: z.string().optional(),
  answers: z.array(z.string().min(1)).min(1),
  mistakes: z.array(MistakeSchema).optional(),
});

export const BuildExercise = z.object({
  ...base,
  type: z.literal("build"),
  promptUk: z.string(),
  /** Target sentence; its words are shuffled into tiles. */
  answer: z.string(),
  /** Extra distractor tiles. */
  extra: z.array(z.string()).optional(),
  alt: z.array(z.string()).optional(),
});

export const TranslateExercise = z.object({
  ...base,
  type: z.literal("translate"),
  promptUk: z.string(),
  answers: z.array(z.string().min(1)).min(1),
  mistakes: z.array(MistakeSchema).optional(),
});

export const DictationExercise = z.object({
  ...base,
  type: z.literal("dictation"),
  /** Sentence read aloud by the browser's speech synthesis. */
  text: z.string(),
});

export const WriteExercise = z.object({
  ...base,
  type: z.literal("write"),
  task: z.string(),
  minWords: z.number().int().positive(),
  sample: z.string(),
});

export const ExerciseSchema = z.discriminatedUnion("type", [
  ChoiceExercise,
  GapExercise,
  BuildExercise,
  TranslateExercise,
  DictationExercise,
  WriteExercise,
]);
export type Exercise = z.infer<typeof ExerciseSchema>;
export type ChoiceExercise = z.infer<typeof ChoiceExercise>;
export type GapExercise = z.infer<typeof GapExercise>;
export type BuildExercise = z.infer<typeof BuildExercise>;
export type TranslateExercise = z.infer<typeof TranslateExercise>;
export type DictationExercise = z.infer<typeof DictationExercise>;
export type WriteExercise = z.infer<typeof WriteExercise>;

/* ------------------------------- Theory ------------------------------- */

const Example = z.object({ en: z.string(), uk: z.string() });

export const BlockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("h"), text: z.string() }),
  z.object({ type: z.literal("p"), text: z.string() }),
  z.object({ type: z.literal("tip"), text: z.string() }),
  z.object({ type: z.literal("warn"), text: z.string() }),
  /** The whole rule in one sentence ("Запам'ятай просте правило"). */
  z.object({ type: z.literal("rule"), text: z.string() }),
  /** Where a Ukrainian habit leads to the wrong English form. */
  z.object({ type: z.literal("trap"), text: z.string() }),
  /** A word that looks like a Ukrainian one but means something else. */
  z.object({
    type: z.literal("falseFriend"),
    items: z.array(z.object({ en: z.string(), means: z.string(), not: z.string() })).min(1),
  }),
  /** American vs British spelling, words or pronunciation. The course uses American English. */
  z.object({ type: z.literal("variant"), text: z.string() }),
  z.object({ type: z.literal("examples"), items: z.array(Example).min(1) }),
  z.object({
    type: z.literal("table"),
    head: z.array(z.string()),
    rows: z.array(z.array(z.string())),
  }),
]);
export type Block = z.infer<typeof BlockSchema>;

/* ------------------------------- Lesson ------------------------------- */

/** Opening scene: a short dialogue where a learner makes a typical mistake. */
export const DialogueSchema = z.object({
  title: z.string().min(1),
  /** One or two sentences in Ukrainian: who talks and what to listen for. */
  setting: z.string().min(1),
  lines: z
    .array(z.object({ speaker: z.string().min(1), en: z.string().min(1), uk: z.string().min(1) }))
    .min(4),
  /** "Де заминка?": which line has the mistake and why. */
  snag: z.string().min(1),
});
export type Dialogue = z.infer<typeof DialogueSchema>;

export const LessonSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+-\d{2}$/),
  level: LevelId,
  title: z.string(),
  /** What the learner can do after the lesson ("can-do" statement). */
  goal: z.string(),
  /** "Після уроку ти зможеш…": a checklist shown first and revisited at the end. */
  goals: z.array(z.string().min(1)).min(2).max(6).optional(),
  minutes: z.number().int().min(10).max(40),
  grammar: z.string(),
  vocabulary: z.string(),
  theory: z.array(BlockSchema).min(1),
  exercises: z.array(ExerciseSchema).min(6),
  cards: z.array(CardSchema).min(6),
  reading: z.object({
    title: z.string().trim().min(1),
    text: z.string().trim().min(1),
    translation: z.string().trim().min(1).optional(),
    glossary: z.array(z.object({ en: z.string(), uk: z.string() })).optional(),
    questions: z.array(ChoiceExercise).min(2),
    extra: z
      .object({
        title: z.string().trim().min(1),
        text: z.string().trim().min(1),
        task: z.string().trim().min(1),
      })
      .optional(),
  }),
  speaking: z.object({
    topic: z.string().trim().min(1),
    /** Ready-to-paste prompt for ChatGPT voice mode. */
    prompt: z.string().trim().min(1),
    phrases: z.array(Example).min(3),
  }),
  /** "Коротко про головне" and a bridge to the next lesson. */
  summary: z
    .object({ points: z.array(z.string().min(1)).min(3), bridge: z.string().min(1).optional() })
    .optional(),
  /** "Перевір себе": questions answered aloud, without looking at the rule. */
  selfCheck: z
    .array(z.object({ q: z.string().min(1), a: z.string().min(1) }))
    .min(3)
    .max(6)
    .optional(),
  dialogue: DialogueSchema.optional(),
  listening: z
    .array(
      z.object({
        title: z.string(),
        url: z.url(),
        source: z.string(),
        note: z.string(),
      }),
    )
    .min(1),
});
export type Lesson = z.infer<typeof LessonSchema>;

/* ------------------------------ Syllabus ------------------------------ */

export const PlannedLessonSchema = z.object({
  id: z.string(),
  title: z.string(),
  grammar: z.string(),
  vocabulary: z.string(),
});
export type PlannedLesson = z.infer<typeof PlannedLessonSchema>;

export const LevelSchema = z.object({
  id: LevelId,
  code: z.string(),
  title: z.string(),
  description: z.string(),
  /** What passing the final test of this level means. */
  outcome: z.string(),
  units: z.array(z.object({ title: z.string(), lessons: z.array(PlannedLessonSchema) })),
});
export type Level = z.infer<typeof LevelSchema>;

/* ----------------------------- Level test ----------------------------- */

/** Exam-style part of a level test (B2+): listening and reading are scored, writing and speaking self-checked. */
export const ExamSchema = z.object({
  listening: z.object({ text: z.string().min(1), questions: z.array(ChoiceExercise).min(2) }),
  reading: z.object({
    title: z.string().min(1),
    text: z.string().min(1),
    questions: z.array(ChoiceExercise).min(2),
  }),
  writing: z.object({
    task: z.string().min(1),
    minWords: z.number().int().positive(),
    checks: z.array(z.string().min(1)).min(2),
  }),
  speaking: z.object({ task: z.string().min(1), checks: z.array(z.string().min(1)).min(2) }),
});
export type Exam = z.infer<typeof ExamSchema>;

export const LevelTestSchema = z.object({
  level: LevelId,
  passPercent: z.number().min(50).max(100),
  exam: ExamSchema.optional(),
  questions: z
    .array(
      z.discriminatedUnion("type", [
        ChoiceExercise.extend({ topic: z.string() }),
        GapExercise.extend({ topic: z.string() }),
        TranslateExercise.extend({ topic: z.string() }),
      ]),
    )
    .min(10),
});
export type LevelTest = z.infer<typeof LevelTestSchema>;
export type TestQuestion = LevelTest["questions"][number];

/* -------------------------------- Tenses ------------------------------ */

export const TenseSchema = z.object({
  id: z.string().regex(/^[a-z-]+$/),
  name: z.string(),
  nameUk: z.string(),
  level: LevelId,
  /** Lessons where the tense is taught, in course order. */
  lessons: z.array(z.string()).min(1),
  /** The whole tense in one line. */
  idea: z.string(),
  forms: z.object({ plus: z.string(), minus: z.string(), question: z.string() }),
  uses: z.array(z.object({ text: z.string(), en: z.string(), uk: z.string() })).min(2),
  markers: z.array(z.string()).min(3),
  mistakes: z.array(z.object({ wrong: z.string(), right: z.string(), why: z.string() })).min(2),
  /** How it maps (or does not map) onto Ukrainian. */
  note: z.string(),
  drill: z
    .array(z.discriminatedUnion("type", [ChoiceExercise, GapExercise, TranslateExercise]))
    .min(3),
});
export type Tense = z.infer<typeof TenseSchema>;

export const TenseContrastSchema = z.object({
  id: z.string(),
  title: z.string(),
  /** The one question that decides between the two tenses. */
  question: z.string(),
  rows: z.array(z.tuple([z.string(), z.string(), z.string()])).min(2),
});
export type TenseContrast = z.infer<typeof TenseContrastSchema>;

/* ------------------------------ Reference ----------------------------- */

export const ReferenceSectionSchema = z.object({
  id: z.string(),
  title: z.string(),
  level: LevelId,
  summary: z.string(),
  blocks: z.array(BlockSchema),
});
export type ReferenceSection = z.infer<typeof ReferenceSectionSchema>;
