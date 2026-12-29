import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components stay off: Cloudflare (vinext) support is experimental and
  // would need a paid KV cache. See docs/decisions/0004-cloudflare-workers.md.
  // Shared business rules are written in TypeScript and compiled by Next.js.
  transpilePackages: ["@photographme/core"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
