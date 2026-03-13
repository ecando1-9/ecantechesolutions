import type { MetadataRoute } from 'next';
import { absoluteUrl } from '../lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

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
  ];
}
