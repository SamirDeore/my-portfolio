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
      <section id="contact" className="relative pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="mx-auto w-full max-w-[1060px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 border-t border-line pt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div className="reveal-card">
              <h2 className="split-heading mb-4 text-[clamp(1.65rem,2.6vw,2.1rem)] font-bold tracking-[-0.025em] text-fg">
                Get in Touch
              </h2>
              <p className="mb-3.5 max-w-[54ch] text-[0.98rem] leading-[1.72] text-fg-secondary">
                As a Red Team Analyst, I’m always open to new opportunities, meaningful collaborations, technical discussions, and connecting with professionals across the cybersecurity landscape.
              </p>
              <p className="max-w-[54ch] text-[0.98rem] leading-[1.72] text-fg-secondary">
                Whether you&apos;re a recruiter, security professional, researcher, or simply looking to network, feel free to reach out via email, LinkedIn, or phone.
              </p>
            </div>

            <div className="reveal-card flex flex-col divide-y divide-line border-t border-b border-line">
              <div className="flex items-center justify-between gap-3 py-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-w-0 items-center gap-3 text-[0.93rem] font-medium text-fg transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex shrink-0 items-center gap-1.5 text-[0.78rem] font-medium text-fg-muted transition-colors hover:text-accent"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 py-3.5 text-[0.93rem] font-medium text-fg transition-colors hover:text-accent"
              >
                <Linkedin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{PROFILE.linkedinLabel}</span>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-3 py-3.5 text-[0.93rem] font-medium text-fg transition-colors hover:text-accent"
              >
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>

              <div className="flex items-center justify-between gap-3 py-3.5">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-0 items-center gap-3 text-[0.93rem] font-medium text-fg transition-colors hover:text-accent"
                >
                  <FileText className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span className="truncate">Samiran_Resume.pdf</span>
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeDownloadName}
                  className="inline-flex shrink-0 items-center gap-1.5 text-[0.78rem] font-medium text-fg-muted transition-colors hover:text-accent"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>
              </div>

              <div className="inline-flex items-center gap-3 py-3.5 text-[0.93rem] text-fg-secondary">
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="safe-pb-footer relative z-10 border-t border-line pt-7 text-[0.83rem] text-fg-muted">
        <div className="mx-auto flex w-full max-w-[1060px] flex-wrap items-center justify-between gap-3 px-5 sm:px-8">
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
              {PROFILE.linkedinLabel}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
