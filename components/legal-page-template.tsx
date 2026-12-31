import FloatingWhatsApp from '@/components/floating-whatsapp';
import SiteFooter from '@/components/site-footer';
import SiteHeader from '@/components/site-header';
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
      <SiteHeader />

      <main className="site-section site-section-muted">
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

      <SiteFooter />
      <FloatingWhatsApp source="legal-page" />
    </div>
  );
}
