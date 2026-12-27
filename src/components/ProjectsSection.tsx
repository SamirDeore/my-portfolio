import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, ChevronDown, ExternalLink } from 'lucide-react';
import { CertificateAsset, PROJECTS } from '../data/portfolio';
import { usePrefersReducedMotion } from '../lib/hooks';

interface ProjectsSectionProps {
  onOpenCertificate: (id: CertificateAsset['id']) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenCertificate }) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const reduced = usePrefersReducedMotion();

  const toggle = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="projects" className="relative py-16 lg:py-24">
      <div className="mx-auto w-full max-w-[1152px] px-6 sm:px-8">
        <div className="mb-10 max-w-[64ch]">
          <h2 className="text-[clamp(1.5rem,2.2vw,1.875rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-fg">
            Projects
          </h2>
          <p className="mt-2 text-[0.9375rem] leading-[1.6] text-fg-muted">
            Selected security engineering and research work, most recent first. Expand any project for technical details.
          </p>
        </div>

        {/* Detailed case-study cards (the one place cards earn their keep) */}
        <div className="flex flex-col gap-6">
          {PROJECTS.map((project) => {
            const isOpen = !!expanded[project.id];
            return (
              <article
                key={project.id}
                className={`rounded-lg border bg-surface p-6 sm:p-8 ${
                  project.featured ? 'border-line-strong' : 'border-line'
                }`}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.75rem] text-fg-muted">
                  <span>{project.index}</span>
                  {project.badges.map((badge) => (
                    <React.Fragment key={badge.label}>
                      <span aria-hidden="true" className="text-line-strong">
                        /
                      </span>
                      <span className={badge.accent ? 'text-accent' : 'text-fg-muted'}>
                        {badge.label}
                      </span>
                    </React.Fragment>
                  ))}
                </div>

                <h3
                  className={`mt-3 font-semibold leading-[1.22] tracking-[-0.02em] text-fg ${
                    project.featured
                      ? 'text-[clamp(1.375rem,2.4vw,1.75rem)]'
                      : 'text-[clamp(1.1875rem,2vw,1.375rem)]'
                  }`}
                >
                  {project.title}
                </h3>

                <p className="mt-3 max-w-[65ch] text-[0.9375rem] leading-[1.68] text-fg-secondary">
                  {project.summary}
                </p>

                {/* Aligned inline key metrics */}
                <dl className="mt-6 grid grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-4">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="text-[0.78rem] leading-snug text-fg-muted">{m.label}</dt>
                      <dd className="mt-1 text-[1.0625rem] font-semibold tracking-[-0.015em] text-fg tabular-nums">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Tech stack in clean sans (monospace kept strictly for labels & dates) */}
                <p className="mt-6 text-[0.875rem] leading-[1.6] text-fg-muted">
                  {project.tags.join('  ·  ')}
                </p>

                {/* Aligned action row */}
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5 text-[0.875rem] font-medium">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`details-${project.id}`}
                    onClick={() => toggle(project.id)}
                    className={`inline-flex h-9 items-center gap-1.5 transition-colors ${
                      project.featured
                        ? 'text-accent hover:text-accent-hover'
                        : 'text-fg hover:text-accent'
                    }`}
                  >
                    <span>{isOpen ? project.expandOpenLabel : project.expandClosedLabel}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      strokeWidth={1.65}
                    />
                  </button>

                  {project.paperUrl && (
                    <a
                      href={project.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 text-fg-secondary transition-colors hover:text-fg"
                    >
                      <span>{project.paperLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.65} />
                    </a>
                  )}

                  {project.certificateId && (
                    <button
                      type="button"
                      onClick={() => onOpenCertificate(project.certificateId!)}
                      className="inline-flex h-9 items-center gap-1.5 text-fg-secondary transition-colors hover:text-accent"
                    >
                      <Award className="h-4 w-4" strokeWidth={1.65} />
                      <span>View Certificate</span>
                    </button>
                  )}
                </div>

                {/* Expandable case-study breakdown (flat hairline grid, zero nested cards) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`details-${project.id}`}
                      initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 flex flex-col gap-8 border-t border-line pt-6">
                        {project.modules && (
                          <div>
                            <h4 className="mb-4 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-fg-muted">
                              Five Deterministic Analysis Modules
                            </h4>
                            <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
                              {project.modules.map((mod) => (
                                <div key={mod.num} className="border-t border-line pt-4">
                                  <span className="font-mono text-[0.72rem] text-fg-muted">{mod.num}</span>
                                  <h5 className="mt-1 text-[0.9375rem] font-semibold text-fg">
                                    {mod.title}
                                  </h5>
                                  <p className="mt-1.5 max-w-[65ch] text-[0.875rem] leading-[1.64] text-fg-secondary">
                                    {mod.desc}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {project.highlights && (
                          <div>
                            <h4 className="mb-3 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-fg-muted">
                              Key Highlights
                            </h4>
                            <ul className="flex max-w-[65ch] flex-col gap-2">
                              {project.highlights.map((h, i) => (
                                <li
                                  key={i}
                                  className="relative pl-4 text-[0.9375rem] leading-[1.66] text-fg-secondary"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="absolute left-0 top-[0.76em] h-px w-[6px] bg-line-strong"
                                  />
                                  {h.prefix}
                                  {h.strong && <strong className="font-semibold text-fg">{h.strong}</strong>}
                                  {h.suffix}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {project.workflow && (
                          <div>
                            <h4 className="mb-4 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-fg-muted">
                              {project.id === 'stegoscan' ? 'Processing Workflow' : 'Architecture Workflow'}
                            </h4>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
                              {project.workflow.map((step) => (
                                <div key={step.num} className="border-t border-line pt-3">
                                  <span className="font-mono text-[0.72rem] text-accent">{step.num}</span>
                                  <p className="mt-1 text-[0.875rem] font-semibold text-fg">{step.title}</p>
                                  <p className="mt-1 text-[0.8125rem] leading-[1.55] text-fg-secondary">
                                    {step.desc}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {project.notes && project.notes.length > 0 && (
                          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            {project.notes.map((n) => (
                              <div
                                key={n.label}
                                className="max-w-[65ch] border-t border-line pt-4 text-[0.875rem] leading-[1.65] text-fg-secondary"
                              >
                                <strong className="font-semibold text-fg">{n.label}: </strong>
                                {n.body}
                              </div>
                            ))}
                          </div>
                        )}

                        {project.meta && project.meta.length > 0 && (
                          <div>
                            <h4 className="mb-3 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-fg-muted">
                              {project.metaTitle || 'Details'}
                            </h4>
                            <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                              {project.meta.map((kv) => (
                                <div key={kv.key} className="border-t border-line pt-3">
                                  <dt className="text-[0.78rem] text-fg-muted">{kv.key}</dt>
                                  <dd className="mt-0.5 text-[0.875rem] font-medium text-fg">{kv.value}</dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
