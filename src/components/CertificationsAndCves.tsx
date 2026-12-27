import React from 'react';
import { Award, Clock, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS, CertificateAsset, CVE_DISCLOSURES } from '../data/portfolio';

interface CertificationsAndCvesProps {
  onOpenCertificate: (id: CertificateAsset['id']) => void;
}

export const CertificationsAndCves: React.FC<CertificationsAndCvesProps> = ({
  onOpenCertificate,
}) => {
  return (
    <section id="certifications" className="relative py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1060px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          {/* LEFT: Certifications (CPTS first, eJPT second, clean open list) */}
          <div className="reveal-card">
            <h2 className="split-heading mb-2 text-[clamp(1.5rem,2.4vw,1.85rem)] font-bold tracking-[-0.025em] text-fg">
              Certifications
            </h2>
            <p className="mb-8 text-[0.94rem] text-fg-muted">
              Active and completed offensive security credentials.
            </p>

            <div className="flex flex-col divide-y divide-line border-t border-b border-line">
              {CERTIFICATIONS.map((cert) => {
                const isCompleted = cert.status === 'Completed';
                return (
                  <article key={cert.id} className="py-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-line bg-surface-subtle">
                        <img
                          src={cert.logo}
                          alt={`${cert.code} logo`}
                          className={`h-full w-full ${
                            cert.logoFit === 'cover' ? 'object-cover object-center' : 'object-contain p-1'
                          }`}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-[1.02rem] font-semibold leading-snug text-fg">
                            {cert.code}: {cert.name}
                          </h3>
                          <span
                            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.7rem] font-medium ${
                              isCompleted ? 'pill-completed' : 'pill-preparing'
                            }`}
                          >
                            {!isCompleted && <Clock className="h-3 w-3" aria-hidden="true" />}
                            {cert.status}
                          </span>
                        </div>
                        <p className="text-[0.89rem] text-fg-secondary">{cert.issuer}</p>
                        <p className="mt-0.5 font-mono text-[0.76rem] text-fg-muted">{cert.meta}</p>

                        {(cert.certificateId || cert.verifyUrl) && (
                          <div className="mt-4 flex flex-wrap items-center gap-4 text-[0.84rem] font-medium">
                            {cert.certificateId && (
                              <button
                                type="button"
                                onClick={() => onOpenCertificate(cert.certificateId!)}
                                className="inline-flex items-center gap-1.5 text-accent transition-colors hover:text-accent-hover"
                              >
                                <Award className="h-3.5 w-3.5" />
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
                                <ExternalLink className="h-3.5 w-3.5" />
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
          </div>

          {/* RIGHT: Publicly Disclosed CVEs (clean open hairline ledger) */}
          <div id="disclosures" className="reveal-card">
            <h2 className="split-heading mb-2 text-[clamp(1.5rem,2.4vw,1.85rem)] font-bold tracking-[-0.025em] text-fg">
              Publicly Disclosed CVEs
            </h2>
            <p className="mb-8 text-[0.94rem] leading-relaxed text-fg-muted">
              5 independently discovered vulnerability reports on a device submitted for CVE acknowledgement (High to Critical). Details remain withheld pending review.
            </p>

            <div className="flex flex-col divide-y divide-line border-t border-b border-line">
              {CVE_DISCLOSURES.map((entry) => (
                <div
                  key={entry.slot}
                  className="flex flex-wrap items-center justify-between gap-2 py-3.5"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[0.72rem] text-fg-muted">
                      {entry.slot.replace('SUBMISSION ', '#')}
                    </span>
                    <span className="text-[0.92rem] font-medium text-fg">{entry.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="pill-pending rounded-full px-2 py-0.5 text-[0.68rem] font-medium">
                      {entry.severity}
                    </span>
                    <span className="text-[0.76rem] text-fg-muted">{entry.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
