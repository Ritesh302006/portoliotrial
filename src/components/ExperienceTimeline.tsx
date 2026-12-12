import { EXPERIENCES, type ExperienceItem } from '../data/portfolioData';
import { SectionHeading, SpotlightCard } from './MotionPrimitives';

function OrganizationMark({ badgeKey }: { badgeKey: ExperienceItem['badgeKey'] }) {
  if (badgeKey === 'aws-sbgl' || badgeKey === 'aws-campus') {
    return (
      <svg
        viewBox="0 0 40 40"
        className="h-10 w-10 transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="10" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.45" />
        <path
          d="M11 24c5.5 4.2 12.5 4.2 18 0"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M26.5 22.5l3 1.2-1.2 3"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="20"
          y="18"
          textAnchor="middle"
          fill="#f8fafc"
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
        className="h-10 w-10 transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="10" fill="#0f172a" stroke="#10b981" strokeOpacity="0.45" />
        <text
          x="20"
          y="24"
          textAnchor="middle"
          fill="#34d399"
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
      className="h-10 w-10 transition-transform duration-200 group-hover:scale-105"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#0f172a" stroke="#818cf8" strokeOpacity="0.45" />
      <path d="M16 14l-5 6 5 6" fill="none" stroke="#38bdf8" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 14l5 6-5 6" fill="none" stroke="#818cf8" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="border-b border-white/10 bg-[#050811] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Experience & Leadership"
          title="Leading Technical Communities & Builder Cohorts"
          description="Organizing cloud workshops, competitive programming outreach, and developer sessions across campus."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {EXPERIENCES.map((exp, index) => (
            <SpotlightCard
              key={exp.id}
              as="article"
              delay={index * 0.08}
              className="group rounded-2xl border border-white/10 bg-[#090f20] p-6 hover:-translate-y-1 hover:border-cyan-400/45"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <OrganizationMark badgeKey={exp.badgeKey} />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white transition-colors group-hover:text-cyan-200">
                      {exp.role}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {exp.organization} · <span className="font-mono text-cyan-300">{exp.period}</span>
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  0{index + 1}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-300">
                {exp.responsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
