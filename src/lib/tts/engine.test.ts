import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, expect, test, vi } from "vitest";

vi.mock("server-only", () => ({}));

const NAN = Float32Array.from([NaN, NaN]);
const SOUND = Float32Array.from([0.5, -0.5]);
const run = vi.fn();
let dir: string;

beforeAll(async () => {
  dir = await fs.mkdtemp(path.join(os.tmpdir(), "tts-"));
  vi.stubEnv("TTS_MODEL_DIR", dir);
  vi.stubEnv("TTS_CACHE_DIR", path.join(dir, "cache"));
  await fs.mkdir(path.join(dir, "voices"));
  await fs.writeFile(path.join(dir, "voices", "af_heart.bin"), Buffer.alloc(510 * 256 * 4));
  class Tensor {}
  Object.assign(globalThis, {
    __tts: Promise.resolve({ ort: { Tensor }, session: { run }, vocab: new Map() }),
  });
});

afterAll(async () => {
  vi.unstubAllEnvs();
  await fs.rm(dir, { recursive: true, force: true });
});

const audible = (clip: Buffer) => clip.subarray(44).some((byte) => byte !== 0);

test("a clip the model spoils is made again, and a stored silent clip is replaced", async () => {
  const { speech } = await import("./engine");
  run.mockResolvedValueOnce({ waveform: { data: NAN } });
  run.mockResolvedValue({ waveform: { data: SOUND } });
  expect(audible(await speech("buy", "af_heart", 1))).toBe(true);
  expect(run).toHaveBeenCalledTimes(2);

  await speech("buy", "af_heart", 1);
  expect(run).toHaveBeenCalledTimes(2);

  const cache = path.join(dir, "cache");
  const [name] = (await fs.readdir(cache, { recursive: true })).filter((f) => f.endsWith(".wav"));
  await fs.writeFile(path.join(cache, name!), Buffer.alloc(100));
  expect(audible(await speech("buy", "af_heart", 1))).toBe(true);
});

test("silence is an error, not a clip", async () => {
  const { speech } = await import("./engine");
  run.mockResolvedValue({ waveform: { data: NAN } });
  await expect(speech("deny", "af_heart", 1)).rejects.toThrow("no sound");
});
