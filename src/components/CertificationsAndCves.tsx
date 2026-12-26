import React from 'react';
import { Award, Clock, ExternalLink, ShieldAlert } from 'lucide-react';
import { CERTIFICATIONS, CertificateAsset, CVE_DISCLOSURES } from '../data/portfolio';

interface CertificationsAndCvesProps {
  onOpenCertificate: (id: CertificateAsset['id']) => void;
}

export const CertificationsAndCves: React.FC<CertificationsAndCvesProps> = ({
  onOpenCertificate,
}) => {
  return (
    <section id="certifications" className="relative py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="mb-10 max-w-[700px]">
          <span className="mb-3 inline-flex items-center gap-2 font-mono text-[0.74rem] font-medium uppercase tracking-[0.1em] text-accent">
            <span className="h-[1px] w-5 bg-accent" aria-hidden="true" />
            01 / Certifications &amp; Disclosures
          </span>
          <h2 className="split-heading mb-2.5 text-[clamp(1.7rem,3vw,2.25rem)] font-bold leading-[1.16] tracking-[-0.026em] text-fg">
            Certifications &amp; Disclosed CVEs
          </h2>
          <p className="text-[0.97rem] leading-relaxed text-fg-secondary">
            Offensive security certifications alongside independently submitted vulnerability reports currently under review for CVE acknowledgement.
          </p>
        </div>

        {/* Two side-by-side distinct columns on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* LEFT: Certifications (eJPT Completed + CPTS Hack The Box Preparing) */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.09em] text-accent">
                Certifications
              </h3>
              <span className="font-mono text-[0.72rem] text-fg-muted">2 Tracks</span>
            </div>

            {CERTIFICATIONS.map((cert) => {
              const isCompleted = cert.status === 'Completed';
              return (
                <article
                  key={cert.id}
                  className={`${
                    isCompleted ? 'glass-panel-featured' : 'glass-panel'
                  } reveal-card flex h-full flex-col justify-between gap-5 rounded-2xl p-6 transition-colors hover:border-accent-border`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.74rem] font-semibold tracking-wider text-fg">
                        {cert.code}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[0.69rem] font-semibold ${
                          isCompleted ? 'pill-completed' : 'pill-preparing'
                        }`}
                      >
                        {!isCompleted && <Clock className="h-3 w-3" aria-hidden="true" />}
                        {cert.status}
                      </span>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-line bg-surface-subtle">
                        <img
                          src={cert.logo}
                          alt={`${cert.code} badge`}
                          className={`h-full w-full ${
                            cert.logoFit === 'cover' ? 'object-cover object-center' : 'object-contain p-1'
                          }`}
                        />
                      </div>
                      <div className="min-w-0">
                        <h4 className="mb-1 text-[1.06rem] font-bold leading-snug tracking-tight text-fg">
                          {cert.name}
                        </h4>
                        <p className="mb-1 text-[0.91rem] font-medium text-fg-secondary">{cert.issuer}</p>
                        <span className="font-mono text-[0.76rem] text-fg-muted">{cert.meta}</span>
                      </div>
                    </div>
                  </div>

                  {(cert.certificateId || cert.verifyUrl) && (
                    <div className="flex flex-wrap items-center gap-2.5">
                      {cert.certificateId && (
                        <button
                          type="button"
                          onClick={() => onOpenCertificate(cert.certificateId!)}
                          className="inline-flex items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-[0.83rem] font-semibold text-accent-on transition-colors hover:bg-accent-hover"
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
                          className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface-strong px-3.5 py-2 text-[0.83rem] font-medium text-fg transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
                        >
                          <span>Verify Certificate</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* RIGHT: Publicly Disclosed CVEs (5 High-to-Critical pending acknowledgement) */}
          <div id="disclosures" className="flex flex-col gap-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.09em] text-accent">
                Publicly Disclosed CVEs
              </h3>
              <span className="font-mono text-[0.72rem] text-fg-muted">5 Reports</span>
            </div>

            <article className="glass-panel reveal-card flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="mb-4 flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-[0.88rem] leading-relaxed text-fg-secondary">
                    <strong className="font-semibold text-fg">5 vulnerability reports</strong> independently discovered on a device and submitted for CVE acknowledgement, self-assessed as{' '}
                    <strong className="font-semibold text-fg">High to Critical</strong> severity. Technical details remain withheld while under review.
                  </p>
                </div>

                <div className="flex flex-col gap-2.5">
                  {CVE_DISCLOSURES.map((entry) => (
                    <div
                      key={entry.slot}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface-subtle px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[0.68rem] font-semibold text-accent">
                          {entry.slot}
                        </span>
                        <span className="text-[0.87rem] font-medium text-fg">{entry.title}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="pill-pending rounded-full px-2 py-0.5 font-mono text-[0.66rem] font-semibold">
                          {entry.severity}
                        </span>
                        <span className="rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[0.65rem] font-medium text-fg-secondary">
                          {entry.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
