import fs from "node:fs/promises";
import path from "node:path";
import { fluentEntry } from "@/content/pictures";
import { checkPng, fluentUrl, MAX_PICTURE_BYTES } from "@/content/pictures/fluent";
import { dataPath } from "@/lib/db";

/**
 * GET /api/picture/1f35e → the Fluent Emoji 3D picture for a word the learner
 * added (the course's own pictures are static files in /pictures).
 *
 * The first request downloads the PNG from the pinned Fluent Emoji repository
 * (jsDelivr, free, no key) and keeps it next to the database, so a picture is
 * fetched once and then works offline. Only keys of the bundled index are
 * accepted, so the route can fetch nothing but those files, at most once each.
 */
const KEY = /^[0-9a-f]{2,6}(?:-[0-9a-f]{2,6})*$/;
/** After a failed download (offline), wait this long before trying the network again. */
const RETRY_AFTER_MS = 10 * 60 * 1000;

const pending = new Map<string, Promise<Buffer>>();
const failedAt = new Map<string, number>();

async function download(file: string): Promise<Buffer> {
  const res = await fetch(fluentUrl(file), { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  if (Number(res.headers.get("content-length") ?? 0) > MAX_PICTURE_BYTES) {
    throw new Error("file too large");
  }
  const data = Buffer.from(await res.arrayBuffer());
  checkPng(data);
  return data;
}

async function load(key: string, file: string): Promise<Buffer> {
  const cached = dataPath("picture-cache", `${key}.png`);
  try {
    return await fs.readFile(cached);
  } catch {
    // Not downloaded yet.
  }
  if (Date.now() - (failedAt.get(key) ?? 0) < RETRY_AFTER_MS) throw new Error("offline");
  try {
    const data = await download(file);
    await fs.mkdir(path.dirname(cached), { recursive: true });
    await fs.writeFile(cached, data).catch(() => undefined);
    failedAt.delete(key);
    return data;
  } catch (error) {
    failedAt.set(key, Date.now());
    throw error;
  }
}

export async function GET(_request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const entry = KEY.test(key) ? fluentEntry(key) : undefined;
  if (!entry) return new Response("Not found", { status: 404 });
  let job = pending.get(key);
  if (!job) {
    job = load(key, entry.file).finally(() => pending.delete(key));
    pending.set(key, job);
  }
  try {
    const data = await job;
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    // Offline or blocked: the page simply shows the word without a picture.
    return new Response("Picture unavailable", { status: 503 });
  }
}
