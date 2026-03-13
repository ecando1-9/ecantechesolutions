import type { Metadata } from 'next';
import './globals.css';
import { absoluteUrl, seoConfig } from '../lib/seo';

const geoMeta: Record<string, string> = {
  'geo.region': `${seoConfig.business.countryCode}-${seoConfig.business.regionCode}`,
  'geo.placename': `${seoConfig.business.city}, ${seoConfig.business.region}, ${seoConfig.business.countryName}`,
};

if (seoConfig.business.latitude && seoConfig.business.longitude) {
  geoMeta['geo.position'] = `${seoConfig.business.latitude};${seoConfig.business.longitude}`;
  geoMeta.ICBM = `${seoConfig.business.latitude}, ${seoConfig.business.longitude}`;
}

export const metadata: Metadata = {
  title: {
    default: seoConfig.defaultTitle,
    template: `%s | ${seoConfig.siteName}`,
  },
  description: seoConfig.defaultDescription,
  metadataBase: new URL(seoConfig.siteUrl),
  keywords: [
    'web development company',
    'website development services',
    'startup website development',
    'seo friendly website',
    'business website design',
    'web development india',
    'hyderabad web development',
    'next.js development',
    'custom web applications',
  ],
  alternates: {
    canonical: absoluteUrl('/'),
    languages: {
      'en-IN': absoluteUrl('/'),
    },
  },
  openGraph: {
    type: 'website',
    url: absoluteUrl('/'),
    siteName: seoConfig.siteName,
    title: seoConfig.defaultTitle,
    description: seoConfig.defaultDescription,
    locale: seoConfig.locale,
    images: [
      {
        url: seoConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${seoConfig.siteName} - Web Development`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: seoConfig.defaultTitle,
    description: seoConfig.defaultDescription,
    images: [seoConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  },
  other: geoMeta,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

