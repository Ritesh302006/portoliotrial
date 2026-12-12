import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion, useInView } from 'motion/react';

export const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

interface KineticWordsProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function KineticWords({
  text,
  className = '',
  delay = 0,
  stagger = 0.045,
  immediate = false,
}: KineticWordsProps) {
  const words = text.split(' ');

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ opacity: 0, y: '105%', rotateX: 35 }}
            {...(immediate
              ? { animate: { opacity: 1, y: '0%', rotateX: 0 } }
              : {
                  whileInView: { opacity: 1, y: '0%', rotateX: 0 },
                  viewport: { once: true, amount: 0.25 },
                })}
            transition={{
              duration: 0.52,
              delay: delay + idx * stagger,
              ease: EASE_CURVE,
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
}

export function KineticLetters({
  text,
  className = '',
  letterClassName = '',
  delay = 0.14,
  stagger = 0.032,
}: KineticLettersProps) {
  const chars = Array.from(text);

  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {chars.map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          aria-hidden="true"
          initial={{ opacity: 0, y: 26, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          whileHover={{ y: -4, scale: 1.08 }}
          transition={{
            duration: 0.45,
            delay: delay + idx * stagger,
            ease: EASE_CURVE,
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: EASE_CURVE }}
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
  accentClass = 'text-cyan-300',
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <motion.p
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.42, ease: EASE_CURVE }}
        className={`text-sm font-medium ${accentClass}`}
      >
        {kicker}
      </motion.p>
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        <KineticWords text={title} delay={0.05} stagger={0.04} />
      </h2>
      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.16, ease: EASE_CURVE }}
          className="mt-3 text-base text-slate-300"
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
  durationMs = 950,
  useIndianFormat = false,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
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
      const eased = 1 - Math.pow(1 - progress, 3);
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
