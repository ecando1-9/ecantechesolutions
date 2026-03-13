import type { Metadata } from 'next';
import Image from 'next/image';
import { absoluteUrl, seoConfig } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Contact Web Development Team',
  description:
    'Contact EcanTech E-Solutions for premium website development and custom software projects including web platforms, Android apps, Windows apps, and ERP/CRM tools.',
  keywords: seoConfig.keywords,
  alternates: {
    canonical: absoluteUrl('/contact'),
    languages: {
      'en-IN': absoluteUrl('/contact'),
      'x-default': absoluteUrl('/contact'),
    },
  },
  openGraph: {
    title: `Contact | ${seoConfig.siteName}`,
    description:
      'Talk to our team about website development, mobile apps, desktop software, and custom business systems.',
    url: absoluteUrl('/contact'),
    siteName: seoConfig.siteName,
    locale: seoConfig.locale,
    images: [
      {
        url: seoConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${seoConfig.siteName} contact page`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Contact | ${seoConfig.siteName}`,
    description:
      'Contact EcanTech E-Solutions for custom software development in an affordable range.',
    images: [seoConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Contact() {
  const contactStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': absoluteUrl('/contact#webpage'),
    url: absoluteUrl('/contact'),
    name: `Contact ${seoConfig.siteName}`,
    description:
      'Contact page for project discussions about websites, web apps, Android apps, Windows software, ERP/CRM tools, and custom automation systems.',
    inLanguage: 'en-IN',
    isPartOf: {
      '@id': absoluteUrl('/#website'),
    },
    about: {
      '@id': absoluteUrl('/#organization'),
    },
    mainEntity: {
      '@type': 'Organization',
      name: seoConfig.siteName,
      email: seoConfig.business.email,
      telephone: seoConfig.business.phone,
      areaServed: seoConfig.business.serviceArea,
      sameAs: [seoConfig.social.linkedin, seoConfig.social.instagram],
      address: {
        '@type': 'PostalAddress',
        addressLocality: seoConfig.business.city,
        addressRegion: seoConfig.business.region,
        addressCountry: seoConfig.business.countryName,
      },
    },
  };

  return (
    <div className="site-root">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactStructuredData) }}
      />

      <header className="site-header">
        <div className="site-shell site-header-row">
          <a href="/" className="site-logo-wrap">
            <span className="site-logo-mark">
              <Image
                src="https://res.cloudinary.com/dwnpt7fdp/image/upload/v1767676082/ChatGPT_Image_Nov_17_2025_07_19_54_AM_jxpou0.png"
                alt="EcanTech E-Solutions logo"
                width={36}
                height={36}
                className="site-logo-emblem"
                priority
              />
            </span>
            <span className="site-logo-text">
              <strong>EcanTech E-Solutions</strong>
              <small>Website Engineering Studio</small>
            </span>
          </a>
          <a href="/#contact" className="site-btn site-btn-sm">
            Go to Inquiry Form
          </a>
        </div>
      </header>

      <main className="site-section">
        <div className="site-shell site-contact-grid">
          <section className="site-contact-panel">
            <p className="site-kicker">CONTACT</p>
            <h1 className="site-section-title">Let&apos;s build your next premium website.</h1>
            <p>
              Share your requirement and we will propose structure, timeline, and scope recommendations based on your
              business goals.
            </p>
            <ul>
              <li>
                Email: <a href={`mailto:${seoConfig.business.email}`}>{seoConfig.business.email}</a>
              </li>
              <li>
                Phone: <a href={`tel:${seoConfig.business.phone.replace(/\s+/g, '')}`}>{seoConfig.business.phone}</a>
              </li>
              <li>
                LinkedIn:{' '}
                <a href={seoConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                  EcanTech E-Solutions
                </a>
              </li>
            </ul>
          </section>

          <section className="site-contact-panel">
            <p className="site-kicker">NEXT STEP</p>
            <h2 className="site-section-title">Project discussion on your exact scope.</h2>
            <p>
              For detailed enquiries, use the project brief form on the homepage. It allows us to review your page
              count, features, and budget quickly before we respond.
            </p>
            <a href="/#contact" className="site-btn" style={{ marginTop: '0.9rem', width: 'fit-content' }}>
              Open Homepage Contact Form
            </a>
          </section>
        </div>
      </main>
    </div>
  );
}
