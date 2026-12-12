import { useState } from 'react';
import { motion } from 'motion/react';
import { EXPLORING_TOPICS, SKILL_GROUPS } from '../data/portfolioData';
import { EASE_CURVE, SectionHeading, SpotlightCard } from './MotionPrimitives';
import SkillsThreeScene from './SkillsThreeScene';

export default function SkillsSection() {
  const [activeGroupId, setActiveGroupId] = useState(SKILL_GROUPS[0].id);
  const currentGroup = SKILL_GROUPS.find((g) => g.id === activeGroupId) || SKILL_GROUPS[0];

  return (
    <section id="skills" className="border-b border-white/10 bg-[#060a16] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Technical Capabilities"
          title="Skills, Core Stack & Active Exploration"
          description="Grounded proficiency across languages, web interfaces, computer vision, and cloud tooling—presented honestly by real project usage."
        />

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Interactive Skill Category Switcher & Compositor-Animated Progress */}
          <SpotlightCard className="flex flex-col rounded-2xl border border-white/10 bg-[#090f20] p-6 lg:col-span-7">
            <div
              role="tablist"
              aria-label="Technical skill categories"
              className="flex flex-wrap gap-1.5 border-b border-white/10 pb-4"
            >
              {SKILL_GROUPS.map((group) => {
                const isSelected = group.id === activeGroupId;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveGroupId(group.id)}
                    className={`relative min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isSelected ? 'text-slate-950' : 'bg-[#060a16] text-slate-300 hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="skill-tab-bg"
                        transition={{ duration: 0.24, ease: EASE_CURVE }}
                        className="absolute inset-0 rounded-lg bg-cyan-500"
                      />
                    )}
                    <span className="relative z-10">{group.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex-1 space-y-5">
              {currentGroup.items.map((skill, idx) => (
                <div key={`${currentGroup.id}-${skill.name}`}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm font-semibold text-white">{skill.name}</span>
                    <span className="font-mono text-xs text-cyan-300">{skill.levelLabel}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800/90">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: skill.progress / 100 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.65, delay: idx * 0.05, ease: EASE_CURVE }}
                      style={{
                        backgroundColor: currentGroup.accent,
                        transformOrigin: 'left center',
                      }}
                      className="h-full w-full rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs font-semibold text-slate-300">Currently Exploring</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Data Structures &amp; Algorithms · Cloud Computing · Cybersecurity · Agentic AI · Natural Language Processing
              </p>
            </div>
          </SpotlightCard>

          {/* Right: 3D Tech Constellation */}
          <SpotlightCard
            delay={0.1}
            className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#090f20] lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <span className="text-xs font-medium text-slate-200">3D Tech Constellation</span>
              <span className="font-mono text-xs text-cyan-300">{currentGroup.label}</span>
            </div>
            <div className="relative min-h-[280px] flex-1 bg-[#070b17]">
              <SkillsThreeScene activeCategory={activeGroupId} />
            </div>
            <div className="border-t border-white/10 p-5">
              <p className="text-xs font-medium text-slate-200">Focus Areas</p>
              <div className="mt-2.5 grid gap-2">
                {EXPLORING_TOPICS.slice(0, 3).map((topic) => (
                  <p key={topic.title} className="text-xs text-slate-400">
                    <span className="font-medium text-slate-200">{topic.title}:</span>{' '}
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
