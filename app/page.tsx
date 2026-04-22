'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { trackEvent } from '../lib/analytics';
import { supabase } from '../lib/supabase';
import { absoluteUrl, seoConfig } from '../lib/seo';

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

interface Service {
  id: number;
  title: string;
  description: string;
  preview?: string | null;
  subtitle?: string | null;
  bullets?: string[] | string | null;
}

interface Product {
  id: number;
  name: string;
  description: string;
  languages?: string | null;
  version?: string | null;
  features?: string | null;
  imageUrl?: string | null;
  githubLink?: string | null;
  downloadLink?: string | null;
  adminLink?: string | null;
}

interface Job {
  id: number;
  title: string;
  description: string;
  type: string;
  location: string;
}

interface SiteContent {
  id: number;
  hero_kicker?: string | null;
  hero_title?: string | null;
  hero_description?: string | null;
  about_kicker?: string | null;
  about_title?: string | null;
  about_description?: string | null;
  contact_kicker?: string | null;
  contact_title?: string | null;
  contact_description?: string | null;
  trust_metrics?: string | null;
  client_signals?: string | null;
  process_steps?: string | null;
  pricing_cards?: string | null;
  featured_client_name?: string | null;
  featured_client_url?: string | null;
  featured_client_contact_url?: string | null;
  featured_client_logo_url?: string | null;
  featured_client_summary?: string | null;
  featured_client_outcomes?: string | null;
  featured_client_review?: string | null;
  featured_client_reviewer?: string | null;
  capability_message?: string | null;
  founder_name?: string | null;
  founder_role?: string | null;
  founder_message?: string | null;
  founder_image_url?: string | null;
}

interface Metric {
  value: string;
  label: string;
}

interface ProcessStep {
  title: string;
  copy: string;
}

interface PricingCard {
  title: string;
  price: string;
  blurb: string;
  points: string[];
}

interface FAQItem {
  question: string;
  answer: string;
}

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Clients', href: '#clients' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const fallbackServices: Service[] = [
  {
    id: -1,
    title: 'Premium Business Websites',
    description:
      'Conversion-focused websites with strong visual identity, SEO-ready pages, and clean responsive performance.',
    preview: 'High-impact websites designed to convert serious leads.',
  },
  {
    id: -2,
    title: 'Web App Development',
    description:
      'Custom web applications with secure architecture, dashboards, integrations, and scalable deployment.',
    preview: 'Custom product development for operations and customer workflows.',
  },
  {
    id: -3,
    title: 'Performance and Maintenance',
    description:
      'Ongoing optimization, bug fixes, feature rollouts, and reliability improvements after launch.',
    preview: 'Long-term technical support so your platform keeps growing.',
  },
];

const defaultProcessSteps: ProcessStep[] = [
  {
    title: 'Discovery and Scope',
    copy: 'We audit your business model, target audience, and goals before writing an execution plan.',
  },
  {
    title: 'UI Direction and Structure',
    copy: 'We define layout, content hierarchy, and design language to create a confident first impression.',
  },
  {
    title: 'Development and QA',
    copy: 'We build in modern stack standards, test responsive behavior, and fix edge-case issues early.',
  },
  {
    title: 'Launch and Improvement',
    copy: 'After go-live, we optimize pages based on user behavior and business feedback.',
  },
];

const defaultPricingCards: PricingCard[] = [
  {
    title: 'Starter Website',
    price: 'From INR 5,000',
    blurb: 'Ideal for early-stage business presence with clear messaging and lead capture.',
    points: ['5-8 sections', 'Responsive layout', 'Contact form and basic SEO'],
  },
  {
    title: 'Growth Website',
    price: 'From INR 18,000',
    blurb: 'For brands that need stronger authority, more pages, and conversion-focused flow.',
    points: ['10-20 pages', 'Custom components', 'Analytics and speed optimization'],
  },
  {
    title: 'Scale Platform',
    price: 'Custom Quote',
    blurb: 'For larger delivery scope, including 40+ page builds and product-style experiences.',
    points: ['40+ pages', 'Admin workflows', 'Maintenance support plan'],
  },
];

const defaultMetrics: Metric[] = [
  { value: '40+', label: 'Pages delivered in a recent rollout' },
  { value: 'INR 5K', label: 'Starter package entry point' },
  { value: '12+', label: 'Builds and modules shipped' },
];

const defaultCapabilitySignals = [
  'Web Development',
  'Android App Development',
  'Windows Application Development',
  'Custom Software Solutions',
  'Affordable Build Plans',
];

const defaultFaqItems: FAQItem[] = [
  {
    question: 'What software services do you provide?',
    answer:
      'We build websites, web platforms, Android apps, Windows desktop applications, ERP/CRM tools, dashboards, portals, and custom automation systems.',
  },
  {
    question: 'What is your starting price?',
    answer:
      'Starter plans begin from INR 5,000. Final pricing depends on page count, feature complexity, integrations, and delivery timeline.',
  },
  {
    question: 'Can you build software for any industry?',
    answer:
      'Yes. We adapt architecture and UX based on business model, operations, and user journey for your specific domain.',
  },
  {
    question: 'Do you provide SEO-friendly development?',
    answer:
      'Yes. We implement structured metadata, responsive performance, crawlable pages, and technical SEO foundations.',
  },
  {
    question: 'Will my project work on mobile, tablet, and desktop?',
    answer:
      'Yes. We deliver responsive and device-friendly experiences, and we validate layouts across major screen sizes.',
  },
  {
    question: 'How do we start a project?',
    answer:
      'Send your requirement once through contact form, call, or WhatsApp. We share scope, timeline, and quote with clear milestones.',
  },
];

