/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mikegwalker.com',
        pathname: '/assets/**',
      },
    ],
  },
}

nextConfig.rewrites = async () => [
  { source: '/BrightLink-Capability-Statement.pdf', destination: '/api/capability-pdf' },
]

module.exports = nextConfig
