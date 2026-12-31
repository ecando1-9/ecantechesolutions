import type { Metadata } from 'next';
import ContactForm from '@/components/contact-form';
import FloatingWhatsApp from '@/components/floating-whatsapp';
import { LinkedInIcon, MailIcon, MessageIcon, PhoneIcon } from '@/components/icons';
import SiteFooter from '@/components/site-footer';
import SiteHeader from '@/components/site-header';
import { absoluteUrl, seoConfig } from '@/lib/seo';
import { getWhatsAppHref } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Contact & Discuss Your Project',
  description:
    'Contact EcanTech E-Solutions to discuss custom software development, D2C e-commerce platforms, gated LMS course portals, API integrations, or engineering opportunities.',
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
      'Discuss your project, request a custom quote, or connect directly via WhatsApp or email with EcanTech E-Solutions.',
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
};

export default function Contact() {
  const whatsappHref = getWhatsAppHref();
  const callHref = `tel:${seoConfig.business.phone.replace(/\s+/g, '')}`;

  const contactStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': absoluteUrl('/contact#webpage'),
    url: absoluteUrl('/contact'),
    name: `Contact ${seoConfig.siteName}`,
    description:
      'Contact page for EcanTech E-Solutions to discuss a project, request a quote, or connect with Yuvakiran Reddy.',
    inLanguage: 'en-IN',
    isPartOf: { '@id': absoluteUrl('/#website') },
    about: { '@id': absoluteUrl('/#organization') },
  };

  return (
    <div className="site-root">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactStructuredData) }}
      />

      <SiteHeader />

      <main className="site-section site-contact-band" style={{ minHeight: 'calc(100vh - 72px)' }}>
        <div className="site-shell site-contact-grid">
          <section className="site-contact-panel">
            <p className="site-kicker">Contact</p>
            <h1 className="site-section-title">Start a conversation about your project.</h1>
            <p>
              Share a few quick details and we will follow up directly on WhatsApp to understand what you need and propose a practical plan.
            </p>
            <p className="site-contact-trust">
              Direct communication with Yuvakiran Reddy.
            </p>

            <ol className="site-next-steps">
              <li>
                <span>1</span>
                Send the short 4-field enquiry form
              </li>
              <li>
                <span>2</span>
                Quick follow-up call or WhatsApp chat
              </li>
              <li>
                <span>3</span>
                Clear scope, timeline, and custom quote
              </li>
            </ol>

            <ul className="site-contact-details">
              <li>
                <span className="site-contact-detail-icon"><MailIcon /></span>
                <a href={`mailto:${seoConfig.business.email}`}>{seoConfig.business.email}</a>
              </li>
              <li>
                <span className="site-contact-detail-icon"><PhoneIcon /></span>
                <a href={callHref}>{seoConfig.business.phone}</a>
              </li>
              <li>
                <span className="site-contact-detail-icon"><MessageIcon /></span>
                <a
                  href={whatsappHref}
                  target={whatsappHref.startsWith('http') ? '_blank' : undefined}
                  rel={whatsappHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  WhatsApp Contact
                </a>
              </li>
              <li>
                <span className="site-contact-detail-icon"><LinkedInIcon /></span>
                <a href={seoConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                  EcanTech E-Solutions on LinkedIn
                </a>
              </li>
            </ul>
          </section>

          <ContactForm source="contact-page" />
        </div>
      </main>

      <SiteFooter />
      <FloatingWhatsApp source="contact-page" />
    </div>
  );
}
