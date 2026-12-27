import React, { useMemo } from 'react';
import { ArrowRight, Download, FileText, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolio';
import { getExperienceDuration } from '../lib/hooks';

interface HeroProps {
  onNavigate: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const expDuration = useMemo(() => getExperienceDuration(2025, 2), []);

  return (
    <section
      id="about"
      className="relative flex min-h-[min(100svh,880px)] items-center pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      <div className="mx-auto w-full max-w-[1152px] px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left 7 columns: primary introduction */}
          <div data-hero-intro="true" className="flex flex-col lg:col-span-7">
            <h1 className="text-[clamp(2.25rem,4vw,3.375rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-fg">
              {PROFILE.name}
            </h1>
            <p className="mt-2 text-[1.125rem] font-medium tracking-[-0.01em] text-accent sm:text-[1.25rem]">
              {PROFILE.role}
            </p>

            <p className="mt-6 max-w-[62ch] text-[0.98rem] leading-[1.7] text-fg-secondary">
              Security researcher focused on application security, with{' '}
              <strong className="font-semibold text-fg">{expDuration.longLabel}</strong> of hands-on experience in web,
              API, and network penetration testing. I enjoy finding how systems break, from authentication and
              access-control flaws to injection and business-logic issues, and explaining them clearly so teams can fix
              them. I have independently submitted{' '}
              <strong className="font-semibold text-fg">
                5 High-to-Critical vulnerability reports for CVE acknowledgement
              </strong>
              , currently under review. <strong className="font-semibold text-fg">eJPT-certified</strong>, a Springer
              Nature-published researcher, and a B.Tech graduate in Cyber Security.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects');
                }}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-accent px-5 text-[0.875rem] font-semibold text-accent-on transition-colors duration-150 hover:bg-accent-hover sm:w-auto"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </a>

              <div className="flex w-full items-center gap-2 sm:w-auto">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md border border-line-strong bg-surface px-4 text-[0.875rem] font-medium text-fg transition-colors duration-150 hover:border-fg-muted sm:flex-initial"
                >
                  <FileText className="h-4 w-4 text-fg-secondary" strokeWidth={1.65} />
                  <span>Resume</span>
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeDownloadName}
                  aria-label="Download Resume PDF"
                  title="Download Resume PDF"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line-strong bg-surface text-fg-secondary transition-colors duration-150 hover:border-fg-muted hover:text-fg"
                >
                  <Download className="h-4 w-4" strokeWidth={1.65} />
                </a>
              </div>
            </div>

            {/* Even two-column contact details grid */}
            <div
              data-hero-contact="true"
              className="mt-8 grid grid-cols-1 gap-x-8 gap-y-2.5 text-[0.9rem] text-fg-secondary sm:grid-cols-2 lg:mt-auto lg:pt-8"
            >
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-fg"
              >
                <Mail className="h-4 w-4 shrink-0 text-fg-muted" strokeWidth={1.65} />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-fg"
              >
                <Linkedin className="h-4 w-4 shrink-0 text-fg-muted" strokeWidth={1.65} />
                <span>{PROFILE.linkedinLabel}</span>
              </a>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-fg"
              >
                <Phone className="h-4 w-4 shrink-0 text-fg-muted" strokeWidth={1.65} />
                <span>{PROFILE.phone}</span>
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-fg-muted" strokeWidth={1.65} />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </div>

          {/* Right 4 columns (leaving column 8 as open breathing gutter):
              4 key stats distributed evenly top-to-bottom so the top aligns
              with the name, the bottom aligns with contact details, and there
              is no floating divider or hollow middle gap. */}
          <div className="flex flex-col lg:col-span-4 lg:col-start-9 lg:pt-[6px]">
            <dl
              data-hero-stats="true"
              className="grid h-full grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-1 lg:content-between lg:gap-y-0"
            >
              {HERO_METRICS.map((m) => {
                const displayValue = m.isDynamicExp ? expDuration.shortLabel : m.value;
                return (
                  <div key={m.label} className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <dd className="text-[1.25rem] font-semibold leading-[1.22] tracking-[-0.02em] text-fg tabular-nums sm:text-[1.35rem]">
                        {displayValue}
                      </dd>
                      {m.badge && (
                        <span className="status-label status-preparing">
                          <span className="status-dot" aria-hidden="true" />
                          {m.badge}
                        </span>
                      )}
                    </div>
                    <dt className="text-[0.875rem] leading-[1.48] text-fg-muted">{m.label}</dt>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
