import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Brain, Cloud, Code2, Layout, Server, Wrench } from 'lucide-react';
import { EXPLORING_TOPICS, SKILL_GROUPS } from '../data/portfolioData';
import { CINEMA_EASE, SectionHeading, SpotlightCard } from './MotionPrimitives';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  'ai-ml': Brain,
  cloud: Cloud,
  tools: Wrench,
};

export default function SkillsSection() {
  const [activeGroupId, setActiveGroupId] = useState(SKILL_GROUPS[0].id);
  const currentGroup = SKILL_GROUPS.find((g) => g.id === activeGroupId) || SKILL_GROUPS[0];
  const ActiveIcon = CATEGORY_ICONS[currentGroup.id] || Code2;

  return (
    <section
      id="skills"
      className="relative border-b border-[#34204B] bg-[#190C2C]/35 py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_40%_at_92%_18%,rgba(50,19,80,0.42),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Technical Capabilities"
          title="Skills Across Full-Stack, AI & Cloud"
          description="Six core domains spanning languages, web engineering, backend workflows, machine learning, cloud computing, and developer tooling."
        />

        {/* All 6 Skill Categories as Visual Interactive Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id] || Code2;
            const isActive = group.id === activeGroupId;
            return (
              <SpotlightCard
                key={group.id}
                delay={idx * 0.055}
                className={`group flex flex-col rounded-2xl border p-6 ${
                  isActive
                    ? 'border-[#A855F7] bg-[#190C2C] shadow-[0_0_28px_-12px_rgba(168,85,247,0.4)]'
                    : 'border-[#34204B] bg-[#190C2C] hover:border-[#A855F7]/80'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveGroupId(group.id)}
                  className="flex h-full flex-col text-left"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#321350] text-[#A855F7] transition-colors duration-300 group-hover:bg-[#A855F7] group-hover:text-[#06020E]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-[#D4CFD9]/75 tabular-nums">
                      {group.items.length} skills
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-[#FFFFFF]">
                    {group.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#D4CFD9]/80">
                    {group.description}
                  </p>

                  <p className="mt-4 border-t border-[#34204B] pt-3.5 text-xs leading-relaxed text-[#D4CFD9]">
                    {group.items.map((item, i) => (
                      <span key={item.name}>
                        <span className="font-medium text-[#FFFFFF]">{item.name}</span>
                        {i < group.items.length - 1 ? (
                          <span aria-hidden="true" className="mx-1.5 text-[#A855F7]">
                            ·
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </p>
                </button>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Detailed Proficiency Breakdown + Calm Editorial Domain Panel */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          <SpotlightCard className="flex flex-col rounded-2xl border border-[#34204B] bg-[#190C2C] p-6 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentGroup.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.36, ease: CINEMA_EASE }}
                className="flex flex-1 flex-col"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#34204B] pb-4">
                  <div>
                    <p className="text-xs font-medium text-[#A855F7]">Selected Domain Breakdown</p>
                    <h3 className="font-display text-xl font-semibold text-[#FFFFFF]">
                      {currentGroup.label}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#D4CFD9]/75 tabular-nums">
                    {currentGroup.items.length} technologies
                  </span>
                </div>

                <div className="mt-6 flex-1 space-y-5">
                  {currentGroup.items.map((skill, idx) => (
                    <div key={`${currentGroup.id}-${skill.name}`}>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-sm font-semibold text-[#FFFFFF]">{skill.name}</span>
                        <span className="font-mono text-xs text-[#A855F7]">{skill.levelLabel}</span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#06020E]">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: skill.progress / 100 }}
                          transition={{ duration: 0.78, delay: idx * 0.05, ease: CINEMA_EASE }}
                          style={{ transformOrigin: 'left center' }}
                          className="h-full w-full rounded-full bg-gradient-to-r from-[#321350] via-[#A855F7] to-[#D4CFD9]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 border-t border-[#34204B] pt-4">
              <p className="text-xs font-semibold text-[#FFFFFF]">Currently Exploring</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#D4CFD9]">
                Data Structures &amp; Algorithms · Cloud Computing · Cybersecurity · Agentic AI · Natural Language Processing
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard
            delay={0.1}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#34204B] bg-[#190C2C] lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[#34204B] px-6 py-4">
              <span className="text-xs font-medium text-[#FFFFFF]">Domain Focus</span>
              <span className="font-mono text-xs text-[#A855F7]">{currentGroup.label}</span>
            </div>

            <div className="relative flex-1 bg-gradient-to-br from-[#06020E] via-[#11071F] to-[#321350]/45 p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentGroup.id}
                  initial={{ opacity: 0, clipPath: 'inset(0 0 12% 0)' }}
                  animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
                  exit={{ opacity: 0, clipPath: 'inset(8% 0 0 0)' }}
                  transition={{ duration: 0.42, ease: CINEMA_EASE }}
                  className="flex h-full flex-col justify-between gap-6"
                >
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#A855F7]/40 bg-[#321350]/70 text-[#A855F7]">
                      <ActiveIcon className="h-6 w-6" />
                    </div>
                    <h4 className="mt-4 font-display text-2xl font-semibold text-[#FFFFFF]">
                      {currentGroup.label}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#D4CFD9]">
                      {currentGroup.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-[#34204B] pt-4">
                    <div>
                      <p className="font-mono text-xl font-semibold text-[#A855F7] tabular-nums">
                        0{SKILL_GROUPS.findIndex((g) => g.id === currentGroup.id) + 1} / 0{SKILL_GROUPS.length}
                      </p>
                      <p className="text-xs text-[#D4CFD9]/75">Capability Track</p>
                    </div>
                    <div>
                      <p className="font-mono text-xl font-semibold text-[#FFFFFF] tabular-nums">
                        {currentGroup.items.length}
                      </p>
                      <p className="text-xs text-[#D4CFD9]/75">Core Technologies</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="border-t border-[#34204B] p-6">
              <p className="text-xs font-semibold text-[#FFFFFF]">Active Focus Areas</p>
              <div className="mt-2.5 grid gap-2">
                {EXPLORING_TOPICS.slice(0, 3).map((topic) => (
                  <p key={topic.title} className="text-xs leading-relaxed text-[#D4CFD9]">
                    <span className="font-medium text-[#FFFFFF]">{topic.title}:</span>{' '}
                    {topic.description}
                  </p>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
