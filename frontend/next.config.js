/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  
  // Environment variables
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
    NEXT_PUBLIC_CHUMA_API_URL: process.env.NEXT_PUBLIC_CHUMA_API_URL || 'http://localhost:8001',
  },
};

module.exports = nextConfig;
