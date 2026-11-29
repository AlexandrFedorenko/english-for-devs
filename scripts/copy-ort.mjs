/* Copies the ONNX Runtime Web files used by offline speech recognition into public/ort. */
import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const from = path.join(root, "node_modules", "@huggingface", "transformers", "dist");
const to = path.join(root, "public", "ort");
await mkdir(to, { recursive: true });
for (const file of ["ort-wasm-simd-threaded.jsep.mjs", "ort-wasm-simd-threaded.jsep.wasm"]) {
  await copyFile(path.join(from, file), path.join(to, file));
}
