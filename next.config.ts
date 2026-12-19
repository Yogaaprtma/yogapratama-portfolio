import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Jangan biarkan Next.js menulis ke AGENTS.md milik proyek ini.
  agentRules: false,
  devIndicators: false,
  experimental: { agentUpgrade: false },
  reactCompiler: true,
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
