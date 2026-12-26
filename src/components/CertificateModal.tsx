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
          transition={{ duration: reduced ? 0 : 0.2 }}
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
          style={{
            backgroundColor: 'rgba(5, 9, 14, 0.78)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          data-lenis-prevent
        >
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-[92vh] w-full max-w-[860px] flex-col overflow-hidden rounded-2xl border border-line-strong shadow-[var(--shadow-modal)]"
            style={{ backgroundColor: 'var(--surface-strong)' }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
              <div>
                <h3 id="cert-modal-title" className="text-[1.02rem] font-semibold text-fg">
                  {certificate.title}
                </h3>
                <p className="mt-0.5 text-[0.82rem] text-fg-secondary">{certificate.subtitle}</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-line text-fg-secondary transition-colors hover:border-accent-border hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-1 items-start justify-center overflow-auto bg-surface-subtle p-4 sm:p-6">
              <img
                src={certificate.src}
                alt={certificate.alt}
                className="max-h-[68vh] w-auto rounded-lg bg-white shadow-lg"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-line px-5 py-3.5 sm:px-6">
              {certificate.pdfSrc && (
                <a
                  href={certificate.pdfSrc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 py-2 text-[0.83rem] font-medium text-fg-secondary transition-colors hover:border-accent-border hover:text-accent"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Open Original PDF</span>
                </a>
              )}
              <a
                href={certificate.src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-[0.83rem] font-semibold text-accent-on transition-colors hover:bg-accent-hover"
              >
                <span>Open Full Image</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
