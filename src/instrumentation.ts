/** Next.js start-up hook: loads the offline voice model in the background. */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { warmUpSpeech } = await import("@/lib/tts/engine");
  // Not awaited: the server must not wait for the voice model.
  warmUpSpeech();
}
