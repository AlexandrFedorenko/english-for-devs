/** Neural voices shipped with the app. Safe to import on the client. */
export const voices = [
  { id: "af_heart", name: "Heart", accent: "US", label: "Американська, жіночий" },
  { id: "am_michael", name: "Michael", accent: "US", label: "Американська, чоловічий" },
  { id: "af_bella", name: "Bella", accent: "US", label: "Американська, жіночий (енергійний)" },
  { id: "am_puck", name: "Puck", accent: "US", label: "Американська, чоловічий (легкий)" },
  { id: "bf_emma", name: "Emma", accent: "UK", label: "Британська, жіночий" },
  { id: "bm_george", name: "George", accent: "UK", label: "Британська, чоловічий" },
] as const;

export type VoiceId = (typeof voices)[number]["id"];
export const defaultVoice: VoiceId = "af_heart";
/** Second speaker for dialogues when the main voice is the default. */
export const partnerVoice: Record<VoiceId, VoiceId> = {
  af_heart: "am_michael",
  am_michael: "af_heart",
  af_bella: "am_puck",
  am_puck: "af_bella",
  bf_emma: "bm_george",
  bm_george: "bf_emma",
};

export function isVoiceId(value: unknown): value is VoiceId {
  return voices.some((voice) => voice.id === value);
}
