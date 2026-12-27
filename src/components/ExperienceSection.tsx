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
    <section id="experience" ref={sectionRef} className="relative py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1060px] px-5 sm:px-8">
        <div className="mb-12 max-w-[640px]">
          <h2 className="split-heading mb-2.5 text-[clamp(1.65rem,2.6vw,2.1rem)] font-bold tracking-[-0.025em] text-fg">
            Experience
          </h2>
          <p className="text-[0.96rem] leading-relaxed text-fg-muted">
            Security research, offensive VAPT, firmware review, and SOC monitoring.
          </p>
        </div>

        {/* Organisation 1: COE CNDS Lab, VJTI (single org with scroll-drawn vertical timeline) */}
        <article className="border-t border-line pt-8 pb-12">
          <header className="mb-9 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h3 className="text-[1.28rem] font-bold tracking-[-0.018em] text-fg">{COE_LAB_ORG.name}</h3>
              <p className="mt-0.5 text-[0.92rem] text-fg-muted">{COE_LAB_ORG.focus}</p>
            </div>
            <div className="flex flex-wrap items-baseline gap-3 text-[0.86rem]">
              <span className="font-mono text-[0.8rem] text-accent">{COE_LAB_ORG.tenure}</span>
              <span className="text-fg-muted">{COE_LAB_ORG.location}</span>
            </div>
          </header>

          <div ref={timelineWrapRef} className="relative pl-7 sm:pl-9">
            <div aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-[1.5px] bg-line-strong" />
            <div
              ref={timelineLineRef}
              aria-hidden="true"
              className="absolute bottom-2 left-[5px] top-2 w-[1.5px] origin-top bg-accent"
              style={reduced ? { transform: 'scaleY(1)' } : undefined}
            />

            <div className="flex flex-col gap-9">
              {COE_LAB_ORG.roles.map((role, idx) => (
                <div key={`${role.title}-${role.date}`} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-7 sm:-left-9 top-[7px] h-[11px] w-[11px] rounded-full border-2 ${
                      idx === 0
                        ? 'border-accent bg-accent'
                        : 'border-accent-border bg-bg'
                    }`}
                  />
                  <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-[1.03rem] font-semibold tracking-tight text-fg">
                      {role.title}
                      {role.affiliation && (
                        <span className="ml-1.5 text-[0.89rem] font-normal text-fg-muted">
                          {role.affiliation}
                        </span>
                      )}
                    </h4>
                    <span className="font-mono text-[0.77rem] text-fg-muted whitespace-nowrap">
                      {role.date}
                    </span>
                  </div>
                  <ul className="flex max-w-[74ch] flex-col gap-2">
                    {role.bullets.map((b, bIdx) => (
                      <li
                        key={bIdx}
                        className="relative pl-4 text-[0.94rem] leading-[1.66] text-fg-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[0.74em] h-[1.5px] w-[7px] bg-accent/80"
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

        {/* Organisation 2: Titanium Technologies (distinct separate block) */}
        <article className="quiet-surface reveal-card rounded-xl p-6 sm:p-8">
          <header className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h3 className="text-[1.2rem] font-bold tracking-[-0.018em] text-fg">
                {TITANIUM_INTERNSHIP.org}
              </h3>
              <p className="mt-0.5 text-[0.92rem] text-fg-secondary">{TITANIUM_INTERNSHIP.role}</p>
            </div>
            <div className="flex flex-wrap items-baseline gap-3 text-[0.84rem]">
              <span className="font-mono text-[0.79rem] text-accent">{TITANIUM_INTERNSHIP.tenure}</span>
              <span className="text-fg-muted">{TITANIUM_INTERNSHIP.location}</span>
            </div>
          </header>

          <ul className="flex max-w-[74ch] flex-col gap-2">
            {TITANIUM_INTERNSHIP.bullets.map((text, idx) => (
              <li
                key={idx}
                className="relative pl-4 text-[0.94rem] leading-[1.66] text-fg-secondary"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[0.74em] h-[1.5px] w-[7px] bg-accent/80"
                />
                {text}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
};
