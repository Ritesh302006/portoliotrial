import { motion } from 'motion/react';
import { Github, GraduationCap, Linkedin, Mail, MapPin } from 'lucide-react';
import { ABOUT_PARAGRAPHS, ABOUT_STATS, EXPLORING_TOPICS, SOCIAL_LINKS } from '../data/portfolioData';
import { AnimatedCounter, EASE_CURVE, SectionHeading, SpotlightCard } from './MotionPrimitives';

function renderAnimatedStatValue(value: string) {
  if (value === '9.68') return <AnimatedCounter target={9.68} decimals={2} />;
  if (value === '2029') return <AnimatedCounter target={2029} />;
  if (value === '4+') return <AnimatedCounter target={4} suffix="+" />;
  if (value === '19+') return <AnimatedCounter target={19} suffix="+" />;
  return value;
}

export default function AboutEducation() {
  return (
    <section id="about" className="border-b border-white/10 bg-[#060a16] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="About & Academic Foundation"
          title="Engineering Practical Systems from First Principles"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Bio + Animated Stats + Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_CURVE }}
            className="space-y-5 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              {ABOUT_PARAGRAPHS.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
              {ABOUT_STATS.map((stat, index) => (
                <SpotlightCard
                  key={stat.label}
                  delay={index * 0.06}
                  className="rounded-xl border border-white/10 bg-[#0b1224] p-3.5 hover:-translate-y-0.5 hover:border-cyan-400/40"
                >
                  <p className="font-mono text-xl font-semibold text-cyan-300 tabular-nums">
                    {renderAnimatedStatValue(stat.value)}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-200">{stat.label}</p>
                </SpotlightCard>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-kinetic inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0b1224] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Github className="h-4 w-4" />
                <span>GitHub · Ritesh302006</span>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-kinetic inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0b1224] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn Profile</span>
              </a>
              <a
                href="#contact"
                className="btn-kinetic inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0b1224] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Mail className="h-4 w-4" />
                <span>Get in Touch</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Education Card */}
          <div id="education" className="lg:col-span-5">
            <SpotlightCard
              delay={0.12}
              className="rounded-2xl border border-white/10 bg-[#0a1020] p-6 hover:border-cyan-400/35 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">Education</h3>
                  <p className="text-xs text-slate-400">Undergraduate Degree Track</p>
                </div>
              </div>

              <div className="mt-6 space-y-6 border-t border-white/10 pt-6">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-white">
                      B.Tech in Computer Science Engineering
                    </h4>
                    <span className="font-mono text-xs text-cyan-300 tabular-nums">
                      2025 – 2029
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-300">
                    Seth Jai Prakash Mukand Lal Institute of Engineering and Technology (JMIT)
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Radaur, Haryana, India</span>
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#060a16] p-3.5">
                    <div>
                      <p className="text-xs text-slate-400">First Semester SGPA</p>
                      <p className="mt-0.5 font-mono text-lg font-semibold text-emerald-300 tabular-nums">
                        <AnimatedCounter target={9.68} decimals={2} suffix=" / 10" />
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Expected Graduation</p>
                      <p className="mt-0.5 font-mono text-lg font-semibold text-white tabular-nums">
                        <AnimatedCounter target={2029} />
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <h4 className="text-xs font-semibold tracking-wide text-slate-300">
                    Currently Exploring
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                    {EXPLORING_TOPICS.slice(0, 4).map((topic) => (
                      <li key={topic.title} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                        />
                        <span>{topic.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
