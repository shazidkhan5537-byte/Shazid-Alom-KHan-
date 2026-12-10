import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export function ScrollProgressLine() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-brand-primary pointer-events-none"
      style={{ scaleX }}
    />
  );
}

interface RevealHeadingProps {
  as?: 'h1' | 'h2' | 'h3';
  text: string;
  accentWord?: string;
  accentClassName?: string;
  className?: string;
  immediate?: boolean;
}

export function RevealHeading({
  as: Tag = 'h2',
  text,
  accentWord,
  accentClassName = 'text-text-heading',
  className = '',
  immediate = false,
}: RevealHeadingProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {words.map((word, idx) => {
          const isAccent =
            accentWord && word.replace(/[.,]/g, '').toLowerCase() === accentWord.toLowerCase();
          return (
            <React.Fragment key={`${word}-${idx}`}>
              <span className={isAccent ? accentClassName : undefined}>{word}</span>
              {idx < words.length - 1 ? ' ' : ''}
            </React.Fragment>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {words.map((word, idx) => {
        const isAccent =
          accentWord && word.replace(/[.,]/g, '').toLowerCase() === accentWord.toLowerCase();
        return (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0">
            <motion.span
              className={`inline-block ${isAccent ? accentClassName : ''}`}
              initial={{ y: '100%', opacity: 0 }}
              {...(immediate
                ? { animate: { y: '0%', opacity: 1 } }
                : {
                    whileInView: { y: '0%', opacity: 1 },
                    viewport: { once: true, amount: 'some' },
                  })}
              transition={{
                duration: 0.42,
                delay: idx * 0.035,
                ease: EDITORIAL_EASE,
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

interface FadeInBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function FadeInBlock({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: FadeInBlockProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 'some' },
          })}
      transition={{
        duration: 0.42,
        delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
