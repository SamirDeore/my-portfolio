import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';

import { CERTIFICATES, CertificateAsset, NAV_ITEMS, PROFILE } from './data/portfolio';
import { CursorGlow } from './components/CursorGlow';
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

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Lazy-load the Three.js / React Three Fiber 3D background chunk
const LivingBackground = lazy(() => import('./components/LivingBackground'));

export function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const reduced = usePrefersReducedMotion();

  const [activeSection, setActiveSection] = useState('about');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeCert, setActiveCert] = useState<CertificateAsset | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Enforce dark mode cleanly
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  // Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    if (reduced) {
      const onScroll = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setScrollProgress(window.scrollY / max);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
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

  // GSAP SplitText heading reveals & gentle card scroll reveals
  useGSAP(
    () => {
      if (reduced) return;

      const splitInstances: SplitText[] = [];
      document.querySelectorAll<HTMLElement>('.split-heading').forEach((el) => {
        const split = new SplitText(el, { type: 'words', wordsClass: 'inline-block' });
        splitInstances.push(split);
        gsap.from(split.words, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.045,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      document.querySelectorAll<HTMLElement>('.reveal-card').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      return () => {
        splitInstances.forEach((s) => s.revert());
      };
    },
    { scope: appRef, dependencies: [reduced] }
  );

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
      { rootMargin: '-32% 0px -56% 0px', threshold: 0.01 }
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
    <div ref={appRef} className="relative min-h-screen overflow-x-clip">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      {/* Continuous living 3D network & drifting red-team fragments */}
      <Suspense fallback={null}>
        <LivingBackground />
      </Suspense>

      {/* Subtle page-wide orange/amber cursor shine */}
      <CursorGlow />

      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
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
        onNavigate={handleNavigate}
        onOpenCertificate={handleOpenCertificate}
        onCopyEmail={handleCopyEmail}
      />

      {/* Toast notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="safe-bottom-toast fixed left-1/2 z-[140] inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-accent-border px-4 py-2 font-mono text-xs font-medium text-accent shadow-lg"
            style={{
              backgroundColor: 'var(--surface-strong)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }}
          >
            <Check className="h-3.5 w-3.5" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
