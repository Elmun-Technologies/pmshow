import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // postgres.js должен запускаться только на сервере (Node runtime).
  serverExternalPackages: ["postgres"],
};

export default nextConfig;
