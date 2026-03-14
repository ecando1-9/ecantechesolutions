import Image from 'next/image';
import Link from 'next/link';
import { seoConfig } from '@/lib/seo';

type LegalSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

type LegalPageTemplateProps = {
  kicker: string;
  title: string;
  intro: string;
  updatedOn: string;
  sections: LegalSection[];
};

export default function LegalPageTemplate({
  kicker,
  title,
  intro,
  updatedOn,
  sections,
}: LegalPageTemplateProps) {
  return (
    <div className="site-root">
      <header className="site-header">
        <div className="site-shell site-header-row">
          <Link href="/" className="site-logo-wrap">
            <span className="site-logo-mark">
              <Image
                src={seoConfig.ogImage}
                alt="EcanTech E-Solutions logo"
                width={36}
                height={36}
                className="site-logo-emblem"
                priority
              />
            </span>
            <span className="site-logo-text">
              <strong>EcanTech E-Solutions</strong>
              <small>Software Engineering Studio</small>
            </span>
          </Link>
          <Link href="/#contact" className="site-btn site-btn-sm">
            Start Project
          </Link>
        </div>
      </header>

      <main className="site-section">
        <div className="site-shell site-legal-shell">
          <p className="site-kicker">{kicker}</p>
          <h1 className="site-section-title">{title}</h1>
          <p className="site-section-copy">{intro}</p>
          <p className="site-legal-updated">{`Last updated: ${updatedOn}`}</p>

          <div className="site-legal-grid">
            {sections.map((section) => (
              <section key={section.title} className="site-legal-block">
                <h2>{section.title}</h2>
                {(section.paragraphs || []).map((paragraph) => (
                  <p key={`${section.title}-${paragraph.slice(0, 28)}`}>{paragraph}</p>
                ))}
                {(section.items || []).length > 0 && (
                  <ul>
                    {(section.items || []).map((item) => (
                      <li key={`${section.title}-${item.slice(0, 28)}`}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="site-legal-cta">
            <p>
              Need any clarification? Contact us at{' '}
              <a href={`mailto:${seoConfig.business.email}`}>{seoConfig.business.email}</a> or call{' '}
              <a href={`tel:${seoConfig.business.phone.replace(/\s+/g, '')}`}>{seoConfig.business.phone}</a>.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
