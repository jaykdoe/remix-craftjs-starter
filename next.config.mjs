/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@craftjs/core'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'localhost',
        port: '',
        pathname: '/**',
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
}

export default nextConfig
