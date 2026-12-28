import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { CINEMA_EASE } from './MotionPrimitives';

const ITEMS = [
  'Full-Stack Development',
  'Artificial Intelligence',
  'Computer Vision',
  'AWS Student Builder Leader',
  'Cloud Computing',
  'Open Source',
];

export default function DisciplineMarquee() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });

  return (
    <div
      ref={ref}
      aria-label="Core engineering disciplines"
      className="border-b border-[#34204B] bg-[#190C2C] py-4"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2.5 px-4 text-xs font-medium tracking-wide text-[#D4CFD9] sm:px-6 lg:justify-between lg:px-8">
        {ITEMS.map((label, idx) => (
          <motion.span
            key={label}
            initial={{ opacity: 0, y: 8 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.7, delay: idx * 0.06, ease: CINEMA_EASE }}
            className="whitespace-nowrap shrink-0"
          >
            <span className={idx % 2 === 0 ? 'text-[#FFFFFF]' : 'text-[#D4CFD9]'}>{label}</span>
          </motion.span>
        ))}
      </div>
    </div>
  );
}
