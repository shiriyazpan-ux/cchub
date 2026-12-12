import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // 404 page for a site with two root layouts (Hebrew and English), see app/global-not-found.tsx
    globalNotFound: true,
  },
};

export default nextConfig;
