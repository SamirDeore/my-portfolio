import React, { useMemo } from 'react';
import { ArrowRight, Download, FileText, Linkedin, Mail, Phone } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolio';
import { getExperienceDuration } from '../lib/hooks';

interface HeroProps {
  onNavigate: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const expDuration = useMemo(() => getExperienceDuration(2025, 2), []);

  return (
    <section id="about" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="mx-auto w-full max-w-[1060px] px-5 sm:px-8">
        <div className="max-w-[720px]">
          <h1 className="mb-3 text-[clamp(2.4rem,5.2vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.032em] text-fg">
            {PROFILE.name}
          </h1>
          <p className="mb-7 text-[clamp(1.08rem,1.9vw,1.32rem)] font-medium tracking-[-0.012em] text-accent">
            {PROFILE.role}
          </p>

          <p className="mb-9 max-w-[64ch] text-[1.03rem] leading-[1.72] text-fg-secondary">
            Security researcher focused on application security, with{' '}
            <strong className="font-semibold text-fg">{expDuration.longLabel}</strong> of hands-on experience in web,
            API, and network penetration testing. I enjoy finding how systems break, from authentication and
            access-control flaws to injection and business-logic issues, and explaining them clearly so teams can fix
            them. I have independently submitted{' '}
            <strong className="font-semibold text-fg">
              5 High-to-Critical vulnerability reports for CVE acknowledgement
            </strong>
            , currently under review. <strong className="font-semibold text-fg">eJPT-certified</strong>, a{' '}
            <strong className="font-semibold text-fg">Springer Nature</strong>-published researcher, and a{' '}
            <strong className="font-semibold text-fg">B.Tech graduate in Cyber Security</strong>.
          </p>

          <div className="mb-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-[0.9rem] font-semibold text-accent-on transition-colors hover:bg-accent-hover"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <div className="flex w-full items-center gap-2.5 sm:w-auto">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-md border border-line-strong px-5 py-2.5 text-[0.9rem] font-medium text-fg transition-colors hover:border-accent hover:text-accent"
              >
                <FileText className="h-4 w-4 text-accent" />
                <span>Resume</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeDownloadName}
                aria-label="Download Resume PDF"
                title="Download Resume PDF"
                className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-md border border-line text-fg-secondary transition-colors hover:border-accent-border hover:text-accent"
              >
                <Download className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[0.87rem] text-fg-muted">
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-fg">
              <Mail className="h-3.5 w-3.5" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-fg"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>{PROFILE.linkedinLabel}</span>
            </a>
            <a href={PROFILE.phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-fg">
              <Phone className="h-3.5 w-3.5" />
              <span>{PROFILE.phone}</span>
            </a>
            <span>{PROFILE.location}</span>
          </div>
        </div>

        {/* Open hairline summary row (zero nested box clutter) */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {HERO_METRICS.map((m) => {
            const displayValue = m.isDynamicExp ? expDuration.shortLabel : m.value;
            return (
              <div key={m.label} className="flex flex-col gap-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[1.28rem] font-semibold tracking-tight text-fg whitespace-nowrap">
                    {displayValue}
                  </span>
                  {m.badge && (
                    <span className="pill-pending rounded-full px-2 py-0.5 text-[0.68rem] font-medium whitespace-nowrap">
                      {m.badge}
                    </span>
                  )}
                </div>
                <span className="text-[0.83rem] leading-snug text-fg-muted">{m.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
