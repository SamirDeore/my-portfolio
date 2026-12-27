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
    <section id="credentials" ref={sectionRef} className="relative py-16 lg:py-24">
      <div className="mx-auto w-full max-w-[1152px] px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Education Timeline (B.Tech -> Diploma) */}
          <div className="lg:col-span-6">
            <div className="mb-6 lg:min-h-[72px]">
              <h2 className="text-[clamp(1.5rem,2.2vw,1.875rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-fg">
                Education
              </h2>
              <p className="mt-2 text-[0.9375rem] leading-[1.6] text-fg-muted">
                Academic foundation in cybersecurity and computer engineering.
              </p>
            </div>

            <div className="border-t border-line pt-6">
              <div ref={timelineWrapRef} className="relative pl-6 sm:pl-8">
                <div aria-hidden="true" className="absolute bottom-2 left-[4px] top-2 w-px bg-line-strong" />
                <div
                  ref={timelineLineRef}
                  aria-hidden="true"
                  className="absolute bottom-2 left-[4px] top-2 w-px origin-top bg-accent"
                  style={reduced ? { transform: 'scaleY(1)' } : undefined}
                />

                <div className="flex flex-col gap-8">
                  {EDUCATION.map((edu, idx) => (
                    <div key={edu.degree} className="relative">
                      <span
                        aria-hidden="true"
                        className={`absolute -left-6 top-[7px] h-[9px] w-[9px] rounded-full border sm:-left-8 ${
                          idx === 0 ? 'border-accent bg-accent' : 'border-line-strong bg-bg'
                        }`}
                      />
                      <h3 className="text-[1rem] font-semibold leading-snug tracking-[-0.01em] text-fg">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-[0.9375rem] text-fg-secondary">{edu.institution}</p>
                      <p className="mt-1 font-mono text-[0.75rem] text-fg-muted">
                        {edu.period}
                        {edu.location ? `  ·  ${edu.location}` : ''}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Publication */}
          <div className="lg:col-span-6">
            <div className="mb-6 lg:min-h-[72px]">
              <h2 className="text-[clamp(1.5rem,2.2vw,1.875rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-fg">
                Publication
              </h2>
              <p className="mt-2 text-[0.9375rem] leading-[1.6] text-fg-muted">
                Peer-reviewed conference research.
              </p>
            </div>

            <div className="border-b border-t border-line py-6">
              {PUBLICATIONS.map((pub) => (
                <div key={pub.title}>
                  <h3 className="text-[1rem] font-semibold leading-snug tracking-[-0.01em] text-fg">
                    {pub.title}
                  </h3>
                  <p className="mt-2 max-w-[58ch] text-[0.9375rem] leading-[1.64] text-fg-secondary">
                    {pub.meta}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-6 text-[0.875rem] font-medium">
                    <a
                      href={pub.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-accent transition-colors hover:text-accent-hover"
                    >
                      <span>Read Paper</span>
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.65} />
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenCertificate(pub.certificateId)}
                      className="inline-flex items-center gap-1.5 text-fg-secondary transition-colors hover:text-fg"
                    >
                      <Award className="h-4 w-4" strokeWidth={1.65} />
                      <span>View Certificate</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
