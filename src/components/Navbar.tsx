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
      className="fixed top-0 left-0 right-0 z-50 h-[66px] border-b border-line"
      style={{
        backgroundColor: 'var(--nav-bg)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
      }}
    >
      {/* Subtle scroll progress hairline */}
      <div
        aria-hidden="true"
        className="absolute bottom-[-1px] left-0 h-[1.5px] w-full origin-left bg-accent pointer-events-none"
        style={{
          transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})`,
        }}
      />

      <div className="mx-auto flex h-full w-full max-w-[1060px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#about"
          onClick={(e) => handleLinkClick(e, 'about')}
          className="group inline-flex items-center gap-3 whitespace-nowrap text-[0.95rem] font-semibold tracking-tight text-fg"
          aria-label={`${PROFILE.name} Home`}
        >
          <span className="h-9 w-9 overflow-hidden rounded-lg border border-line-strong bg-black transition-transform duration-200 group-hover:-translate-y-[1px]">
            <img
              src="/assets/logos/sd-avatar.gif"
              alt="Samiran Deore"
              className="h-full w-full object-cover object-center"
            />
          </span>
          <span>{PROFILE.shortName}</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative py-1 text-[0.84rem] font-medium transition-colors duration-150 ${
                  active ? 'text-fg' : 'text-fg-muted hover:text-fg-secondary'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-[-2px] left-0 right-0 h-[1.5px] bg-accent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-fg"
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
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="border-b border-line px-5 pb-5 pt-2 md:hidden"
            style={{
              backgroundColor: 'var(--surface-strong)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
            }}
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`border-b border-line py-3 text-[0.94rem] font-medium last:border-b-0 transition-colors ${
                      active ? 'text-accent' : 'text-fg-secondary hover:text-fg'
                    }`}
                  >
                    {item.label}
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
