import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow HMR on your secondary device
  allowedDevOrigins: ['10.164.164.126'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
