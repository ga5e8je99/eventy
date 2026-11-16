/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  transpilePackages: ['@mui/material', '@mui/system', '@mui/icons-material'],
  async rewrites() {
    return [
      {
        source: '/eventy/:path*',
        destination: '/api/eventy/:path*',
      },
    ];
  },
};

export default nextConfig;

