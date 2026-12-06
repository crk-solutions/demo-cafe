import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a production build run next to the dev server: BUILD_DIR=.next-build npm run build
  distDir: process.env.BUILD_DIR || ".next",
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
