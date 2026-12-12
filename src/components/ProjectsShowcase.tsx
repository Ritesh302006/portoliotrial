import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ExternalLink, Github, Info, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { filterProjectsByCategory, type ProjectEntry } from '../lib/portfolioLogic';
import { EASE_CURVE, SectionHeading } from './MotionPrimitives';

const PROJECT_FILTERS: Array<{ id: 'all' | ProjectEntry['category']; label: string }> = [
  { id: 'all', label: 'All Projects' },
  { id: 'web-utilities', label: 'Web Utilities' },
  { id: 'ai-vision', label: 'AI & Vision' },
  { id: 'safety-social', label: 'Safety & AI' },
  { id: 'fitness-web', label: 'Web Engg.' },
];

function CalculatorVectorArtwork() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0b132b] via-[#0e1b38] to-[#081020] p-5">
      <div className="w-full max-w-[230px] rounded-xl border border-cyan-400/25 bg-[#060b18] p-3.5 shadow-xl transition-transform duration-300 group-hover:scale-[1.03]">
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span>SCIENTIFIC</span>
          <span className="text-cyan-300">RAD</span>
        </div>
        <div className="mt-2 rounded-lg border border-white/10 bg-[#0b1224] px-3 py-2 text-right font-mono">
          <div className="text-[10px] text-slate-400">sin(45°) × √2</div>
          <div className="text-lg font-semibold text-white tabular-nums">1.0000</div>
        </div>
        <div className="mt-2.5 grid grid-cols-4 gap-1.5 font-mono text-[11px]">
          {['C', '(', ')', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+'].map(
            (key) => (
              <div
                key={key}
                className={`flex h-6 items-center justify-center rounded ${
                  ['÷', '×', '−', '+'].includes(key)
                    ? 'bg-cyan-500/20 text-cyan-300'
                    : 'bg-white/5 text-slate-200'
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

function TiltProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectEntry;
  index: number;
  onSelect: (project: ProjectEntry) => void;
}) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
      el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({
          rotateX: Number((-y * 9).toFixed(2)),
          rotateY: Number((x * 9).toFixed(2)),
        });
      }
    }
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.42, delay: index * 0.05, ease: EASE_CURVE }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(1050px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1), border-color 180ms ease',
      }}
      className="spotlight-surface group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#090f20] hover:border-cyan-400/45"
    >
      {/* Visual Preview */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#060a16]">
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />
        ) : project.id === 'calculator-pro' ? (
          <CalculatorVectorArtwork />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-center">
            <span className="font-display text-lg font-semibold text-slate-200">{project.title}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs text-slate-400">
          {project.categoryLabel}
          {project.highlight ? (
            <>
              <span aria-hidden="true"> · </span>
              <span className="text-cyan-300">{project.highlight}</span>
            </>
          ) : null}
        </p>

        <h3 className="mt-2 font-display text-xl font-semibold text-white transition-colors group-hover:text-cyan-200">
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300">{project.summary}</p>

        <p className="mt-4 border-t border-white/10 pt-3 font-mono text-xs text-slate-400">
          {project.stack.join(' · ')}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-kinetic inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400 whitespace-nowrap shrink-0"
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
              className="btn-kinetic inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 whitespace-nowrap shrink-0"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : (
            <span className="text-xs text-slate-400">
              {project.repoStatusLabel || 'Local Build'}
            </span>
          )}

          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Inspect details for ${project.title}`}
            className="btn-kinetic ml-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white whitespace-nowrap shrink-0"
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
    <section id="projects" className="border-b border-white/10 bg-[#060a16] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            kicker="Selected Engineering Work"
            title="Featured Projects & Applied Concepts"
            description="From production web utilities and computer vision inspection to voice assistants and community prototypes."
          />

          {/* Interactive Filter Controls with sliding spring indicator */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#0a1020] p-1.5 lg:flex-nowrap shrink-0"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-bg"
                      transition={{ duration: 0.25, ease: EASE_CURVE }}
                      className="absolute inset-0 rounded-lg bg-cyan-500"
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
              <TiltProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Animated Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: EASE_CURVE }}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#0a1020] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div>
                  <p className="text-xs text-cyan-300">{selectedProject.categoryLabel}</p>
                  <h3 id="project-modal-title" className="font-display text-xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6">
                {selectedProject.image && (
                  <div className="mb-5 aspect-[16/9] overflow-hidden rounded-xl border border-white/10 bg-[#050811]">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <p className="text-sm leading-relaxed text-slate-200">{selectedProject.details}</p>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="text-xs font-medium text-slate-400">Technologies</p>
                  <p className="mt-1 font-mono text-xs text-cyan-300">
                    {selectedProject.stack.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-kinetic inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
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
                      className="btn-kinetic inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-100 hover:border-cyan-400/50"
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
