import type { Metadata } from 'next';
import LegalPageTemplate from '@/components/legal-page-template';
import { absoluteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Read the Privacy Policy for EcanTech E-Solutions to understand how we collect, use, and protect your information.',
  alternates: {
    canonical: absoluteUrl('/privacy-policy'),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageTemplate
      kicker="LEGAL"
      title="Privacy Policy"
      intro="This Privacy Policy explains how EcanTech E-Solutions collects, uses, and protects information shared through our website and project communication channels."
      updatedOn="March 14, 2026"
      sections={[
        {
          title: 'Information We Collect',
          items: [
            'Contact details such as name, email, phone number, and company information.',
            'Project-related details including requirements, scope, goals, timeline, and budget range.',
            'Website usage data such as browser, device, and interaction analytics for performance improvements.',
          ],
        },
        {
          title: 'How We Use Your Information',
          items: [
            'To respond to inquiries and provide project proposals.',
            'To deliver software services and support communication.',
            'To improve website quality, user experience, and security.',
            'To send important updates related to active projects or service requests.',
          ],
        },
        {
          title: 'Data Sharing and Disclosure',
          paragraphs: [
            'We do not sell your personal information. Data is only shared with trusted service providers and tools required to operate our website, communication, and project workflows.',
            'Information may be disclosed when required by law, regulation, legal process, or to protect rights and safety.',
          ],
        },
        {
          title: 'Data Retention and Security',
          paragraphs: [
            'We retain business communication and project-related records for operational, legal, and support purposes.',
            'Reasonable technical and organizational safeguards are used to protect information against unauthorized access, loss, or misuse.',
          ],
        },
        {
          title: 'Your Rights',
          items: [
            'You may request access, correction, or deletion of personal information where applicable.',
            'You may contact us to update communication preferences or withdraw non-essential communications.',
          ],
        },
      ]}
    />
  );
}
