import { useEffect, useState } from 'react';
import { ArrowDownRight, ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AnimatedCounter,
  CINEMA_EASE,
  KineticLetters,
  KineticWords,
  SpotlightCard,
} from './MotionPrimitives';
import { HERO_DISCIPLINES, SOCIAL_LINKS } from '../data/portfolioData';

const HERO_PHOTO_URL = '/assets/aistudio/WhatsApp_Image_2026-07-28_at_3.47.08_PM_7b1169c6.jpeg';

const HERO_ROLES = [
  'Full Stack Developer',
  'AI & ML Enthusiast',
  'Cloud Computing Learner',
  'AWS Student Builder Leader',
];

export default function Hero() {
  const [disciplineIndex, setDisciplineIndex] = useState(0);
  const [bgPhotoFailed, setBgPhotoFailed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const interval = window.setInterval(() => {
      setDisciplineIndex((prev) => (prev + 1) % HERO_DISCIPLINES.length);
    }, 3800);
    return () => window.clearInterval(interval);
  }, []);

  const currentDiscipline = HERO_DISCIPLINES[disciplineIndex];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#34204B] bg-[#11071F] pt-28 pb-16 sm:pt-32 lg:min-h-[820px] lg:pt-36 lg:pb-16"
    >
      {/* Layer 1: Calm, dramatic portrait backdrop with whisper-soft entrance settle */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.45, ease: CINEMA_EASE }}
        className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full overflow-hidden lg:w-[70%]"
      >
        {!bgPhotoFailed ? (
          <img
            src={HERO_PHOTO_URL}
            alt="Ritesh Kumar portrait background"
            referrerPolicy="no-referrer"
            onError={() => setBgPhotoFailed(true)}
            className="h-full w-full object-cover object-[center_16%] brightness-[0.9] contrast-[1.06] saturate-[0.85]"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#321350] via-[#190C2C] to-[#11071F]" />
        )}

        {/* Measured multi-stop dark purple cinema scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#11071F]/90 via-[#11071F]/62 to-[#11071F]/30 lg:from-[#11071F] lg:via-[#11071F]/34 lg:to-[#11071F]/44"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#11071F]/58 via-[#321350]/10 to-[#11071F]/95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_62%_32%,rgba(168,85,247,0.08),rgba(17,7,31,0.48)_78%)]"
        />
      </motion.div>

      {/* Static architectural hairlines & one-time cinematic purple lighting reveal */}
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 z-[1] opacity-35"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1.6, ease: CINEMA_EASE }}
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_58%_50%_at_24%_28%,rgba(50,19,80,0.62),transparent_72%),radial-gradient(ellipse_44%_38%_at_76%_24%,rgba(168,85,247,0.12),transparent_70%)]"
      />

      {/* Layer 2: Foreground Film-Title Sequence Hierarchy */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.08, ease: CINEMA_EASE }}
              className="text-sm font-medium tracking-wide text-[#A855F7]"
            >
              Computer Science Engineering · JMIT Radaur
            </motion.p>

            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#FFFFFF] sm:text-5xl lg:text-6xl">
              <KineticWords
                text="Hi, I'm"
                immediate
                delay={0.18}
                stagger={0.07}
                duration={0.85}
              />{' '}
              <KineticLetters
                text="Ritesh Kumar"
                delay={0.32}
                stagger={0.036}
                duration={0.95}
                letterClassName="bg-gradient-to-r from-[#FFFFFF] via-[#D4CFD9] to-[#A855F7] bg-clip-text text-transparent"
              />
            </h1>

            <p className="mt-4 max-w-2xl font-display text-xl font-medium text-[#FFFFFF] sm:text-2xl">
              <KineticWords
                text="Building Intelligent Solutions. Shipping Real-World Web Applications."
                immediate
                delay={0.58}
                stagger={0.052}
                duration={0.85}
              />
            </p>

            {/* Calm, legible role lineup (no flickering color cycling) */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.82, ease: CINEMA_EASE }}
              className="mt-4 flex max-w-2xl flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-relaxed text-[#D4CFD9] sm:text-base"
            >
              {HERO_ROLES.map((role, idx) => (
                <span key={role} className="inline-flex items-center gap-2">
                  <span
                    className={
                      idx === HERO_ROLES.length - 1
                        ? 'font-medium text-[#A855F7]'
                        : 'font-medium text-[#D4CFD9]'
                    }
                  >
                    {role}
                  </span>
                  {idx < HERO_ROLES.length - 1 && (
                    <span aria-hidden="true" className="text-[#34204B]">
                      |
                    </span>
                  )}
                </span>
              ))}
            </motion.p>

            {/* Short engaging intro */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.88, delay: 0.96, ease: CINEMA_EASE }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#D4CFD9] sm:text-base"
            >
              I design and build clean web products, computer vision experiments, and developer utilities while leading cloud and coding communities at JMIT.
            </motion.p>

            {/* Calm crossfading focus discipline */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 1.08, ease: CINEMA_EASE }}
              className="mt-4 flex flex-wrap items-center gap-2.5 text-sm text-[#D4CFD9]"
            >
              <span className="text-[#D4CFD9]/75">Focused on</span>
              <div
                className="relative flex h-7 min-w-[240px] items-center overflow-hidden"
                aria-live="polite"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={currentDiscipline}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45, ease: CINEMA_EASE }}
                    className="font-mono text-sm font-semibold text-[#A855F7]"
                  >
                    {currentDiscipline}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 1.2, ease: CINEMA_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="btn-kinetic group inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#A855F7] px-6 py-3 text-sm font-semibold text-[#06020E] shadow-[0_12px_30px_-12px_rgba(168,85,247,0.68)] hover:bg-[#D4CFD9]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="btn-kinetic inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#34204B] bg-[#190C2C]/90 px-6 py-3 text-sm font-semibold text-[#FFFFFF] hover:border-[#A855F7] hover:bg-[#321350]/70"
              >
                <Mail className="h-4 w-4 text-[#A855F7]" />
                <span>Let&apos;s Connect</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.32, ease: CINEMA_EASE }}
              className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[#34204B] pt-5 sm:gap-3"
            >
              <span className="w-full text-xs font-medium text-[#D4CFD9]/80 sm:w-auto">Connect</span>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ritesh Kumar GitHub Profile"
                className="btn-kinetic inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#34204B] bg-[#190C2C]/85 px-3 py-2 text-xs font-medium text-[#FFFFFF] hover:border-[#A855F7] hover:text-[#A855F7] sm:px-3.5"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ritesh Kumar LinkedIn Profile"
                className="btn-kinetic inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#34204B] bg-[#190C2C]/85 px-3 py-2 text-xs font-medium text-[#FFFFFF] hover:border-[#A855F7] hover:text-[#A855F7] sm:px-3.5"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href="#contact"
                aria-label="Send a message to Ritesh Kumar"
                className="btn-kinetic inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#34204B] bg-[#190C2C]/85 px-3 py-2 text-xs font-medium text-[#FFFFFF] hover:border-[#A855F7] hover:text-[#A855F7] sm:px-3.5"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right open stage framing the portrait */}
          <div aria-hidden="true" className="hidden lg:block lg:col-span-5 lg:min-h-[470px]" />
        </div>

        {/* Full-Width Key Metrics Strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#34204B] pt-8 md:grid-cols-4">
          <SpotlightCard
            delay={0.08}
            className="rounded-xl border border-[#34204B] bg-[#190C2C]/92 p-4 hover:border-[#A855F7]"
          >
            <p className="font-mono text-2xl font-semibold text-[#FFFFFF] tabular-nums">
              <AnimatedCounter target={9.68} decimals={2} durationMs={1050} />
            </p>
            <p className="mt-1 text-xs font-medium text-[#FFFFFF]">First Semester SGPA</p>
            <p className="mt-0.5 text-xs text-[#D4CFD9]/75">B.Tech CSE · JMIT Radaur</p>
          </SpotlightCard>

          <SpotlightCard
            delay={0.16}
            className="rounded-xl border border-[#34204B] bg-[#190C2C]/92 p-4 hover:border-[#A855F7]"
          >
            <p className="font-mono text-2xl font-semibold text-[#FFFFFF] tabular-nums">
              <AnimatedCounter target={100000} prefix="₹" useIndianFormat durationMs={1050} />
            </p>
            <p className="mt-1 text-xs font-medium text-[#FFFFFF]">AWS Campus Award</p>
            <p className="mt-0.5 text-xs text-[#D4CFD9]/75">Student Builder Leader</p>
          </SpotlightCard>

          <SpotlightCard
            delay={0.24}
            className="rounded-xl border border-[#34204B] bg-[#190C2C]/92 p-4 hover:border-[#A855F7]"
          >
            <p className="font-mono text-2xl font-semibold text-[#FFFFFF] tabular-nums">
              <AnimatedCounter target={19} durationMs={1050} />
            </p>
            <p className="mt-1 text-xs font-medium text-[#FFFFFF]">Public GitHub Repos</p>
            <p className="mt-0.5 text-xs text-[#D4CFD9]/75">github.com/Ritesh302006</p>
          </SpotlightCard>

          <SpotlightCard
            delay={0.32}
            className="rounded-xl border border-[#34204B] bg-[#190C2C]/92 p-4 hover:border-[#A855F7]"
          >
            <p className="font-mono text-2xl font-semibold text-[#FFFFFF] tabular-nums">
              <AnimatedCounter target={2029} durationMs={1050} />
            </p>
            <p className="mt-1 text-xs font-medium text-[#FFFFFF]">Expected Graduation</p>
            <p className="mt-0.5 text-xs text-[#D4CFD9]/75">Computer Science Engg.</p>
          </SpotlightCard>
        </div>

        {/* Clean, stationary scroll cue (gentle hover nudge only, no infinite bounce) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.45, duration: 0.75, ease: CINEMA_EASE }}
          className="mt-8 flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll down to About section"
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#D4CFD9]/80 transition-colors duration-300 hover:text-[#A855F7]"
          >
            <span>Scroll to explore</span>
            <ChevronDown className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
