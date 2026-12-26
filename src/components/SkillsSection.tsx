import React from 'react';
import { SKILL_GROUPS } from '../data/portfolio';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="mb-11 max-w-[680px]">
          <span className="mb-3 inline-flex items-center gap-2 font-mono text-[0.74rem] font-medium uppercase tracking-[0.1em] text-accent">
            <span className="h-[1px] w-5 bg-accent" aria-hidden="true" />
            04 / Technical Skills
          </span>
          <h2 className="split-heading mb-3 text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.028em] text-fg">
            Capabilities &amp; Tooling
          </h2>
          <p className="text-[0.99rem] leading-relaxed text-fg-secondary">
            Core offensive, defensive, protocol-level, and engineering skills applied across penetration testing and vulnerability research.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="glass-panel reveal-card rounded-2xl p-6 transition-colors hover:border-line-strong"
            >
              <h3 className="mb-4 flex items-center gap-2.5 text-[0.98rem] font-semibold text-fg">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line bg-surface-subtle px-2.5 py-1 text-[0.79rem] text-fg-secondary transition-colors hover:border-accent-border hover:text-accent"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
