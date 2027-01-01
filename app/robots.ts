import type { MetadataRoute } from 'next';
import { seoConfig } from '../lib/seo';

export const revalidate = 86400;

const disallowed = ['/admin', '/login', '/reset-password', '/api', '/tracker'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: [
          'Googlebot',
          'Bingbot',
          'Google-Extended',
          'OAI-SearchBot',
          'GPTBot',
          'PerplexityBot',
          'ClaudeBot',
          'Applebot-Extended',
        ],
        allow: '/',
        disallow: disallowed,
      },
    ],
    sitemap: `${seoConfig.siteUrl}/sitemap.xml`,
    host: seoConfig.siteUrl,
  };
}
