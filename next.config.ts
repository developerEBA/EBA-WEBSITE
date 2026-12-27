import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async redirects() {
    return [
      { source: "/case-studies/sing-with-loud", destination: "/case-studies/talentville-africa", permanent: true },
    ];
  },
  // Editorial records and local credentials are runtime-only private data.
  outputFileTracingExcludes: {
    "/*": ["./.eba-private/**/*", "./.env*"],
  },
  experimental: {
    agentUpgrade: "security",
    // Avoid restoring a damaged persistent compiler cache during local development.
    turbopackFileSystemCacheForDev: false,
  },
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
