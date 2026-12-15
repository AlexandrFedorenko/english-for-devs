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
  // Word pictures: static PNGs that never change for a given name. The strict
  // policy is defence in depth: nothing served from /pictures may run code.
  async headers() {
    return [
      {
        source: "/pictures/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Content-Security-Policy",
            value: "default-src 'none'; style-src 'unsafe-inline'",
          },
        ],
      },
    ];
  },
  ...(process.env.HELP_ENGLISH_DESKTOP_BUILD === "1" && {
    // The installed app bundle is signed and may be read-only.
    experimental: { isrFlushToDisk: false },
  }),
};

export default nextConfig;
