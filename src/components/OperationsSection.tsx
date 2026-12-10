import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Layers, Network, Server, ShieldCheck, X } from 'lucide-react';
import { OPERATIONAL_PILLARS, type OperationalPillar } from '../data/portfolioData';
import { FadeInBlock, RevealHeading } from './MotionPrimitives';

const PILLAR_ICONS: Record<string, typeof Network> = {
  'lan-wan': Network,
  'ip-addressing': Layers,
  'endpoint-support': Server,
  'compliance-assets': ShieldCheck,
};

export function OperationsSection() {
  const [activePillarId, setActivePillarId] = useState<string>(OPERATIONAL_PILLARS[0].id);
  const [inspectedPillar, setInspectedPillar] = useState<OperationalPillar | null>(null);

  useEffect(() => {
    if (!inspectedPillar) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setInspectedPillar(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspectedPillar]);

  const activePillar =
    OPERATIONAL_PILLARS.find((pillar) => pillar.id === activePillarId) ?? OPERATIONAL_PILLARS[0];

  return (
    <section id="overview" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-medium tracking-wider text-brand-accent-text uppercase">
            01 · Present Career
          </p>
          <RevealHeading
            as="h2"
            text="Enterprise IT Operations at Betopia Group."
            className="mt-2 font-display text-3xl font-bold tracking-tight text-text-heading sm:text-4xl"
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-text-body lg:shrink-0 lg:flex-nowrap">
          <span className="font-semibold text-text-heading whitespace-nowrap">Executive - IT</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap">Aqua Tower, Mohakhali C/A, Dhaka</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono whitespace-nowrap">May 2026 – Present</span>
        </div>
      </div>

      {/* Main Operations Layout */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* 4 Interactive Operational Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {OPERATIONAL_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.id] ?? Network;
            const isActive = pillar.id === activePillarId;

            return (
              <FadeInBlock key={pillar.id} delay={idx * 0.05}>
                <div
                  onMouseEnter={() => setActivePillarId(pillar.id)}
                  className={`flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-200 ${
                    isActive
                      ? 'border-brand-primary/60 bg-surface-card shadow-sm'
                      : 'border-border-subtle bg-surface-card hover:border-border-hover'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-text-body">{pillar.kicker}</span>
                      <span className="font-mono text-xs font-semibold text-brand-accent-text">
                        {pillar.index}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                      <h3 className="font-display text-lg font-bold tracking-tight text-text-heading">
                        {pillar.title}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-text-body">
                      {pillar.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
                    <span className="text-xs font-medium text-text-body">{pillar.stackLabel}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePillarId(pillar.id);
                        setInspectedPillar(pillar);
                      }}
                      aria-label={`Inspect operations for ${pillar.title}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent-text transition-colors hover:text-brand-primary whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                    >
                      <span>Inspect Operations</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </FadeInBlock>
            );
          })}
        </div>

        {/* Right Column: Interactive Operational Architecture Schematic */}
        <FadeInBlock delay={0.15} className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-surface-dark-border bg-surface-dark p-6 text-white sm:p-7">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-white">
                    Operational Architecture
                  </h3>
                  <p className="mt-1 text-xs text-text-dark-muted">
                    Aqua Tower, 43, Mohakhali C/A · Multi-Floor Stack
                  </p>
                </div>
                <span className="font-mono text-xs text-brand-accent-dark">
                  {activePillar.index} / 04
                </span>
              </div>

              {/* Clean Interactive Topology Diagram */}
              <div className="mt-6 space-y-2.5" aria-label="Interactive infrastructure layers">
                {OPERATIONAL_PILLARS.map((layer) => {
                  const selected = layer.id === activePillarId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActivePillarId(layer.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-accent-dark ${
                        selected
                          ? 'border-brand-accent-dark/80 bg-surface-dark-card text-white'
                          : 'border-surface-dark-border bg-surface-dark-card/65 text-text-dark-muted hover:border-brand-accent-dark/40 hover:bg-surface-dark-card'
                      }`}
                    >
                      <div className="min-w-0 pr-3">
                        <p className="truncate text-xs font-semibold tracking-tight">
                          {layer.topologyNode}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-text-dark-subtle">
                          {layer.stackLabel}
                        </p>
                      </div>
                      <span
                        className={`font-mono text-xs shrink-0 ${
                          selected ? 'text-brand-accent-dark' : 'text-text-dark-subtle'
                        }`}
                      >
                        {layer.index}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-xl border border-surface-dark-border bg-surface-dark-card p-4">
                <p className="text-xs font-semibold text-brand-accent-dark">
                  {activePillar.title}
                </p>
                <ul className="mt-2.5 space-y-2">
                  {activePillar.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-text-dark-muted"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-accent-dark"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-surface-dark-border pt-4 text-xs">
              <div>
                <p className="text-text-dark-subtle">Primary Stack</p>
                <p className="mt-0.5 font-medium text-white">MikroTik · LAN/WAN · DNS/DHCP</p>
              </div>
              <button
                type="button"
                onClick={() => setInspectedPillar(activePillar)}
                className="rounded-lg border border-surface-dark-border bg-surface-dark-card px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-primary hover:border-brand-primary hover:text-text-heading whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-accent-dark"
              >
                View Details
              </button>
            </div>
          </div>
        </FadeInBlock>
      </div>

      {/* Inspect Operations Modal */}
      <AnimatePresence>
        {inspectedPillar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dark/70 p-4 backdrop-blur-xs"
            onClick={() => setInspectedPillar(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="op-modal-title"
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-border-subtle bg-surface-card p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-medium text-brand-accent-text">
                    {inspectedPillar.index} · {inspectedPillar.kicker}
                  </p>
                  <h3
                    id="op-modal-title"
                    className="mt-1 font-display text-2xl font-bold tracking-tight text-text-heading"
                  >
                    {inspectedPillar.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedPillar(null)}
                  aria-label="Close operational details"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle text-text-body transition-colors hover:bg-surface-soft hover:text-text-heading cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-text-body">
                {inspectedPillar.summary}
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold tracking-wider text-text-body uppercase">
                  Key Operational Responsibilities
                </p>
                <ul className="mt-3 space-y-3">
                  {inspectedPillar.deliverables.map((line, i) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface-soft p-3.5 text-sm leading-relaxed text-text-body"
                    >
                      <span className="font-mono text-xs font-semibold text-brand-accent-text">
                        0{i + 1}
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                <span className="text-xs text-text-body">{inspectedPillar.stackLabel}</span>
                <button
                  type="button"
                  onClick={() => setInspectedPillar(null)}
                  className="rounded-lg bg-surface-dark px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-surface-dark-card cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
