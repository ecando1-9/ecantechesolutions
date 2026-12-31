'use client';

import { trackEvent } from '@/lib/analytics';
import { getWhatsAppHref } from '@/lib/whatsapp';

type FloatingWhatsAppProps = {
  source?: string;
};

export default function FloatingWhatsApp({ source = 'floating-whatsapp' }: FloatingWhatsAppProps) {
  const href = getWhatsAppHref();

  const handleClick = () => {
    trackEvent('click_whatsapp', {
      event_category: 'engagement',
      event_label: source,
    });
  };

  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="site-whatsapp-float"
      aria-label="Chat on WhatsApp with EcanTech E-Solutions"
      onClick={handleClick}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="site-whatsapp-float-icon"
      >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
      <span className="site-whatsapp-float-label">Chat on WhatsApp</span>
    </a>
  );
}
