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
      <section id="contact" className="relative pt-16 pb-20 lg:pt-24 lg:pb-24">
        <div className="mx-auto w-full max-w-[1152px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-12 border-t border-line pt-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-[clamp(1.5rem,2.2vw,1.875rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-fg">
                Get in Touch
              </h2>
              <p className="mt-4 max-w-[58ch] text-[0.9375rem] leading-[1.7] text-fg-secondary">
                As a Red Team Analyst, I’m always open to new opportunities, meaningful collaborations, technical discussions, and connecting with professionals across the cybersecurity landscape.
              </p>
              <p className="mt-4 max-w-[58ch] text-[0.9375rem] leading-[1.7] text-fg-secondary">
                Whether you&apos;re a recruiter, security professional, researcher, or simply looking to network, feel free to reach out via email, LinkedIn, or phone.
              </p>
            </div>

            <div className="flex flex-col divide-y divide-line border-b border-t border-line lg:col-span-6">
              <div className="flex min-h-[52px] items-center justify-between gap-4 py-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-w-0 items-center gap-3 text-[0.9375rem] font-medium text-fg transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0 text-fg-muted" strokeWidth={1.65} aria-hidden="true" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex shrink-0 items-center gap-1.5 text-[0.8125rem] font-medium text-fg-muted transition-colors hover:text-fg"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
                  ) : (
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.65} />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center gap-3 py-2 text-[0.9375rem] font-medium text-fg transition-colors hover:text-accent"
              >
                <Linkedin className="h-4 w-4 shrink-0 text-fg-muted" strokeWidth={1.65} aria-hidden="true" />
                <span>{PROFILE.linkedinLabel}</span>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="inline-flex min-h-[52px] items-center gap-3 py-2 text-[0.9375rem] font-medium text-fg transition-colors hover:text-accent"
              >
                <Phone className="h-4 w-4 shrink-0 text-fg-muted" strokeWidth={1.65} aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>

              <div className="flex min-h-[52px] items-center justify-between gap-4 py-2">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-0 items-center gap-3 text-[0.9375rem] font-medium text-fg transition-colors hover:text-accent"
                >
                  <FileText className="h-4 w-4 shrink-0 text-fg-muted" strokeWidth={1.65} aria-hidden="true" />
                  <span className="truncate">Samiran_Resume.pdf</span>
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeDownloadName}
                  className="inline-flex shrink-0 items-center gap-1.5 text-[0.8125rem] font-medium text-fg-muted transition-colors hover:text-fg"
                >
                  <Download className="h-3.5 w-3.5" strokeWidth={1.65} />
                  <span>Download</span>
                </a>
              </div>

              <div className="inline-flex min-h-[52px] items-center gap-3 py-2 text-[0.9375rem] text-fg-secondary">
                <MapPin className="h-4 w-4 shrink-0 text-fg-muted" strokeWidth={1.65} aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="safe-pb-footer relative z-10 border-t border-line pt-8 text-[0.8125rem] text-fg-muted">
        <div className="mx-auto flex w-full max-w-[1152px] flex-wrap items-center justify-between gap-4 px-6 sm:px-8">
          <span>&copy; 2026 {PROFILE.name}</span>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="transition-colors hover:text-fg"
            >
              Back to top
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-fg"
            >
              Resume
            </a>
            <a href={`mailto:${PROFILE.email}`} className="transition-colors hover:text-fg">
              Email
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-fg"
            >
              {PROFILE.linkedinLabel}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
