import type { Metadata } from 'next';
import LegalPageTemplate from '@/components/legal-page-template';
import { absoluteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description:
    'Read the Terms and Conditions for EcanTech E-Solutions services, project delivery, payment terms, and usage policies.',
  alternates: {
    canonical: absoluteUrl('/terms-and-conditions'),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsAndConditionsPage() {
  return (
    <LegalPageTemplate
      kicker="LEGAL"
      title="Terms and Conditions"
      intro="These Terms and Conditions govern the use of EcanTech E-Solutions website and software service engagements."
      updatedOn="March 14, 2026"
      sections={[
        {
          title: 'Service Scope and Engagement',
          paragraphs: [
            'Project scope, timelines, and deliverables are defined through discussions, proposals, and final written agreement.',
            'Any additional requirement or scope change may require updated timelines and pricing.',
          ],
        },
        {
          title: 'Pricing and Payments',
          items: [
            'Project pricing may include milestone-based or advance payment terms.',
            'Invoices are payable within the agreed due period unless otherwise documented.',
            'Delays in payment can affect project timelines, deployment schedules, and support continuity.',
          ],
        },
        {
          title: 'Client Responsibilities',
          items: [
            'Provide accurate project requirements, approvals, and timely feedback.',
            'Share required content, assets, and access credentials in a secure manner.',
            'Ensure lawful use of all data, content, and third-party materials used in the project.',
          ],
        },
        {
          title: 'Intellectual Property',
          paragraphs: [
            'Ownership of final deliverables transfers based on agreed payment completion and contract terms.',
            'Pre-existing tools, frameworks, templates, and reusable components remain the property of their original owners.',
          ],
        },
        {
          title: 'Liability and Warranty',
          paragraphs: [
            'Services are provided in professional good faith. No guarantee is made for third-party platform uptime, policy changes, or external service interruptions.',
            'To the extent permitted by law, liability is limited to the value of the service engagement.',
          ],
        },
        {
          title: 'Governing Law',
          paragraphs: [
            'These terms are governed by applicable laws of India. Jurisdiction, where applicable, is subject to competent courts in Telangana.',
          ],
        },
      ]}
    />
  );
}
