import { motion } from 'motion/react';
import { Award, Code2, Github, GraduationCap, Linkedin, Mail, MapPin } from 'lucide-react';
import { ABOUT_PARAGRAPHS, ABOUT_STATS, EXPLORING_TOPICS, SOCIAL_LINKS } from '../data/portfolioData';
import { AnimatedCounter, CINEMA_EASE, SectionHeading, SpotlightCard } from './MotionPrimitives';

function renderAnimatedStatValue(value: string) {
  if (value === '9.68') return <AnimatedCounter target={9.68} decimals={2} />;
  if (value === '2029') return <AnimatedCounter target={2029} />;
  if (value === '4+') return <AnimatedCounter target={4} suffix="+" />;
  if (value === '19+') return <AnimatedCounter target={19} suffix="+" />;
  return value;
}

const HIGHLIGHTS = [
  {
    icon: Award,
    title: 'Cloud & Campus Leadership',
    detail: 'AWS Student Builder Group Leader & ₹1,00,000 AWS Student Builder Campus Award recipient.',
  },
  {
    icon: Code2,
    title: 'Applied Builder Mindset',
    detail: 'Shipping live web utilities, computer vision prototypes, and interactive browser apps openly.',
  },
];

export default function AboutEducation() {
  return (
    <section id="about" className="relative border-b border-[#34204B] bg-[#11071F] py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_40%_at_8%_16%,rgba(50,19,80,0.38),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="About & Academic Foundation"
          title="Engineering Practical Systems from First Principles"
          description="Combining computer science fundamentals with hands-on full-stack development, AI exploration, and community leadership."
        />

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Bio + Highlights + Stats + Links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.85, ease: CINEMA_EASE }}
            className="flex flex-col justify-between space-y-6 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-[#D4CFD9]">
              {ABOUT_PARAGRAPHS.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <SpotlightCard
                    key={item.title}
                    delay={idx * 0.06}
                    className="rounded-xl border border-[#34204B] bg-[#190C2C] p-5 hover:border-[#A855F7]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#321350] text-[#A855F7]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-display text-sm font-semibold text-[#FFFFFF]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#D4CFD9]">{item.detail}</p>
                  </SpotlightCard>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {ABOUT_STATS.map((stat, index) => (
                <SpotlightCard
                  key={stat.label}
                  delay={index * 0.05}
                  className="rounded-xl border border-[#34204B] bg-[#190C2C] p-4 hover:border-[#A855F7]"
                >
                  <p className="font-mono text-xl font-semibold text-[#A855F7] tabular-nums">
                    {renderAnimatedStatValue(stat.value)}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#FFFFFF]">{stat.label}</p>
                </SpotlightCard>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-kinetic inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#34204B] bg-[#190C2C] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:border-[#A855F7] hover:text-[#A855F7]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub · Ritesh302006</span>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-kinetic inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#34204B] bg-[#190C2C] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:border-[#A855F7] hover:text-[#A855F7]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn Profile</span>
              </a>
              <a
                href="#contact"
                className="btn-kinetic inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#34204B] bg-[#190C2C] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:border-[#A855F7] hover:text-[#A855F7]"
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
              className="flex h-full flex-col rounded-2xl border border-[#34204B] bg-[#190C2C] p-6 hover:border-[#A855F7] sm:p-7"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#321350] text-[#A855F7]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#FFFFFF]">Education</h3>
                  <p className="text-xs text-[#D4CFD9]/75">Undergraduate Degree Track</p>
                </div>
              </div>

              <div className="mt-6 flex-1 space-y-6 border-t border-[#34204B] pt-6">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-[#FFFFFF]">
                      B.Tech in Computer Science Engineering
                    </h4>
                    <span className="font-mono text-xs text-[#A855F7] tabular-nums">
                      2025 – 2029
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#D4CFD9]">
                    Seth Jai Prakash Mukand Lal Institute of Engineering and Technology (JMIT)
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#D4CFD9]/75">
                    <MapPin className="h-3.5 w-3.5 text-[#A855F7]" />
                    <span>Radaur, Haryana, India</span>
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[#34204B] bg-[#06020E]/70 p-4">
                    <div>
                      <p className="text-xs text-[#D4CFD9]/75">First Semester SGPA</p>
                      <p className="mt-1 font-mono text-lg font-semibold text-[#A855F7] tabular-nums">
                        <AnimatedCounter target={9.68} decimals={2} suffix=" / 10" />
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#D4CFD9]/75">Expected Graduation</p>
                      <p className="mt-1 font-mono text-lg font-semibold text-[#FFFFFF] tabular-nums">
                        <AnimatedCounter target={2029} />
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#34204B] pt-5">
                  <h4 className="text-xs font-semibold tracking-wide text-[#FFFFFF]">
                    Focus Areas &amp; Learning Track
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#D4CFD9]">
                    {EXPLORING_TOPICS.slice(0, 4).map((topic) => (
                      <li key={topic.title} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A855F7]"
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
