import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import HeroThreeScene from './HeroThreeScene';
import {
  AnimatedCounter,
  EASE_CURVE,
  KineticLetters,
  KineticWords,
  SpotlightCard,
} from './MotionPrimitives';
import { HERO_DISCIPLINES, SOCIAL_LINKS } from '../data/portfolioData';

const HERO_PHOTO_URL = '/assets/aistudio/WhatsApp_Image_2026-07-28_at_3.47.08_PM_7b1169c6.jpeg';

const HERO_ROLES = [
  'Computer Science Engineering Student',
  'AI & ML Enthusiast',
  'Software Developer',
  'AWS Student Leader',
];

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_CURVE },
  },
};

export default function Hero() {
  const [disciplineIndex, setDisciplineIndex] = useState(0);
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [bgPhotoFailed, setBgPhotoFailed] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollProgressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgTranslateY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setDisciplineIndex((prev) => (prev + 1) % HERO_DISCIPLINES.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const roleInterval = window.setInterval(() => {
      setActiveRoleIdx((prev) => (prev + 1) % HERO_ROLES.length);
    }, 1800);
    return () => window.clearInterval(roleInterval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const ratio = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
      scrollProgressRef.current = ratio;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentDiscipline = HERO_DISCIPLINES[disciplineIndex];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden border-b border-white/10 bg-[#050811] pt-24 pb-14 sm:pt-28 lg:min-h-[820px] lg:pt-32 lg:pb-16"
    >
      {/* Layer 1: User's Real Portrait Photo as Top Website Background with Scroll Parallax */}
      <motion.div
        style={{ y: bgTranslateY, scale: bgScale }}
        initial={{ opacity: 0, scale: 1.07 }}
        animate={{ opacity: 1, scale: 1.02 }}
        transition={{ duration: 0.9, ease: EASE_CURVE }}
        className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full overflow-hidden lg:w-[68%]"
      >
        {!bgPhotoFailed ? (
          <img
            src={HERO_PHOTO_URL}
            alt="Ritesh Kumar portrait background"
            referrerPolicy="no-referrer"
            onError={() => setBgPhotoFailed(true)}
            className="h-full w-full object-cover object-[center_16%] brightness-[0.82] contrast-[1.08] saturate-[0.85]"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#0c1a36] via-[#070d1f] to-[#050811]" />
        )}

        {/* Measured multi-stop scrims keeping portrait crisp while ensuring >= 4.5:1 text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050811]/95 via-[#050811]/72 to-[#050811]/40 lg:from-[#050811] lg:via-[#050811]/45 lg:to-[#050811]/75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#050811]/75 via-transparent to-[#050811]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_55%_28%,transparent_18%,rgba(5,8,17,0.68)_78%)]"
        />
      </motion.div>

      {/* Architectural Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 z-[1] opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 z-[1] h-[440px] w-[440px] rounded-full bg-cyan-500/10 blur-3xl"
      />

      {/* Layer 2: Full-Hero Interactive Three.js Multi-Object Spatial Atmosphere */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        <HeroThreeScene scrollProgressRef={scrollProgressRef} />
      </div>

      {/* Layer 3: Foreground Typographic Hierarchy & Metrics */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Hierarchy with Kinetic Word & Letter Choreography */}
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col justify-center lg:col-span-7"
          >
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: EASE_CURVE }}
              className="text-sm font-medium tracking-wide text-cyan-300"
            >
              <KineticWords text="Computer Science Engineering · JMIT Radaur" immediate stagger={0.035} />
            </motion.p>

            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              <KineticWords text="Hi, I'm" immediate delay={0.05} stagger={0.06} />{' '}
              <KineticLetters
                text="Ritesh Kumar"
                delay={0.14}
                stagger={0.032}
                letterClassName="text-shimmer bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text text-transparent"
              />
            </h1>

            <p className="mt-4 max-w-2xl font-display text-xl font-medium text-slate-100 sm:text-2xl">
              <KineticWords
                text="Building Intelligent Solutions. Exploring the Future of Technology."
                immediate
                delay={0.28}
                stagger={0.04}
              />
            </p>

            {/* Staggered & Sequentially Highlighted Role Line */}
            <motion.p
              variants={heroItemVariants}
              className="mt-4 flex max-w-2xl flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-relaxed sm:text-base"
            >
              {HERO_ROLES.map((role, idx) => (
                <span key={role} className="inline-flex items-center gap-2">
                  <motion.span
                    animate={{
                      color: activeRoleIdx === idx ? '#67e8f9' : '#cbd5e1',
                      y: activeRoleIdx === idx ? -1 : 0,
                    }}
                    transition={{ duration: 0.28, ease: EASE_CURVE }}
                    className="font-medium"
                  >
                    {role}
                  </motion.span>
                  {idx < HERO_ROLES.length - 1 && (
                    <span aria-hidden="true" className="text-slate-600">
                      |
                    </span>
                  )}
                </span>
              ))}
            </motion.p>

            {/* Dynamic character-animated cycling discipline line */}
            <motion.div
              variants={heroItemVariants}
              className="mt-5 flex flex-wrap items-center gap-2.5 text-sm text-slate-200"
            >
              <span className="text-slate-400">Focused on</span>
              <div className="relative flex h-7 min-w-[260px] items-center overflow-hidden" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={currentDiscipline}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={{
                      hidden: {},
                      visible: { transition: { staggerChildren: 0.018 } },
                      exit: { opacity: 0, y: -10, transition: { duration: 0.14 } },
                    }}
                    className="inline-flex items-center font-mono text-sm font-semibold text-cyan-300"
                  >
                    {Array.from(currentDiscipline).map((char, idx) => (
                      <motion.span
                        key={`${currentDiscipline}-${idx}`}
                        variants={{
                          hidden: { opacity: 0, y: 10 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: { duration: 0.2, ease: EASE_CURVE },
                          },
                        }}
                        className="inline-block"
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </motion.span>
                    ))}
                    <motion.span
                      aria-hidden="true"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
                      className="ml-1 inline-block h-4 w-[2px] bg-cyan-300"
                    />
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Primary Action Buttons */}
            <motion.div variants={heroItemVariants} className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="btn-kinetic inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_10px_30px_-10px_rgba(34,211,238,0.65)] hover:bg-cyan-400 whitespace-nowrap shrink-0"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={heroItemVariants}
              className="mt-8 flex flex-wrap items-center gap-3.5 border-t border-white/15 pt-6"
            >
              <span className="text-xs font-medium text-slate-300">Connect</span>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ritesh Kumar GitHub Profile"
                className="btn-kinetic inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#070c1a]/80 px-3.5 py-2 text-xs font-medium text-slate-100 hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ritesh Kumar LinkedIn Profile"
                className="btn-kinetic inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#070c1a]/80 px-3.5 py-2 text-xs font-medium text-slate-100 hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href="#contact"
                aria-label="Send an email message to Ritesh Kumar"
                className="btn-kinetic inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#070c1a]/80 px-3.5 py-2 text-xs font-medium text-slate-100 hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Open Stage showcasing the background portrait and multi-object 3D scene unobscured */}
          <div aria-hidden="true" className="hidden lg:block lg:col-span-5 lg:min-h-[470px]" />
        </div>

        {/* Full-Width Key Metrics Strip with Animated Counters */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-8 md:grid-cols-4">
          <SpotlightCard delay={0.08} className="rounded-xl border border-white/10 bg-[#080f20]/90 p-4 hover:-translate-y-0.5 hover:border-cyan-400/40">
            <p className="font-mono text-2xl font-semibold text-white">
              <AnimatedCounter target={9.68} decimals={2} durationMs={650} />
            </p>
            <p className="mt-1 text-xs font-medium text-slate-200">First Semester SGPA</p>
            <p className="mt-0.5 text-xs text-slate-400">B.Tech CSE · JMIT Radaur</p>
          </SpotlightCard>

          <SpotlightCard delay={0.12} className="rounded-xl border border-white/10 bg-[#080f20]/90 p-4 hover:-translate-y-0.5 hover:border-cyan-400/40">
            <p className="font-mono text-2xl font-semibold text-white">
              <AnimatedCounter target={100000} prefix="₹" useIndianFormat durationMs={650} />
            </p>
            <p className="mt-1 text-xs font-medium text-slate-200">AWS Campus Award</p>
            <p className="mt-0.5 text-xs text-slate-400">Student Builder Leader</p>
          </SpotlightCard>

          <SpotlightCard delay={0.16} className="rounded-xl border border-white/10 bg-[#080f20]/90 p-4 hover:-translate-y-0.5 hover:border-cyan-400/40">
            <p className="font-mono text-2xl font-semibold text-white">
              <AnimatedCounter target={19} durationMs={650} />
            </p>
            <p className="mt-1 text-xs font-medium text-slate-200">Public GitHub Repos</p>
            <p className="mt-0.5 text-xs text-slate-400">github.com/Ritesh302006</p>
          </SpotlightCard>

          <SpotlightCard delay={0.2} className="rounded-xl border border-white/10 bg-[#080f20]/90 p-4 hover:-translate-y-0.5 hover:border-cyan-400/40">
            <p className="font-mono text-2xl font-semibold text-white">
              <AnimatedCounter target={2029} durationMs={650} />
            </p>
            <p className="mt-1 text-xs font-medium text-slate-200">Expected Graduation</p>
            <p className="mt-0.5 text-xs text-slate-400">Computer Science Engg.</p>
          </SpotlightCard>
        </div>

        {/* Scroll Indicator Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="mt-8 flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll down to About section"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
