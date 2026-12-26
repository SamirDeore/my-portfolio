import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, FileText, Linkedin, Mail, Phone, Terminal } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolio';
import { getExperienceDuration, usePrefersReducedMotion } from '../lib/hooks';

interface HeroProps {
  onNavigate: (id: string) => void;
}

const PROMPT_CMD = 'whoami && cat role.txt';

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const reduced = usePrefersReducedMotion();
  const expDuration = useMemo(() => getExperienceDuration(2025, 2), []);
  const [typedCmd, setTypedCmd] = useState(reduced ? PROMPT_CMD : '');
  const [typedName, setTypedName] = useState(reduced ? PROFILE.name : '');
  const [typedRole, setTypedRole] = useState(reduced ? PROFILE.role : '');
  const [done, setDone] = useState(reduced);

  useEffect(() => {
    if (reduced || done) {
      setTypedCmd(PROMPT_CMD);
      setTypedName(PROFILE.name);
      setTypedRole(PROFILE.role);
      setDone(true);
      return;
    }

    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => window.setTimeout(r, ms));

    async function run() {
      // Short, snappy terminal reveal (~1.2s total), never blocks content below.
      for (let i = 1; i <= PROMPT_CMD.length; i++) {
        if (cancelled) return;
        setTypedCmd(PROMPT_CMD.slice(0, i));
        await sleep(16);
      }
      await sleep(70);
      for (let i = 1; i <= PROFILE.name.length; i++) {
        if (cancelled) return;
        setTypedName(PROFILE.name.slice(0, i));
        await sleep(18);
      }
      await sleep(50);
      for (let i = 1; i <= PROFILE.role.length; i++) {
        if (cancelled) return;
        setTypedRole(PROFILE.role.slice(0, i));
        await sleep(10);
      }
      if (!cancelled) setDone(true);
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [reduced, done]);

  const skipIntro = () => {
    setTypedCmd(PROMPT_CMD);
    setTypedName(PROFILE.name);
    setTypedRole(PROFILE.role);
    setDone(true);
  };

  return (
    <section id="about" className="relative pt-24 pb-16 sm:pt-24 sm:pb-20">
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="max-w-[820px]">
          {/* Location / status pill */}
          <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-[11px] sm:text-xs text-fg-secondary backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_0_3px_var(--accent-soft)]" aria-hidden="true" />
            <span>{PROFILE.location}</span>
            <span className="opacity-40">·</span>
            <span>Red Team Analyst &amp; Security Researcher</span>
          </div>

          {/* Short, skippable terminal-style intro; full accessible text stays immediately readable */}
          <div className="mb-5 glass-panel rounded-xl px-4 py-3 sm:px-5 sm:py-3.5 max-w-[660px]">
            <div className="flex items-center justify-between gap-3 border-b border-line pb-2 mb-2.5">
              <div className="flex items-center gap-2 font-mono text-[11px] text-fg-muted">
                <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>researcher@lab:~$ {typedCmd}</span>
                {!done && (
                  <span
                    className="inline-block h-3.5 w-[7px] bg-accent align-middle animate-pulse"
                    aria-hidden="true"
                  />
                )}
              </div>
              {!done && (
                <button
                  type="button"
                  onClick={skipIntro}
                  className="shrink-0 rounded border border-line bg-surface-subtle px-2 py-0.5 font-mono text-[10px] text-fg-secondary transition-colors hover:border-accent-border hover:text-accent"
                >
                  Skip
                </button>
              )}
            </div>
            <div className="font-mono text-[12px] sm:text-[13px] leading-relaxed">
              <div className="text-fg">
                <span className="text-accent select-none">&gt; </span>
                <span aria-hidden="true">{typedName || '\u00A0'}</span>
              </div>
              <div className="text-fg-secondary">
                <span className="text-accent select-none">&gt; </span>
                <span aria-hidden="true">{typedRole || '\u00A0'}</span>
              </div>
            </div>
          </div>

          {/* Real semantic H1 always immediately visible (never delayed by typing!) */}
          <h1 className="mb-3 text-[clamp(2.35rem,5.4vw,4rem)] font-bold leading-[1.06] tracking-[-0.036em] text-fg">
            {PROFILE.name}
          </h1>
          <p className="mb-6 text-[clamp(1.08rem,2vw,1.35rem)] font-medium tracking-[-0.015em] text-accent">
            {PROFILE.role}
          </p>

          <p className="mb-8 max-w-[68ch] text-[1.02rem] leading-[1.74] text-fg-secondary">
            I am a security researcher focused on application security, with{' '}
            <strong className="font-semibold text-fg">{expDuration.longLabel}</strong> of hands-on experience in web, API and network
            penetration testing. I enjoy finding how systems break, from authentication and access-control flaws to
            injection and business-logic issues, and explaining them clearly so teams can fix them. I have
            independently submitted{' '}
            <strong className="font-semibold text-fg">
              5 High-to-Critical vulnerability reports for CVE acknowledgement
            </strong>
            , currently under review. <strong className="font-semibold text-fg">eJPT-certified</strong>, a{' '}
            <strong className="font-semibold text-fg">Springer Nature</strong>-published researcher, and a{' '}
            <strong className="font-semibold text-fg">B.Tech graduate in Cyber Security</strong>.
          </p>

          <div className="mb-5 flex flex-wrap items-center gap-3">
            <motion.a
              whileHover={reduced ? undefined : { y: -1 }}
              whileTap={reduced ? undefined : { scale: 0.985 }}
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-[0.9rem] font-semibold text-accent-on transition-colors hover:bg-accent-hover"
            >
              <span>Explore Research &amp; Projects</span>
              <ArrowRight className="h-4 w-4" />
            </motion.a>

            <motion.a
              whileHover={reduced ? undefined : { y: -1 }}
              whileTap={reduced ? undefined : { scale: 0.985 }}
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-lg border border-line-strong bg-surface px-5 py-3 text-[0.9rem] font-medium text-fg backdrop-blur-md transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
            >
              Contact Me
            </motion.a>

            <motion.a
              whileHover={reduced ? undefined : { y: -1 }}
              whileTap={reduced ? undefined : { scale: 0.985 }}
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-5 py-3 text-[0.9rem] font-medium text-fg backdrop-blur-md transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
            >
              <FileText className="h-4 w-4 text-accent" />
              <span>Resume</span>
            </motion.a>

            <motion.a
              whileHover={reduced ? undefined : { y: -1 }}
              whileTap={reduced ? undefined : { scale: 0.985 }}
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeDownloadName}
              aria-label="Download Resume PDF"
              title="Download Resume PDF"
              className="inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-lg border border-line bg-surface-subtle text-fg-secondary transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent"
            >
              <Download className="h-4 w-4" />
            </motion.a>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[0.88rem] text-fg-secondary">
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-accent">
              <Mail className="h-4 w-4 opacity-80" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-accent"
            >
              <Linkedin className="h-4 w-4 opacity-80" />
              <span>{PROFILE.linkedinLabel}</span>
            </a>
            <a href={PROFILE.phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-accent">
              <Phone className="h-4 w-4 opacity-80" />
              <span>{PROFILE.phone}</span>
            </a>
          </div>
        </div>

        {/* Instant above-the-fold key metrics strip */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-[var(--shadow-card)] sm:grid-cols-2 lg:grid-cols-4">
          {HERO_METRICS.map((m) => {
            const displayValue = m.isDynamicExp ? expDuration.shortLabel : m.value;
            return (
              <div
                key={m.label}
                className="p-5 sm:p-6 transition-colors hover:bg-surface-subtle"
                style={{
                  background: 'var(--surface)',
                  backdropFilter: 'blur(14px)',
                  WebkitBackdropFilter: 'blur(14px)',
                }}
              >
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="font-mono text-[1.35rem] font-semibold leading-tight tracking-tight text-accent whitespace-nowrap">
                    {displayValue}
                  </span>
                  {m.badge && (
                    <span className="pill-pending rounded-full px-2.5 py-0.5 font-mono text-[0.67rem] font-semibold whitespace-nowrap">
                      {m.badge}
                    </span>
                  )}
                </div>
                <span className="block text-[0.81rem] leading-snug text-fg-secondary">{m.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
