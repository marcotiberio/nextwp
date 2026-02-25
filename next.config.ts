import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: process.env.NEXT_PUBLIC_WP_HOSTNAME || "localhost",
      },
    ],
  },
  async rewrites() {
    const wpUrl = process.env.NEXT_PUBLIC_WP_URL;
    if (!wpUrl) return [];
    return [
      {
        source: "/api/gf/:path*",
        destination: `${wpUrl}/wp-json/gf/v2/:path*`,
      },
    ];
  },
};

export default nextConfig;
