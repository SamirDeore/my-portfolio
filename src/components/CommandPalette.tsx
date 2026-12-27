import React, { useEffect } from 'react';
import { Command } from 'cmdk';
import { AnimatePresence, motion } from 'motion/react';
import { Award, Copy, Download, ExternalLink, FileText, Moon, Search, Sun } from 'lucide-react';
import { CertificateAsset, NAV_ITEMS, PROFILE } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
  onOpenCertificate: (id: CertificateAsset['id']) => void;
  onCopyEmail: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onOpenChange,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenCertificate,
  onCopyEmail,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const run = (fn: () => void) => {
    onOpenChange(false);
    fn();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-[130] flex items-start justify-center px-4 pt-[14vh]"
          style={{ backgroundColor: 'var(--backdrop-overlay)' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onOpenChange(false);
          }}
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[540px]"
          >
            <Command label="Command Menu">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted"
                  strokeWidth={1.65}
                />
                <Command.Input autoFocus placeholder="Jump to section, switch theme, or open resume…" />
              </div>

              <Command.List>
                <Command.Empty>No matching command found.</Command.Empty>

                <Command.Group heading="Navigate">
                  {NAV_ITEMS.map((item) => (
                    <Command.Item
                      key={item.id}
                      value={`${item.label} ${item.id}`}
                      onSelect={() => run(() => onNavigate(item.id))}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] opacity-60">{item.index}</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Separator />

                <Command.Group heading="Actions">
                  <Command.Item
                    value="toggle switch theme dark light mode appearance"
                    onSelect={() => run(onToggleTheme)}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      {theme === 'dark' ? (
                        <Sun className="h-4 w-4" strokeWidth={1.65} />
                      ) : (
                        <Moon className="h-4 w-4" strokeWidth={1.65} />
                      )}
                      Switch to {theme === 'dark' ? 'Light' : 'Dark'} Theme
                    </span>
                    <span className="font-mono text-[10px] opacity-60">THEME</span>
                  </Command.Item>

                  <Command.Item
                    value="open view resume pdf cv"
                    onSelect={() => run(() => window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer'))}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <FileText className="h-4 w-4" strokeWidth={1.65} />
                      View Resume (PDF)
                    </span>
                    <span className="font-mono text-[10px] opacity-60">PDF</span>
                  </Command.Item>

                  <Command.Item
                    value="download resume pdf cv"
                    onSelect={() =>
                      run(() => {
                        const a = document.createElement('a');
                        a.href = PROFILE.resumeUrl;
                        a.download = PROFILE.resumeDownloadName;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                      })
                    }
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Download className="h-4 w-4" strokeWidth={1.65} />
                      Download Resume (PDF)
                    </span>
                    <span className="font-mono text-[10px] opacity-60">DL</span>
                  </Command.Item>

                  <Command.Item
                    value="copy email address mail"
                    onSelect={() => run(onCopyEmail)}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Copy className="h-4 w-4" strokeWidth={1.65} />
                      Copy Email ({PROFILE.email})
                    </span>
                    <span className="font-mono text-[10px] opacity-60">COPY</span>
                  </Command.Item>

                  <Command.Item
                    value="linkedin profile external"
                    onSelect={() => run(() => window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer'))}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <ExternalLink className="h-4 w-4" strokeWidth={1.65} />
                      LinkedIn
                    </span>
                    <span className="font-mono text-[10px] opacity-60">EXT</span>
                  </Command.Item>
                </Command.Group>

                <Command.Separator />

                <Command.Group heading="Certificates">
                  <Command.Item
                    value="ejpt certificate ine security"
                    onSelect={() => run(() => onOpenCertificate('ejpt'))}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Award className="h-4 w-4" strokeWidth={1.65} />
                      View eJPT Certificate
                    </span>
                    <span className="font-mono text-[10px] opacity-60">CERT</span>
                  </Command.Item>
                  <Command.Item
                    value="springer nature ict4sd certificate bot"
                    onSelect={() => run(() => onOpenCertificate('springer'))}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Award className="h-4 w-4" strokeWidth={1.65} />
                      View Springer Nature Certificate
                    </span>
                    <span className="font-mono text-[10px] opacity-60">CERT</span>
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
