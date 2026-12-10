import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { FAQ_ITEMS, PROFILE } from '../data/portfolioData';
import { FadeInBlock, RevealHeading } from './MotionPrimitives';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="grid grid-cols-1 gap-10 border-t border-border-subtle pt-12 lg:grid-cols-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs font-medium tracking-wider text-brand-accent-text uppercase">
            04 · Common Questions
          </p>
          <RevealHeading
            as="h2"
            text="Questions, answered."
            className="mt-2 font-display text-3xl font-bold tracking-tight text-text-heading sm:text-4xl"
          />
          <FadeInBlock delay={0.1} className="mt-4">
            <p className="max-w-sm text-sm leading-relaxed text-text-body">
              Looking for details on network architecture experience, MikroTik routing, or team availability? Send a quick note directly.
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent-text underline decoration-brand-accent-text/40 underline-offset-4 transition-colors hover:text-brand-primary hover:decoration-brand-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
            >
              <span>Write directly to {PROFILE.email}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </FadeInBlock>
        </div>

        {/* Right Accordion Column */}
        <div className="divide-y divide-border-subtle border-y border-border-subtle lg:col-span-7">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className="py-5">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
                >
                  <span className="font-display text-base font-bold text-text-heading sm:text-lg">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isOpen
                        ? 'border-brand-primary bg-surface-soft text-brand-accent-text'
                        : 'border-border-subtle text-text-body'
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-8 text-sm leading-relaxed text-text-body">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
