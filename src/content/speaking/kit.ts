import { learner } from "../learner";
import type { LevelId, SpeakingTopic } from "../types";

/**
 * Authoring helpers for the speaking library. Like `tutorPrompt` in the lesson
 * kit, they keep the frame of every prompt identical (who the learner is, one
 * question at a time, how to correct, time box, feedback in Ukrainian), so a
 * topic file only states what is specific to the scenario.
 */

export const speakingLevels = ["a1", "a2", "b1", "b2", "c1", "c2"] as const;
export type SpeakingLevel = (typeof speakingLevels)[number];

export const speakingCategories = [
  "Про себе й повсякденне",
  "Робота й команда",
  "Співбесіда",
  "Клієнти й фриланс",
  "Подорожі й побут",
  "Small talk і думки",
  "ШІ та агенти",
] as const;
export type SpeakingCategory = (typeof speakingCategories)[number];

/** Who the learner is. Every prompt starts from this, because ChatGPT knows nothing else. */
export const LEARNER = `my native language is ${learner.nativeLanguage}. ${learner.background}`;

const PACE: Record<SpeakingLevel, string> = {
  a1: "Speak slowly and clearly, in short simple sentences with basic everyday words. Ask simple questions.",
  a2: "Speak slowly and clearly, in short sentences with common words. If I do not understand, say it again in an easier way.",
  b1: "Speak at a natural but clear pace and use everyday vocabulary; explain an idiom if you use one.",
  b2: "Speak at a natural pace, as you would to a colleague, with natural idiomatic language.",
  c1: "Speak at full natural speed, as to a fluent colleague, with idioms, humour and some fast, reduced speech.",
  c2: "Speak exactly as you would to an educated native speaker: full speed, idioms, irony, understatement and subtle shifts of tone.",
};

const CORRECTION: Record<SpeakingLevel, string> = {
  a1: "When I make a mistake, say the correct sentence slowly, ask me to repeat it, then continue the conversation. If I am stuck, offer me two short ways to say it and let me choose. If I say something in Ukrainian, give me the English phrase and ask me to repeat it.",
  a2: "When I make a mistake, say the correct sentence, ask me to repeat it, then continue the conversation. If I am stuck, help me with the first words of the sentence. If I say something in Ukrainian, give me the English phrase and ask me to repeat it.",
  b1: "Do not interrupt me for minor slips. Correct me only when a mistake makes the meaning unclear, when it is in the target language of this session, or when I repeat it: say the correct version, ask me to repeat it, then continue. Silently note the other mistakes for the final feedback.",
  b2: "Do not interrupt me for minor slips. Correct me during the conversation only when a mistake changes the meaning or is in the target language of this session: say the correct version, ask me to repeat it, then continue. Silently note everything else, including unnatural wording and a too-direct tone, for the final feedback.",
  c1: "Do not interrupt me. Keep a silent list of mistakes, unnatural collocations, register slips and places where a native speaker would phrase it more elegantly, and give it to me in the final feedback with better versions.",
  c2: "Do not interrupt me. Hold me to a near-native standard: in the final feedback, point out anything that sounds non-native — collocations, register, rhythm, tone, idiom use — and give the most natural alternative for each.",
};

const MINUTES: Record<SpeakingLevel, number> = { a1: 10, a2: 10, b1: 12, b2: 15, c1: 15, c2: 20 };

/** The closing part shared by scenario prompts and practice modes. */
export const FEEDBACK =
  "When the time is up, finish the conversation naturally and then give me feedback in Ukrainian: " +
  "(1) what went well — two specific things; " +
  "(2) my 3 most important mistakes, each as: what I said → the correct version → a one-line reason; " +
  "(3) 5 useful phrases to remember from this conversation, in English with a Ukrainian translation. " +
  "After the feedback ask me, in English, whether I want to do the same conversation once more.";

export const levelLabel = (level: LevelId): string => level.toUpperCase();

/**
 * Ready-to-paste, self-contained prompt for one role-play scenario.
 * Sections come in a fixed order: learner, role, scenario, conduct, target
 * language, correction, time box, feedback, opening line.
 */
export function scenarioPrompt(o: {
  level: SpeakingLevel;
  /** Who ChatGPT plays, e.g. "a hotel receptionist in London". */
  role: string;
  /** The situation, in English, one or two sentences. */
  scenario: string;
  /** What happens in the conversation, in order; each item one sentence. */
  steps: string[];
  /** Grammar and vocabulary the tutor must make the learner use. */
  focus: string;
  /** The tutor's first line. */
  start: string;
  minutes?: number;
}): string {
  const minutes = o.minutes ?? MINUTES[o.level];
  const conduct = [
    "Stay in your role for the whole conversation. Ask one question at a time, then stop and wait for my answer. Never answer for me and never give long monologues.",
    ...o.steps,
    o.level === "a1" || o.level === "a2"
      ? "React to what I say and ask a simple follow-up question. If I answer with one or two words, ask me to say a full sentence."
      : "React to what I actually say and ask follow-up questions (why, how exactly, can you give an example). If my answer is short or vague, push for details.",
  ];
  return [
    `You are my English speaking partner. We are doing a voice role-play. Talk as people talk: no lists and no long explanations.`,
    `About me: my level is ${levelLabel(o.level)}, ${LEARNER}. ${PACE[o.level]}`,
    `Your role: ${o.role}.\nScenario: ${o.scenario}`,
    `How to run the conversation:\n${conduct.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
    `Target language: ${o.focus}. Create moments where I need this language; if I avoid it, ask a question that makes me use it.`,
    `Corrections: ${CORRECTION[o.level]}`,
    `Time: about ${minutes} minutes. ${FEEDBACK}`,
    `Start now with: "${o.start}"`,
  ].join("\n\n");
}

/** Topic factory bound to a level and a category: ids become "sp-<level>-<slug>". */
export const topicsFor =
  (level: SpeakingLevel, category: SpeakingCategory) =>
  (
    slug: string,
    t: {
      title: string;
      situation: string;
      goals: string[];
      /** Pairs: [English, Ukrainian]. */
      phrases: [string, string][];
      role: string;
      scenario: string;
      steps: string[];
      focus: string;
      start: string;
      minutes?: number;
      followUps?: string[];
    },
  ): SpeakingTopic => ({
    id: `sp-${level}-${slug}`,
    level,
    category,
    title: t.title,
    situation: t.situation,
    goals: t.goals,
    usefulPhrases: t.phrases.map(([en, uk]) => ({ en, uk })),
    prompt: scenarioPrompt({ level, ...t }),
    followUps: t.followUps,
  });
