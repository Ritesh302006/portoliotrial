import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion, useInView } from 'motion/react';

/** Film-grade deceleration curve inspired by Apple & Awwwards editorial sites */
export const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export const TIMING = {
  micro: 0.28,
  hover: 0.42,
  reveal: 0.85,
  hero: 1.15,
} as const;

interface KineticWordsProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  immediate?: boolean;
}

/** Smooth cinematic word-by-word reveal with GPU-only transform & opacity */
export function KineticWords({
  text,
  className = '',
  delay = 0,
  stagger = 0.06,
  duration = 0.82,
  immediate = false,
}: KineticWordsProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 'some' });
  const shouldShow = immediate || isInView;
  const words = text.split(' ');

  return (
    <span ref={containerRef} className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom pb-[0.04em]">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ opacity: 0, y: '48%' }}
            animate={shouldShow ? { opacity: 1, y: '0%' } : { opacity: 0, y: '48%' }}
            transition={{
              duration,
              delay: delay + idx * stagger,
              ease: CINEMA_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface KineticLettersProps {
  text: string;
  className?: string;
  letterClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
}

/** Film title-sequence character reveal — calm, controlled, no bouncy hover wobble */
export function KineticLetters({
  text,
  className = '',
  letterClassName = '',
  delay = 0.22,
  stagger = 0.036,
  duration = 0.9,
}: KineticLettersProps) {
  const chars = Array.from(text);

  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {chars.map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          aria-hidden="true"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration,
            delay: delay + idx * stagger,
            ease: CINEMA_EASE,
          }}
          className={`inline-block cursor-default will-change-transform ${
            char === ' ' ? 'w-[0.26em]' : ''
          } ${letterClassName}`}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}

interface CinematicRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  mask?: boolean;
  immediate?: boolean;
}

/** Purposeful scroll reveal using GPU-friendly opacity, transform, and optional clip-path masking */
export function CinematicReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.9,
  y = 20,
  mask = false,
  immediate = false,
}: CinematicRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const shouldShow = immediate || isInView;

  return (
    <motion.div
      ref={ref}
      initial={
        mask
          ? { opacity: 0, y, clipPath: 'inset(0 0 12% 0)' }
          : { opacity: 0, y }
      }
      animate={
        shouldShow
          ? mask
            ? { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }
            : { opacity: 1, y: 0 }
          : mask
            ? { opacity: 0, y, clipPath: 'inset(0 0 12% 0)' }
            : { opacity: 0, y }
      }
      transition={{ duration, delay, ease: CINEMA_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'article';
}

export function SpotlightCard({
  children,
  className = '',
  delay = 0,
  as = 'div',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
  };

  const Component = as === 'article' ? motion.article : motion.div;

  return (
    <Component
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.82, delay, ease: CINEMA_EASE }}
      onMouseMove={handleMouseMove}
      className={`spotlight-surface ${className}`}
    >
      {children}
    </Component>
  );
}

interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
  accentClass?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  accentClass = 'text-[#A855F7]',
}: SectionHeadingProps) {
  const headerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(headerRef, { once: true, amount: 'some' });

  return (
    <div ref={headerRef} className="max-w-2xl">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.65, ease: CINEMA_EASE }}
        className={`text-sm font-medium tracking-wide ${accentClass}`}
      >
        {kicker}
      </motion.p>
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FFFFFF] sm:text-4xl">
        <KineticWords text={title} delay={0.08} stagger={0.055} duration={0.85} />
      </h2>
      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.8, delay: 0.22, ease: CINEMA_EASE }}
          className="mt-3 text-base leading-relaxed text-[#D4CFD9]"
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  useIndianFormat?: boolean;
}

export function AnimatedCounter({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  durationMs = 1150,
  useIndianFormat = false,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!isInView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(target);
      return;
    }

    let rafId = 0;
    let start: number | null = null;

    const frame = (now: number) => {
      if (start === null) {
        start = now;
      }
      const progress = Math.max(0, Math.min((now - start) / durationMs, 1));
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, durationMs]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : useIndianFormat
        ? Math.round(displayValue).toLocaleString('en-IN')
        : String(Math.round(displayValue));

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
