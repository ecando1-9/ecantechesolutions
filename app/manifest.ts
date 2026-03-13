import type { MetadataRoute } from 'next';
import { seoConfig } from '../lib/seo';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: seoConfig.siteName,
    short_name: 'EcanTech',
    description: seoConfig.defaultDescription,
    start_url: '/',
    display: 'standalone',
    background_color: '#0b111b',
    theme_color: '#0b111b',
    lang: 'en-IN',
    icons: [
      {
        src: seoConfig.ogImage,
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: seoConfig.ogImage,
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
