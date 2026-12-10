import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, Check, GraduationCap } from 'lucide-react';
import {
  CERTIFICATIONS,
  COMPETENCY_CARDS,
  EDUCATION_ITEMS,
  type CompetencyDomain,
} from '../data/portfolioData';
import { filterCompetencies } from '../utils/portfolioLogic';
import { FadeInBlock, RevealHeading } from './MotionPrimitives';

const DOMAIN_TABS: Array<{ id: CompetencyDomain; label: string }> = [
  { id: 'all', label: 'All Domains' },
  { id: 'networking', label: 'Networking' },
  { id: 'support', label: 'Support Ops' },
  { id: 'documentation', label: 'Documentation' },
];

export function CompetenciesSection() {
  const [selectedDomain, setSelectedDomain] = useState<CompetencyDomain>('all');
  const [activeCertId, setActiveCertId] = useState<string>(CERTIFICATIONS[0].id);

  const visibleCards = filterCompetencies(COMPETENCY_CARDS, selectedDomain);
  const activeCert =
    CERTIFICATIONS.find((cert) => cert.id === activeCertId) ?? CERTIFICATIONS[0];

  return (
    <section id="competencies" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Header + Filter Bar */}
      <div className="flex flex-col justify-between gap-6 border-b border-border-subtle pb-6 lg:flex-row lg:items-end">
        <div className="lg:max-w-xl">
          <p className="font-mono text-xs font-medium tracking-wider text-brand-accent-text uppercase">
            02 · Core Competencies &amp; Credentials
          </p>
          <RevealHeading
            as="h2"
            text="Certified Expertise Across Routing, Support & Documentation."
            className="mt-2 font-display text-3xl font-bold tracking-tight text-text-heading sm:text-4xl"
          />
        </div>

        <div
          role="tablist"
          aria-label="Filter core competencies"
          className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-xl border border-border-subtle bg-surface-soft p-1 self-start lg:self-auto shrink-0"
        >
          {DOMAIN_TABS.map((tab) => {
            const selected = selectedDomain === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setSelectedDomain(tab.id)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-primary ${
                  selected
                    ? 'bg-surface-card text-text-heading shadow-xs'
                    : 'text-text-body hover:text-text-heading'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Competency Cards Grid */}
      <motion.div
        layout
        className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visibleCards.map((card) => (
            <motion.article
              key={card.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-card p-6"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-text-body">
                  <span>{card.domainLabel}</span>
                  <span className="font-mono text-text-body">
                    {card.items.length} capabilities
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-text-heading">
                  {card.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-text-body">
                  {card.description}
                </p>
              </div>

              <ul className="mt-5 space-y-2 border-t border-border-subtle pt-4">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs font-medium text-text-body"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Certifications & Academic Qualifications */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive Certification & Stack Inspector */}
        <FadeInBlock className="lg:col-span-7">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Award className="h-5 w-5 text-brand-primary" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold tracking-tight text-text-heading">
                    Certifications &amp; Technical Focus
                  </h3>
                </div>
                <span className="text-xs text-text-body">Select to inspect scope</span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {CERTIFICATIONS.map((cert) => {
                  const active = cert.id === activeCertId;
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => setActiveCertId(cert.id)}
                      className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-primary ${
                        active
                          ? 'border-brand-primary bg-surface-soft'
                          : 'border-border-subtle bg-surface-page hover:border-border-hover'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-semibold ${
                          active ? 'text-brand-accent-text' : 'text-text-body'
                        }`}
                      >
                        {cert.code}
                      </span>
                      <p className="mt-2 font-display text-sm font-bold text-text-heading">
                        {cert.title}
                      </p>
                      <p className="mt-1 text-xs text-text-body">{cert.issuer}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-border-subtle bg-surface-soft p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-text-heading">
                    {activeCert.title}
                  </h4>
                  <span className="font-mono text-xs font-medium text-brand-accent-text">
                    {activeCert.code} · {activeCert.issuer}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-text-body">
                  {activeCert.summary}
                </p>
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeCert.topics.map((topic) => (
                    <div
                      key={topic}
                      className="flex items-start gap-2 text-xs text-text-body"
                    >
                      <span className="font-mono text-brand-primary" aria-hidden="true">
                        —
                      </span>
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeInBlock>

        {/* Right: Education */}
        <FadeInBlock delay={0.1} className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-7">
            <div>
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-brand-primary" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold tracking-tight text-text-heading">
                  Academic Qualifications
                </h3>
              </div>
              <p className="mt-1 text-xs text-text-body">
                Computer Science &amp; Engineering Foundation
              </p>

              <div className="mt-5 divide-y divide-border-subtle">
                {EDUCATION_ITEMS.map((edu) => (
                  <div key={edu.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-text-body">
                      <span className="font-mono font-medium text-brand-accent-text">{edu.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>{edu.level}</span>
                      {edu.result && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono font-medium text-text-heading">
                            {edu.result}
                          </span>
                        </>
                      )}
                    </div>
                    <h4 className="mt-1.5 font-display text-base font-bold text-text-heading">
                      {edu.degree}
                    </h4>
                    <p className="mt-0.5 text-sm text-text-body">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 border-t border-border-subtle pt-4 text-xs leading-relaxed text-text-body">
              Advancing undergraduate Computer Science &amp; Engineering studies alongside live corporate IT administration in Dhaka.
            </p>
          </div>
        </FadeInBlock>
      </div>
    </section>
  );
}
