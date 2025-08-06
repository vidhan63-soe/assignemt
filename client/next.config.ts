// client/next.config.js

import type { NextConfig } from "next";

const nextConfig = {
  images: {
    dangerouslyAllowSVG: true, // <-- Add this line
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;