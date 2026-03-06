import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Enable React 19 features
    reactCompiler: false,
  },
  // Neon serverless websocket support
  serverExternalPackages: ["@neondatabase/serverless", "ws"],
};

export default nextConfig;
