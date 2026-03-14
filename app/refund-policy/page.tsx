import type { Metadata } from 'next';
import LegalPageTemplate from '@/components/legal-page-template';
import { absoluteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description:
    'Read the Refund Policy for EcanTech E-Solutions software and website development services.',
  alternates: {
    canonical: absoluteUrl('/refund-policy'),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RefundPolicyPage() {
  return (
    <LegalPageTemplate
      kicker="LEGAL"
      title="Refund Policy"
      intro="This Refund Policy explains payment and cancellation handling for EcanTech E-Solutions project-based services."
      updatedOn="March 14, 2026"
      sections={[
        {
          title: 'Nature of Services',
          paragraphs: [
            'Our services are primarily custom and effort-based (software development, design, implementation, and consulting). Because project work starts immediately after approval, full refunds are generally not applicable once execution begins.',
          ],
        },
        {
          title: 'Before Project Kickoff',
          paragraphs: [
            'If cancellation is requested before work starts, eligible refund amount may be processed after deducting administrative and transaction charges.',
          ],
        },
        {
          title: 'After Project Kickoff',
          items: [
            'Payments for completed milestones are non-refundable.',
            'Work already delivered, approved, or consumed is non-refundable.',
            'Any pending amount for active milestones remains payable as per agreement.',
          ],
        },
        {
          title: 'Exceptional Cases',
          paragraphs: [
            'If EcanTech E-Solutions is unable to initiate the project due to internal reasons, a fair partial or full refund may be considered based on work status.',
          ],
        },
        {
          title: 'Refund Processing',
          paragraphs: [
            'Approved refunds are processed to the original payment method within a reasonable processing period, subject to banking and payment gateway timelines.',
          ],
        },
      ]}
    />
  );
}
