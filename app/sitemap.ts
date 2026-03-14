import type { MetadataRoute } from 'next';
import { absoluteUrl } from '../lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const legalPages = ['/privacy-policy', '/terms-and-conditions', '/refund-policy', '/cookie-policy'];

  return [
    {
      url: absoluteUrl('/'),
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1,
      alternates: {
        languages: {
          'en-IN': absoluteUrl('/'),
          'x-default': absoluteUrl('/'),
        },
      },
    },
    {
      url: absoluteUrl('/contact'),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: {
        languages: {
          'en-IN': absoluteUrl('/contact'),
          'x-default': absoluteUrl('/contact'),
        },
      },
    },
    ...legalPages.map((path) => ({
      url: absoluteUrl(path),
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
      alternates: {
        languages: {
          'en-IN': absoluteUrl(path),
          'x-default': absoluteUrl(path),
        },
      },
    })),
  ];
}
