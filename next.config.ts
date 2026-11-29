import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle, used by the Docker image and the desktop app.
  output: "standalone",
  // No next/image in the app; this also keeps native image binaries out of the desktop build.
  images: { unoptimized: true },
  ...(process.env.HELP_ENGLISH_DESKTOP_BUILD === "1" && {
    // The installed app bundle is signed and may be read-only.
    experimental: { isrFlushToDisk: false },
  }),
};

export default nextConfig;
