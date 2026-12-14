import fs from "node:fs/promises";
import path from "node:path";

/**
 * Serves the offline speech-recognition model (models/whisper-base.en) to the
 * browser, where transformers.js runs it. Only that folder is exposed.
 */
const ROOT = () => process.env.MODELS_DIR ?? path.join(process.cwd(), "models");
const ALLOWED = "whisper-base.en";
const TYPES: Record<string, string> = {
  ".json": "application/json",
  ".onnx": "application/octet-stream",
};

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const parts = (await params).path;
  if (
    parts[0] !== ALLOWED ||
    parts.some((p) => p === ".." || p.includes("/") || p.startsWith("."))
  ) {
    return new Response("Not found", { status: 404 });
  }
  // Scoped to the models folder above; tell the bundler not to trace the whole project.
  const file = path.join(/* turbopackIgnore: true */ ROOT(), ...parts);
  try {
    const data = await fs.readFile(file);
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
