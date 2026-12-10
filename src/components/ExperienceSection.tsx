import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { EXPERIENCE_ROLES, type ExperienceFilter } from '../data/portfolioData';
import { getVisibleDeliverables } from '../utils/portfolioLogic';
import { FadeInBlock, RevealHeading } from './MotionPrimitives';

const EXPERIENCE_TABS: Array<{ id: ExperienceFilter; label: string }> = [
  { id: 'all', label: 'All Work' },
  { id: 'networking', label: 'Networking' },
  { id: 'support', label: 'Support Ops' },
  { id: 'isp', label: 'ISP & Broadband' },
];

export function ExperienceSection() {
  const [activeFilter, setActiveFilter] = useState<ExperienceFilter>('all');
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({});

  const toggleRole = (roleId: string) => {
    setExpandedRoles((prev) => ({ ...prev, [roleId]: !prev[roleId] }));
  };

  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Header + Filter Controls */}
      <div className="flex flex-col justify-between gap-6 border-b border-border-subtle pb-6 lg:flex-row lg:items-end">
        <div className="lg:max-w-xl">
          <p className="font-mono text-xs font-medium tracking-wider text-brand-accent-text uppercase">
            03 · Experience Timeline
          </p>
          <RevealHeading
            as="h2"
            text="Proven Execution Across Corporate & ISP Operations."
            className="mt-2 font-display text-3xl font-bold tracking-tight text-text-heading sm:text-4xl"
          />
        </div>

        <div
          role="tablist"
          aria-label="Filter experience deliverables"
          className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-xl border border-border-subtle bg-surface-soft p-1 self-start lg:self-auto shrink-0"
        >
          {EXPERIENCE_TABS.map((tab) => {
            const selected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveFilter(tab.id)}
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

      {/* Role Cards */}
      <div className="mt-8 space-y-6">
        {EXPERIENCE_ROLES.map((role, idx) => {
          const isExpanded = Boolean(expandedRoles[role.id]);
          const allFilteredCount = getVisibleDeliverables(
            role.deliverables,
            activeFilter,
            true
          ).length;
          const visibleItems = getVisibleDeliverables(
            role.deliverables,
            activeFilter,
            isExpanded,
            4
          );

          if (allFilteredCount === 0) {
            return null;
          }

          return (
            <FadeInBlock key={role.id} delay={idx * 0.06}>
              <article className="rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 md:flex-row md:items-start">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-text-body">
                      <span className="font-mono font-semibold text-brand-accent-text">
                        {role.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{role.employmentType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{role.location}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-text-heading">
                      {role.roleTitle} <span className="font-normal text-text-body">at</span>{' '}
                      {role.organization}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-text-body">
                      {role.summary}
                    </p>
                  </div>

                  {allFilteredCount > 4 && (
                    <button
                      type="button"
                      onClick={() => toggleRole(role.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 self-start rounded-xl border border-border-subtle bg-surface-soft px-4 py-2 text-xs font-semibold text-text-heading transition-colors hover:bg-surface-hover whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-primary"
                    >
                      <span>
                        {isExpanded ? 'Show Less' : `Show All (${allFilteredCount})`}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  {visibleItems.map((item, itemIdx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, delay: itemIdx * 0.025 }}
                      className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface-soft p-4"
                    >
                      <span className="font-mono text-xs font-semibold text-brand-accent-text">
                        {String(itemIdx + 1).padStart(2, '0')}
                      </span>
                      <p className="text-sm leading-relaxed text-text-body">{item.text}</p>
                    </motion.div>
                  ))}
                </div>
              </article>
            </FadeInBlock>
          );
        })}
      </div>
    </section>
  );
}
