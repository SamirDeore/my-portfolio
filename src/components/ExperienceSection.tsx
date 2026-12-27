import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { COE_LAB_ORG, TITANIUM_INTERNSHIP } from '../data/portfolio';
import { usePrefersReducedMotion } from '../lib/hooks';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function renderBulletText(text: string, strong?: string[]) {
  if (!strong || strong.length === 0) return text;
  let parts: Array<string | React.ReactNode> = [text];
  strong.forEach((phrase, idx) => {
    const next: Array<string | React.ReactNode> = [];
    parts.forEach((part, pIdx) => {
      if (typeof part !== 'string') {
        next.push(part);
        return;
      }
      const split = part.split(phrase);
      split.forEach((seg, sIdx) => {
        if (seg) next.push(seg);
        if (sIdx < split.length - 1) {
          next.push(
            <strong key={`${idx}-${pIdx}-${sIdx}`} className="font-semibold text-fg">
              {phrase}
            </strong>
          );
        }
      });
    });
    parts = next;
  });
  return parts;
}

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced || !timelineLineRef.current || !timelineWrapRef.current) return;

      gsap.fromTo(
        timelineLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineWrapRef.current,
            start: 'top 80%',
            end: 'bottom 70%',
            scrub: 0.45,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  return (
    <section id="experience" ref={sectionRef} className="relative py-16 lg:py-24">
      <div className="mx-auto w-full max-w-[1152px] px-6 sm:px-8">
        <div className="mb-10 max-w-[64ch]">
          <h2 className="text-[clamp(1.5rem,2.2vw,1.875rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-fg">
            Experience
          </h2>
          <p className="mt-2 text-[0.9375rem] leading-[1.6] text-fg-muted">
            Security research, offensive VAPT, firmware review, and SOC monitoring.
          </p>
        </div>

        {/* Organisation 1: COE CNDS Lab, VJTI (editorial 4/8 split + clean timeline) */}
        <article className="grid grid-cols-1 gap-8 border-t border-line pt-8 pb-12 lg:grid-cols-12">
          <header className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <h3 className="text-[1.1875rem] font-semibold tracking-[-0.015em] text-fg">
              {COE_LAB_ORG.name}
            </h3>
            <p className="mt-1 text-[0.875rem] text-fg-muted">{COE_LAB_ORG.focus}</p>
            <p className="mt-3 font-mono text-[0.75rem] text-fg-secondary">{COE_LAB_ORG.tenure}</p>
            <p className="mt-0.5 text-[0.8125rem] text-fg-muted">{COE_LAB_ORG.location}</p>
          </header>

          <div ref={timelineWrapRef} className="relative pl-6 sm:pl-8 lg:col-span-8">
            <div aria-hidden="true" className="absolute bottom-2 left-[4px] top-2 w-px bg-line-strong" />
            <div
              ref={timelineLineRef}
              aria-hidden="true"
              className="absolute bottom-2 left-[4px] top-2 w-px origin-top bg-accent"
              style={reduced ? { transform: 'scaleY(1)' } : undefined}
            />

            <div className="flex flex-col gap-10">
              {COE_LAB_ORG.roles.map((role, idx) => (
                <div key={`${role.title}-${role.date}`} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-6 top-[7px] h-[9px] w-[9px] rounded-full border sm:-left-8 ${
                      idx === 0
                        ? 'border-accent bg-accent'
                        : 'border-line-strong bg-bg'
                    }`}
                  />
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h4 className="text-[1rem] font-semibold tracking-[-0.01em] text-fg">
                      {role.title}
                      {role.affiliation && (
                        <span className="ml-1.5 text-[0.875rem] font-normal text-fg-muted">
                          {role.affiliation}
                        </span>
                      )}
                    </h4>
                    <span className="whitespace-nowrap font-mono text-[0.75rem] text-fg-muted">
                      {role.date}
                    </span>
                  </div>
                  <ul className="mt-3 flex max-w-[65ch] flex-col gap-2">
                    {role.bullets.map((b, bIdx) => (
                      <li
                        key={bIdx}
                        className="relative pl-4 text-[0.9375rem] leading-[1.66] text-fg-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[0.76em] h-px w-[6px] bg-line-strong"
                        />
                        {renderBulletText(b.text, b.strong)}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Organisation 2: Titanium Technologies (distinct separate flat card) */}
        <article className="grid grid-cols-1 gap-6 rounded-lg border border-line bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:gap-8">
          <header className="lg:col-span-4">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.06em] text-fg-muted">
              {TITANIUM_INTERNSHIP.badge}
            </p>
            <h3 className="mt-1 text-[1.125rem] font-semibold tracking-[-0.015em] text-fg">
              {TITANIUM_INTERNSHIP.org}
            </h3>
            <p className="mt-2 font-mono text-[0.75rem] text-fg-secondary">
              {TITANIUM_INTERNSHIP.tenure}
            </p>
            <p className="mt-0.5 text-[0.8125rem] text-fg-muted">{TITANIUM_INTERNSHIP.location}</p>
          </header>

          <div className="lg:col-span-8">
            <h4 className="text-[1rem] font-semibold tracking-[-0.01em] text-fg">
              {TITANIUM_INTERNSHIP.role}
            </h4>
            <ul className="mt-3 flex max-w-[65ch] flex-col gap-2">
              {TITANIUM_INTERNSHIP.bullets.map((text, idx) => (
                <li
                  key={idx}
                  className="relative pl-4 text-[0.9375rem] leading-[1.66] text-fg-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[0.76em] h-px w-[6px] bg-line-strong"
                  />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
};
