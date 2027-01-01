import Image from 'next/image';
import Link from 'next/link';
import ContactForm from '@/components/contact-form';
import FloatingWhatsApp from '@/components/floating-whatsapp';
import {
  ArrowRightIcon,
  CheckIcon,
  DatabaseIcon,
  ExternalLinkIcon,
  GraduationCapIcon,
  LayersIcon,
  LinkedInIcon,
  MailIcon,
  MessageIcon,
  MonitorCodeIcon,
  PhoneIcon,
  PlugIcon,
  ServerIcon,
  ShieldCheckIcon,
  ShoppingCartIcon,
} from '@/components/icons';
import PortfolioSection from '@/components/portfolio-section';
import SiteFooter from '@/components/site-footer';
import SiteHeader from '@/components/site-header';
import SolutionCtaLink from '@/components/solution-cta-link';
import { absoluteUrl, seoConfig } from '@/lib/seo';
import {
  CHARAN_CASE_STUDY,
  ENGINEERING_JOURNEY,
  PORTFOLIO_PROJECTS,
  SERVICE_CATEGORIES,
  STUDIO_BRAND,
  STUDIO_FAQS,
  TECHNICAL_CAPABILITIES,
} from '@/lib/studio-data';
import { getWhatsAppHref } from '@/lib/whatsapp';

const overviewHighlights = [
  'Websites & Online Stores',
  'Web & Desktop Apps',
  'Course Portals & LMS',
  'Workflow Automation',
];

function ServiceIcon({
  id,
}: {
  id: 'websites-ecommerce' | 'web-desktop-apps' | 'learning-platforms' | 'automation-apis';
}) {
  switch (id) {
    case 'websites-ecommerce':
      return <ShoppingCartIcon />;
    case 'web-desktop-apps':
      return <MonitorCodeIcon />;
    case 'learning-platforms':
      return <GraduationCapIcon />;
    default:
      return <PlugIcon />;
  }
}

function CapabilityIcon({ id }: { id: string }) {
  switch (id) {
    case 'frontend':
      return <LayersIcon />;
    case 'backend':
      return <ServerIcon />;
    case 'database-infra':
      return <DatabaseIcon />;
    case 'integrations':
      return <PlugIcon />;
    case 'desktop':
      return <MonitorCodeIcon />;
    default:
      return <ShieldCheckIcon />;
  }
}

function statusClassName(status: 'Production' | 'In Development' | 'Prototype / Research'): string {
  if (status === 'Production') return 'pf-status pf-status--production';
  if (status === 'In Development') return 'pf-status pf-status--dev';
  return 'pf-status pf-status--prototype';
}

