import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, FileText, Linkedin } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { FadeInBlock, RevealHeading } from './MotionPrimitives';

interface HeroSectionProps {
  onStartConversation: () => void;
  onOpenCv: () => void;
}

export function HeroSection({ onStartConversation, onOpenCv }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-6 pb-10 sm:px-8 sm:pt-8 sm:pb-14">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-hero-top to-hero-bottom text-white shadow-xl">
        <div className="relative grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-12">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wider text-hero-muted uppercase">
                <span className="text-hero-label">{PROFILE.shortRole}</span>
                <span aria-hidden="true" className="text-hero-muted/60">
                  ·
                </span>
                <span className="text-hero-org">{PROFILE.organization}</span>
                <span aria-hidden="true" className="text-hero-muted/60">
                  ·
                </span>
                <span>Dhaka</span>
              </div>

              <RevealHeading
                as="h1"
                text={`${PROFILE.heroTitleStart} ${PROFILE.heroTitleAccent} ${PROFILE.heroTitleEnd}`}
                accentWord={PROFILE.heroTitleAccent}
                accentClassName="text-hero-accent"
                immediate
                className="mt-5 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
              />

              <div
                aria-hidden="true"
                className="mt-5 h-[2px] w-16 bg-gradient-to-r from-hero-accent to-hero-label"
              />

              <FadeInBlock immediate delay={0.18} className="mt-5 max-w-xl">
                <p className="text-sm leading-relaxed text-hero-muted sm:text-base">
                  {PROFILE.heroSummary}
                </p>
              </FadeInBlock>
            </div>

            <FadeInBlock immediate delay={0.26} className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartConversation}
                className="inline-flex items-center gap-2 rounded-xl bg-hero-cta px-5 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-hero-cta-hover active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-accent"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-hero-secondary px-5 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-hero-secondary-hover active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <FileText className="h-4 w-4 text-white" aria-hidden="true" />
                <span>View Full CV</span>
              </button>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Shazid Alom Khan on LinkedIn"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-white underline decoration-white/50 underline-offset-4 transition-colors hover:text-hero-accent hover:decoration-hero-accent whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-accent"
              >
                <Linkedin className="h-4 w-4 text-hero-accent" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </FadeInBlock>
          </div>

          {/* Right Portrait Column — Left Edge Blended into Dark Gradient */}
          <div className="relative h-[300px] sm:h-[360px] lg:col-span-5 lg:h-auto lg:min-h-[460px]">
            <div className="relative h-full w-full overflow-hidden bg-hero-bottom">
              {!imageFailed ? (
                <motion.img
                  src={PROFILE.portraitUrl}
                  alt={`${PROFILE.name} — ${PROFILE.shortRole}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  initial={prefersReduced ? false : { scale: 1.04, opacity: 0.92 }}
                  animate={prefersReduced ? undefined : { scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-hero-secondary p-8 text-center">
                  <span className="font-display text-3xl font-bold text-white">SAK</span>
                  <span className="mt-2 text-sm text-hero-muted">{PROFILE.name}</span>
                </div>
              )}

              {/* Smooth gradient blending portrait left edge (and mobile top/bottom) into #0B1522 / #0C2530 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-hero-top via-transparent to-hero-bottom/80 lg:bg-gradient-to-r lg:from-hero-top lg:via-hero-top/40 lg:to-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Summary KPI Strip Directly Below Hero Split */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HERO_METRICS.map((metric, idx) => (
          <FadeInBlock key={metric.id} immediate delay={0.1 + idx * 0.05}>
            <div className="h-full rounded-2xl border border-border-subtle bg-surface-card p-5 transition-transform duration-200 hover:-translate-y-0.5">
              <p className="text-xs font-medium tracking-wider text-text-body uppercase">
                {metric.label}
              </p>
              <p className="mt-1.5 font-display text-lg font-bold tracking-tight text-text-heading">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-text-body">{metric.detail}</p>
            </div>
          </FadeInBlock>
        ))}
      </div>
    </section>
  );
}
