import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["**.replit.dev", "**.replit.app", "127.0.0.1"],
  devIndicators: false,
  reactStrictMode: false,
};

export default nextConfig;
