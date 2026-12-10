import type { NextConfig } from "next";
 
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {hostname: "arsen-2005.github.io"}
    ]
  },
  agentRules: false,
  experimental: {
    agentFeedback: false,
    agentUpgrade: false
  }
};
 
export default nextConfig;