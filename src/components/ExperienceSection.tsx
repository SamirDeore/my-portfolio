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
            start: 'top 76%',
            end: 'bottom 70%',
            scrub: 0.45,
          },
        }
      );

      gsap.from('.timeline-role-entry', {
        opacity: 0,
        y: 22,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: timelineWrapRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  return (
    <section id="experience" ref={sectionRef} className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="mb-11 max-w-[680px]">
          <span className="mb-3 inline-flex items-center gap-2 font-mono text-[0.74rem] font-medium uppercase tracking-[0.1em] text-accent">
            <span className="h-[1px] w-5 bg-accent" aria-hidden="true" />
            02 / Experience
          </span>
          <h2 className="split-heading mb-3 text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.028em] text-fg">
            Work Experience
          </h2>
          <p className="text-[0.99rem] leading-relaxed text-fg-secondary">
            Security research, offensive VAPT, firmware review, and SOC monitoring across academic research and enterprise environments.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {/* Organisation 1: COE CNDS Lab, VJTI (single card with scroll-drawn timeline) */}
          <article className="glass-panel rounded-2xl p-6 sm:p-9">
            <header className="mb-7 flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
              <div>
                <h3 className="mb-1 text-[1.35rem] font-bold tracking-[-0.02em] text-fg">{COE_LAB_ORG.name}</h3>
                <p className="text-[0.92rem] text-fg-secondary">{COE_LAB_ORG.focus}</p>
              </div>
              <div className="flex flex-col items-start sm:items-end gap-1">
                <span className="rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[0.76rem] font-medium text-accent whitespace-nowrap">
                  {COE_LAB_ORG.tenure}
                </span>
                <span className="text-[0.83rem] text-fg-muted">{COE_LAB_ORG.location}</span>
              </div>
            </header>

            <div ref={timelineWrapRef} className="relative pl-7 sm:pl-8">
              {/* Background static track */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-[6px] top-2 w-[2px] rounded-full bg-line-strong"
              />
              {/* Scroll-drawn active progress line */}
              <div
                ref={timelineLineRef}
                aria-hidden="true"
                className="absolute bottom-2 left-[6px] top-2 w-[2px] origin-top rounded-full bg-accent"
                style={reduced ? { transform: 'scaleY(1)' } : undefined}
              />

              <div className="flex flex-col gap-8">
                {COE_LAB_ORG.roles.map((role, idx) => (
                  <div key={`${role.title}-${role.date}`} className="timeline-role-entry relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-7 sm:-left-8 top-[6px] h-[14px] w-[14px] rounded-full border-2 ${
                        idx === 0
                          ? 'border-accent bg-accent shadow-[0_0_0_4px_var(--accent-soft)]'
                          : 'border-accent-border bg-bg'
                      }`}
                    />
                    <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="text-[1.04rem] font-semibold tracking-tight text-fg">
                        {role.title}
                        {role.affiliation && (
                          <span className="ml-1.5 text-[0.9rem] font-normal text-fg-secondary">
                            {role.affiliation}
                          </span>
                        )}
                      </h4>
                      <span className="font-mono text-[0.76rem] text-fg-muted whitespace-nowrap">
                        {role.date}
                      </span>
                    </div>
                    <ul className="flex flex-col gap-2">
                      {role.bullets.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          className="relative pl-4 text-[0.93rem] leading-[1.62] text-fg-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-[0.7em] h-[2px] w-[6px] rounded-sm bg-accent"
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

          {/* Organisation 2: Titanium Technologies (distinct standalone card) */}
          <article className="glass-panel reveal-card rounded-2xl p-6 sm:p-8">
            <header className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <span className="mb-2 inline-flex items-center rounded-full border border-line bg-surface-subtle px-2.5 py-0.5 font-mono text-[0.7rem] font-medium text-fg-secondary">
                  {TITANIUM_INTERNSHIP.badge}
                </span>
                <h3 className="mb-1 text-[1.28rem] font-bold tracking-[-0.02em] text-fg">
                  {TITANIUM_INTERNSHIP.org}
                </h3>
                <p className="text-[0.92rem] text-fg-secondary">{TITANIUM_INTERNSHIP.role}</p>
              </div>
              <div className="flex flex-col items-start sm:items-end gap-1">
                <span className="rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[0.76rem] font-medium text-accent whitespace-nowrap">
                  {TITANIUM_INTERNSHIP.tenure}
                </span>
                <span className="text-[0.83rem] text-fg-muted">{TITANIUM_INTERNSHIP.location}</span>
              </div>
            </header>

            <ul className="flex flex-col gap-2">
              {TITANIUM_INTERNSHIP.bullets.map((text, idx) => (
                <li
                  key={idx}
                  className="relative pl-4 text-[0.93rem] leading-[1.62] text-fg-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[0.7em] h-[2px] w-[6px] rounded-sm bg-accent"
                  />
                  {text}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
};
