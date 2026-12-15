import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve images from /public as-is. They are already sized and compressed,
    // and Vercel's Hobby image-optimisation quota returns 402 once exhausted,
    // which left every <Image> blank on the live site.
    unoptimized: true,
  },
};

export default nextConfig;
