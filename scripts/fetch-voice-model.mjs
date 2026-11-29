/*
 * Downloads the offline neural voice (Kokoro-82M, Apache-2.0) into models/kokoro.
 * Run once after cloning: npm run voice:fetch. Without it the app uses system voices.
 */
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dir = path.join(root, "models", "kokoro");
const base = "https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main";
const voices = ["af_heart", "af_bella", "am_michael", "am_puck", "bf_emma", "bm_george"];

const files = [
  {
    url: `${base}/onnx/model_quantized.onnx`,
    to: "model.onnx",
    sha256: "fbae9257e1e05ffc727e951ef9b9c98418e6d79f1c9b6b13bd59f5c9028a1478",
  },
  { url: `${base}/tokenizer.json`, to: "tokenizer.json" },
  ...voices.map((v) => ({ url: `${base}/voices/${v}.bin`, to: `voices/${v}.bin` })),
];

for (const file of files) {
  const target = path.join(dir, file.to);
  if (existsSync(target)) {
    if (!file.sha256) continue;
    const hash = createHash("sha256")
      .update(await readFile(target))
      .digest("hex");
    if (hash === file.sha256) continue;
  }
  process.stdout.write(`${file.to}… `);
  const res = await fetch(file.url);
  if (!res.ok) throw new Error(`${file.url}: HTTP ${res.status}`);
  const data = Buffer.from(await res.arrayBuffer());
  if (file.sha256) {
    const hash = createHash("sha256").update(data).digest("hex");
    if (hash !== file.sha256) throw new Error(`${file.to}: checksum mismatch`);
  }
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(`${target}.part`, data);
  await rename(`${target}.part`, target);
  console.log(`${(data.length / 1e6).toFixed(1)} MB`);
}
console.log(`Voice model ready in ${path.relative(root, dir)}`);
