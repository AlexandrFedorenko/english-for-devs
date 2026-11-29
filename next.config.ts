import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle for a small Docker image.
  output: "standalone",
  // Native module: must be loaded from node_modules, not bundled.
  serverExternalPackages: ["better-sqlite3"],
  ...(process.env.HELP_ENGLISH_DESKTOP_BUILD === "1" && {
    // The installed app bundle is signed and may be read-only.
    experimental: { isrFlushToDisk: false },
  }),
};

export default nextConfig;
