import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight, ExternalLink, Github, Globe, Info, X } from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { FEATURED_PROJECTS, LIVE_PROJECTS, type LiveProjectItem } from '../data/portfolioData';
import { filterProjectsByCategory, type ProjectEntry } from '../lib/portfolioLogic';
import { CINEMA_EASE, SectionHeading } from './MotionPrimitives';

const PROJECT_FILTERS: Array<{ id: 'all' | ProjectEntry['category']; label: string }> = [
  { id: 'all', label: 'All Projects' },
  { id: 'web-utilities', label: 'Web Utilities' },
  { id: 'ai-vision', label: 'AI & Vision' },
  { id: 'safety-social', label: 'Safety & AI' },
  { id: 'fitness-web', label: 'Web Engg.' },
];

function LiveProjectCard({ project, index }: { project: LiveProjectItem; index: number }) {
  const cardRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(cardRef, { once: true, amount: 'some' });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.85, delay: index * 0.09, ease: CINEMA_EASE }}
      onMouseMove={handleMouseMove}
      className="spotlight-surface group flex flex-col overflow-hidden rounded-2xl border border-[#34204B] bg-[#190C2C] hover:border-[#A855F7]"
    >
      {/* Cinematic clip-path masked image reveal + subtle hover scale */}
      <motion.div
        initial={{ clipPath: 'inset(0 0 100% 0)' }}
        animate={isInView ? { clipPath: 'inset(0 0 0% 0)' } : { clipPath: 'inset(0 0 100% 0)' }}
        transition={{ duration: 1.0, delay: index * 0.09 + 0.08, ease: CINEMA_EASE }}
        className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#34204B] bg-[#06020E]"
      >
        {!imgError ? (
          <img
            src={project.image}
            alt={`${project.title} preview thumbnail`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#321350] via-[#190C2C] to-[#06020E] p-6 text-center">
            <Globe className="h-8 w-8 text-[#A855F7]" />
            <span className="mt-2 font-display text-lg font-semibold text-[#FFFFFF]">
              {project.title}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#190C2C]/82 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-65"
        />
      </motion.div>

      {/* Card Body with staggered reveal */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.8, delay: index * 0.09 + 0.22, ease: CINEMA_EASE }}
        className="flex flex-1 flex-col p-6 sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[#D4CFD9]">{project.category}</span>
          <span className="font-mono font-medium text-[#A855F7]">{project.badge}</span>
        </div>

        <h3 className="mt-2.5 font-display text-2xl font-bold text-[#FFFFFF] transition-colors duration-300 group-hover:text-[#A855F7]">
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#D4CFD9]">
          {project.description}
        </p>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#34204B] pt-5">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-kinetic inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#A855F7] px-5 py-2.5 text-sm font-semibold text-[#06020E] shadow-[0_10px_24px_-12px_rgba(168,85,247,0.72)] hover:bg-[#D4CFD9]"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <span className="truncate font-mono text-xs text-[#D4CFD9]/65">
            {project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
          </span>
        </div>
      </motion.div>
    </motion.article>
  );
}

function CalculatorVectorArtwork() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#321350] via-[#190C2C] to-[#06020E] p-5">
      <div className="w-full max-w-[230px] rounded-xl border border-[#A855F7]/35 bg-[#06020E] p-3.5 shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#D4CFD9]">
          <span>SCIENTIFIC</span>
          <span className="text-[#A855F7]">RAD</span>
        </div>
        <div className="mt-2 rounded-lg border border-[#34204B] bg-[#190C2C] px-3 py-2 text-right font-mono">
          <div className="text-[10px] text-[#D4CFD9]/75">sin(45°) × √2</div>
          <div className="text-lg font-semibold text-[#FFFFFF] tabular-nums">1.0000</div>
        </div>
        <div className="mt-2.5 grid grid-cols-4 gap-1.5 font-mono text-[11px]">
          {['C', '(', ')', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+'].map(
            (key) => (
              <div
                key={key}
                className={`flex h-6 items-center justify-center rounded ${
                  ['÷', '×', '−', '+'].includes(key)
                    ? 'bg-[#321350] text-[#A855F7]'
                    : 'bg-[#190C2C] text-[#D4CFD9]'
                }`}
              >
                {key}
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

function SecondaryProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectEntry;
  index: number;
  onSelect: (project: ProjectEntry) => void;
}) {
  const cardRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(cardRef, { once: true, amount: 'some' });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.78, delay: index * 0.055, ease: CINEMA_EASE }}
      onMouseMove={handleMouseMove}
      className="spotlight-surface group flex flex-col overflow-hidden rounded-2xl border border-[#34204B] bg-[#190C2C] hover:border-[#A855F7]"
    >
      <motion.div
        initial={{ clipPath: 'inset(0 0 100% 0)' }}
        animate={isInView ? { clipPath: 'inset(0 0 0% 0)' } : { clipPath: 'inset(0 0 100% 0)' }}
        transition={{ duration: 0.92, delay: index * 0.055 + 0.06, ease: CINEMA_EASE }}
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#34204B] bg-[#06020E]"
      >
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
          />
        ) : project.id === 'calculator-pro' ? (
          <CalculatorVectorArtwork />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#321350] to-[#06020E] p-6 text-center">
            <span className="font-display text-lg font-semibold text-[#FFFFFF]">
              {project.title}
            </span>
          </div>
        )}
      </motion.div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs text-[#D4CFD9]/80">
          {project.categoryLabel}
          {project.highlight ? (
            <>
              <span aria-hidden="true"> · </span>
              <span className="text-[#A855F7]">{project.highlight}</span>
            </>
          ) : null}
        </p>

        <h3 className="mt-2 font-display text-xl font-semibold text-[#FFFFFF] transition-colors duration-300 group-hover:text-[#A855F7]">
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#D4CFD9]">{project.summary}</p>

        <p className="mt-4 border-t border-[#34204B] pt-3 font-mono text-xs text-[#D4CFD9]/75">
          {project.stack.join(' · ')}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-kinetic inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#A855F7] px-3.5 py-2 text-xs font-semibold text-[#06020E] hover:bg-[#D4CFD9]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
          )}

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-kinetic inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#34204B] bg-[#11071F] px-3.5 py-2 text-xs font-medium text-[#FFFFFF] hover:border-[#A855F7] hover:text-[#A855F7]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : (
            <span className="text-xs text-[#D4CFD9]/70">
              {project.repoStatusLabel || 'Local Build'}
            </span>
          )}

          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Inspect details for ${project.title}`}
            className="btn-kinetic ml-auto inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#34204B] px-3 py-2 text-xs font-medium text-[#D4CFD9] hover:border-[#A855F7] hover:text-[#FFFFFF]"
          >
            <Info className="h-3.5 w-3.5" />
            <span>Details</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsShowcase() {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectEntry['category']>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const visibleProjects = filterProjectsByCategory(FEATURED_PROJECTS, activeFilter);

  return (
    <section id="projects" className="relative border-b border-[#34204B] bg-[#11071F] py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_42%_at_50%_14%,rgba(50,19,80,0.38),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* PRIMARY HIGHLIGHT: 4 Deployed Live Projects in Modern 2-Column Grid */}
        <SectionHeading
          kicker="Deployed Applications"
          title="Featured Projects"
          description="Live applications built, deployed, and ready to explore—demonstrating real-world engineering beyond practice exercises."
        />

        <div
          data-testid="live-projects-grid"
          className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8"
        >
          {LIVE_PROJECTS.map((project, index) => (
            <LiveProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Divider & Secondary Archive of Additional Projects & Concepts */}
        <div className="mt-20 border-t border-[#34204B] pt-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              kicker="Additional Engineering Work"
              title="More Projects & Applied Concepts"
              description="Web utilities, computer vision prototypes, voice assistants, and competition entries."
            />

            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex shrink-0 flex-wrap items-center gap-1.5 rounded-xl border border-[#34204B] bg-[#190C2C] p-1.5 lg:flex-nowrap"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isSelected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`relative min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-300 ${
                      isSelected ? 'font-semibold text-[#06020E]' : 'text-[#D4CFD9] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="project-filter-bg"
                        transition={{ duration: 0.36, ease: CINEMA_EASE }}
                        className="absolute inset-0 rounded-lg bg-[#A855F7]"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            data-testid="projects-grid"
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <SecondaryProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Cinematic Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: CINEMA_EASE }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#06020E]/88 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.38, ease: CINEMA_EASE }}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#34204B] bg-[#190C2C] shadow-[0_30px_80px_rgba(6,2,14,0.95)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#34204B] px-6 py-4">
                <div>
                  <p className="text-xs text-[#A855F7]">{selectedProject.categoryLabel}</p>
                  <h3 id="project-modal-title" className="font-display text-xl font-bold text-[#FFFFFF]">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#34204B] text-[#D4CFD9] transition-colors duration-300 hover:border-[#A855F7] hover:text-[#FFFFFF]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6">
                {selectedProject.image && (
                  <div className="mb-5 aspect-[16/9] overflow-hidden rounded-xl border border-[#34204B] bg-[#06020E]">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <p className="text-sm leading-relaxed text-[#D4CFD9]">{selectedProject.details}</p>

                <div className="mt-5 border-t border-[#34204B] pt-4">
                  <p className="text-xs font-medium text-[#D4CFD9]/75">Technologies</p>
                  <p className="mt-1 font-mono text-xs text-[#A855F7]">
                    {selectedProject.stack.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-kinetic inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#A855F7] px-4 py-2 text-xs font-semibold text-[#06020E] hover:bg-[#D4CFD9]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Open Live Demo</span>
                    </a>
                  )}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-kinetic inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#34204B] bg-[#11071F] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:border-[#A855F7]"
                    >
                      <Github className="h-4 w-4" />
                      <span>View GitHub Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
