import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { EXPERIENCES, type ExperienceItem } from '../data/portfolioData';
import { CINEMA_EASE, SectionHeading, SpotlightCard } from './MotionPrimitives';

function OrganizationMark({ badgeKey }: { badgeKey: ExperienceItem['badgeKey'] }) {
  if (badgeKey === 'aws-sbgl' || badgeKey === 'aws-campus') {
    return (
      <svg
        viewBox="0 0 40 40"
        className="h-11 w-11 shrink-0 transition-opacity duration-300 group-hover:opacity-90"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="10" fill="#11071F" stroke="#A855F7" strokeOpacity="0.6" />
        <path
          d="M11 24c5.5 4.2 12.5 4.2 18 0"
          fill="none"
          stroke="#A855F7"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M26.5 22.5l3 1.2-1.2 3"
          fill="none"
          stroke="#A855F7"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="20"
          y="18"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9"
          fontWeight="700"
          fontFamily="monospace"
        >
          AWS
        </text>
      </svg>
    );
  }

  if (badgeKey === 'gfg') {
    return (
      <svg
        viewBox="0 0 40 40"
        className="h-11 w-11 shrink-0 transition-opacity duration-300 group-hover:opacity-90"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="10" fill="#11071F" stroke="#A855F7" strokeOpacity="0.6" />
        <text
          x="20"
          y="24"
          textAnchor="middle"
          fill="#D4CFD9"
          fontSize="11"
          fontWeight="700"
          fontFamily="monospace"
        >
          GfG
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 40 40"
      className="h-11 w-11 shrink-0 transition-opacity duration-300 group-hover:opacity-90"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#11071F" stroke="#A855F7" strokeOpacity="0.6" />
      <path d="M16 14l-5 6 5 6" fill="none" stroke="#A855F7" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 14l5 6-5 6" fill="none" stroke="#D4CFD9" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ExperienceTimeline() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const railInView = useInView(timelineRef, { once: true, amount: 'some' });

  return (
    <section id="experience" className="relative border-b border-[#34204B] bg-[#190C2C]/35 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Experience & Leadership"
          title="Leading Technical Communities & Builder Cohorts"
          description="Organizing cloud workshops, competitive programming outreach, and developer sessions across campus."
        />

        <div ref={timelineRef} className="relative mt-12">
          {/* Scroll-drawn vertical purple timeline rail on desktop */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            animate={railInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.15, ease: CINEMA_EASE }}
            style={{ transformOrigin: 'top center' }}
            className="hidden md:block md:absolute md:left-6 md:top-4 md:bottom-4 md:w-px md:bg-gradient-to-b md:from-[#A855F7] md:via-[#34204B] md:to-transparent"
          />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, index) => (
              <div key={exp.id} className="relative md:pl-16">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="hidden md:flex md:absolute md:left-[18px] md:top-8 md:h-3 md:w-3 md:rounded-full md:border-2 md:border-[#A855F7] md:bg-[#11071F]"
                />

                <SpotlightCard
                  as="article"
                  delay={index * 0.08}
                  className="group rounded-2xl border border-[#34204B] bg-[#190C2C] p-6 hover:border-[#A855F7]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <OrganizationMark badgeKey={exp.badgeKey} />
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#FFFFFF] transition-colors group-hover:text-[#A855F7]">
                          {exp.role}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#D4CFD9]">
                          {exp.organization}
                          <span aria-hidden="true"> · </span>
                          <span className="font-mono text-[#A855F7]">{exp.period}</span>
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#D4CFD9]/60 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <ul className="mt-5 grid gap-2.5 border-t border-[#34204B] pt-4 text-sm leading-relaxed text-[#D4CFD9] sm:grid-cols-2 lg:grid-cols-3">
                    {exp.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A855F7]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
