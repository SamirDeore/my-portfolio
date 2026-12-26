import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, ChevronDown, ExternalLink } from 'lucide-react';
import { CertificateAsset, PROJECTS } from '../data/portfolio';
import { TiltCard } from './TiltCard';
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
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="mb-11 max-w-[680px]">
          <span className="mb-3 inline-flex items-center gap-2 font-mono text-[0.74rem] font-medium uppercase tracking-[0.1em] text-accent">
            <span className="h-[1px] w-5 bg-accent" aria-hidden="true" />
            03 / Projects &amp; Publications
          </span>
          <h2 className="split-heading mb-3 text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.028em] text-fg">
            Selected Security Projects
          </h2>
          <p className="text-[0.99rem] leading-relaxed text-fg-secondary">
            Ordered most recent first. Expand any card for its architecture, workflow, methodology, and verified publication certificates.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {PROJECTS.map((project) => {
            const isOpen = !!expanded[project.id];
            return (
              <div key={project.id} className="reveal-card">
                <TiltCard
                  featured={project.featured}
                  className={project.featured ? 'p-6 sm:p-9' : 'p-6 sm:p-8'}
                >
                  <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
                    <span className="font-mono text-[0.76rem] text-fg-muted">{project.index}</span>
                    <div className="flex flex-wrap items-center gap-2">
                      {project.badges.map((badge) => (
                        <span
                          key={badge.label}
                          className={
                            badge.accent
                              ? 'rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[0.71rem] font-medium text-accent'
                              : 'rounded-full border border-line bg-surface-subtle px-2.5 py-0.5 font-mono text-[0.71rem] font-medium text-fg-secondary'
                          }
                        >
                          {badge.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3
                    className={`mb-3 font-bold leading-[1.24] tracking-[-0.022em] text-fg ${
                      project.featured ? 'text-[clamp(1.38rem,2.6vw,1.82rem)]' : 'text-[clamp(1.2rem,2.2vw,1.48rem)]'
                    }`}
                  >
                    {project.title}
                  </h3>

                  <p className="mb-5 max-w-[78ch] text-[0.96rem] leading-[1.7] text-fg-secondary">
                    {project.summary}
                  </p>

                  {/* Metric strip */}
                  <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-line bg-surface-subtle px-3.5 py-3"
                      >
                        <span className="block font-mono text-[1.05rem] font-semibold leading-tight text-accent">
                          {m.value}
                        </span>
                        <span className="mt-0.5 block text-[0.75rem] leading-snug text-fg-muted">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Tech tags */}
                  <div className="mb-6 flex flex-wrap gap-1.5" aria-label="Technologies used">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-line bg-surface-subtle px-2.5 py-1 font-mono text-[0.74rem] font-medium text-fg-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.paperUrl && (
                      <a
                        href={project.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface-strong px-3.5 py-2 text-[0.84rem] font-medium text-fg transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
                      >
                        <span>{project.paperLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {project.certificateId && (
                      <button
                        type="button"
                        onClick={() => onOpenCertificate(project.certificateId!)}
                        className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-[0.84rem] font-medium text-fg-secondary transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent"
                      >
                        <Award className="h-3.5 w-3.5" />
                        <span>View Certificate</span>
                      </button>
                    )}

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`details-${project.id}`}
                      onClick={() => toggle(project.id)}
                      className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-[0.84rem] font-medium transition-colors ${
                        project.featured
                          ? 'bg-accent text-accent-on hover:bg-accent-hover'
                          : 'border border-line bg-surface text-fg-secondary hover:border-accent-border hover:bg-accent-soft hover:text-accent'
                      }`}
                    >
                      <span>{isOpen ? project.expandOpenLabel : project.expandClosedLabel}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </div>

                  {/* Smooth Expandable Details Panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`details-${project.id}`}
                        initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduced ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-6 flex flex-col gap-6 border-t border-line pt-6">
                          {/* Balanced 3+2 Module Grid (StegoScan) */}
                          {project.modules && (
                            <div>
                              <h4 className="mb-3 font-mono text-[0.73rem] font-semibold uppercase tracking-[0.08em] text-accent">
                                Five Deterministic Analysis Modules
                              </h4>
                              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-6">
                                {project.modules.map((mod, idx) => (
                                  <div
                                    key={mod.num}
                                    className={`rounded-xl border border-line bg-surface-subtle p-4 transition-colors hover:border-accent-border ${
                                      idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
                                    } ${idx === 4 ? 'md:col-span-2 lg:col-span-3' : ''}`}
                                  >
                                    <span className="mb-1 block font-mono text-[0.68rem] font-semibold text-accent">
                                      {mod.num}
                                    </span>
                                    <h5 className="mb-1.5 text-[0.94rem] font-semibold text-fg">{mod.title}</h5>
                                    <p className="text-[0.84rem] leading-[1.58] text-fg-secondary">{mod.desc}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Key Highlights */}
                          {project.highlights && (
                            <div>
                              <h4 className="mb-3 font-mono text-[0.73rem] font-semibold uppercase tracking-[0.08em] text-accent">
                                Key Highlights &amp; Outcomes
                              </h4>
                              <ul className="flex flex-col gap-2">
                                {project.highlights.map((h, i) => (
                                  <li
                                    key={i}
                                    className="relative pl-4 text-[0.92rem] leading-[1.6] text-fg-secondary"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="absolute left-0 top-[0.68em] h-[2px] w-[6px] rounded-sm bg-accent"
                                    />
                                    {h.prefix}
                                    {h.strong && <strong className="font-semibold text-fg">{h.strong}</strong>}
                                    {h.suffix}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Workflow Pipeline */}
                          {project.workflow && (
                            <div>
                              <h4 className="mb-3 font-mono text-[0.73rem] font-semibold uppercase tracking-[0.08em] text-accent">
                                {project.id === 'stegoscan' ? 'Processing Workflow' : 'Architecture Workflow'}
                              </h4>
                              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                                {project.workflow.map((step) => (
                                  <div
                                    key={step.num}
                                    className="rounded-xl border border-line bg-surface-subtle p-3.5"
                                  >
                                    <span className="font-mono text-[0.69rem] font-semibold text-accent">
                                      {step.num}
                                    </span>
                                    <p className="my-1 text-[0.86rem] font-semibold text-fg">{step.title}</p>
                                    <p className="text-[0.78rem] leading-snug text-fg-secondary">{step.desc}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Notes */}
                          {project.notes && project.notes.length > 0 && (
                            <div
                              className={`grid grid-cols-1 gap-3.5 ${
                                project.notes.length > 1 ? 'md:grid-cols-2' : ''
                              }`}
                            >
                              {project.notes.map((n) => (
                                <div
                                  key={n.label}
                                  className="rounded-xl border border-line bg-surface-subtle px-4 py-3.5 text-[0.86rem] leading-[1.62] text-fg-secondary"
                                >
                                  <strong className="font-semibold text-fg">{n.label}: </strong>
                                  {n.body}
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Publication Meta */}
                          {project.meta && project.meta.length > 0 && (
                            <div>
                              <h4 className="mb-3 font-mono text-[0.73rem] font-semibold uppercase tracking-[0.08em] text-accent">
                                {project.metaTitle || 'Details'}
                              </h4>
                              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                {project.meta.map((kv) => (
                                  <div
                                    key={kv.key}
                                    className="rounded-xl border border-line bg-surface-subtle px-3.5 py-3"
                                  >
                                    <span className="mb-1 block font-mono text-[0.67rem] uppercase tracking-[0.06em] text-fg-muted">
                                      {kv.key}
                                    </span>
                                    <span className="block text-[0.84rem] font-medium leading-snug text-fg">
                                      {kv.value}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
