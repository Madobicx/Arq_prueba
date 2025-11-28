import type { NextConfig } from "next";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'harmonibuilders.com',
        port: '',
        pathname: '/next_images/**',
      },
    ],
  },
}

export default nextConfig;
