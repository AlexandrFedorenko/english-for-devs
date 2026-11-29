function unifyApostrophes(text: string): string {
  return text.replace(/[‘’ʼ]/g, "'");
}

/** Finds whole words or phrases while keeping offsets into the original example. */
export function exampleMatches(example: string, target: string) {
  const escaped = unifyApostrophes(target)
    .trim()
    .split(/\s+/)
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("\\s+");
  if (!escaped) return [];
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}_])(?=(${escaped})(?![\\p{L}\\p{N}_]))`, "giu");
  return Array.from(unifyApostrophes(example).matchAll(pattern), (match) => ({
    index: match.index,
    length: match[1].length,
  }));
}
