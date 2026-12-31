const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

/** @type {import('next').NextConfig} */
module.exports = (phase) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  const securityHeaders = [
    // OWASP: Clickjacking protection
    { key: 'X-Frame-Options', value: 'DENY' },
    // OWASP: Prevent MIME sniffing
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    // OWASP: Strict referrer policy
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    // OWASP: Disable browser features not needed by this site
    {
      key: 'Permissions-Policy',
      value:
        'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
    },
    // OWASP: Force HTTPS for 1 year, include subdomains
    {
      key: 'Strict-Transport-Security',
      value: 'max-age=31536000; includeSubDomains; preload',
    },
    // OWASP: Content Security Policy
    // Inline scripts are needed for GA and Turnstile; unsafe-inline is narrowed
    // by the nonce-based approach Next.js uses via the middleware. We keep
    // 'unsafe-inline' only as a fallback until a nonce is wired up.
    {
      key: 'Content-Security-Policy',
      value: [
        "default-src 'self'",
        // Scripts: own origin, Google Tag Manager, Cloudflare Turnstile, Vercel Analytics.
        // 'unsafe-eval' is only enabled in local dev for Next.js HMR / Fast Refresh.
        `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://www.googletagmanager.com https://challenges.cloudflare.com https://va.vercel-scripts.com`,
        // Styles: own origin + inline (Tailwind generates inline styles)
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        // Fonts
        "font-src 'self' https://fonts.gstatic.com",
        // Images: own origin, data URIs, Cloudinary, Unsplash, GitHub, Charan Organics
        "img-src 'self' data: https://res.cloudinary.com https://images.unsplash.com https://github.com https://avatars.githubusercontent.com https://learn.charanorganics.com",
        // Frames: Cloudflare Turnstile widget
        "frame-src https://challenges.cloudflare.com",
        // API calls: own origin, Supabase, Cloudflare Turnstile
        "connect-src 'self' https://*.supabase.co https://challenges.cloudflare.com https://www.google-analytics.com https://vitals.vercel-insights.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "upgrade-insecure-requests",
      ].join('; '),
    },
    // Cross-origin isolation (helps against Spectre)
    { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
    { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  ];

  const nextConfig = {
    // Separate dev output from production output to avoid .next conflicts.
    distDir: isDev ? '.next-dev' : '.next',

    images: {
      remotePatterns: [
        { protocol: 'https', hostname: 'images.unsplash.com' },
        { protocol: 'https', hostname: 'github.com' },
        { protocol: 'https', hostname: 'res.cloudinary.com' },
        { protocol: 'https', hostname: 'learn.charanorganics.com' },
      ],
      // Resize images on-demand only; prevent SSRF via unlisted hostnames
      dangerouslyAllowSVG: false,
      contentDispositionType: 'attachment',
    },

    // Remove X-Powered-By header (don't leak tech stack)
    poweredByHeader: false,

    // Compress responses
    compress: true,

    async headers() {
      return [
        {
          source: '/(.*)',
          headers: securityHeaders,
        },
        // Cache static assets aggressively in production (filenames are content-hashed).
        // In dev, unhashed chunks (webpack.js, page.js, layout.js) must NOT be cached immutably.
        {
          source: '/_next/static/(.*)',
          headers: [
            {
              key: 'Cache-Control',
              value: isDev
                ? 'no-store, no-cache, must-revalidate'
                : 'public, max-age=31536000, immutable',
            },
          ],
        },
        // Never cache API responses
        {
          source: '/api/(.*)',
          headers: [
            { key: 'Cache-Control', value: 'no-store, no-cache, must-revalidate' },
            { key: 'Pragma', value: 'no-cache' },
          ],
        },
      ];
    },

    webpack: (config) => config,
  };

  return nextConfig;
};
