import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 88],
    deviceSizes: [420, 640, 828, 1080, 1280, 1920],
  },
  // The dev server is viewed through a proxied preview host.
  allowedDevOrigins: ["*.e2b.app"],
};

export default config;
