import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Article images uploaded in Sanity. No `search` key: Sanity URLs carry
    // their size and format as query parameters, which `search: ""` would block.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
