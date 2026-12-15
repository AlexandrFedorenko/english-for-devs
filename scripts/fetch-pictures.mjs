/**
 * Downloads the word pictures (Microsoft Fluent Emoji 3D, MIT) into public/pictures.
 *
 *   npm run pictures:fetch             only the missing files
 *   npm run pictures:fetch -- --force  every file again
 *   npm run pictures:fetch -- --index  also rebuild src/content/pictures/fluent-index.json
 *
 * The index lists every Fluent emoji: its file in the repository and the words
 * it stands for (its CLDR name and keywords, from each emoji's metadata.json).
 * It is built from the GitHub API once and kept in the repository; the app uses
 * it to find a picture for a word the learner adds themselves (see
 * src/app/api/picture). The repository is pinned to one commit, so pictures
 * never change under the app by surprise.
 *
 * Every file is checked before it is saved: a 256×256 PNG, under 200 KB.
 */
import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { pictureMap } = await import(path.join(root, "src/content/pictures/map.ts"));
const { pictureKey } = await import(path.join(root, "src/content/pictures/codepoints.ts"));
const { checkPng, FLUENT_COMMIT, fluentUrl } = await import(
  path.join(root, "src/content/pictures/fluent.ts")
);

const indexFile = path.join(root, "src/content/pictures/fluent-index.json");
const out = path.join(root, "public", "pictures");
const force = process.argv.includes("--force");

async function fetchOk(url, as = "json") {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return as === "json" ? await res.json() : Buffer.from(await res.arrayBuffer());
    } catch (error) {
      if (attempt === 3) throw new Error(`${url}: ${error.message}`);
    }
  }
}

/** Runs `task` over `items`, `limit` at a time. */
async function pool(items, limit, task) {
  const results = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (next < items.length) {
        const i = next++;
        results[i] = await task(items[i]);
      }
    }),
  );
  return results;
}

async function buildIndex() {
  const tree = await fetchOk(
    `https://api.github.com/repos/microsoft/fluentui-emoji/git/trees/${FLUENT_COMMIT}?recursive=1`,
  );
  if (tree.truncated) throw new Error("GitHub returned a truncated tree");
  const pngs = tree.tree.map((t) => t.path).filter((p) => p.includes("/3D/") && p.endsWith(".png"));
  const dirs = [...new Set(pngs.map((p) => p.split("/")[1]))].sort();
  process.stdout.write(`index: ${dirs.length} emoji… `);
  const entries = await pool(dirs, 16, async (dir) => {
    const meta = await fetchOk(fluentUrl(`${dir}/metadata.json`));
    const files = pngs.filter((p) => p.startsWith(`assets/${dir}/`));
    // Emoji with skin tones have one folder per tone: take the default (yellow) one.
    const file = files.find((p) => p.includes("/Default/")) ?? files[0];
    if (!meta.glyph || !file) return undefined;
    const words = [meta.cldr, ...(meta.keywords ?? [])]
      .map((w) => String(w).toLowerCase().trim())
      .filter((w, i, all) => w && all.indexOf(w) === i);
    return [pictureKey(meta.glyph), { file: file.slice("assets/".length), words }];
  });
  const index = Object.fromEntries(entries.filter(Boolean).sort(([a], [b]) => a.localeCompare(b)));
  await writeFile(indexFile, `${JSON.stringify(index, null, 0)}\n`);
  console.log("done");
  return index;
}

async function exists(file) {
  try {
    return (await stat(file)).size > 0;
  } catch {
    return false;
  }
}

const index =
  process.argv.includes("--index") || !(await exists(indexFile))
    ? await buildIndex()
    : JSON.parse(await readFile(indexFile, "utf8"));

await mkdir(out, { recursive: true });
const wanted = new Map(Object.values(pictureMap).map((emoji) => [pictureKey(emoji), emoji]));
const failed = [];
let fetched = 0;

await pool([...wanted], 8, async ([key, emoji]) => {
  const file = path.join(out, `${key}.png`);
  if (!force && (await exists(file))) return;
  const entry = index[key];
  if (!entry) {
    failed.push(`${emoji} ${key}: not in Fluent Emoji`);
    return;
  }
  try {
    const png = await fetchOk(fluentUrl(entry.file), "buffer");
    checkPng(png);
    await writeFile(file, png);
    fetched++;
  } catch (error) {
    failed.push(`${emoji} ${key}: ${error.message}`);
  }
});

// Files no word uses any more, and the old Twemoji SVGs.
for (const name of await readdir(out)) {
  if (name === "LICENSE.txt") continue;
  if (name.endsWith(".png") && wanted.has(name.slice(0, -4))) continue;
  await rm(path.join(out, name));
}

await writeFile(
  path.join(out, "LICENSE.txt"),
  `Word pictures: Fluent Emoji by Microsoft, 3D style.
https://github.com/microsoft/fluentui-emoji (commit ${FLUENT_COMMIT})

MIT License. Copyright (c) Microsoft Corporation.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,
);

console.log(`${wanted.size} pictures, ${fetched} downloaded.`);
if (failed.length) {
  console.error(`Failed:\n${failed.join("\n")}`);
  process.exitCode = 1;
}
