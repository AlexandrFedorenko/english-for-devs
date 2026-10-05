import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle for a small Docker image.
  output: "standalone",
  // Native module: must be loaded from node_modules, not bundled.
  serverExternalPackages: ["better-sqlite3"],
};

export default nextConfig;
