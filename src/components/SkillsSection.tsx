import React from 'react';
import { SKILL_GROUPS } from '../data/portfolio';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="relative py-16 lg:py-24">
      <div className="mx-auto w-full max-w-[1152px] px-6 sm:px-8">
        <div className="mb-10 max-w-[64ch]">
          <h2 className="text-[clamp(1.5rem,2.2vw,1.875rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-fg">
            Technical Skills
          </h2>
          <p className="mt-2 text-[0.9375rem] leading-[1.6] text-fg-muted">
            Core offensive, defensive, protocol-level, and engineering capabilities.
          </p>
        </div>

        {/* Compact grouped list on the 12-column grid */}
        <div className="divide-y divide-line border-b border-t border-line">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:gap-8"
            >
              <h3 className="text-[0.9375rem] font-semibold text-fg md:col-span-4 lg:col-span-3">
                {group.category}
              </h3>
              <p className="max-w-[70ch] text-[0.9375rem] leading-[1.7] text-fg-secondary md:col-span-8 lg:col-span-9">
                {group.items.join('  ·  ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
