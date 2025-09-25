import type { NextConfig } from "next";
import withPWA from "next-pwa";

// Base Next.js config (typed)
const baseConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  experimental: {
    optimizePackageImports: ["framer-motion"],
  },
} satisfies NextConfig;

// PWA wrapper (disabled in dev for easier DX)
const withPwa = withPWA({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  skipWaiting: true,
});

const nextConfig = withPwa(baseConfig);

export default nextConfig;