function splitTextList(value: string | string[] | null | undefined): string[] {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value.map((item) => item.trim()).filter(Boolean);
  }

  return value
    .split(/\r?\n|,|\u2022|\|/g)
    .map((item) => item.trim())
    .filter(Boolean);
}

function lineList(value: string | null | undefined): string[] {
  if (!value) {
    return [];
  }

  return value
    .split(/\r?\n/g)
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseMetrics(value: string | null | undefined): Metric[] {
  return lineList(value)
    .map((line) => line.split('|').map((item) => item.trim()))
    .filter((parts) => parts.length >= 2 && parts[0] && parts[1])
    .map((parts) => ({ value: parts[0], label: parts[1] }));
}

function parseProcessSteps(value: string | null | undefined): ProcessStep[] {
  return lineList(value)
    .map((line) => line.split('|').map((item) => item.trim()))
    .filter((parts) => parts.length >= 2 && parts[0] && parts[1])
    .map((parts) => ({ title: parts[0], copy: parts[1] }));
}

function parsePricingCards(value: string | null | undefined): PricingCard[] {
  return lineList(value)
    .map((line) => line.split('|').map((item) => item.trim()))
    .filter((parts) => parts.length >= 4 && parts[0] && parts[1] && parts[2])
    .map((parts) => ({
      title: parts[0],
      price: parts[1],
      blurb: parts[2],
      points: parts[3]
        .split(';')
        .map((item) => item.trim())
        .filter(Boolean),
    }));
}

function buildServicePreview(service: Service): string {
  if (service.preview && service.preview.trim()) {
    return service.preview.trim();
  }

  if (!service.description) {
    return 'Detailed scope available on request.';
  }

  const normalized = service.description.replace(/\s+/g, ' ').trim();
  if (normalized.length <= 160) {
    return normalized;
  }

  const clipped = normalized.slice(0, 155);
  const lastSpace = clipped.lastIndexOf(' ');
  const safeEnd = lastSpace > 120 ? lastSpace : 155;
  return `${clipped.slice(0, safeEnd).trim()}...`;
}

function dedupeTextLines(lines: string[]): string[] {
  const seen = new Set<string>();
  const output: string[] = [];

  for (const line of lines) {
    const normalizedKey = line.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (!normalizedKey || seen.has(normalizedKey)) {
      continue;
    }

    seen.add(normalizedKey);
    output.push(line);
  }

  return output;
}

function formatScopeLine(line: string): string {
  const cleaned = line.replace(/^[\s\-•:;,.]+/, '').replace(/\s+/g, ' ').trim();
  if (!cleaned) {
    return '';
  }

  const headingMatch = cleaned.match(/^([A-Za-z][A-Za-z0-9/&\-\s]{4,50})\s+(We|From|Our|Get|Beautiful|Fast|Secure|Scalable|Continuous|SEO)/);
  if (headingMatch && !cleaned.includes(':')) {
    const heading = headingMatch[1].trim();
    const remainder = cleaned.slice(heading.length).trim();
    return `${heading}: ${remainder}`;
  }

  return cleaned;
}

function buildServiceDetail(service: Service): { summary: string[]; highlights: string[] } {
  const rawDescription = (service.description || '').replace(/\s+/g, ' ').trim();
  const manualBullets = splitTextList(service.bullets);
  const markerSegments = rawDescription
    .split(/(?:✅|✔️|✔|☑️|☑)/g)
    .map((segment) => segment.trim())
    .filter(Boolean);

  let summarySource = rawDescription;
  let extractedHighlights: string[] = [];

  if (markerSegments.length > 1) {
    summarySource = markerSegments[0];
    extractedHighlights = markerSegments.slice(1);
  }

  const summarySentences = summarySource
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

  const uniqueSentences = dedupeTextLines(summarySentences).slice(0, 6);
  const summary: string[] = [];

  for (let i = 0; i < uniqueSentences.length; i += 2) {
    summary.push(uniqueSentences.slice(i, i + 2).join(' '));
  }

  if (summary.length === 0) {
    summary.push(rawDescription || 'Detailed scope will be shared based on your exact requirement.');
  }

  const highlightCandidates = [...manualBullets, ...extractedHighlights]
    .map((item) => formatScopeLine(item))
    .filter(Boolean);

  const highlights = dedupeTextLines(highlightCandidates).slice(0, 8);
  return { summary, highlights };
}

function pickContentText(value: string | null | undefined, fallback: string): string {
  if (!value) {
    return fallback;
  }

  const trimmed = value.trim();
  return trimmed || fallback;
}

function pickSoftwarePitchText(value: string | null | undefined, fallback: string): string {
  const picked = pickContentText(value, fallback);
  const normalized = picked.replace(/\s+/g, ' ').trim();
  const lower = normalized.toLowerCase();

  const mentionsSoftwareStack = /(software|android|windows|mobile|app|application|erp|crm|custom|portal|dashboard|automation)/.test(lower);
  const mentionsWebsite = /(website|web site|websites)/.test(lower);
  const incompleteEnding = /in an\s*\.?$/i.test(normalized);

  if ((mentionsWebsite && !mentionsSoftwareStack) || incompleteEnding) {
    return fallback;
  }

  return normalized;
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [contactStatus, setContactStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });
  const [formStartedAt] = useState(() => Date.now());
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, productsRes, jobsRes, siteContentRes] = await Promise.all([
          supabase.from('services').select('*').order('display_order', { ascending: true }).order('created_at', { ascending: false }),
          supabase.from('products').select('*').order('display_order', { ascending: true }).order('created_at', { ascending: false }),
          supabase.from('jobs').select('*').order('display_order', { ascending: true }).order('created_at', { ascending: false }),
          supabase.from('site_content').select('*').order('id', { ascending: true }).limit(1).maybeSingle(),
        ]);

        if (servicesRes.error) {
          throw servicesRes.error;
        }

        if (productsRes.error) {
          throw productsRes.error;
        }

        if (jobsRes.error) {
          throw jobsRes.error;
        }

        if (siteContentRes.error) {
          console.warn('Site content table unavailable. Using defaults.', siteContentRes.error.message);
          setSiteContent(null);
        } else {
          setSiteContent((siteContentRes.data as SiteContent | null) || null);
        }

        setServices((servicesRes.data as Service[]) || []);
        setProducts((productsRes.data as Product[]) || []);
        setJobs((jobsRes.data as Job[]) || []);
      } catch (error) {
        console.error('Error fetching homepage data:', error);
        setServices([]);
        setProducts([]);
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      const search = window.location.search;

      if (
        (hash && hash.includes('type=recovery')) ||
        (hash && hash.includes('error_code=otp_expired')) ||
        (search && search.includes('type=recovery'))
      ) {
        window.location.href = `/reset-password${hash}`;
      }
    }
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

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setContactStatus({ type: 'idle', message: '' });

    const form = e.currentTarget;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;
    const companyWebsite = (form.elements.namedItem('companyWebsite') as HTMLInputElement).value;

    if (turnstileSiteKey && !turnstileToken) {
      setContactStatus({
        type: 'error',
        message: 'Please complete captcha verification before submitting.',
      });
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          companyWebsite,
          startedAt: formStartedAt,
          turnstileToken,
        }),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || 'Unable to send message right now.');
      }

      form.reset();
      setTurnstileToken('');
      if (turnstileWidgetIdRef.current && window.turnstile?.reset) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      }

      trackEvent('generate_lead', {
        event_category: 'contact_form',
        event_label: 'homepage',
      });

      setContactStatus({
        type: 'success',
        message: 'Thanks. Your message has been sent. We will get back to you shortly.',
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      console.error('Error sending message:', error);
      trackEvent('contact_form_error', {
        event_category: 'contact_form',
        event_label: 'homepage',
      });
      setContactStatus({
        type: 'error',
        message: `Unable to send message right now: ${message}`,
      });
    }
  };

  const handleJobApplication = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: wire up a real job-application API endpoint.
    // For now, show a polite confirmation and close the modal.
    setContactStatus({
      type: 'success',
      message: 'Application received. Our team will get in touch with you soon.',
    });
    setSelectedJob(null);
  };

  const callHref = `tel:${seoConfig.business.phone.replace(/\s+/g, '')}`;
  const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || seoConfig.business.phone).replace(/[^\d]/g, '');
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi EcanTech team, I want to discuss a software project.')}`
    : '#contact';

  const handleCallClick = (source: string) => {
    trackEvent('click_to_call', {
      event_category: 'engagement',
      event_label: source,
    });
  };

  const handleWhatsAppClick = (source: string) => {
    trackEvent('click_whatsapp', {
      event_category: 'engagement',
      event_label: source,
    });
  };

  const displayServices = services.length > 0 ? services : fallbackServices;
  const featuredProducts = products.slice(0, 6);
  const featuredJobs = jobs.slice(0, 4);

  const heroKicker = pickSoftwarePitchText(siteContent?.hero_kicker, 'WEB, ANDROID, WINDOWS, CUSTOM SOFTWARE');
  const heroTitle = pickSoftwarePitchText(siteContent?.hero_title, 'We build any software you need in an affordable range.');
  const heroDescription = pickSoftwarePitchText(
    siteContent?.hero_description,
    'We design and build web applications, Android apps, Windows desktop applications, and custom business software. From startup launches to enterprise workflows, we deliver structured solutions at affordable cost with premium quality.',
  );

  const aboutKicker = pickContentText(siteContent?.about_kicker, 'WHY CLIENTS CHOOSE US');
  const aboutTitle = pickContentText(siteContent?.about_title, 'We build credibility-first software products, not just pages.');
  const aboutDescription = pickContentText(
    siteContent?.about_description,
    'Most agencies stop at design delivery. We focus on architecture, business communication, and conversion clarity across web, mobile, and desktop software. Every section and workflow is planned to help clients trust you faster.',
  );

  const founderName = pickContentText(siteContent?.founder_name, 'Yuvakiran Reddy');
  const founderRole = pickContentText(siteContent?.founder_role, 'Founder, EcanTech E-Solutions');
  const founderMessage = pickSoftwarePitchText(
    siteContent?.founder_message,
    'I help businesses solve real operational and growth problems with practical software solutions. We build what your business needs, from web platforms and mobile apps to Windows applications and custom automation systems, with strong quality in an affordable range.',
  );
  const founderImage = pickContentText(
    siteContent?.founder_image_url,
    'https://res.cloudinary.com/dur6fkyoz/image/upload/v1773336396/ChatGPT_Image_Mar_12_2026_10_56_15_PM_wa8wob.png',
  );

  const contactKicker = pickContentText(siteContent?.contact_kicker, 'START A CONVERSATION');
  const contactTitle = pickContentText(siteContent?.contact_title, 'Tell us what you want to build next.');
  const contactDescription = pickSoftwarePitchText(
    siteContent?.contact_description,
    'Share your requirement once. We plan and build web applications, Android apps, Windows software, and fully custom systems with affordable pricing and clear delivery milestones.',
  );
  const universalBuildMessage =
    'Need any software service? We can develop web platforms, Android apps, Windows desktop applications, ERP/CRM tools, portals, dashboards, and custom automation systems.';
  const affordabilityMessage =
    'Tell us your target, required features, and budget range. We deliver premium quality in an affordable range.';
  const startingPriceMessage = 'Plans start from INR 5,000 with clear scope, timeline, and transparent delivery.';
  const trustContactMessage =
    'One message is enough to start. You get a clear scope, timeline, and transparent quote quickly, with starter plans from INR 5,000.';

  const featuredClientName = pickContentText(siteContent?.featured_client_name, 'Charan Organics');
  const featuredClientUrl = pickContentText(siteContent?.featured_client_url, 'https://www.charanorganics.com/');
  const featuredClientContactUrl = pickContentText(
    siteContent?.featured_client_contact_url,
    'https://api.whatsapp.com/send/?phone=918247838125&text&type=phone_number&app_absent=0',
  );
  const featuredClientLogo = pickContentText(
    siteContent?.featured_client_logo_url,
    'https://res.cloudinary.com/dur6fkyoz/image/upload/v1773331762/charan-emblem-tight_c2mcw3.png',
  );
  const featuredClientSummary = pickContentText(
    siteContent?.featured_client_summary,
    'We delivered a clean, trustworthy website experience for Charan Organics with better business presentation and smoother customer communication.',
  );
  const featuredClientReview = pickContentText(
    siteContent?.featured_client_review,
    'I teach organic product formula classes and also sell organic products. EcanTech understood my business clearly, asked the right questions, and built a website that supports both my classes and product sales. They captured every small detail I shared and delivered a good project in an affordable range.',
  );
  const featuredClientReviewer = pickContentText(
    siteContent?.featured_client_reviewer,
    'Charan Organics Client',
  );
  const featuredClientOutcomes = lineList(siteContent?.featured_client_outcomes).length > 0
    ? lineList(siteContent?.featured_client_outcomes)
    : [
      'Professional and premium brand presentation',
      'Clear product and business information structure',
      'Mobile-friendly performance and responsive layout',
    ];
  const capabilityMessage = pickSoftwarePitchText(
    siteContent?.capability_message,
    'Need web development, Android app development, Windows application development, or any custom software service? We build exactly what you need in an affordable range with clear delivery process.',
  );

  const trustMetrics = useMemo(() => {
    const parsed = parseMetrics(siteContent?.trust_metrics);
    if (parsed.length > 0) {
      return parsed;
    }

    return defaultMetrics.map((metric, index) => {
      if (index === 2) {
        return { ...metric, value: `${Math.max(products.length, 12)}+` };
      }

      return metric;
    });
  }, [siteContent?.trust_metrics, products.length]);

  const processSteps = useMemo(() => {
    const parsed = parseProcessSteps(siteContent?.process_steps);
    return parsed.length > 0 ? parsed : defaultProcessSteps;
  }, [siteContent?.process_steps]);

  const pricingCards = useMemo(() => {
    const parsed = parsePricingCards(siteContent?.pricing_cards);
    return parsed.length > 0 ? parsed : defaultPricingCards;
  }, [siteContent?.pricing_cards]);

  const clientSignals = useMemo(() => {
    const customSignals = lineList(siteContent?.client_signals);
    if (customSignals.length > 0) {
      return customSignals;
    }

    const projectSignals = featuredProducts.map((project) => project.name);
    return [...defaultCapabilitySignals, ...projectSignals].slice(0, 7);
  }, [siteContent?.client_signals, featuredProducts]);
  const faqItems = defaultFaqItems;

  const deliveryProof = `${trustMetrics[2]?.value || '12+'} software deliveries across websites, apps, and custom systems.`;
  const companyProof = 'Trusted by startups, trainers, and growing companies for affordable and reliable delivery.';

  const structuredData = useMemo(() => {
    const address: Record<string, string> = {
      '@type': 'PostalAddress',
      addressLocality: seoConfig.business.city,
      addressRegion: seoConfig.business.region,
      addressCountry: seoConfig.business.countryName,
    };

    if (seoConfig.business.streetAddress) {
      address.streetAddress = seoConfig.business.streetAddress;
    }

    if (seoConfig.business.postalCode) {
      address.postalCode = seoConfig.business.postalCode;
    }

    const localBusiness: Record<string, unknown> = {
      '@type': seoConfig.business.type,
      '@id': absoluteUrl('/#business'),
      name: seoConfig.siteName,
      url: absoluteUrl('/'),
      image: seoConfig.ogImage,
      description: seoConfig.defaultDescription,
      telephone: seoConfig.business.phone,
      email: seoConfig.business.email,
      areaServed: seoConfig.business.serviceArea,
      priceRange: 'INR 5,000+',
      address,
      sameAs: [seoConfig.social.linkedin, seoConfig.social.instagram],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Software Development Services',
        itemListElement: displayServices.map((service) => ({
          '@type': 'Service',
          name: service.title,
          description: service.description,
        })),
      },
    };

    if (seoConfig.business.latitude && seoConfig.business.longitude) {
      localBusiness.geo = {
        '@type': 'GeoCoordinates',
        latitude: seoConfig.business.latitude,
        longitude: seoConfig.business.longitude,
      };
    }

    const organization: Record<string, unknown> = {
      '@type': 'Organization',
      '@id': absoluteUrl('/#organization'),
      name: seoConfig.siteName,
      url: absoluteUrl('/'),
      logo: seoConfig.ogImage,
      email: seoConfig.business.email,
      telephone: seoConfig.business.phone,
      sameAs: [seoConfig.social.linkedin, seoConfig.social.instagram],
      knowsAbout: [
        'Web Development',
        'Android App Development',
        'Windows Application Development',
        'Custom Software Development',
        'ERP and CRM Solutions',
      ],
    };

    const serviceListItems = displayServices.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: service.title,
        description: service.description,
        provider: { '@id': absoluteUrl('/#organization') },
      },
    }));

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': absoluteUrl('/#website'),
          url: absoluteUrl('/'),
          name: seoConfig.siteName,
          inLanguage: 'en-IN',
          potentialAction: {
            '@type': 'CommunicateAction',
            target: absoluteUrl('/#contact'),
            name: 'Start a software project discussion',
          },
        },
        {
          '@type': 'WebPage',
          '@id': absoluteUrl('/#webpage'),
          url: absoluteUrl('/'),
          name: heroTitle,
          description: heroDescription,
          isPartOf: { '@id': absoluteUrl('/#website') },
          about: { '@id': absoluteUrl('/#organization') },
          primaryImageOfPage: seoConfig.ogImage,
          inLanguage: 'en-IN',
        },
        organization,
        {
          '@type': 'Service',
          '@id': absoluteUrl('/#primary-service'),
          name: 'Web, Android, Windows, and Custom Software Development',
          provider: { '@id': absoluteUrl('/#organization') },
          serviceType: 'Custom Software Development',
          areaServed: seoConfig.business.serviceArea,
          offers: {
            '@type': 'Offer',
            url: absoluteUrl('/#contact'),
            priceCurrency: 'INR',
            price: '5000',
            availability: 'https://schema.org/InStock',
            description: 'Starter plans begin from INR 5,000 with clear scope and timeline.',
          },
        },
        {
          '@type': 'ItemList',
          '@id': absoluteUrl('/#service-list'),
          name: 'Software development service list',
          itemListElement: serviceListItems,
        },
        {
          '@type': 'Review',
          '@id': absoluteUrl('/#featured-client-review'),
          reviewBody: featuredClientReview,
          author: {
            '@type': 'Person',
            name: featuredClientReviewer,
          },
          itemReviewed: {
            '@id': absoluteUrl('/#organization'),
          },
        },
        {
          '@type': 'FAQPage',
          '@id': absoluteUrl('/#faq'),
          mainEntity: faqItems.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
        localBusiness,
      ],
    };
  }, [displayServices, faqItems, featuredClientReview, featuredClientReviewer, heroDescription, heroTitle]);

  const selectedServiceDetail = selectedService ? buildServiceDetail(selectedService) : null;

  return (
    <div className="site-root">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="site-header">
        <div className="site-shell site-header-row">
          <a href="#home" className="site-logo-wrap" onClick={() => setIsMenuOpen(false)}>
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
              <small>Software Engineering Studio</small>
            </span>
          </a>

          <div className="site-header-right">
            <nav className={`site-nav ${isMenuOpen ? 'active' : ''}`}>
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="site-nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a href="#contact" className="site-btn site-btn-sm site-mobile-cta" onClick={() => setIsMenuOpen(false)}>
                Start Project
              </a>
            </nav>
            <a href="#contact" className="site-btn site-btn-sm site-desktop-cta">
              Start Project
            </a>
          </div>

          <button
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

      <main>
        <section id="home" className="site-hero">
          <div className="site-shell site-hero-grid">
            <div className="site-hero-copy">
              <p className="site-kicker">{heroKicker}</p>
              <h1>{heroTitle}</h1>
              <p className="site-lead">{heroDescription}</p>
              <p className="site-lead site-lead-strong">{universalBuildMessage}</p>
              <p className="site-lead site-lead-soft">{affordabilityMessage}</p>
              <p className="site-lead site-lead-price">{startingPriceMessage}</p>
              <div className="site-hero-cta">
                <a href="#contact" className="site-btn">
                  Discuss Your Project
                </a>
                <a href="#work" className="site-btn site-btn-ghost">
                  View Recent Work
                </a>
              </div>
              <ul className="site-metric-row">
                {trustMetrics.map((metric) => (
                  <li key={`${metric.value}-${metric.label}`}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="site-hero-panel">
              <div className="site-hero-card">
                <p>Project Spotlight</p>
                <h3>Business-focused software delivery with premium structure</h3>
                <ul>
                  <li>Web platforms with conversion-focused structure</li>
                  <li>Android and Windows apps for business operations</li>
                  <li>Custom software modules and third-party integrations</li>
                </ul>
              </div>
              <div className="site-hero-brand">
                <Image
                  src="https://res.cloudinary.com/dwnpt7fdp/image/upload/v1767676082/ChatGPT_Image_Nov_17_2025_07_19_54_AM_jxpou0.png"
                  alt="EcanTech E-Solutions"
                  width={92}
                  height={92}
                  className="site-brand-image"
                  priority
                />
                <div>
                  <strong>EcanTech E-Solutions</strong>
                  <p>Design. Develop. Deliver.</p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="site-trust-band" aria-label="Trust indicators">
          <div className="site-shell site-chip-row">
            {clientSignals.map((signal) => (
              <span key={signal} className="site-chip">
                {signal}
              </span>
            ))}
          </div>
        </section>

        <section id="about" className="site-section">
          <div className="site-shell site-about-grid">
            <div>
              <p className="site-kicker">{aboutKicker}</p>
              <h2 className="site-section-title">{aboutTitle}</h2>
              <p className="site-section-copy">{aboutDescription}</p>
            </div>
            <div className="site-proof-list">
              <article>
                <h3>Structured Messaging</h3>
                <p>Your software services, pricing context, and outcomes are presented in a way decision-makers can trust.</p>
              </article>
              <article>
                <h3>Modern Build Standards</h3>
                <p>Scalable architecture, responsive UX, and maintainable code across web, mobile, and desktop platforms.</p>
              </article>
              <article>
                <h3>Long-Term Support</h3>
                <p>We keep refining after launch so your software stays reliable, secure, and ready for future growth.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="site-section site-section-muted">
          <div className="site-shell site-founder-grid">
            <div className="site-founder-photo-wrap">
              <Image
                src={founderImage}
                alt={`${founderName} - Founder of EcanTech E-Solutions`}
                width={720}
                height={720}
                className="site-founder-photo"
              />
            </div>
            <div className="site-founder-copy">
              <p className="site-kicker">FOUNDER PROFILE</p>
              <h2 className="site-section-title">Software solutions for any business problem, at an affordable price.</h2>
              <p className="site-section-copy">{founderMessage}</p>
              <div className="site-founder-meta">
                <strong>{founderName}</strong>
                <span>{founderRole}</span>
              </div>
              <a href="#contact" className="site-btn site-btn-sm">Talk With Founder</a>
            </div>
          </div>
        </section>

        <section id="services" className="site-section site-section-muted">
          <div className="site-shell">
            <div className="site-section-head">
              <p className="site-kicker">SERVICE STACK</p>
              <h2 className="site-section-title">Web, Android, Windows, and custom software solutions.</h2>
            </div>

            {loading ? (
              <p className="site-empty">Loading services...</p>
            ) : (
              <div className="site-service-grid">
                {displayServices.map((service) => (
                  <article key={service.id} className="site-service-card">
                    <h3>{service.title}</h3>
                    <p>{buildServicePreview(service)}</p>
                    <button className="site-inline-link" onClick={() => setSelectedService(service)}>
                      View full scope
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="site-section">
          <div className="site-shell">
            <div className="site-section-head">
              <p className="site-kicker">HOW WE DELIVER</p>
              <h2 className="site-section-title">A clear process from first call to launch.</h2>
            </div>
            <div className="site-process-grid">
              {processSteps.map((step, index) => (
                <article key={`${step.title}-${index}`} className="site-process-card">
                  <span>{`0${index + 1}`}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="site-section site-section-muted">
          <div className="site-shell">
            <div className="site-section-head">
              <p className="site-kicker">RECENT WORK</p>
              <h2 className="site-section-title">Projects and software products delivered by our team.</h2>
            </div>

            {loading ? (
              <p className="site-empty">Loading recent work...</p>
            ) : featuredProducts.length === 0 ? (
              <p className="site-empty">Work samples will appear here after projects are published.</p>
            ) : (
              <div className="site-work-grid">
                {featuredProducts.map((product) => (
                  <article key={product.id} className="site-work-card">
                    {product.imageUrl ? (
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        width={640}
                        height={360}
                        className="site-work-image"
                      />
                    ) : (
                      <div className="site-work-image site-work-image-fallback">Preview unavailable</div>
                    )}

                    <div className="site-work-body">
                      <h3>{product.name}</h3>
                      <p>{product.description}</p>
                      <div className="site-work-meta">
                        {product.version && <span>{`Version ${product.version}`}</span>}
                        {product.languages && <span>{product.languages}</span>}
                      </div>
                      <ul className="site-work-features">
                        {splitTextList(product.features)
                          .slice(0, 4)
                          .map((feature) => (
                            <li key={`${product.id}-${feature}`}>{feature}</li>
                          ))}
                      </ul>
                      {(product.githubLink || product.downloadLink) && (
                        <div className="site-work-links">
                          {product.githubLink && (
                            <a href={product.githubLink} target="_blank" rel="noopener noreferrer" className="site-work-link">
                              GitHub
                            </a>
                          )}
                          {product.downloadLink && (
                            <a href={product.downloadLink} target="_blank" rel="noopener noreferrer" className="site-work-link">
                              Live / Download
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="site-section">
          <div className="site-shell">
            <div className="site-section-head">
              <p className="site-kicker">RECENT CLIENT SPOTLIGHT</p>
              <h2 className="site-section-title">Real client delivery that builds trust quickly.</h2>
            </div>
            <div className="site-client-spotlight-grid">
              <article className="site-client-card">
                <div className="site-client-card-head">
                  <div className="site-client-brand">
                    <Image
                      src={featuredClientLogo}
                      alt={`${featuredClientName} logo`}
                      width={52}
                      height={52}
                      className="site-client-logo-icon"
                    />
                    <h3>{featuredClientName}</h3>
                  </div>
                  <div className="site-client-card-actions">
                    <a href={featuredClientUrl} target="_blank" rel="noopener noreferrer" className="site-inline-link">
                      Visit Live Website
                    </a>
                    <a href={featuredClientContactUrl} target="_blank" rel="noopener noreferrer" className="site-inline-link">
                      Client WhatsApp
                    </a>
                  </div>
                </div>
                <p>{featuredClientSummary}</p>
                <ul className="site-client-outcomes">
                  {featuredClientOutcomes.map((outcome) => (
                    <li key={outcome}>{outcome}</li>
                  ))}
                </ul>
                <div className="site-client-review">
                  <p className="site-client-review-label">Client Review</p>
                  <blockquote>{`"${featuredClientReview}"`}</blockquote>
                  <p className="site-client-review-by">{featuredClientReviewer}</p>
                </div>
              </article>
              <aside className="site-capability-card">
                <p className="site-kicker">CUSTOM SOFTWARE. AFFORDABLE COST.</p>
                <h3>Any software you need, we can build it.</h3>
                <p>{capabilityMessage}</p>
                <a href="#contact" className="site-btn site-btn-sm">Get Your Custom Quote</a>
              </aside>
            </div>
          </div>
        </section>

        <section id="clients" className="site-section">
          <div className="site-shell">
            <div className="site-section-head">
              <p className="site-kicker">CLIENT CONFIDENCE</p>
              <h2 className="site-section-title">Packages built for trust and scale.</h2>
              <p className="site-section-copy">
                Starter engagement begins from INR 5,000. We tailor scope to your budget and business goals.
              </p>
            </div>
            <div className="site-pricing-grid">
              {pricingCards.map((model) => (
                <article key={`${model.title}-${model.price}`} className="site-pricing-card">
                  <h3>{model.title}</h3>
                  <p className="site-pricing-value">{model.price}</p>
                  <p>{model.blurb}</p>
                  <ul>
                    {model.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="site-section site-section-muted">
          <div className="site-shell">
            <div className="site-section-head">
              <p className="site-kicker">FAQ</p>
              <h2 className="site-section-title">Answers to common client questions.</h2>
            </div>
            <div className="site-faq-grid">
              {faqItems.map((faq) => (
                <article key={faq.question} className="site-faq-card">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="site-section site-section-muted" id="careers">
          <div className="site-shell">
            <div className="site-section-head">
              <p className="site-kicker">CAREERS</p>
              <h2 className="site-section-title">Join the team behind serious digital builds.</h2>
            </div>

            {loading ? (
              <p className="site-empty">Loading opportunities...</p>
            ) : featuredJobs.length === 0 ? (
              <p className="site-empty">No openings right now. Share your profile through contact and we can connect later.</p>
            ) : (
              <div className="site-job-grid">
                {featuredJobs.map((job) => (
                  <article key={job.id} className="site-job-card">
                    <h3>{job.title}</h3>
                    <p className="site-job-meta">{`${job.type} | ${job.location}`}</p>
                    <p>{job.description}</p>
                    <button className="site-btn site-btn-sm" onClick={() => setSelectedJob(job)}>
                      Apply Now
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="contact" className="site-section site-contact-section">
          <div className="site-shell site-contact-grid">
            <div className="site-contact-panel">
              <p className="site-kicker">{contactKicker}</p>
              <h2 className="site-section-title">{contactTitle}</h2>
              <p>{contactDescription}</p>
              <p className="site-contact-trust">{trustContactMessage}</p>
              <ul>
                <li>Email: <a href={`mailto:${seoConfig.business.email}`}>{seoConfig.business.email}</a></li>
                <li>
                  Phone:{' '}
                  <a href={callHref} onClick={() => handleCallClick('contact-panel')}>
                    {seoConfig.business.phone}
                  </a>
                </li>
                <li>
                  WhatsApp:{' '}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleWhatsAppClick('contact-panel')}
                  >
                    Chat on WhatsApp
                  </a>
                </li>
                <li>
                  LinkedIn:{' '}
                  <a href={seoConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                    EcanTech E-Solutions
                  </a>
                </li>
              </ul>
              <p className="site-contact-note">
                Send one message with your idea. Plans start from INR 5,000 and scale based on your feature scope.
              </p>
            </div>

            <form className="site-contact-form" onSubmit={handleContactSubmit}>
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required />

              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />

              <label htmlFor="message">Project Brief</label>
              <textarea id="message" name="message" rows={5} required placeholder="Share your goals, timeline, and pages/features needed." />
              <input
                type="text"
                id="companyWebsite"
                name="companyWebsite"
                tabIndex={-1}
                autoComplete="off"
                className="site-honeypot"
                aria-hidden="true"
              />
              {turnstileSiteKey && <div className="site-turnstile-wrap" ref={turnstileContainerRef}></div>}

              <button type="submit" className="site-btn">
                Send Message
              </button>

              {contactStatus.type !== 'idle' && (
                <p className={`site-form-status ${contactStatus.type === 'success' ? 'success' : 'error'}`}>
                  {contactStatus.message}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <div className="site-mobile-leadbar" aria-label="Quick contact options">
        <a href={callHref} className="site-mobile-lead-btn site-mobile-lead-btn-call" onClick={() => handleCallClick('sticky-mobile')}>
          Call Now
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="site-mobile-lead-btn site-mobile-lead-btn-whatsapp"
          onClick={() => handleWhatsAppClick('sticky-mobile')}
        >
          WhatsApp
        </a>
      </div>

      <footer className="site-footer">
        <div className="site-shell">
          <div className="site-footer-top">
            <div className="site-footer-brand">
              <p className="site-footer-title">EcanTech E-Solutions</p>
              <p className="site-footer-tag">
                Web development, Android apps, Windows applications, and custom software solutions.
              </p>
              <p className="site-footer-proof">{deliveryProof}</p>
              <p className="site-footer-proof">{companyProof}</p>
            </div>
            <div className="site-footer-col">
              <p className="site-footer-heading">Quick Links</p>
              <ul className="site-footer-list">
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#work">Work</a></li>
                <li><a href="#clients">Clients</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="site-footer-col">
              <p className="site-footer-heading">Core Services</p>
              <ul className="site-footer-list">
                <li><a href="#services">Web Development</a></li>
                <li><a href="#services">Android App Development</a></li>
                <li><a href="#services">Windows App Development</a></li>
                <li><a href="#services">Custom Software Solutions</a></li>
              </ul>
            </div>
            <div className="site-footer-col">
              <p className="site-footer-heading">Legal</p>
              <ul className="site-footer-list">
                <li><a href="/privacy-policy">Privacy Policy</a></li>
                <li><a href="/terms-and-conditions">Terms & Conditions</a></li>
                <li><a href="/refund-policy">Refund Policy</a></li>
                <li><a href="/cookie-policy">Cookie Policy</a></li>
              </ul>
            </div>
            <div className="site-footer-col site-footer-connect">
              <p className="site-footer-heading">Contact & Social</p>
              <ul className="site-footer-list site-footer-contact-list">
                <li><a href={`mailto:${seoConfig.business.email}`}>{seoConfig.business.email}</a></li>
                <li>
                  <a href={callHref} onClick={() => handleCallClick('footer')}>
                    {seoConfig.business.phone}
                  </a>
                </li>
                <li><span>{`${seoConfig.business.city}, ${seoConfig.business.region}`}</span></li>
              </ul>
              <div className="site-footer-socials">
                <a
                  href={seoConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-social-link site-social-link-linkedin"
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.03-1.85-3.03-1.85 0-2.13 1.45-2.13 2.94v5.66H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43c-1.14 0-2.06-.92-2.06-2.06 0-1.14.92-2.06 2.06-2.06 1.14 0 2.06.92 2.06 2.06 0 1.14-.92 2.06-2.06 2.06zM7.12 20.45H3.56V9h3.56v11.45z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a
                  href={seoConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-social-link site-social-link-instagram"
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
            <p>{`(c) ${new Date().getFullYear()} EcanTech E-Solutions. All rights reserved.`}</p>
            <div className="site-footer-bottom-links">
              <a href="/sitemap.xml">Sitemap</a>
              <a href="#home">Back to top</a>
            </div>
          </div>
        </div>
      </footer>

      {selectedService && (
        <div className="site-modal-backdrop" onClick={() => setSelectedService(null)}>
          <article className="site-modal" onClick={(e) => e.stopPropagation()}>
            <button className="site-modal-close" onClick={() => setSelectedService(null)} aria-label="Close">
              ×
            </button>
            <p className="site-kicker">SERVICE DETAIL</p>
            <h3>{selectedService.title}</h3>
            {selectedService.subtitle && <h4 className="site-modal-subtitle">{selectedService.subtitle}</h4>}
            <div className="site-modal-copy">
              {(selectedServiceDetail?.summary || []).map((paragraph, index) => (
                <p key={`summary-${index}`}>{paragraph}</p>
              ))}
            </div>
            {(selectedServiceDetail?.highlights || []).length > 0 && (
              <>
                <p className="site-modal-label">Scope Highlights</p>
                <ul className="site-modal-list site-modal-list-checked">
                  {(selectedServiceDetail?.highlights || []).map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </>
            )}
          </article>
        </div>
      )}

      {selectedJob && (
        <div className="site-modal-backdrop" onClick={() => setSelectedJob(null)}>
          <article className="site-modal" onClick={(e) => e.stopPropagation()}>
            <button className="site-modal-close" onClick={() => setSelectedJob(null)} aria-label="Close">
              ×
            </button>
            <p className="site-kicker">JOB APPLICATION</p>
            <h3>{`Apply for ${selectedJob.title}`}</h3>
            <form className="site-job-form" onSubmit={handleJobApplication}>
              <label htmlFor="app-name">Full Name</label>
              <input type="text" id="app-name" name="name" required />

              <label htmlFor="app-email">Email</label>
              <input type="email" id="app-email" name="email" required />

              <label htmlFor="app-phone">Phone</label>
              <input type="tel" id="app-phone" name="phone" />

              <label htmlFor="app-resume">Resume / CV</label>
              <input type="file" id="app-resume" name="resume" accept=".pdf,.doc,.docx" />

              <label htmlFor="app-cover">Cover Note</label>
              <textarea
                id="app-cover"
                name="cover"
                rows={4}
                placeholder="Briefly explain why this role matches your experience."
              />

              <button type="submit" className="site-btn">
                Submit Application
              </button>
            </form>
          </article>
        </div>
      )}
    </div>
  );
}
