import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle, used by the Docker image and the desktop app.
  output: "standalone",
  // No next/image in the app; this also keeps native image binaries out of the desktop build.
  images: { unoptimized: true },
  // Native speech runtime: loaded from node_modules, not bundled.
  serverExternalPackages: ["onnxruntime-node", "phonemizer"],
  outputFileTracingIncludes: {
    "/api/speech": ["./node_modules/onnxruntime-node/bin/**/*"],
  },
  ...(process.env.HELP_ENGLISH_DESKTOP_BUILD === "1" && {
    // The installed app bundle is signed and may be read-only.
    experimental: { isrFlushToDisk: false },
  }),
};

export default nextConfig;
