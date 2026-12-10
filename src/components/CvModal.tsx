import { AnimatePresence, motion } from 'motion/react';
import { Download, ExternalLink, X } from 'lucide-react';
import {
  COMPETENCY_CARDS,
  EDUCATION_ITEMS,
  EXPERIENCE_ROLES,
  PROFILE,
} from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dark/70 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface-card shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle px-6 py-4 sm:px-8">
              <div>
                <h3
                  id="cv-modal-title"
                  className="font-display text-xl font-bold tracking-tight text-text-heading"
                >
                  {PROFILE.name} — Curriculum Vitae
                </h3>
                <p className="mt-0.5 text-xs text-text-body">
                  {PROFILE.shortRole} · {PROFILE.homeLocation}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle px-3 py-2 text-xs font-semibold text-text-heading transition-colors hover:bg-surface-soft whitespace-nowrap focus-visible:outline-2 focus-visible:outline-brand-primary"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={PROFILE.cvPdfUrl}
                  download="Shazid_Alom_Khan_CV.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-primary px-3.5 py-2 text-xs font-semibold text-text-heading transition-colors hover:bg-brand-primary-hover whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle text-text-body transition-colors hover:bg-surface-soft hover:text-text-heading cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable CV Body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8 space-y-7">
              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-brand-accent-text uppercase">
                  Professional Summary
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-body">
                  IT Support and Network professional with hands-on experience in corporate and ISP environments. Skilled in network troubleshooting, MikroTik (MTCNA), LAN/WAN, TCP/IP, DNS, DHCP, end-user support, and hardware/software maintenance. Experienced in resolving technical issues and maintaining reliable IT operations.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-body">
                  <span>{PROFILE.email}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{PROFILE.phone}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE.linkedinDisplay}</span>
                </div>
              </div>

              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-brand-accent-text uppercase">
                  Professional Experience
                </p>
                <div className="mt-3 space-y-5">
                  {EXPERIENCE_ROLES.map((role) => (
                    <div key={role.id} className="rounded-xl border border-border-subtle bg-surface-soft p-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-text-heading">
                          {role.roleTitle} — {role.organization}
                        </h4>
                        <span className="font-mono text-xs font-medium text-brand-accent-text">
                          {role.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-text-body">{role.location}</p>
                      <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-text-body">
                        {role.deliverables.map((item) => (
                          <li key={item.id} className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-brand-accent-text">
                              •
                            </span>
                            <span>{item.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-xs font-semibold tracking-wider text-brand-accent-text uppercase">
                    Core Competencies
                  </p>
                  <div className="mt-3 space-y-3">
                    {COMPETENCY_CARDS.slice(0, 4).map((card) => (
                      <div key={card.id}>
                        <p className="text-xs font-bold text-text-heading">{card.title}</p>
                        <p className="mt-0.5 text-xs text-text-body">{card.items.join(' · ')}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-xs font-semibold tracking-wider text-brand-accent-text uppercase">
                    Education &amp; Certification
                  </p>
                  <div className="mt-3 space-y-3">
                    <div>
                      <p className="text-xs font-bold text-text-heading">
                        MikroTik Certified Network Associate (MTCNA)
                      </p>
                      <p className="mt-0.5 text-xs text-text-body">MikroTik Certified Credential</p>
                    </div>
                    {EDUCATION_ITEMS.map((edu) => (
                      <div key={edu.id}>
                        <p className="text-xs font-bold text-text-heading">{edu.degree}</p>
                        <p className="mt-0.5 text-xs text-text-body">
                          {edu.institution} · {edu.period}
                          {edu.result ? ` · ${edu.result}` : ''}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
