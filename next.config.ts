import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  images: {
    qualities: [75, 85],
    deviceSizes: [384, 640, 768, 1024, 1280, 1600, 1920, 2560],
  },
  turbopack: { root: process.cwd() },
};
export default config;
