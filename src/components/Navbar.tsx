import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
  onNavigate: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  scrollProgress,
  onNavigate,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-[68px] border-b border-line"
      style={{
        backgroundColor: 'var(--nav-bg)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      {/* Top scroll progress line */}
      <div
        aria-hidden="true"
        className="absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-accent pointer-events-none"
        style={{
          transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})`,
        }}
      />

      <div className="mx-auto flex h-full w-full max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-6">
        <a
          href="#about"
          onClick={(e) => handleLinkClick(e, 'about')}
          className="group inline-flex items-center gap-3 whitespace-nowrap text-[0.95rem] font-semibold tracking-tight text-fg"
          aria-label={`${PROFILE.name} Home`}
        >
          <span className="h-9 w-9 overflow-hidden rounded-lg border border-accent-border bg-black transition-transform duration-200 group-hover:-translate-y-[1px]">
            <img
              src="/assets/logos/sd-avatar.png"
              alt="Samiran Deore"
              className="h-full w-full object-cover object-center"
            />
          </span>
          <span>{PROFILE.shortName}</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative rounded-md px-3 py-1.5 text-[0.84rem] font-medium transition-colors duration-150 ${
                  active ? 'text-accent' : 'text-fg-secondary hover:text-fg'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-md border border-accent-border/70 bg-accent-soft"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-fg"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-b border-line px-5 pb-5 pt-3 lg:hidden"
            style={{
              backgroundColor: 'var(--surface-strong)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
            }}
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-[0.94rem] font-medium transition-colors ${
                      active ? 'bg-accent-soft text-accent' : 'text-fg-secondary hover:bg-surface-subtle hover:text-fg'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] opacity-60">{item.index}</span>
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