export default function Home() {
  const callHref = `tel:${seoConfig.business.phone.replace(/\s+/g, '')}`;
  const whatsappHref = getWhatsAppHref();

  const allSkills = Array.from(new Set(TECHNICAL_CAPABILITIES.flatMap((g) => g.items)));

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': absoluteUrl('/#website'),
        url: absoluteUrl('/'),
        name: seoConfig.siteName,
        alternateName: seoConfig.alternateNames,
        inLanguage: 'en-IN',
      },
      {
        '@type': 'WebPage',
        '@id': absoluteUrl('/#webpage'),
        url: absoluteUrl('/'),
        name: seoConfig.defaultTitle,
        description: seoConfig.defaultDescription,
        isPartOf: { '@id': absoluteUrl('/#website') },
        about: { '@id': absoluteUrl('/#organization') },
        primaryImageOfPage: seoConfig.ogImage,
        inLanguage: 'en-IN',
      },
      {
        '@type': 'Organization',
        '@id': absoluteUrl('/#organization'),
        name: STUDIO_BRAND.name,
        alternateName: seoConfig.alternateNames,
        url: absoluteUrl('/'),
        logo: seoConfig.ogImage,
        email: seoConfig.business.email,
        telephone: seoConfig.business.phone,
        founder: { '@id': absoluteUrl('/#founder') },
        knowsAbout: allSkills,
        sameAs: [
          seoConfig.social.linkedin,
          seoConfig.social.instagram,
          seoConfig.social.github,
        ],
      },
      {
        '@type': 'Person',
        '@id': absoluteUrl('/#founder'),
        name: seoConfig.founder.name,
        alternateName: seoConfig.founder.alternateNames,
        jobTitle: seoConfig.founder.jobTitle,
        worksFor: { '@id': absoluteUrl('/#organization') },
        knowsAbout: allSkills,
        sameAs: [seoConfig.social.linkedin, seoConfig.social.github],
      },
      {
        '@type': 'ItemList',
        '@id': absoluteUrl('/#projects'),
        name: 'Software Projects by EcanTech E-Solutions',
        itemListElement: PORTFOLIO_PROJECTS.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: project.name,
            description: project.summary,
            url: project.caseStudyUrl
              ? absoluteUrl(project.caseStudyUrl)
              : project.liveUrl || project.githubUrl || absoluteUrl('/projects'),
            author: { '@id': absoluteUrl('/#founder') },
            creator: { '@id': absoluteUrl('/#organization') },
          },
        })),
      },
      {
        '@type': seoConfig.business.type,
        '@id': absoluteUrl('/#business'),
        name: STUDIO_BRAND.name,
        url: absoluteUrl('/'),
        image: seoConfig.ogImage,
        description: seoConfig.defaultDescription,
        telephone: seoConfig.business.phone,
        email: seoConfig.business.email,
        areaServed: seoConfig.business.serviceArea,
        address: {
          '@type': 'PostalAddress',
          addressLocality: seoConfig.business.city,
          addressRegion: seoConfig.business.region,
          addressCountry: seoConfig.business.countryName,
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'What We Build',
          itemListElement: SERVICE_CATEGORIES.map((service) => ({
            '@type': 'Service',
            name: service.title,
            description: service.description,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': absoluteUrl('/#faq'),
        mainEntity: STUDIO_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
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
        {/* A. HOME */}
        <section id="home" className="hero-dark">
          <div className="hero-dark-mesh" aria-hidden="true"></div>
          <div className="site-shell hero-dark-grid">
            <div className="hero-dark-copy">
              <p className="hero-pill">
                <span className="hero-pill-dot" aria-hidden="true"></span>
                Software Engineering Studio
              </p>
              <h1>
                Software Built Around <span className="hero-gradient-text">Real Business</span> Operations.
              </h1>
              <p className="hero-dark-lead">{STUDIO_BRAND.statement}</p>

              <div className="site-hero-cta">
                <a href="#contact" className="btn-vibrant">
                  <span>Discuss Your Project</span>
                  <ArrowRightIcon />
                </a>
                <a href="#work" className="btn-glass">
                  Explore Our Work
                </a>
              </div>

              <div className="hero-cap-pills" aria-label="Core capabilities overview">
                {overviewHighlights.map((item) => (
                  <span key={item} className="hero-cap-pill">
                    <CheckIcon />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <aside className="hero-bento" aria-label="Featured live platforms built by EcanTech E-Solutions">
              <div className="bento-main">
                <div className="bento-main-top">
                  <div className="bento-brand">
                    <Image
                      src={STUDIO_BRAND.charanLogoUrl}
                      alt="Charan Organics emblem"
                      width={46}
                      height={46}
                      className="bento-logo"
                      priority
                    />
                    <div>
                      <span className="bento-eyebrow">Flagship Production Build</span>
                      <strong>Charan Organics Store</strong>
                    </div>
                  </div>
                  <span className="bento-live-badge">
                    <span className="bento-live-dot" aria-hidden="true"></span>
                    Live
                  </span>
                </div>

                <p className="bento-copy">
                  Full-stack online store managing 300+ product SKUs, checkout, payments, orders, and shipping workflows.
                </p>

                <div className="bento-tags">
                  <span>300+ SKUs</span>
                  <span>Online Payments</span>
                  <span>Order Automation</span>
                </div>

                <div className="bento-footer">
                  <Link href="/work/charan-organics" className="bento-link">
                    <span>Read Case Study</span>
                    <ArrowRightIcon />
                  </Link>
                  <a
                    href={STUDIO_BRAND.charanStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bento-ext"
                  >
                    <span>charanorganics.com</span>
                    <ExternalLinkIcon />
                  </a>
                </div>
              </div>

              <div className="bento-sub-grid">
                <a
                  href={STUDIO_BRAND.charanAcademyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-mini bento-mini--teal"
                >
                  <div className="bento-mini-top">
                    <span className="bento-mini-icon bento-mini-icon--teal">
                      <GraduationCapIcon />
                    </span>
                    <ExternalLinkIcon className="bento-mini-arrow" />
                  </div>
                  <strong>Charan Organics Academy</strong>
                  <span>Online LMS · learn.charanorganics.com</span>
                </a>

                <a
                  href={STUDIO_BRAND.elAutoPostUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-mini bento-mini--violet"
                >
                  <div className="bento-mini-top">
                    <Image
                      src={STUDIO_BRAND.elAutoPostLogoUrl}
                      alt="elAutoPost logo"
                      width={34}
                      height={34}
                      className="bento-mini-logo"
                      priority
                    />
                    <ExternalLinkIcon className="bento-mini-arrow" />
                  </div>
                  <strong>elAutoPost SaaS</strong>
                  <span>Production LinkedIn automation</span>
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* B. WHAT WE BUILD */}
        <section id="what-we-build" className="site-section surface-tint">
          <div className="site-shell">
            <div className="site-section-head">
              <p className="section-kicker section-kicker--indigo">What We Build</p>
              <h2 className="site-section-title">
                Straightforward digital solutions for everyday business problems.
              </h2>
            </div>

            <div className="site-solutions-grid">
              {SERVICE_CATEGORIES.map((service, index) => (
                <article
                  key={service.id}
                  className={`wwb-modern wwb-modern--${index + 1}`}
                >
                  <div className="site-solution-top">
                    <span className="wwb-icon-badge">
                      <ServiceIcon id={service.id} />
                    </span>
                    <span className="site-solution-tag">{`0${index + 1}`}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul className="sol-offer-list">
                    {service.capabilities.map((capability) => (
                      <li key={capability}>
                        <span className="sol-dot" aria-hidden="true"></span>
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                  <SolutionCtaLink
                    projectType={service.projectType}
                    source={service.id}
                    label={service.cta}
                  />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* C. OUR WORK */}
        <section id="work" className="site-section surface-white">
          <div className="site-shell">
            <div className="site-section-head site-section-head-wide">
              <p className="section-kicker section-kicker--blue">Our Work</p>
              <h2 className="site-section-title">
                Real products shipped and running today.
              </h2>
              <p className="site-section-copy">
                Web platforms, learning systems, SaaS products, and desktop tools—each clearly labeled by status.
              </p>
            </div>

            <PortfolioSection />

            <div style={{ marginTop: '2rem' }}>
              <Link href="/projects" className="site-inline-link">
                <span>Browse full projects &amp; capabilities page</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </section>

        {/* D. FEATURED CASE STUDY */}
        <section id="case-study" className="site-section band-dark-showcase">
          <div className="band-dark-glow" aria-hidden="true"></div>
          <div className="site-shell band-dark-inner">
            <div className="cs-showcase-head">
              <div>
                <p className="section-kicker section-kicker--cyan">Featured Case Study</p>
                <h2 className="cs-showcase-title">
                  Charan Organics — Storefront &amp; Learning Academy
                </h2>
                <p className="cs-showcase-lead">{CHARAN_CASE_STUDY.overview}</p>
              </div>
              <div className="cs-showcase-brand">
                <Image
                  src={STUDIO_BRAND.charanLogoUrl}
                  alt="Charan Organics emblem"
                  width={56}
                  height={56}
                  className="cs-showcase-logo"
                />
                <div>
                  <span className="bento-live-badge">
                    <span className="bento-live-dot" aria-hidden="true"></span>
                    Production Live
                  </span>
                  <span className="cs-showcase-domains">charanorganics.com · learn.charanorganics.com</span>
                </div>
              </div>
            </div>

            <div className="cs-glass-facts">
              {CHARAN_CASE_STUDY.verifiedFacts.map((fact) => (
                <div key={fact.label} className="cs-glass-fact">
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </div>
              ))}
            </div>

            <div className="cs-summary-actions">
              <Link href="/work/charan-organics" className="btn-vibrant">
                <span>Read Full Case Study</span>
                <ArrowRightIcon />
              </Link>
              <a
                href={CHARAN_CASE_STUDY.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
              >
                <span>Visit Storefront</span>
                <ExternalLinkIcon className="cs-btn-icon-sm" />
              </a>
              <a
                href={CHARAN_CASE_STUDY.academyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
              >
                <span>Visit Academy</span>
                <ExternalLinkIcon className="cs-btn-icon-sm" />
              </a>
            </div>
          </div>
        </section>

        {/* E. TECHNICAL CAPABILITIES */}
        <section id="capabilities" className="site-section surface-white">
          <div className="site-shell">
            <div className="site-section-head">
              <p className="section-kicker section-kicker--teal">Technical Capabilities</p>
              <h2 className="site-section-title">
                Tools and engineering areas used across our delivered work.
              </h2>
            </div>

            <div className="cap-grid">
              {TECHNICAL_CAPABILITIES.map((group, index) => (
                <article key={group.id} className={`cap-card cap-card--${index + 1}`}>
                  <div className="exp-card-head">
                    <span className="cap-icon-badge">
                      <CapabilityIcon id={group.id} />
                    </span>
                    <h3>{group.title}</h3>
                  </div>
                  <ul className="exp-chip-list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* F. ABOUT THE FOUNDER */}
        <section id="about" className="site-section surface-tint">
          <div className="site-shell site-founder-grid">
            <div className="founder-frame">
              <Image
                src={STUDIO_BRAND.founderImageUrl}
                alt={`${STUDIO_BRAND.founder} — Founder & Lead Engineer, EcanTech E-Solutions`}
                width={390}
                height={585}
                sizes="(max-width: 1040px) 280px, 310px"
                className="site-founder-photo"
              />
            </div>

            <div className="site-founder-copy">
              <p className="section-kicker section-kicker--violet">About the Founder</p>
              <h2 className="site-section-title">{STUDIO_BRAND.founder}</h2>
              <p className="founder-role-line">{STUDIO_BRAND.founderRole}</p>
              <p className="site-section-copy">
                I focus on building practical digital products that solve everyday business problems. Working across full-stack web applications, online stores, desktop tools, and automation workflows, I manage projects directly from initial planning through production deployment and ongoing support.
              </p>
              <div className="site-founder-actions">
                <a
                  href={seoConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-btn site-btn-sm site-btn-ghost"
                >
                  <LinkedInIcon className="cs-btn-icon-sm" />
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* G. ENGINEERING JOURNEY */}
        <section id="journey" className="site-section surface-white">
          <div className="site-shell">
            <div className="site-section-head">
              <p className="section-kicker section-kicker--amber">Engineering Journey</p>
              <h2 className="site-section-title">A timeline of shipped projects and milestones.</h2>
            </div>

            <ol className="journey-modern">
              {ENGINEERING_JOURNEY.map((entry) => (
                <li key={`${entry.date}-${entry.project}`} className="journey-modern-row">
                  <span className="journey-modern-date">{entry.date}</span>
                  <span className="journey-modern-dot" aria-hidden="true"></span>
                  <div className="journey-modern-card">
                    <div>
                      <strong>{entry.project}</strong>
                      <p>{entry.summary}</p>
                    </div>
                    <span className={statusClassName(entry.status)}>{entry.status}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* H. FAQ */}
        <section id="faq" className="site-section surface-tint">
          <div className="site-shell">
            <div className="site-section-head">
              <p className="section-kicker section-kicker--indigo">FAQ</p>
              <h2 className="site-section-title">Common questions before starting a project.</h2>
            </div>

            <div className="site-faq-grid">
              {STUDIO_FAQS.map((faq) => (
                <article key={faq.question} className="faq-modern-card">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* I. CONTACT */}
        <section id="contact" className="site-section contact-modern-band">
          <div className="contact-modern-glow" aria-hidden="true"></div>
          <div className="site-shell site-contact-grid contact-modern-inner">
            <div className="site-contact-panel">
              <p className="section-kicker section-kicker--cyan">Contact</p>
              <h2 className="site-section-title">Start a conversation about your project.</h2>
              <p>
                Share a few quick details and we will follow up directly on WhatsApp to understand what you need and propose the simplest path forward.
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
                    Chat on WhatsApp
                  </a>
                </li>
                <li>
                  <span className="site-contact-detail-icon"><LinkedInIcon /></span>
                  <a href={seoConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            <ContactForm source="homepage" />
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingWhatsApp source="sticky-bottom-right" />
    </div>
  );
}
