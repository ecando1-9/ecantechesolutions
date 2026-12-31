'use client';

import { trackEvent } from '@/lib/analytics';
import { SELECT_PROJECT_TYPE_EVENT, type ProjectType } from '@/lib/studio-data';
import { ArrowRightIcon } from './icons';

type SolutionCtaLinkProps = {
  projectType: ProjectType;
  source: string;
  label: string;
  className?: string;
};

export default function SolutionCtaLink({
  projectType,
  source,
  label,
  className = 'site-inline-link site-solution-cta',
}: SolutionCtaLinkProps) {
  const handleClick = () => {
    window.dispatchEvent(new CustomEvent(SELECT_PROJECT_TYPE_EVENT, { detail: projectType }));
    trackEvent('select_solution_cta', {
      event_category: 'conversion',
      event_label: `${source}:${projectType}`,
    });
  };

  return (
    <a href="#contact" className={className} onClick={handleClick}>
      <span>{label}</span>
      <ArrowRightIcon />
    </a>
  );
}
