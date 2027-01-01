import Link from 'next/link';
import { seoConfig } from '@/lib/seo';
import { STUDIO_BRAND } from '@/lib/studio-data';
import { LinkedInIcon } from './icons';

export default function SiteFooter() {
  const callHref = `tel:${seoConfig.business.phone.replace(/\s+/g, '')}`;

  return (
    <footer className="site-footer">
      <div className="site-shell">
        <div className="site-footer-top">
          <div className="site-footer-brand">
            <p className="site-footer-title">{STUDIO_BRAND.name}</p>
            <p className="site-footer-tag">
              Software engineering studio founded by {STUDIO_BRAND.founder}.
            </p>
            <p className="site-footer-proof">
              Practical web, desktop, e-commerce, learning, and automation software built for real operations.
            </p>
          </div>

          <div className="site-footer-col">
            <p className="site-footer-heading">Explore</p>
            <ul className="site-footer-list">
              <li><Link href="/#what-we-build">What We Build</Link></li>
              <li><Link href="/projects">All Projects &amp; Skills</Link></li>
              <li><Link href="/work/charan-organics">Charan Organics Case Study</Link></li>
              <li><Link href="/#capabilities">Technical Capabilities</Link></li>
              <li><Link href="/#about">About</Link></li>
              <li><Link href="/#journey">Journey</Link></li>
            </ul>
          </div>

          <div className="site-footer-col">
            <p className="site-footer-heading">Information</p>
            <ul className="site-footer-list">
              <li><Link href="/#faq">FAQ</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions">Terms &amp; Conditions</Link></li>
              <li><Link href="/refund-policy">Refund Policy</Link></li>
              <li><Link href="/cookie-policy">Cookie Policy</Link></li>
            </ul>
          </div>

          <div className="site-footer-col site-footer-connect">
            <p className="site-footer-heading">Connect</p>
            <ul className="site-footer-list">
              <li><a href={`mailto:${seoConfig.business.email}`}>{seoConfig.business.email}</a></li>
              <li><a href={callHref}>{seoConfig.business.phone}</a></li>
              <li><span>{`${seoConfig.business.city}, ${seoConfig.business.region}`}</span></li>
            </ul>
            <div className="site-footer-socials">
              <a
                href={seoConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="site-social-link"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
              <a
                href={seoConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="site-social-link"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm8.93 1.35a1.16 1.16 0 1 1 0 2.31 1.16 1.16 0 0 1 0-2.31zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8z" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p>{`(c) ${new Date().getFullYear()} ${STUDIO_BRAND.name}. All rights reserved.`}</p>
          <div className="site-footer-bottom-links">
            <a href="/sitemap.xml">Sitemap</a>
            <a href="#home">Back to top</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
