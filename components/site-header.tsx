'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { seoConfig } from '@/lib/seo';

const desktopNavItems = [
  { label: 'What We Build', href: '/#what-we-build' },
  { label: 'Our Work', href: '/#work' },
  { label: 'Case Study', href: '/#case-study' },
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'About', href: '/#about' },
  { label: 'Journey', href: '/#journey' },
  { label: 'FAQ', href: '/#faq' },
];

const mobileNavItems = [
  { label: 'Home', href: '/#home' },
  { label: 'What We Build', href: '/#what-we-build' },
  { label: 'Our Work', href: '/#work' },
  { label: 'Featured Case Study', href: '/#case-study' },
  { label: 'Technical Capabilities', href: '/#capabilities' },
  { label: 'About the Founder', href: '/#about' },
  { label: 'Engineering Journey', href: '/#journey' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/#contact' },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-shell site-header-row">
        <Link href="/#home" className="site-logo-wrap" onClick={() => setIsMenuOpen(false)}>
          <span className="site-logo-mark">
            <Image
              src={seoConfig.ogImage}
              alt="EcanTech E-Solutions logo"
              width={32}
              height={32}
              className="site-logo-emblem"
              priority
            />
          </span>
          <span className="site-logo-text">
            <strong>EcanTech E-Solutions</strong>
            <small>Software Engineering Studio</small>
          </span>
        </Link>

        <div className="site-header-right">
          <nav
            className={`site-nav ${isMenuOpen ? 'active' : ''}`}
            aria-label="Primary navigation"
          >
            {desktopNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="site-nav-link site-nav-desktop-only"
              >
                {item.label}
              </Link>
            ))}
            {mobileNavItems.map((item) => (
              <Link
                key={`mobile-${item.label}`}
                href={item.href}
                className="site-nav-link site-nav-mobile-only"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="site-btn site-btn-sm site-mobile-cta"
              onClick={() => setIsMenuOpen(false)}
            >
              Discuss Your Project
            </Link>
          </nav>

          <Link href="/#contact" className="site-btn site-btn-sm site-desktop-cta">
            Discuss Your Project
          </Link>
        </div>

        <button
          type="button"
          className={`site-menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
