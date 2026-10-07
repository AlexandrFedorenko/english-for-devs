/**
 * Who the course is written for. Every ready-made ChatGPT prompt and the AI reviewer
 * read the learner's background from here, so it is edited in exactly one place.
 */
export const learner = {
  nativeLanguage: "Ukrainian",
  /** Short form for one-line mentions. */
  role: "a senior full-stack developer",
  /** Full background for role-play prompts. */
  background:
    "I am a senior full-stack developer (TypeScript, React, Next.js, Node.js) with about six years of experience. " +
    "I also design and build AI systems: LLM-based agents, tool calling, RAG and workflow automation",
} as const;
