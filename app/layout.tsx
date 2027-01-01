import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import { absoluteUrl, seoConfig } from '../lib/seo';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const geoMeta: Record<string, string> = {
  'geo.region': `${seoConfig.business.countryCode}-${seoConfig.business.regionCode}`,
  'geo.placename': `${seoConfig.business.city}, ${seoConfig.business.region}, ${seoConfig.business.countryName}`,
  'geo.country': seoConfig.business.countryCode,
  language: 'en-IN',
  distribution: 'global',
};

if (seoConfig.business.latitude && seoConfig.business.longitude) {
  geoMeta['geo.position'] = `${seoConfig.business.latitude};${seoConfig.business.longitude}`;
  geoMeta.ICBM = `${seoConfig.business.latitude}, ${seoConfig.business.longitude}`;
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b1528',
  colorScheme: 'light',
};

export const metadata: Metadata = {
  title: {
    default: seoConfig.defaultTitle,
    template: `%s | ${seoConfig.siteName}`,
  },
  metadataBase: new URL(seoConfig.siteUrl),
  applicationName: seoConfig.siteName,
  referrer: 'origin-when-cross-origin',
  creator: seoConfig.siteName,
  publisher: seoConfig.siteName,
  category: 'Software Development Services',
  classification: 'Web, mobile, and custom software development',
  authors: [
    { name: seoConfig.founder.name, url: seoConfig.social.linkedin },
    { name: seoConfig.siteName, url: absoluteUrl('/') },
  ],
  description: seoConfig.defaultDescription,
  keywords: seoConfig.keywords,
  alternates: {
    canonical: absoluteUrl('/'),
    languages: {
      'en-IN': absoluteUrl('/'),
      'x-default': absoluteUrl('/'),
    },
  },
  manifest: absoluteUrl('/manifest.webmanifest'),
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [{ url: seoConfig.ogImage, type: 'image/png' }],
    shortcut: [seoConfig.ogImage],
    apple: [{ url: seoConfig.ogImage }],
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
        alt: `${seoConfig.siteName} - E-Commerce Stores, Course Portals & Custom Software`,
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
    nocache: false,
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

const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body>
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}', { anonymize_ip: true });
              `}
            </Script>
          </>
        )}
        {children}
        <Analytics />
      </body>
    </html>
  );
}

