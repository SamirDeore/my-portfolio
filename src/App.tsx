import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';

import { CERTIFICATES, CertificateAsset, NAV_ITEMS, PROFILE } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CertificationsAndCves } from './components/CertificationsAndCves';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { CertificateModal } from './components/CertificateModal';
import { CommandPalette } from './components/CommandPalette';
import { usePrefersReducedMotion } from './lib/hooks';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load the Three.js / React Three Fiber background chunk
const LivingBackground = lazy(() => import('./components/LivingBackground'));

type Theme = 'dark' | 'light';

function getInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
  }
  return 'dark';
}

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const reduced = usePrefersReducedMotion();

  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [activeSection, setActiveSection] = useState('about');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeCert, setActiveCert] = useState<CertificateAsset | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Sync data-theme & colorScheme whenever theme changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  // Listen to OS preference changes only if user hasn't explicitly chosen a theme
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('theme')) {
          setTheme(e.matches ? 'light' : 'dark');
        }
      } catch {
        // ignore storage errors
      }
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    return undefined;
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('theme', next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  // Calm Lenis smooth scrolling synced with ScrollTrigger for timeline hairlines
  useEffect(() => {
    if (reduced) {
      const onScroll = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setScrollProgress(window.scrollY / max);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const lenis = new Lenis({
      duration: 0.92,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.15,
    });
    lenisRef.current = lenis;

    const onLenisScroll = ({ progress }: { progress: number }) => {
      setScrollProgress(progress);
      ScrollTrigger.update();
    };
    lenis.on('scroll', onLenisScroll);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  // Active section highlight in navbar
  useEffect(() => {
    const ids = NAV_ITEMS.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: 0.01 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenisRef.current && !reduced) {
        lenisRef.current.scrollTo(el, { offset: -64 });
      } else {
        const y = el.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top: Math.max(0, y), behavior: reduced ? 'auto' : 'smooth' });
      }
      setActiveSection(id);
    },
    [reduced]
  );

  const handleOpenCertificate = useCallback((id: CertificateAsset['id']) => {
    setActiveCert(CERTIFICATES[id]);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const t = document.createElement('textarea');
      t.value = PROFILE.email;
      t.setAttribute('readonly', '');
      t.style.position = 'fixed';
      t.style.left = '-9999px';
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      document.body.removeChild(t);
    }
    setToast('Email copied to clipboard');
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      {/* Signature sparse packet network (right side of hero, faint margins below) */}
      <Suspense fallback={null}>
        <LivingBackground theme={theme} />
      </Suspense>

      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
      />

      <main id="main" className="relative z-10">
        <Hero onNavigate={handleNavigate} />
        <CertificationsAndCves onOpenCertificate={handleOpenCertificate} />
        <ExperienceSection />
        <ProjectsSection onOpenCertificate={handleOpenCertificate} />
        <SkillsSection />
        <CredentialsSection onOpenCertificate={handleOpenCertificate} />
        <ContactSection onNavigate={handleNavigate} />
      </main>

      <CertificateModal certificate={activeCert} onClose={() => setActiveCert(null)} />

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
        onOpenCertificate={handleOpenCertificate}
        onCopyEmail={handleCopyEmail}
      />

      {/* Toast notification (solid surface, zero blur) */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.16 }}
            role="status"
            aria-live="polite"
            className="safe-bottom-toast fixed left-1/2 z-[140] inline-flex -translate-x-1/2 items-center gap-2 rounded-md border border-line-strong bg-surface-strong px-4 py-2 text-[0.8125rem] font-medium text-fg shadow-[var(--shadow-modal)]"
          >
            <Check className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
