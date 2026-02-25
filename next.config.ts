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
    return [
      // Proxy Gravity Forms submissions to WordPress
      {
        source: "/api/gf/:path*",
        destination: `${process.env.NEXT_PUBLIC_WP_URL}/wp-json/gf/v2/:path*`,
      },
    ];
  },
};

export default nextConfig;
