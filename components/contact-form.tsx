'use client';

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import {
  PROJECT_TYPES,
  SELECT_PROJECT_TYPE_EVENT,
  type ProjectType,
} from '@/lib/studio-data';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback?: (token: string) => void;
          'error-callback'?: () => void;
          'expired-callback'?: () => void;
        },
      ) => string;
      reset?: (widgetId?: string) => void;
      remove?: (widgetId?: string) => void;
    };
  }
}

export default function ContactForm({ source = 'homepage' }: { source?: string }) {
  const [projectType, setProjectType] = useState<ProjectType>('E-Commerce Store');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactStatus, setContactStatus] = useState<{
    type: 'idle' | 'success' | 'error';
    message: string;
  }>({
    type: 'idle',
    message: '',
  });
  const [formStartedAt] = useState(() => Date.now());
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';

  useEffect(() => {
    const handlePreset = (event: Event) => {
      const customEvent = event as CustomEvent<ProjectType>;
      if (customEvent.detail && PROJECT_TYPES.includes(customEvent.detail)) {
        setProjectType(customEvent.detail);
      }
    };

    window.addEventListener(SELECT_PROJECT_TYPE_EVENT, handlePreset);
    return () => window.removeEventListener(SELECT_PROJECT_TYPE_EVENT, handlePreset);
  }, []);

  useEffect(() => {
    if (!turnstileSiteKey || typeof window === 'undefined' || !turnstileContainerRef.current) {
      return;
    }

    const container = turnstileContainerRef.current;

    const renderTurnstile = () => {
      if (!window.turnstile || !container || turnstileWidgetIdRef.current) {
        return;
      }

      const widgetId = window.turnstile.render(container, {
        sitekey: turnstileSiteKey,
        callback: (token: string) => setTurnstileToken(token),
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setTurnstileToken(''),
      });

      turnstileWidgetIdRef.current = widgetId;
    };

    if (window.turnstile) {
      renderTurnstile();
    } else {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = renderTurnstile;
      document.head.appendChild(script);
    }

    return () => {
      if (turnstileWidgetIdRef.current && window.turnstile?.remove) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [turnstileSiteKey]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setContactStatus({ type: 'idle', message: '' });

    const form = e.currentTarget;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const businessName = (form.elements.namedItem('businessName') as HTMLInputElement).value;
    const whatsappNumber = (form.elements.namedItem('whatsappNumber') as HTMLInputElement).value;
    const companyWebsite = (form.elements.namedItem('companyWebsite') as HTMLInputElement).value;

    if (turnstileSiteKey && !turnstileToken) {
      setContactStatus({
        type: 'error',
        message: 'Please complete captcha verification before submitting.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          businessName,
          whatsappNumber,
          projectType,
          companyWebsite,
          startedAt: formStartedAt,
          turnstileToken,
        }),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || 'Unable to send your request right now.');
      }

      form.reset();
      setProjectType('E-Commerce Store');
      setTurnstileToken('');
      if (turnstileWidgetIdRef.current && window.turnstile?.reset) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      }

      trackEvent('generate_lead', {
        event_category: 'contact_form',
        event_label: `${source}:${projectType}`,
      });

      setContactStatus({
        type: 'success',
        message:
          'Enquiry received. Yuvakiran will reach out directly on WhatsApp to clarify requirements, propose an approach, and share a tailored quote.',
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      console.error('Error sending request:', error);
      trackEvent('contact_form_error', {
        event_category: 'contact_form',
        event_label: source,
      });
      setContactStatus({
        type: 'error',
        message: `Unable to submit right now: ${message}`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="site-contact-form" onSubmit={handleSubmit}>
      <div className="site-field">
        <label htmlFor={`${source}-name`}>Name</label>
        <input
          type="text"
          id={`${source}-name`}
          name="name"
          placeholder="Your full name"
          autoComplete="name"
          required
        />
      </div>

      <div className="site-field">
        <label htmlFor={`${source}-businessName`}>Business/Brand Name</label>
        <input
          type="text"
          id={`${source}-businessName`}
          name="businessName"
          placeholder="Your company or brand name"
          autoComplete="organization"
          required
        />
      </div>

      <div className="site-field">
        <label htmlFor={`${source}-whatsappNumber`}>WhatsApp Number</label>
        <input
          type="tel"
          id={`${source}-whatsappNumber`}
          name="whatsappNumber"
          placeholder="+91 98765 43210"
          autoComplete="tel"
          required
        />
      </div>

      <div className="site-field">
        <label htmlFor={`${source}-projectType`}>Project Type</label>
        <select
          id={`${source}-projectType`}
          name="projectType"
          value={projectType}
          onChange={(e) => setProjectType(e.target.value as ProjectType)}
          required
        >
          {PROJECT_TYPES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <input
        type="text"
        id={`${source}-companyWebsite`}
        name="companyWebsite"
        tabIndex={-1}
        autoComplete="off"
        className="site-honeypot"
        aria-hidden="true"
      />
      {turnstileSiteKey && <div className="site-turnstile-wrap" ref={turnstileContainerRef}></div>}

      <button type="submit" className="site-btn site-contact-submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Request a Quote'}
      </button>

      <p className="site-form-footnote">
        Prefer messaging directly? Use the WhatsApp button to start a conversation immediately.
      </p>

      {contactStatus.type !== 'idle' && (
        <p className={`site-form-status ${contactStatus.type === 'success' ? 'success' : 'error'}`}>
          {contactStatus.message}
        </p>
      )}
    </form>
  );
}
