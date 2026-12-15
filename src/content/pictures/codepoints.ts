/**
 * File name of an emoji picture: its code points in lowercase hex, joined by
 * "-", without the U+FE0F variation selector, so "☀️" and "☀" name the same
 * file whichever way an emoji was typed.
 */
export function pictureKey(emoji: string): string {
  return [...emoji]
    .map((ch) => ch.codePointAt(0)!)
    .filter((cp) => cp !== 0xfe0f)
    .map((cp) => cp.toString(16))
    .join("-");
}
