'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { PORTFOLIO_PROJECTS, type ProjectStatus } from '@/lib/studio-data';
import { ArrowRightIcon, ExternalLinkIcon, GitHubIcon } from './icons';

function statusClassName(status: ProjectStatus): string {
  switch (status) {
    case 'Production':
      return 'pf-status pf-status--production';
    case 'In Development':
      return 'pf-status pf-status--dev';
    default:
      return 'pf-status pf-status--prototype';
  }
}

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectStatus>('All');

  const availableFilters = useMemo(() => {
    const present = new Set(PORTFOLIO_PROJECTS.map((p) => p.status));
    const list: Array<'All' | ProjectStatus> = ['All'];
    (['Production', 'In Development', 'Prototype / Research'] as ProjectStatus[]).forEach(
      (status) => {
        if (present.has(status)) {
          list.push(status);
        }
      },
    );
    return list;
  }, []);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return PORTFOLIO_PROJECTS;
    }
    return PORTFOLIO_PROJECTS.filter((project) => project.status === activeFilter);
  }, [activeFilter]);

  const counts = useMemo(
    () => ({
      All: PORTFOLIO_PROJECTS.length,
      Production: PORTFOLIO_PROJECTS.filter((p) => p.status === 'Production').length,
      'In Development': PORTFOLIO_PROJECTS.filter((p) => p.status === 'In Development').length,
      'Prototype / Research': PORTFOLIO_PROJECTS.filter((p) => p.status === 'Prototype / Research').length,
    }),
    [],
  );

  return (
    <div>
      <div className="pf-toolbar" role="tablist" aria-label="Filter projects by status">
        {availableFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={activeFilter === filter}
            className={`pf-filter-btn ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            <span>{filter}</span>
            <span className="pf-filter-count">{counts[filter]}</span>
          </button>
        ))}
      </div>

      <div className="pf-grid-modern">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className={`pf-card-modern ${project.featured && activeFilter === 'All' ? 'pf-card-modern--featured' : ''}`}
          >
            <div className="pf-media" style={{ background: project.imageBg }}>
              <Image
                src={project.imageUrl}
                alt={project.imageAlt}
                width={640}
                height={360}
                sizes={
                  project.featured && activeFilter === 'All'
                    ? '(max-width: 1040px) 100vw, 560px'
                    : '(max-width: 680px) 100vw, (max-width: 1040px) 50vw, 380px'
                }
                className={project.imageFit === 'contain' ? 'pf-media-img pf-media-img--contain' : 'pf-media-img pf-media-img--cover'}
              />
              {project.imageBadge && (
                <span className="pf-media-badge">{project.imageBadge}</span>
              )}
            </div>

            <div className="pf-card-content">
              <div className="pf-card-head">
                <div className="pf-meta-row">
                  <span className={statusClassName(project.status)}>{project.status}</span>
                </div>
                <h3>{project.name}</h3>
                <p className="pf-subtitle">{project.summary}</p>
              </div>

              <div className="pf-body">
                <div className="pf-pair">
                  <div className="pf-block">
                    <p className="pf-label">Problem</p>
                    <p>{project.problem}</p>
                  </div>
                  <div className="pf-block">
                    <p className="pf-label">Solution</p>
                    <p>{project.solution}</p>
                  </div>
                </div>

                <ul className="pf-tech-list" aria-label="Technology stack">
                  {project.technologies.map((tech) => (
                    <li key={`${project.id}-${tech}`}>{tech}</li>
                  ))}
                </ul>
              </div>

              <div className="pf-actions">
                <div className="pf-links">
                  {project.caseStudyUrl && (
                    <Link href={project.caseStudyUrl} className="site-inline-link">
                      <span>Case Study</span>
                      <ArrowRightIcon />
                    </Link>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pf-link-chip"
                    >
                      <ExternalLinkIcon />
                      <span>{project.liveLabel || 'View'}</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pf-link-chip"
                    >
                      <GitHubIcon />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
