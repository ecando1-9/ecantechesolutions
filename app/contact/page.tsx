import type { Metadata } from 'next';
import Image from 'next/image';
import { absoluteUrl, seoConfig } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Contact Web Development Team',
  description:
    'Contact EcanTech E-Solutions for SEO-friendly website development, startup web app projects, and business website redesign.',
  alternates: {
    canonical: absoluteUrl('/contact'),
  },
  openGraph: {
    title: `Contact | ${seoConfig.siteName}`,
    description:
      'Talk to our team about startup website development, business web apps, and SEO-ready site revamps.',
    url: absoluteUrl('/contact'),
  },
};

export default function Contact() {
  return (
    <div className="site-root">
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
