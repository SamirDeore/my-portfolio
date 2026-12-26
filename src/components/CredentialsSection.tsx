import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Award, ExternalLink } from 'lucide-react';
import { CertificateAsset, EDUCATION, PUBLICATIONS } from '../data/portfolio';
import { usePrefersReducedMotion } from '../lib/hooks';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CredentialsSectionProps {
  onOpenCertificate: (id: CertificateAsset['id']) => void;
}

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({ onOpenCertificate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced || !timelineWrapRef.current || !timelineLineRef.current) return;

      gsap.fromTo(
        timelineLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineWrapRef.current,
            start: 'top 82%',
            end: 'bottom 68%',
            scrub: 0.45,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  return (
    <section id="credentials" ref={sectionRef} className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="mb-11 max-w-[680px]">
          <span className="mb-3 inline-flex items-center gap-2 font-mono text-[0.74rem] font-medium uppercase tracking-[0.1em] text-accent">
            <span className="h-[1px] w-5 bg-accent" aria-hidden="true" />
            05 / Education &amp; Publications
          </span>
          <h2 className="split-heading mb-3 text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.028em] text-fg">
            Education &amp; Publications
          </h2>
          <p className="text-[0.99rem] leading-relaxed text-fg-secondary">
            Academic foundation in cybersecurity and computer engineering alongside peer-reviewed research certificates.
          </p>
        </div>

        {/* Education Timeline Card (newest first: B.Tech then Diploma, scroll-drawn line) */}
        <article className="glass-panel reveal-card mb-5 rounded-2xl p-6 sm:p-8">
          <h3 className="mb-6 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.08em] text-accent">
            Education
          </h3>
          <div ref={timelineWrapRef} className="relative pl-7 sm:pl-8">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[6px] top-2 w-[2px] rounded-full bg-line-strong"
            />
            <div
              ref={timelineLineRef}
              aria-hidden="true"
              className="absolute bottom-2 left-[6px] top-2 w-[2px] origin-top rounded-full bg-accent"
              style={reduced ? { transform: 'scaleY(1)' } : undefined}
            />
            <div className="flex flex-col gap-7">
              {EDUCATION.map((edu, idx) => (
                <div key={edu.degree} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-7 sm:-left-8 top-[6px] h-[14px] w-[14px] rounded-full border-2 ${
                      idx === 0
                        ? 'border-accent bg-accent shadow-[0_0_0_4px_var(--accent-soft)]'
                        : 'border-accent-border bg-bg'
                    }`}
                  />
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h4 className="mb-1 text-[1.16rem] font-bold leading-snug tracking-tight text-fg">
                        {edu.degree}
                      </h4>
                      <p className="text-[0.94rem] text-fg-secondary">{edu.institution}</p>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-1">
                      <span className="rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[0.75rem] font-medium text-accent whitespace-nowrap">
                        {edu.period}
                      </span>
                      {edu.location && (
                        <span className="text-[0.82rem] text-fg-muted">{edu.location}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Publication Certificates Strip */}
        <div className="glass-panel reveal-card rounded-2xl p-6 sm:p-7">
          <h3 className="mb-4 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.08em] text-accent">
            Publication Certificates
          </h3>
          <div className="flex flex-col gap-3.5">
            {PUBLICATIONS.map((pub) => (
              <div
                key={pub.title}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-surface-subtle p-4"
              >
                <div>
                  <p className="mb-0.5 text-[0.95rem] font-semibold text-fg">{pub.title}</p>
                  <p className="text-[0.83rem] text-fg-secondary">{pub.meta}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={pub.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface-strong px-3 py-1.5 text-[0.82rem] font-medium text-fg transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
                  >
                    <span>Paper Link</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenCertificate(pub.certificateId)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-[0.82rem] font-medium text-fg-secondary transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>View Certificate</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
