import { z } from "zod";
import { speech, speechAvailable } from "@/lib/tts/engine";
import { voices } from "@/lib/tts/voices";

const Query = z.object({
  text: z.string().trim().min(1).max(600),
  voice: z.enum(voices.map((voice) => voice.id) as [string, ...string[]]),
  speed: z.coerce.number().min(0.5).max(1.3).default(1),
});

/** GET /api/speech?text=…&voice=af_heart&speed=1 → audio/wav, 503 without the voice model. */
export async function GET(request: Request) {
  const params = Object.fromEntries(new URL(request.url).searchParams);
  const query = Query.safeParse(params);
  if (!query.success) return new Response("Bad request", { status: 400 });
  if (!speechAvailable()) return new Response("Voice model is not installed", { status: 503 });
  try {
    const { text, voice, speed } = query.data;
    const audio = await speech(
      text,
      voice as (typeof voices)[number]["id"],
      Math.round(speed * 20) / 20,
    );
    return new Response(new Uint8Array(audio), {
      headers: {
        "Content-Type": "audio/wav",
        "Cache-Control": "private, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Speech failed:", error);
    return new Response("Speech failed", { status: 503 });
  }
}
