import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import FloatingWhatsApp from '@/components/floating-whatsapp';
import {
  ArrowRightIcon,
  CheckIcon,
  ExternalLinkIcon,
  GraduationCapIcon,
  ShieldCheckIcon,
  ShoppingCartIcon,
} from '@/components/icons';
import SiteFooter from '@/components/site-footer';
import SiteHeader from '@/components/site-header';
import SystemArchitecture from '@/components/system-architecture';
import { absoluteUrl, seoConfig } from '@/lib/seo';
import { CHARAN_CASE_STUDY, STUDIO_BRAND } from '@/lib/studio-data';

export const metadata: Metadata = {
  title: 'Charan Organics Case Study | E-Commerce & Learning Academy',
  description:
    'Detailed breakdown of the Charan Organics platform engineered by EcanTech E-Solutions: a 300+ SKU online store (charanorganics.com), learning academy (learn.charanorganics.com), admin workflows, payments, integrations, architecture, and security.',
  keywords: [
    'Charan Organics case study',
    'e-commerce development case study',
    'LMS development case study',
    'online store and course portal',
    'EcanTech E-Solutions case study',
  ],
  alternates: {
    canonical: absoluteUrl('/work/charan-organics'),
  },
  openGraph: {
    type: 'article',
    url: absoluteUrl('/work/charan-organics'),
    siteName: seoConfig.siteName,
    title: 'Charan Organics Case Study | EcanTech E-Solutions',
    description: CHARAN_CASE_STUDY.overview,
    images: [
      {
        url: absoluteUrl(STUDIO_BRAND.charanLogoUrl),
        width: 1024,
        height: 1024,
        alt: 'Charan Organics logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Charan Organics Case Study | EcanTech E-Solutions',
    description: CHARAN_CASE_STUDY.overview,
    images: [absoluteUrl(STUDIO_BRAND.charanLogoUrl)],
  },
};

export default function CharanOrganicsCaseStudyPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Our Work', item: absoluteUrl('/#work') },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Charan Organics Case Study',
            item: absoluteUrl('/work/charan-organics'),
          },
        ],
      },
      {
        '@type': 'CreativeWork',
        '@id': absoluteUrl('/work/charan-organics#case-study'),
        name: `${CHARAN_CASE_STUDY.title} — ${CHARAN_CASE_STUDY.subtitle}`,
        description: CHARAN_CASE_STUDY.overview,
        url: absoluteUrl('/work/charan-organics'),
        creator: {
          '@type': 'Organization',
          name: STUDIO_BRAND.name,
          url: absoluteUrl('/'),
        },
        author: {
          '@type': 'Person',
          name: STUDIO_BRAND.founder,
        },
        about: [CHARAN_CASE_STUDY.storeUrl, CHARAN_CASE_STUDY.academyUrl],
      },
    ],
  };

  return (
    <div className="site-root">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <SiteHeader />

      <main>
        <section className="cs-hero">
          <div className="site-shell">
            <nav className="cs-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/#work">Our Work</Link>
              <span>/</span>
              <span>Charan Organics</span>
            </nav>

            <div className="cs-hero-grid">
              <div>
                <div className="cs-badge-row">
                  <span className="pf-status pf-status--production">
                    {CHARAN_CASE_STUDY.status}
                  </span>
                  <span className="cs-role-pill">Flagship Case Study</span>
                </div>
                <h1>{`${CHARAN_CASE_STUDY.title}: ${CHARAN_CASE_STUDY.subtitle}`}</h1>
                <p className="cs-lead">{CHARAN_CASE_STUDY.overview}</p>

                <div className="site-hero-cta">
                  <a
                    href={CHARAN_CASE_STUDY.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-btn"
                  >
                    <ShoppingCartIcon className="cs-btn-icon" />
                    <span>Visit Storefront</span>
                    <ExternalLinkIcon className="cs-btn-icon-sm" />
                  </a>
                  <a
                    href={CHARAN_CASE_STUDY.academyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-btn site-btn-ghost"
                  >
                    <GraduationCapIcon className="cs-btn-icon" />
                    <span>Visit Learning Academy</span>
                    <ExternalLinkIcon className="cs-btn-icon-sm" />
                  </a>
                </div>
              </div>

              <aside className="cs-meta-card">
                <div className="cs-meta-brand">
                  <Image
                    src={STUDIO_BRAND.charanLogoUrl}
                    alt="Charan Organics emblem"
                    width={48}
                    height={48}
                    className="site-client-logo-icon"
                    priority
                  />
                  <div>
                    <strong>Charan Organics</strong>
                    <span>Production Platform</span>
                  </div>
                </div>
                <dl className="cs-meta-list">
                  <div>
                    <dt>Storefront</dt>
                    <dd>
                      <a href={CHARAN_CASE_STUDY.storeUrl} target="_blank" rel="noopener noreferrer">
                        charanorganics.com
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>Academy</dt>
                    <dd>
                      <a href={CHARAN_CASE_STUDY.academyUrl} target="_blank" rel="noopener noreferrer">
                        learn.charanorganics.com
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>Role</dt>
                    <dd>{CHARAN_CASE_STUDY.role}</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        <section className="site-section site-section-muted">
          <div className="site-shell">
            <div className="cs-impact-grid">
              {CHARAN_CASE_STUDY.verifiedFacts.map((fact) => (
                <div key={fact.label} className="cs-impact-card">
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="site-section">
          <div className="site-shell cs-two-col">
            <article className="cs-panel">
              <p className="site-kicker">Business Challenge</p>
              <h2 className="site-section-title">Managing products, orders, and classes together</h2>
              <ul className="cs-check-list">
                {CHARAN_CASE_STUDY.businessChallenge.map((point) => (
                  <li key={point}>
                    <span className="cs-bullet-dot" aria-hidden="true"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="cs-panel cs-panel--tinted">
              <p className="site-kicker">Solution</p>
              <h2 className="site-section-title">One connected ecosystem built to operate smoothly</h2>
              <ul className="cs-check-list">
                {CHARAN_CASE_STUDY.solutionSummary.map((item) => (
                  <li key={item}>
                    <CheckIcon className="cs-check-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="site-section site-section-muted">
          <div className="site-shell">
            <div className="site-section-head">
              <p className="site-kicker">Platform Modules</p>
              <h2 className="site-section-title">
                Storefront, academy, admin tools, and integrations.
              </h2>
            </div>

            <div className="cs-highlights-grid">
              {CHARAN_CASE_STUDY.modules.map((mod) => (
                <article key={mod.id} className="cs-highlight-card">
                  <h3>{mod.title}</h3>
                  <ul className="cs-check-list">
                    {mod.points.map((point) => (
                      <li key={point}>
                        <CheckIcon className="cs-check-icon" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="site-section">
          <div className="site-shell">
            <div className="site-section-head site-section-head-wide">
              <p className="site-kicker">How It Works</p>
              <h2 className="site-section-title">
                How the store, academy, payments, and delivery stay connected.
              </h2>
            </div>

            <SystemArchitecture />

            <div className="cs-tech-grid" style={{ marginTop: '2rem' }}>
              {CHARAN_CASE_STUDY.architectureStack.map((tech) => (
                <div key={tech.name} className="cs-tech-card">
                  <h3>{tech.name}</h3>
                  <p>{tech.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="site-section site-section-muted">
          <div className="site-shell cs-two-col">
            <article className="cs-panel">
              <div className="exp-card-head" style={{ marginBottom: '0.5rem' }}>
                <span className="site-icon-box"><ShieldCheckIcon /></span>
                <p className="site-kicker" style={{ margin: 0 }}>Security &amp; Authentication</p>
              </div>
              <h2 className="site-section-title">Protecting orders, data, and paid courses</h2>
              <ul className="cs-check-list">
                {CHARAN_CASE_STUDY.securityAndAuth.map((item) => (
                  <li key={item}>
                    <CheckIcon className="cs-check-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="cs-panel">
              <p className="site-kicker">Engineering Decisions</p>
              <h2 className="site-section-title">Practical trade-offs behind the build</h2>
              <div className="cs-decisions-list">
                {CHARAN_CASE_STUDY.engineeringDecisions.map((decision) => (
                  <div key={decision.title} className="cs-decision-item">
                    <h3>{decision.title}</h3>
                    <p>{decision.description}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="site-section site-contact-band">
          <div className="site-shell cs-cta-band">
            <div>
              <p className="site-kicker">Start a Project</p>
              <h2 className="site-section-title">
                Planning a storefront, course portal, or custom business system?
              </h2>
            </div>
            <div className="cs-cta-actions">
              <Link href="/#contact" className="site-btn">
                <span>Discuss Your Project</span>
                <ArrowRightIcon />
              </Link>
              <Link href="/#work" className="site-btn site-case-bar-btn">
                <span>Back to Our Work</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingWhatsApp source="case-study-charan-organics" />
    </div>
  );
}
