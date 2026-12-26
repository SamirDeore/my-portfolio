import React, { useState } from 'react';
import { Check, Copy, Download, FileText, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactSectionProps {
  onNavigate: (id: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const el = document.createElement('textarea');
      el.value = PROFILE.email;
      el.setAttribute('readonly', '');
      el.style.position = 'fixed';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <section id="contact" className="relative py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
          <div className="glass-panel reveal-card grid grid-cols-1 items-center gap-8 rounded-2xl p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <span className="mb-3 inline-flex items-center gap-2 font-mono text-[0.74rem] font-medium uppercase tracking-[0.1em] text-accent">
                <span className="h-[1px] w-5 bg-accent" aria-hidden="true" />
                06 / Contact
              </span>
              <h2 className="split-heading mb-3 text-[clamp(1.65rem,2.8vw,2.15rem)] font-bold leading-[1.18] tracking-[-0.025em] text-fg">
                Get in Touch
              </h2>
              <p className="mb-3.5 text-[0.97rem] leading-[1.7] text-fg-secondary">
                As a Red Team Analyst, I’m always open to new opportunities, meaningful collaborations, technical discussions, and connecting with professionals across the cybersecurity landscape.
              </p>
              <p className="text-[0.97rem] leading-[1.7] text-fg-secondary">
                Whether you&apos;re a recruiter, security professional, researcher, or simply looking to network, feel free to reach out via email, LinkedIn, or phone.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {/* Email */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface-subtle p-3.5 transition-colors hover:border-accent-border">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[0.66rem] uppercase tracking-[0.06em] text-fg-muted">
                      Email
                    </span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-[0.89rem] font-medium text-fg transition-colors hover:text-accent"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[0.71rem] font-medium transition-colors ${
                    copied
                      ? 'border-accent bg-accent-soft text-accent'
                      : 'border-line bg-surface text-fg-secondary hover:border-accent-border hover:text-accent'
                  }`}
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-line bg-surface-subtle p-3.5 transition-colors hover:border-accent-border"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[0.66rem] uppercase tracking-[0.06em] text-fg-muted">
                    LinkedIn
                  </span>
                  <span className="block truncate text-[0.89rem] font-medium text-fg">
                    {PROFILE.linkedinLabel}
                  </span>
                </div>
              </a>

              {/* Phone */}
              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-3 rounded-xl border border-line bg-surface-subtle p-3.5 transition-colors hover:border-accent-border"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[0.66rem] uppercase tracking-[0.06em] text-fg-muted">
                    Phone
                  </span>
                  <span className="block truncate text-[0.89rem] font-medium text-fg">{PROFILE.phone}</span>
                </div>
              </a>

              {/* Resume */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface-subtle p-3.5 transition-colors hover:border-accent-border">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[0.66rem] uppercase tracking-[0.06em] text-fg-muted">
                      Resume
                    </span>
                    <a
                      href={PROFILE.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block truncate text-[0.89rem] font-medium text-fg transition-colors hover:text-accent"
                    >
                      Samiran_Resume.pdf
                    </a>
                  </div>
                </div>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeDownloadName}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[0.71rem] font-medium text-fg-secondary transition-colors hover:border-accent-border hover:text-accent"
                >
                  <Download className="h-3 w-3" />
                  <span>PDF</span>
                </a>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-xl border border-line bg-surface-subtle p-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[0.66rem] uppercase tracking-[0.06em] text-fg-muted">
                    Location
                  </span>
                  <span className="block truncate text-[0.89rem] font-medium text-fg">
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="safe-pb-footer relative z-10 border-t border-line pt-7 text-[0.83rem] text-fg-muted">
        <div className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-3 px-5 sm:px-6">
          <span>&copy; 2026 {PROFILE.name}</span>
          <div className="flex items-center gap-5">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="transition-colors hover:text-accent"
            >
              Back to top
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              Resume
            </a>
            <a href={`mailto:${PROFILE.email}`} className="transition-colors hover:text-accent">
              Email
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
