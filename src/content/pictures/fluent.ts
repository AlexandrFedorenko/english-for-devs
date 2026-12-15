/**
 * Fluent Emoji 3D (Microsoft, MIT): where the pictures come from.
 * Shared by the download script, the app and the picture API route.
 */

/** Pinned commit of github.com/microsoft/fluentui-emoji. */
export const FLUENT_COMMIT = "1ffb34c752ecf5d402f04cfb4b392c77f57c54bc";

/** jsDelivr mirror of a file in the pinned repository, e.g. "Automobile/3D/automobile_3d.png". */
export function fluentUrl(file: string): string {
  const encoded = file.split("/").map(encodeURIComponent).join("/");
  return `https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@${FLUENT_COMMIT}/assets/${encoded}`;
}

export const MAX_PICTURE_BYTES = 200 * 1024;

/** Throws unless `data` is a PNG of a sane size (the 3D set is 256×256). */
export function checkPng(data: Uint8Array): void {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (data.length > MAX_PICTURE_BYTES) throw new Error("file too large");
  if (data.length < 33 || signature.some((b, i) => data[i] !== b)) throw new Error("not a PNG");
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const width = view.getUint32(16);
  const height = view.getUint32(20);
  if (width < 64 || width > 1024 || height < 64 || height > 1024) {
    throw new Error(`unexpected size ${width}×${height}`);
  }
}

export interface FluentEntry {
  /** Path inside the repository's assets folder. */
  file: string;
  /** CLDR name first, then keywords, lowercase. */
  words: string[];
}
