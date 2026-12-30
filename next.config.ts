import type { NextConfig } from "next";

const config: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  poweredByHeader: false,
  images: { qualities: [75, 85] },
  reactStrictMode: true,
};

export default config;
