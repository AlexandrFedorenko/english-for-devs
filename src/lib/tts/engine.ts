import "server-only";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import { dataPath } from "../db";
import { phonemize, speakable } from "./text";
import type { VoiceId } from "./voices";

/**
 * Offline neural speech with the Kokoro-82M model (Apache-2.0) on ONNX Runtime.
 * The model sits in models/kokoro (see scripts/fetch-voice-model.mjs). Clips are
 * cached on disk, so a sentence is synthesised once and replayed instantly.
 * When the model or the runtime is missing, `speechAvailable()` is false and the
 * client falls back to the system voice.
 */

type Ort = typeof import("onnxruntime-node");
type Model = {
  ort: Ort;
  session: import("onnxruntime-node").InferenceSession;
  vocab: Map<string, number>;
};

const SAMPLE_RATE = 24_000;
const STYLE_SIZE = 256;
const MAX_TOKENS = 510;
const STYLE_SHIFTS = [0, 1, -1, 2, -2, 3, -3, 4, 5, 6];

const modelDir = () => process.env.TTS_MODEL_DIR ?? path.join(process.cwd(), "models", "kokoro");
const cacheDir = () => process.env.TTS_CACHE_DIR ?? dataPath("voice-cache");

const state = globalThis as unknown as {
  __tts?: Promise<Model>;
  __ttsQueue?: Promise<unknown>;
  __ttsVoices?: Map<string, Float32Array>;
};

export function speechAvailable(): boolean {
  return existsSync(path.join(modelDir(), "model.onnx"));
}

async function loadModel(): Promise<Model> {
  const dir = modelDir();
  // Loaded lazily so the app still starts where the native runtime is unavailable.
  const ort: Ort = await import("onnxruntime-node");
  const session = await ort.InferenceSession.create(path.join(dir, "model.onnx"), {
    graphOptimizationLevel: "all",
  });
  const tokenizer = JSON.parse(await fs.readFile(path.join(dir, "tokenizer.json"), "utf8")) as {
    model: { vocab: Record<string, number> };
  };
  return { ort, session, vocab: new Map(Object.entries(tokenizer.model.vocab)) };
}

function model(): Promise<Model> {
  state.__tts ??= loadModel().catch((error) => {
    state.__tts = undefined;
    throw error;
  });
  return state.__tts;
}

/** Starts loading the model in the background so the first clip is quick. */
export function warmUpSpeech(): void {
  if (speechAvailable()) model().catch((error) => console.error("Voice model:", error));
}

async function voiceStyles(voice: VoiceId): Promise<Float32Array> {
  state.__ttsVoices ??= new Map();
  let styles = state.__ttsVoices.get(voice);
  if (!styles) {
    const file = await fs.readFile(path.join(modelDir(), "voices", `${voice}.bin`));
    styles = new Float32Array(file.buffer, file.byteOffset, file.byteLength / 4);
    state.__ttsVoices.set(voice, styles);
  }
  return styles;
}

async function synthesize(text: string, voice: VoiceId, speed: number): Promise<Float32Array> {
  const { ort, session, vocab } = await model();
  const phonemes = await phonemize(text, voice.startsWith("b"));
  const ids = [...phonemes].map((char) => vocab.get(char)).filter((id) => id !== undefined);
  const tokens = ids.slice(0, MAX_TOKENS - 2);
  const styles = await voiceStyles(voice);
  // The half-precision model overflows on about one text in twenty and returns
  // NaN, which plays as silence. The style of a neighbouring length sounds the
  // same and gets past it.
  for (const shift of STYLE_SHIFTS) {
    const row = tokens.length + shift;
    if (row < 0 || row >= MAX_TOKENS) continue;
    const offset = STYLE_SIZE * row;
    const result = await session.run({
      input_ids: new ort.Tensor("int64", BigInt64Array.from([0, ...tokens, 0].map(BigInt)), [
        1,
        tokens.length + 2,
      ]),
      style: new ort.Tensor("float32", styles.slice(offset, offset + STYLE_SIZE), [1, STYLE_SIZE]),
      speed: new ort.Tensor("float32", Float32Array.from([speed]), [1]),
    });
    const samples = result.waveform.data as Float32Array;
    if (!samples.some(Number.isNaN)) return samples;
  }
  throw new Error(`The voice model returned no sound for "${text}"`);
}

function wav(samples: Float32Array): Buffer {
  const data = Buffer.alloc(samples.length * 2);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    data.writeInt16LE(Math.round(s < 0 ? s * 0x8000 : s * 0x7fff), i * 2);
  }
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + data.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(SAMPLE_RATE, 24);
  header.writeUInt32LE(SAMPLE_RATE * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(data.length, 40);
  return Buffer.concat([header, data]);
}

/** A WAV clip of `text`, from the disk cache when it was made before. */
export async function speech(raw: string, voice: VoiceId, speed: number): Promise<Buffer> {
  const text = speakable(raw);
  // v2: fp16 model and the full stop above; clips made by the 8-bit model are not reused.
  const key = createHash("sha256").update(`v2|${voice}|${speed}|${text}`).digest("hex");
  const file = path.join(cacheDir(), key.slice(0, 2), `${key}.wav`);
  try {
    const cached = await fs.readFile(file);
    // Versions up to 0.2.1 could store a silent clip: make it again.
    if (cached.subarray(44).some((byte) => byte !== 0)) return cached;
  } catch {
    // Not cached yet.
  }
  // One synthesis at a time keeps the CPU free for the interface.
  const job = (state.__ttsQueue ?? Promise.resolve()).then(() => synthesize(text, voice, speed));
  state.__ttsQueue = job.catch(() => undefined);
  const audio = wav(await job);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, audio).catch(() => undefined);
  return audio;
}
