import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  scrollProgress,
  theme,
  onToggleTheme,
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
    <header className="fixed left-0 right-0 top-0 z-50 h-16 border-b border-line bg-bg">
      {/* Subtle 1px scroll progress rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-1px] left-0 h-[1.5px] w-full origin-left bg-accent"
        style={{
          transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})`,
        }}
      />

      <div className="mx-auto flex h-full w-full max-w-[1152px] items-center justify-between gap-4 px-6 sm:px-8">
        {/* Clean "SD" monogram (replaces hooded-hacker GIF) */}
        <a
          href="#about"
          onClick={(e) => handleLinkClick(e, 'about')}
          className="inline-flex items-center gap-3 whitespace-nowrap text-[0.9375rem] font-semibold tracking-[-0.015em] text-fg transition-colors hover:text-accent"
          aria-label={`${PROFILE.name} Home`}
        >
          <span
            className="relative grid h-8 w-8 place-items-center rounded-md border border-line-strong bg-surface text-[0.75rem] font-semibold tracking-[-0.03em] text-fg"
            aria-hidden="true"
          >
            {PROFILE.monogram}
            <span className="absolute bottom-[4px] left-[7px] right-[7px] h-[1.5px] bg-accent" />
          </span>
          <span>{PROFILE.shortName}</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          <nav className="flex items-center gap-6" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`relative py-2 text-[0.875rem] font-medium transition-colors duration-150 ${
                    active ? 'text-accent' : 'text-fg-muted hover:text-fg'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute bottom-[-13px] left-0 right-0 h-[1.5px] bg-accent"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            data-theme-toggle="true"
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line text-fg-secondary transition-colors duration-150 hover:border-line-strong hover:text-fg"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" strokeWidth={1.65} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.65} />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            data-theme-toggle="true"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-fg-secondary transition-colors hover:border-line-strong hover:text-fg"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" strokeWidth={1.65} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.65} />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-fg transition-colors hover:border-line-strong"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.65} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.65} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer (solid flat surface, zero glassmorphism) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="border-b border-line bg-surface px-6 pb-4 pt-2 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col divide-y divide-line">
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`py-3 text-[0.9375rem] font-medium transition-colors ${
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
