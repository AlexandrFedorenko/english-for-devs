/** Keep dialogue turns and paragraph breaks separate when segmenting a passage. */
export function readingLines(text: string) {
  const segmenter =
    typeof Intl.Segmenter === "function"
      ? new Intl.Segmenter("en", { granularity: "sentence" })
      : undefined;
  let index = 0;

  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const segments = segmenter
        ? Array.from(segmenter.segment(line), ({ segment }) => segment)
        : [line];
      const sentences: string[] = [];
      for (const segment of segments) {
        const previous = sentences.at(-1);
        if (previous && /\b(?:Mr|Mrs|Ms|Dr|Prof)\.$/i.test(previous.trimEnd())) {
          sentences[sentences.length - 1] = previous + segment;
        } else {
          sentences.push(segment);
        }
      }
      return sentences.map((sentence) => ({ text: sentence.trim(), index: index++ }));
    });
}
