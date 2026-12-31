import type { NextConfig } from "next";

const isPreview = process.env.VERCEL_ENV === "preview";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    if (!isPreview) return [];
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive",
          },
          {
            key: "X-Vercel-Environment",
            value: "preview",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
