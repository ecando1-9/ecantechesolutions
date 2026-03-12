const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

module.exports = (phase) => {
  /** @type {import('next').NextConfig} */
  const nextConfig = {
    // Separate dev output from production output to avoid .next conflicts.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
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
  };

  return nextConfig;
};
