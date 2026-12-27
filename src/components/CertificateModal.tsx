import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, FileText, X } from 'lucide-react';
import { CertificateAsset } from '../data/portfolio';
import { usePrefersReducedMotion } from '../lib/hooks';

interface CertificateModalProps {
  certificate: CertificateAsset | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!certificate) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const id = window.setTimeout(() => closeBtnRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(id);
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.16 }}
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
          style={{ backgroundColor: 'var(--backdrop-overlay)' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          data-lenis-prevent
        >
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: reduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="modal-max-h flex w-full max-w-[860px] flex-col overflow-hidden rounded-lg border border-line-strong bg-surface-strong shadow-[var(--shadow-modal)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
              <div>
                <h3 id="cert-modal-title" className="text-[1rem] font-semibold text-fg">
                  {certificate.title}
                </h3>
                <p className="mt-1 text-[0.8125rem] text-fg-secondary">{certificate.subtitle}</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-line text-fg-secondary transition-colors hover:border-line-strong hover:text-fg"
              >
                <X className="h-4 w-4" strokeWidth={1.65} />
              </button>
            </div>

            <div className="flex flex-1 items-start justify-center overflow-auto bg-surface-subtle p-4 sm:p-6">
              <img
                src={certificate.src}
                alt={certificate.alt}
                className="max-h-[68vh] w-auto rounded-md border border-line bg-white"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line px-6 py-4">
              {certificate.pdfSrc && (
                <a
                  href={certificate.pdfSrc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line-strong bg-surface px-4 text-[0.8125rem] font-medium text-fg transition-colors hover:border-fg-muted"
                >
                  <FileText className="h-3.5 w-3.5" strokeWidth={1.65} />
                  <span>Open Original PDF</span>
                </a>
              )}
              <a
                href={certificate.src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-md bg-accent px-4 text-[0.8125rem] font-semibold text-accent-on transition-colors hover:bg-accent-hover"
              >
                <span>Open Full Image</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.65} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
