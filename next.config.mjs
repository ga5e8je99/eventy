/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  serverExternalPackages: ['mongoose', 'bcrypt', 'mongodb-memory-server'],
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
