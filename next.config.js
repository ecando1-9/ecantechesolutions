/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'github.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  webpack: (config, { dev }) => {
    if (dev) {
      // Avoid intermittent filesystem cache rename errors on Windows during local dev.
      config.cache = { type: 'memory' };
    }

    return config;
  },
}

module.exports = nextConfig
