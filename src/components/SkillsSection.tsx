import React from 'react';
import { SKILL_GROUPS } from '../data/portfolio';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="relative py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1060px] px-5 sm:px-8">
        <div className="mb-12 max-w-[640px]">
          <h2 className="split-heading mb-2.5 text-[clamp(1.65rem,2.6vw,2.1rem)] font-bold tracking-[-0.025em] text-fg">
            Technical Skills
          </h2>
          <p className="text-[0.96rem] leading-relaxed text-fg-muted">
            Core offensive, defensive, protocol-level, and engineering capabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-y-0 divide-y divide-line border-t border-b border-line">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="reveal-card grid grid-cols-1 gap-3 py-6 md:grid-cols-[240px_1fr] md:gap-10"
            >
              <h3 className="text-[0.94rem] font-semibold text-fg">{group.category}</h3>
              <p className="text-[0.92rem] leading-[1.75] text-fg-secondary">
                {group.items.join('  ·  ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
