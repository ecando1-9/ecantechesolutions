import type { Metadata } from 'next';
import LegalPageTemplate from '@/components/legal-page-template';
import { absoluteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    'Read how EcanTech E-Solutions uses cookies and similar technologies to improve performance and user experience.',
  alternates: {
    canonical: absoluteUrl('/cookie-policy'),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function CookiePolicyPage() {
  return (
    <LegalPageTemplate
      kicker="LEGAL"
      title="Cookie Policy"
      intro="This Cookie Policy explains how EcanTech E-Solutions uses cookies and similar technologies on this website."
      updatedOn="March 14, 2026"
      sections={[
        {
          title: 'What Are Cookies',
          paragraphs: [
            'Cookies are small text files stored on your device to help websites remember settings, improve performance, and understand usage patterns.',
          ],
        },
        {
          title: 'How We Use Cookies',
          items: [
            'Essential functionality and website reliability.',
            'Performance and analytics to improve speed, layout, and user experience.',
            'Security and abuse prevention.',
          ],
        },
        {
          title: 'Third-Party Tools',
          paragraphs: [
            'Some analytics, hosting, and embedded services may set cookies through trusted third-party platforms.',
          ],
        },
        {
          title: 'Managing Cookies',
          paragraphs: [
            'You can control or delete cookies through browser settings. Disabling some cookies may affect site functionality.',
          ],
        },
        {
          title: 'Policy Updates',
          paragraphs: [
            'This policy may be updated periodically to reflect changes in tools, legal requirements, or business operations.',
          ],
        },
      ]}
    />
  );
}
