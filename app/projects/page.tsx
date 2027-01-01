import type { Metadata } from 'next';
import Link from 'next/link';
import FloatingWhatsApp from '@/components/floating-whatsapp';
import {
  ArrowRightIcon,
  DatabaseIcon,
  LayersIcon,
  MonitorCodeIcon,
  PlugIcon,
  ServerIcon,
  ShieldCheckIcon,
} from '@/components/icons';
import PortfolioSection from '@/components/portfolio-section';
import SiteFooter from '@/components/site-footer';
import SiteHeader from '@/components/site-header';
import { absoluteUrl, seoConfig } from '@/lib/seo';
import {
  PORTFOLIO_PROJECTS,
  STUDIO_BRAND,
  TECHNICAL_CAPABILITIES,
} from '@/lib/studio-data';

export const metadata: Metadata = {
  title: 'Projects, Software Products & DevOps Capabilities',
  description:
    'Explore all software projects built by EcanTech E-Solutions and Yuvakiran Reddy — Charan Organics Storefront & Academy LMS, elAutoPost, eMonitor, E-Malware, eVideoCut Pro, eImage Steganography — plus full-stack and DevOps capabilities (Docker, Kubernetes, AWS, AWS Amplify).',
  keywords: seoConfig.keywords,
  alternates: {
    canonical: absoluteUrl('/projects'),
    languages: {
      'en-IN': absoluteUrl('/projects'),
      'x-default': absoluteUrl('/projects'),
    },
  },
  openGraph: {
    type: 'website',
    url: absoluteUrl('/projects'),
    siteName: seoConfig.siteName,
    title: `Projects & Capabilities | ${seoConfig.siteName}`,
    description:
      'Complete portfolio of production platforms, desktop applications, SaaS tools, and full-stack/DevOps engineering skills by Yuvakiran Reddy.',
    locale: seoConfig.locale,
    images: [
      {
        url: seoConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${seoConfig.siteName} software engineering portfolio`,
      },
    ],
  },
};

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

export default function ProjectsPage() {
  const allSkills = Array.from(new Set(TECHNICAL_CAPABILITIES.flatMap((g) => g.items)));

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Projects & Skills', item: absoluteUrl('/projects') },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': absoluteUrl('/projects#list'),
        name: 'Software Projects Built by EcanTech E-Solutions',
        itemListElement: PORTFOLIO_PROJECTS.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: project.name,
            description: `${project.summary} ${project.solution}`,
            applicationCategory:
              project.id.includes('charan')
                ? 'BusinessApplication'
                : project.id === 'elautopost'
                  ? 'SocialNetworkingApplication'
                  : 'UtilitiesApplication',
            operatingSystem:
              project.id === 'emonitor' ||
              project.id === 'emalware' ||
              project.id === 'evideocut-pro' ||
              project.id === 'eimage-steganography'
                ? 'Windows'
                : 'Web',
            url: project.caseStudyUrl
              ? absoluteUrl(project.caseStudyUrl)
              : project.liveUrl || project.githubUrl || absoluteUrl('/projects'),
            image: project.imageUrl.startsWith('http')
              ? project.imageUrl
              : absoluteUrl(project.imageUrl),
            author: {
              '@type': 'Person',
              name: STUDIO_BRAND.founder,
            },
            creator: {
              '@type': 'Organization',
              name: STUDIO_BRAND.name,
              alternateName: seoConfig.alternateNames,
              url: absoluteUrl('/'),
            },
            keywords: project.technologies.join(', '),
          },
        })),
      },
      {
        '@type': 'Person',
        '@id': absoluteUrl('/#founder'),
        name: seoConfig.founder.name,
        alternateName: seoConfig.founder.alternateNames,
        jobTitle: seoConfig.founder.jobTitle,
        worksFor: { '@type': 'Organization', name: STUDIO_BRAND.name, url: absoluteUrl('/') },
        knowsAbout: allSkills,
        sameAs: [seoConfig.social.linkedin, seoConfig.social.github],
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
              <span>Projects &amp; Skills</span>
            </nav>

            <div style={{ maxWidth: '760px' }}>
              <p className="section-kicker section-kicker--cyan">Portfolio &amp; Engineering Index</p>
              <h1>Software Products &amp; Technical Capabilities</h1>
              <p className="cs-lead">
                Every web platform, LMS academy, SaaS tool, and Windows utility engineered by {STUDIO_BRAND.founder} at {STUDIO_BRAND.name} in Hyderabad, India—along with the full-stack, cloud, and DevOps capabilities behind them.
              </p>
              <div className="site-hero-cta">
                <Link href="/work/charan-organics" className="btn-vibrant">
                  <span>Read Flagship Case Study</span>
                  <ArrowRightIcon />
                </Link>
                <Link href="/contact" className="btn-glass">
                  <span>Discuss Your Project</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="site-section surface-white">
          <div className="site-shell">
            <div className="site-section-head">
              <p className="section-kicker">Delivered Work</p>
              <h2 className="site-section-title">All 7 projects, clearly labeled by status.</h2>
            </div>

            <PortfolioSection />
          </div>
        </section>

        <section className="site-section surface-tint">
          <div className="site-shell">
            <div className="site-section-head">
              <p className="section-kicker section-kicker--teal">Technical &amp; DevOps Skills</p>
              <h2 className="site-section-title">
                Full-stack engineering, integrations, cloud hosting, and DevOps.
              </h2>
              <p className="site-section-copy">
                Covering modern web apps, Windows desktop tools, API automation, Docker, Kubernetes, AWS, and AWS Amplify deployments.
              </p>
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
      </main>

      <SiteFooter />
      <FloatingWhatsApp source="projects-page" />
    </div>
  );
}
