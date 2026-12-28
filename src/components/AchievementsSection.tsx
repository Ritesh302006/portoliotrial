import { useEffect, useState } from 'react';
import { Award, Eye, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolioData';
import { CINEMA_EASE, SectionHeading, SpotlightCard } from './MotionPrimitives';

const CATEGORIES: Array<'All' | AchievementItem['category']> = [
  'All',
  'Leadership',
  'Hackathon & Tech',
  'Academic & Science',
];

function CertificateVectorPreview({ item }: { item: AchievementItem }) {
  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#34204B] bg-gradient-to-br from-[#321350] via-[#190C2C] to-[#06020E] p-4 transition-colors duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#A855F7]/65">
      <div className="flex items-center justify-between font-mono text-[10px] text-[#A855F7]">
        <span>{item.credentialCode}</span>
        <span className="tabular-nums">{item.year}</span>
      </div>
      <div>
        <p className="text-[11px] text-[#D4CFD9]">{item.issuer}</p>
        <p className="mt-0.5 line-clamp-2 font-display text-sm font-semibold text-[#FFFFFF]">
          {item.title}
        </p>
      </div>
      <div className="flex items-center justify-between border-t border-[#34204B] pt-2 text-[10px] text-[#D4CFD9]">
        <span>Issued to Ritesh Kumar</span>
        <span className="font-medium text-[#A855F7]">Verified Record</span>
      </div>
    </div>
  );
}

export default function AchievementsSection() {
  const [category, setCategory] = useState<'All' | AchievementItem['category']>('All');
  const [previewItem, setPreviewItem] = useState<AchievementItem | null>(null);

  useEffect(() => {
    if (!previewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewItem]);

  const items =
    category === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === category);

  return (
    <section id="achievements" className="border-b border-[#34204B] bg-[#11071F] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker="Honors & Certifications"
            accentClass="text-[#A855F7]"
            title="Achievements & Recognitions"
            description="Milestones across cloud student leadership, hackathons, technical competitions, and science Olympiads."
          />

          <div
            role="group"
            aria-label="Filter achievements"
            className="flex flex-wrap gap-1.5 rounded-xl border border-[#34204B] bg-[#190C2C] p-1.5"
          >
            {CATEGORIES.map((cat) => {
              const isCat = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`relative min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    isCat ? 'font-semibold text-[#06020E]' : 'text-[#D4CFD9] hover:text-[#FFFFFF]'
                  }`}
                >
                  {isCat && (
                    <motion.span
                      layoutId="achievement-filter-pill"
                      transition={{ duration: 0.36, ease: CINEMA_EASE }}
                      className="absolute inset-0 rounded-lg bg-[#A855F7]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <SpotlightCard
              key={item.id}
              as="article"
              delay={idx * 0.04}
              className="group flex flex-col rounded-2xl border border-[#34204B] bg-[#190C2C] p-5 hover:border-[#A855F7]"
            >
              <CertificateVectorPreview item={item} />

              <div className="mt-4 flex-1">
                <p className="text-xs text-[#D4CFD9]">
                  {item.category} · <span className="tabular-nums">{item.year}</span>
                </p>
                <h3 className="mt-1.5 font-display text-base font-semibold text-[#FFFFFF]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#D4CFD9]">{item.summary}</p>
              </div>

              <button
                type="button"
                onClick={() => setPreviewItem(item)}
                className="btn-kinetic mt-4 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#34204B] bg-[#06020E] px-3 py-2 text-xs font-medium text-[#D4CFD9] transition-colors hover:border-[#A855F7] hover:bg-[#321350]/60 hover:text-[#FFFFFF]"
              >
                <Eye className="h-3.5 w-3.5 text-[#A855F7]" />
                <span>Preview Credential</span>
              </button>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Animated Certificate Lightbox Modal */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#06020E]/85 p-4 backdrop-blur-sm"
            onClick={() => setPreviewItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.38, ease: CINEMA_EASE }}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#34204B] bg-[#190C2C] shadow-2xl shadow-[#06020E]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#34204B] px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <Award className="h-5 w-5 text-[#A855F7]" />
                  <h3 id="certificate-modal-title" className="font-display text-lg font-semibold text-[#FFFFFF]">
                    Credential Preview
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close credential preview"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#34204B] bg-[#06020E] text-[#D4CFD9] transition-colors hover:border-[#A855F7] hover:text-[#FFFFFF]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6">
                <div className="rounded-2xl border border-[#A855F7]/40 bg-gradient-to-br from-[#321350] via-[#190C2C] to-[#06020E] p-7">
                  <div className="flex items-center justify-between font-mono text-xs text-[#A855F7]">
                    <span>{previewItem.credentialCode}</span>
                    <span className="tabular-nums">{previewItem.year}</span>
                  </div>
                  <p className="mt-5 text-xs font-medium text-[#D4CFD9]">Presented To</p>
                  <p className="font-display text-2xl font-bold text-[#FFFFFF]">Ritesh Kumar</p>

                  <p className="mt-5 text-xs font-medium text-[#D4CFD9]">Recognition</p>
                  <h4 className="font-display text-xl font-semibold text-[#A855F7]">
                    {previewItem.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#D4CFD9]">
                    {previewItem.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#34204B] pt-4 text-xs text-[#D4CFD9]">
                    <span>Issued by {previewItem.issuer}</span>
                    <span>Category: {previewItem.category}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
