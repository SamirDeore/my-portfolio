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
    <section id="projects" className="relative py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1060px] px-5 sm:px-8">
        <div className="mb-12 max-w-[640px]">
          <h2 className="split-heading mb-2.5 text-[clamp(1.65rem,2.6vw,2.1rem)] font-bold tracking-[-0.025em] text-fg">
            Projects
          </h2>
          <p className="text-[0.96rem] leading-relaxed text-fg-muted">
            Selected security engineering and research work, most recent first. Expand any project for technical details.
          </p>
        </div>

        <div className="flex flex-col divide-y divide-line border-t border-b border-line">
          {PROJECTS.map((project) => {
            const isOpen = !!expanded[project.id];
            return (
              <article
                key={project.id}
                className={`reveal-card py-9 sm:py-11 ${
                  project.featured ? 'bg-surface/40 -mx-4 px-4 sm:-mx-6 sm:px-6 rounded-xl' : ''
                }`}
              >
                <div className="mb-3 flex flex-wrap items-center gap-2.5">
                  {project.badges.map((badge) => (
                    <span
                      key={badge.label}
                      className={`text-[0.76rem] font-medium ${
                        badge.accent ? 'text-accent' : 'text-fg-muted'
                      }`}
                    >
                      {badge.label}
                    </span>
                  ))}
                </div>

                <h3
                  className={`mb-3 font-bold leading-[1.22] tracking-[-0.022em] text-fg ${
                    project.featured
                      ? 'text-[clamp(1.4rem,2.6vw,1.8rem)]'
                      : 'text-[clamp(1.18rem,2.1vw,1.42rem)]'
                  }`}
                >
                  {project.title}
                </h3>

                <p className="mb-6 max-w-[72ch] text-[0.96rem] leading-[1.7] text-fg-secondary">
                  {project.summary}
                </p>

                {/* Open inline key metrics row (zero boxy sub-cards) */}
                <dl className="mb-6 flex flex-wrap gap-x-8 gap-y-3">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="text-[0.75rem] text-fg-muted">{m.label}</dt>
                      <dd className="font-mono text-[0.98rem] font-semibold text-fg">{m.value}</dd>
                    </div>
                  ))}
                </dl>

                {/* Quiet inline tech tags */}
                <p className="mb-6 font-mono text-[0.78rem] leading-relaxed text-fg-muted">
                  {project.tags.join('  ·  ')}
                </p>

                {/* Clear action links */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.88rem] font-medium">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`details-${project.id}`}
                    onClick={() => toggle(project.id)}
                    className={`inline-flex items-center gap-1.5 transition-colors ${
                      project.featured
                        ? 'text-accent hover:text-accent-hover'
                        : 'text-fg hover:text-accent'
                    }`}
                  >
                    <span>{isOpen ? project.expandOpenLabel : project.expandClosedLabel}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {project.paperUrl && (
                    <a
                      href={project.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-fg-secondary transition-colors hover:text-fg"
                    >
                      <span>{project.paperLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.certificateId && (
                    <button
                      type="button"
                      onClick={() => onOpenCertificate(project.certificateId!)}
                      className="inline-flex items-center gap-1.5 text-fg-secondary transition-colors hover:text-accent"
                    >
                      <Award className="h-3.5 w-3.5" />
                      <span>View Certificate</span>
                    </button>
                  )}
                </div>

                {/* Expandable Details (clean open layout, zero nested cards) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`details-${project.id}`}
                      initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-8 flex flex-col gap-8 border-t border-line pt-7">
                        {project.modules && (
                          <div>
                            <h4 className="mb-4 text-[0.82rem] font-semibold uppercase tracking-[0.06em] text-accent">
                              Five Deterministic Analysis Modules
                            </h4>
                            <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
                              {project.modules.map((mod) => (
                                <div key={mod.num} className="border-t border-line pt-3.5">
                                  <span className="font-mono text-[0.69rem] text-fg-muted">{mod.num}</span>
                                  <h5 className="my-1 text-[0.95rem] font-semibold text-fg">{mod.title}</h5>
                                  <p className="text-[0.87rem] leading-[1.62] text-fg-secondary">{mod.desc}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {project.highlights && (
                          <div>
                            <h4 className="mb-3 text-[0.82rem] font-semibold uppercase tracking-[0.06em] text-accent">
                              Key Highlights
                            </h4>
                            <ul className="flex max-w-[72ch] flex-col gap-2">
                              {project.highlights.map((h, i) => (
                                <li
                                  key={i}
                                  className="relative pl-4 text-[0.92rem] leading-[1.64] text-fg-secondary"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="absolute left-0 top-[0.72em] h-[1.5px] w-[7px] bg-accent/80"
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
                            <h4 className="mb-4 text-[0.82rem] font-semibold uppercase tracking-[0.06em] text-accent">
                              {project.id === 'stegoscan' ? 'Processing Workflow' : 'Architecture Workflow'}
                            </h4>
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
                              {project.workflow.map((step) => (
                                <div key={step.num} className="border-t border-line pt-3">
                                  <span className="font-mono text-[0.7rem] text-accent">{step.num}</span>
                                  <p className="my-1 text-[0.88rem] font-semibold text-fg">{step.title}</p>
                                  <p className="text-[0.81rem] leading-snug text-fg-secondary">{step.desc}</p>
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
                                className="max-w-[66ch] text-[0.88rem] leading-[1.66] text-fg-secondary"
                              >
                                <strong className="font-semibold text-fg">{n.label}: </strong>
                                {n.body}
                              </div>
                            ))}
                          </div>
                        )}

                        {project.meta && project.meta.length > 0 && (
                          <div>
                            <h4 className="mb-3 text-[0.82rem] font-semibold uppercase tracking-[0.06em] text-accent">
                              {project.metaTitle || 'Details'}
                            </h4>
                            <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                              {project.meta.map((kv) => (
                                <div key={kv.key} className="border-t border-line pt-2.5">
                                  <dt className="text-[0.72rem] text-fg-muted">{kv.key}</dt>
                                  <dd className="mt-0.5 text-[0.88rem] font-medium text-fg">{kv.value}</dd>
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
