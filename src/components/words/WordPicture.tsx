"use client";

import { useState } from "react";

/**
 * A word's picture: a Fluent Emoji 3D PNG from /pictures (or /api/picture
 * for a learner's own word), loaded lazily.
 * Plain <img> on purpose: the app has no next/image (see next.config.ts), and
 * the pictures are plain 256×256 PNGs. A picture that cannot load (a
 * learner's word while offline) is hidden instead of showing a broken image.
 */
export function WordPicture({
  src,
  alt = "",
  size = 96,
  eager = false,
  className = "",
}: {
  src: string;
  alt?: string;
  size?: number;
  eager?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      onError={() => setFailed(true)}
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className || undefined}
    />
  );
}
