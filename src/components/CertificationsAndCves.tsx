import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS, CertificateAsset, CVE_DISCLOSURES } from '../data/portfolio';

interface CertificationsAndCvesProps {
  onOpenCertificate: (id: CertificateAsset['id']) => void;
}

export const CertificationsAndCves: React.FC<CertificationsAndCvesProps> = ({
  onOpenCertificate,
}) => {
  return (
    <section id="certifications" className="relative py-16 lg:py-24">
      <div className="mx-auto w-full max-w-[1152px] px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-x-12 gap-y-0 lg:grid-cols-12">
          {/* Row 1 Left: Certifications header */}
          <div className="mb-6 lg:col-span-6 lg:row-start-1">
            <h2 className="text-[clamp(1.5rem,2.2vw,1.875rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-fg">
              Certifications
            </h2>
            <p className="mt-2 max-w-[52ch] text-[0.9375rem] leading-[1.6] text-fg-muted">
              Active and completed offensive security credentials.
            </p>
          </div>

          {/* Row 2 Left: Certifications list */}
          <div
            data-section-rule="true"
            className="mb-16 flex flex-col divide-y divide-line border-b border-t border-line lg:col-span-6 lg:row-start-2 lg:mb-0"
          >
            {CERTIFICATIONS.map((cert) => {
              const isCompleted = cert.status === 'Completed';
              return (
                <article key={cert.id} className="py-6">
                  <div className="flex items-start gap-4">
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-md border border-line bg-surface-subtle">
                      <img
                        src={cert.logo}
                        alt={`${cert.code} logo`}
                        className={`h-full w-full ${
                          cert.logoFit === 'cover' ? 'object-cover object-center' : 'object-contain p-1'
                        }`}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <h3 className="text-[1rem] font-semibold leading-snug tracking-[-0.01em] text-fg">
                          {cert.code}: {cert.name}
                        </h3>
                        <span
                          className={`status-label shrink-0 sm:pt-[4px] ${
                            isCompleted ? 'status-completed' : 'status-preparing'
                          }`}
                        >
                          <span className="status-dot" aria-hidden="true" />
                          {cert.status}
                        </span>
                      </div>

                      <p className="mt-1 text-[0.875rem] text-fg-secondary">{cert.issuer}</p>
                      <p className="mt-1 font-mono text-[0.75rem] text-fg-muted">{cert.meta}</p>

                      {(cert.certificateId || cert.verifyUrl) && (
                        <div className="mt-4 flex flex-wrap items-center gap-6 text-[0.875rem] font-medium">
                          {cert.certificateId && (
                            <button
                              type="button"
                              onClick={() => onOpenCertificate(cert.certificateId!)}
                              className="inline-flex items-center gap-1.5 text-accent transition-colors hover:text-accent-hover"
                            >
                              <Award className="h-4 w-4" strokeWidth={1.65} />
                              <span>View Certificate</span>
                            </button>
                          )}
                          {cert.verifyUrl && (
                            <a
                              href={cert.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-fg-secondary transition-colors hover:text-fg"
                            >
                              <span>Verify Certificate</span>
                              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.65} />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Row 1 Right: Publicly Disclosed CVEs header (shares grid row with Certifications) */}
          <div id="disclosures" className="mb-6 scroll-mt-16 lg:col-span-6 lg:row-start-1">
            <h2 className="text-[clamp(1.5rem,2.2vw,1.875rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-fg">
              Publicly Disclosed CVEs
            </h2>
            <p className="mt-2 max-w-[56ch] text-[0.9375rem] leading-[1.6] text-fg-muted">
              5 independently discovered vulnerability reports on a device submitted for CVE acknowledgement (High to Critical). Details remain withheld pending review.
            </p>
          </div>

          {/* Row 2 Right: CVE ledger (mathematically flush top hairline rule with Certifications) */}
          <div
            data-section-rule-right="true"
            className="flex flex-col divide-y divide-line border-b border-t border-line lg:col-span-6 lg:row-start-2"
          >
            {CVE_DISCLOSURES.map((entry) => (
              <div
                key={entry.slot}
                className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[0.75rem] text-fg-muted">
                    {entry.slot.replace('SUBMISSION ', '#')}
                  </span>
                  <span className="text-[0.9375rem] font-medium text-fg">{entry.title}</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pl-7 sm:pl-0">
                  <span className="status-label status-pending">
                    <span className="status-dot" aria-hidden="true" />
                    {entry.severity}
                  </span>
                  <span className="text-[0.78rem] text-fg-muted">{entry.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
