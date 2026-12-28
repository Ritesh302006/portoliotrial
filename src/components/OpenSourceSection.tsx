import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  GitFork,
  Github,
  Search,
  Star,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  SOCIAL_LINKS,
  VERIFIED_GITHUB_FALLBACK_PROFILE,
  VERIFIED_GITHUB_FALLBACK_REPOS,
} from '../data/portfolioData';
import {
  formatRepoUpdatedDate,
  groupContributionsByWeek,
  summarizeGitHubRepos,
  type ContributionDay,
  type GitHubRepoSummary,
} from '../lib/portfolioLogic';
import { AnimatedCounter, CINEMA_EASE, SectionHeading, SpotlightCard } from './MotionPrimitives';

interface GitHubApiResponse {
  profile: typeof VERIFIED_GITHUB_FALLBACK_PROFILE;
  repos: GitHubRepoSummary[];
  contributions: {
    total: Record<string, number>;
    contributions: ContributionDay[];
  };
  source: 'live' | 'cached';
}

const CONTRIBUTION_LEVEL_CLASSES: Record<number, string> = {
  0: 'bg-[#11071F] border-[#34204B]/60',
  1: 'bg-[#321350] border-[#34204B]',
  2: 'bg-[#A855F7]/40 border-[#A855F7]/30',
  3: 'bg-[#A855F7]/70 border-[#A855F7]/60',
  4: 'bg-[#A855F7] border-[#D4CFD9]/60',
};

export default function OpenSourceSection() {
  const [profile, setProfile] = useState(VERIFIED_GITHUB_FALLBACK_PROFILE);
  const [repos, setRepos] = useState<GitHubRepoSummary[]>(VERIFIED_GITHUB_FALLBACK_REPOS);
  const [contribTotal, setContribTotal] = useState<Record<string, number>>({
    '2025': 9,
    '2026': 84,
  });
  const [contribDays, setContribDays] = useState<ContributionDay[]>([]);
  const [selectedYear, setSelectedYear] = useState<'2026' | '2025'>('2026');
  const [loadingContribs, setLoadingContribs] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [repoSearch, setRepoSearch] = useState('');
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [readmeModal, setReadmeModal] = useState<{ repo: string; content: string; loading: boolean } | null>(
    null,
  );

  useEffect(() => {
    let active = true;
    fetch('/api/github')
      .then((res) => res.json())
      .then((data: GitHubApiResponse) => {
        if (!active) return;
        if (data.profile) setProfile(data.profile);
        if (Array.isArray(data.repos) && data.repos.length > 0) setRepos(data.repos);
        if (data.contributions?.total) setContribTotal(data.contributions.total);
        if (Array.isArray(data.contributions?.contributions)) {
          setContribDays(data.contributions.contributions);
        }
      })
      .catch(() => {
        // Resilient verified fallback already initialized
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!readmeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReadmeModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [readmeModal]);

  const handleYearSwitch = async (year: '2026' | '2025') => {
    setSelectedYear(year);
    setHoveredDay(null);
    setLoadingContribs(true);
    try {
      const res = await fetch(`/api/github/contributions?year=${year}`);
      const json = (await res.json()) as {
        total?: Record<string, number>;
        contributions?: ContributionDay[];
      };
      if (json.total) {
        setContribTotal((prev) => ({ ...prev, ...json.total }));
      }
      if (Array.isArray(json.contributions)) {
        setContribDays(json.contributions);
      }
    } catch {
      // Keep existing year counts cleanly
    } finally {
      setLoadingContribs(false);
    }
  };

  const handleOpenReadme = async (repoName: string) => {
    setReadmeModal({ repo: repoName, content: '', loading: true });
    try {
      const res = await fetch(`/api/github/readme/${encodeURIComponent(repoName)}`);
      const json = (await res.json()) as { repo: string; content: string };
      setReadmeModal({ repo: json.repo, content: json.content, loading: false });
    } catch {
      setReadmeModal({
        repo: repoName,
        content: `# ${repoName}\n\nUnable to load README preview right now. Visit https://github.com/Ritesh302006/${repoName}`,
        loading: false,
      });
    }
  };

  const stats = useMemo(() => summarizeGitHubRepos(repos), [repos]);

  const availableLanguages = useMemo(() => {
    const langs = Array.from(
      new Set(repos.map((r) => r.language).filter((l): l is string => Boolean(l))),
    );
    return ['All', ...langs];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    return repos
      .filter((r) => (selectedLanguage === 'All' ? true : r.language === selectedLanguage))
      .filter((r) => {
        if (!repoSearch.trim()) return true;
        const q = repoSearch.trim().toLowerCase();
        return (
          r.name.toLowerCase().includes(q) ||
          (r.description || '').toLowerCase().includes(q) ||
          (r.language || '').toLowerCase().includes(q)
        );
      })
      .slice(0, 9);
  }, [repos, selectedLanguage, repoSearch]);

  const contributionWeeks = useMemo(() => {
    const yearDays = contribDays.filter((d) => d.date.startsWith(`${selectedYear}-`));
    if (yearDays.length > 0) {
      return groupContributionsByWeek(yearDays);
    }
    return [];
  }, [contribDays, selectedYear]);

  const yearCount = contribTotal[selectedYear] ?? 0;

  return (
    <section
      id="open-source"
      className="border-b border-[#34204B] bg-gradient-to-b from-[#11071F] via-[#190C2C]/35 to-[#11071F] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker="GitHub · Ritesh302006"
            accentClass="text-[#A855F7]"
            title="Open Source & Building in Public"
            description="Learning, Building, Contributing, and Creating Technology That Makes a Difference."
          />

          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-kinetic inline-flex min-h-[44px] shrink-0 self-start items-center gap-2 whitespace-nowrap rounded-lg bg-[#A855F7] px-5 py-2.5 text-xs font-semibold text-[#06020E] transition-colors hover:bg-[#D4CFD9] md:self-auto"
          >
            <Github className="h-4 w-4" />
            <span>Explore My GitHub</span>
          </a>
        </div>

        {/* Profile Overview + Live GitHub Stats */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <SpotlightCard className="rounded-2xl border border-[#34204B] bg-[#190C2C] p-6 lg:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src={profile.avatar_url}
                alt={`${profile.name} GitHub avatar`}
                referrerPolicy="no-referrer"
                className="h-16 w-16 rounded-xl border border-[#34204B] object-cover"
              />
              <div>
                <h3 className="font-display text-xl font-semibold text-[#FFFFFF]">{profile.name}</h3>
                <p className="font-mono text-xs text-[#A855F7]">@{profile.login}</p>
                <p className="mt-1 text-xs text-[#D4CFD9]">{profile.location}</p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#D4CFD9]">{profile.bio}</p>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#34204B] pt-5 sm:grid-cols-4 lg:grid-cols-2">
              <div className="rounded-xl border border-[#34204B] bg-[#06020E] p-3">
                <p className="font-mono text-xl font-semibold text-[#FFFFFF] tabular-nums">
                  <AnimatedCounter target={profile.public_repos} />
                </p>
                <p className="text-xs text-[#D4CFD9]">Public Repos</p>
              </div>
              <div className="rounded-xl border border-[#34204B] bg-[#06020E] p-3">
                <p className="font-mono text-xl font-semibold text-[#FFFFFF] tabular-nums">
                  <AnimatedCounter target={stats.totalStars} />
                </p>
                <p className="text-xs text-[#D4CFD9]">Public Stars</p>
              </div>
              <div className="rounded-xl border border-[#34204B] bg-[#06020E] p-3">
                <p className="font-mono text-xl font-semibold text-[#FFFFFF] tabular-nums">
                  <AnimatedCounter target={profile.followers} />
                </p>
                <p className="text-xs text-[#D4CFD9]">Followers</p>
              </div>
              <div className="rounded-xl border border-[#34204B] bg-[#06020E] p-3">
                <p className="font-mono text-xl font-semibold text-[#FFFFFF] tabular-nums">
                  <AnimatedCounter target={stats.totalForks} />
                </p>
                <p className="text-xs text-[#D4CFD9]">Total Forks</p>
              </div>
            </div>
          </SpotlightCard>

          {/* GitHub Contribution Heatmap */}
          <SpotlightCard delay={0.08} className="rounded-2xl border border-[#34204B] bg-[#190C2C] p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#FFFFFF]">
                  GitHub Contribution Activity
                </h3>
                <p className="mt-0.5 text-xs text-[#D4CFD9]">
                  <span className="font-mono font-semibold text-[#A855F7] tabular-nums">
                    {yearCount}
                  </span>{' '}
                  contributions in {selectedYear}
                  {hoveredDay && hoveredDay.date
                    ? ` · ${hoveredDay.count} on ${hoveredDay.date}`
                    : ''}
                </p>
              </div>

              <div
                role="group"
                aria-label="Select contribution year"
                className="flex items-center gap-1 rounded-lg border border-[#34204B] bg-[#06020E] p-1"
              >
                {(['2026', '2025'] as const).map((yr) => {
                  const isYr = selectedYear === yr;
                  return (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => handleYearSwitch(yr)}
                      className={`relative rounded-md px-3 py-1 font-mono text-xs font-medium transition-colors ${
                        isYr ? 'font-semibold text-[#06020E]' : 'text-[#D4CFD9] hover:text-[#FFFFFF]'
                      }`}
                    >
                      {isYr && (
                        <motion.span
                          layoutId="contrib-year-pill"
                          transition={{ duration: 0.34, ease: CINEMA_EASE }}
                          className="absolute inset-0 rounded-md bg-[#A855F7]"
                        />
                      )}
                      <span className="relative z-10">{yr}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 overflow-x-auto pb-2">
              {loadingContribs ? (
                <div className="flex h-28 items-center justify-center text-xs text-[#D4CFD9]">
                  Loading {selectedYear} GitHub activity...
                </div>
              ) : contributionWeeks.length > 0 ? (
                <div
                  data-testid="github-heatmap"
                  className="inline-flex gap-[3px]"
                  aria-label={`GitHub contributions calendar for ${selectedYear}`}
                >
                  {contributionWeeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[3px]">
                      {week.map((day, dIdx) =>
                        day.date ? (
                          <button
                            key={day.date}
                            type="button"
                            onMouseEnter={() => setHoveredDay(day)}
                            onFocus={() => setHoveredDay(day)}
                            aria-label={`${day.count} contributions on ${day.date}`}
                            className={`h-2.5 w-2.5 rounded-[2px] border transition-opacity duration-200 hover:opacity-80 ${
                              CONTRIBUTION_LEVEL_CLASSES[day.level] ?? CONTRIBUTION_LEVEL_CLASSES[0]
                            }`}
                          />
                        ) : (
                          <span key={`pad-${wIdx}-${dIdx}`} className="h-2.5 w-2.5" />
                        ),
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex h-28 items-center justify-center rounded-xl border border-[#34204B] bg-[#06020E] px-4 text-center text-xs text-[#D4CFD9]">
                  Contribution history summary: {yearCount} contributions recorded in {selectedYear}.
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#34204B] pt-4 text-xs text-[#D4CFD9]">
              <span>
                Top Languages:{' '}
                <span className="font-mono text-[#FFFFFF]">
                  {stats.topLanguages
                    .slice(0, 4)
                    .map((l) => `${l.language} (${l.count})`)
                    .join(' · ')}
                </span>
              </span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <span
                    key={lvl}
                    aria-hidden="true"
                    className={`inline-block h-2.5 w-2.5 rounded-[2px] border ${CONTRIBUTION_LEVEL_CLASSES[lvl]}`}
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Repository Filter & Search Bar */}
        <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div
            role="group"
            aria-label="Filter repositories by language"
            className="flex flex-wrap items-center gap-1.5"
          >
            {availableLanguages.map((lang) => {
              const isLang = selectedLanguage === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setSelectedLanguage(lang)}
                  className={`relative min-h-[36px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    isLang
                      ? 'font-semibold text-[#06020E]'
                      : 'border border-[#34204B] bg-[#190C2C] text-[#D4CFD9] hover:border-[#A855F7]/70 hover:text-[#FFFFFF]'
                  }`}
                >
                  {isLang && (
                    <motion.span
                      layoutId="repo-lang-pill"
                      transition={{ duration: 0.34, ease: CINEMA_EASE }}
                      className="absolute inset-0 rounded-lg bg-[#A855F7]"
                    />
                  )}
                  <span className="relative z-10">{lang}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#D4CFD9]"
            />
            <input
              type="search"
              value={repoSearch}
              onChange={(e) => setRepoSearch(e.target.value)}
              placeholder="Search repositories..."
              aria-label="Search public repositories"
              className="w-full rounded-lg border border-[#34204B] bg-[#190C2C] py-2 pr-3 pl-9 text-xs text-[#FFFFFF] placeholder:text-[#D4CFD9]/60 transition-colors focus:border-[#A855F7] focus:outline-none"
            />
          </div>
        </div>

        {/* Public Repository Showcase */}
        <div data-testid="repos-grid" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRepos.map((repo, index) => (
            <SpotlightCard
              key={repo.name}
              as="article"
              delay={index * 0.04}
              className="flex flex-col rounded-xl border border-[#34204B] bg-[#190C2C] p-5 hover:border-[#A855F7]"
            >
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-mono text-sm font-semibold text-[#FFFFFF]">{repo.name}</h4>
                <div className="flex items-center gap-3 font-mono text-xs text-[#D4CFD9] tabular-nums">
                  <span className="inline-flex items-center gap-1" title="Stars">
                    <Star className="h-3.5 w-3.5 text-[#A855F7]" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1" title="Forks">
                    <GitFork className="h-3.5 w-3.5 text-[#D4CFD9]" />
                    {repo.forks_count}
                  </span>
                </div>
              </div>

              <p className="mt-2.5 flex-1 line-clamp-3 text-xs leading-relaxed text-[#D4CFD9]">
                {repo.description || 'Public software project built and shared on GitHub.'}
              </p>

              <p className="mt-3 text-xs text-[#D4CFD9]/80">
                {repo.language || 'Code'} · Updated {formatRepoUpdatedDate(repo.updated_at)}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#34204B] pt-3">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#A855F7] transition-colors hover:text-[#FFFFFF]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Repo</span>
                </a>

                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#D4CFD9] transition-colors hover:text-[#A855F7]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Demo</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => handleOpenReadme(repo.name)}
                  className="btn-kinetic ml-auto inline-flex items-center gap-1 rounded-md border border-[#34204B] bg-[#06020E] px-2.5 py-1 text-xs font-medium text-[#D4CFD9] transition-colors hover:border-[#A855F7] hover:text-[#FFFFFF]"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#A855F7]" />
                  <span>Preview README</span>
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* View All Repositories + Honest Contribution Journey */}
        <SpotlightCard
          delay={0.08}
          className="mt-10 grid gap-6 rounded-2xl border border-[#34204B] bg-gradient-to-br from-[#321350]/50 via-[#190C2C] to-[#190C2C] p-6 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-8">
            <h3 className="font-display text-xl font-semibold text-[#FFFFFF]">
              Open Source Contribution Journey
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#D4CFD9]">
              My open-source journey starts with building practical utilities and AI/computer vision prototypes, sharpening Data Structures &amp; Algorithms, mastering Git &amp; GitHub collaborative workflows, and publishing my code openly while preparing for meaningful contributions to community-maintained projects.
            </p>
            <p className="mt-3 font-mono text-xs font-semibold text-[#A855F7]">
              Building. Learning. Contributing. Growing.
            </p>
          </div>
          <div className="flex lg:col-span-4 lg:justify-end">
            <a
              href={`${SOCIAL_LINKS.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-kinetic inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#A855F7]/60 bg-[#321350] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#A855F7] hover:text-[#06020E]"
            >
              <Github className="h-4 w-4" />
              <span>View All Repositories</span>
            </a>
          </div>
        </SpotlightCard>
      </div>

      {/* Animated README Preview Modal */}
      <AnimatePresence>
        {readmeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="readme-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#06020E]/85 p-4 backdrop-blur-sm"
            onClick={() => setReadmeModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.38, ease: CINEMA_EASE }}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#34204B] bg-[#190C2C] shadow-2xl shadow-[#06020E]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#34204B] px-6 py-4">
                <div>
                  <p className="text-xs font-medium text-[#A855F7]">Repository README</p>
                  <h3 id="readme-modal-title" className="font-mono text-base font-semibold text-[#FFFFFF]">
                    Ritesh302006/{readmeModal.repo}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setReadmeModal(null)}
                  aria-label="Close README preview"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#34204B] bg-[#06020E] text-[#D4CFD9] transition-colors hover:border-[#A855F7] hover:text-[#FFFFFF]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="max-h-[60vh] overflow-y-auto bg-[#06020E]/60 p-6">
                {readmeModal.loading ? (
                  <p className="text-xs text-[#D4CFD9]">Fetching README from GitHub...</p>
                ) : (
                  <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#D4CFD9]">
                    {readmeModal.content}
                  </pre>
                )}
              </div>
              <div className="flex justify-end border-t border-[#34204B] px-6 py-3">
                <a
                  href={`https://github.com/Ritesh302006/${readmeModal.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-kinetic inline-flex items-center gap-2 rounded-lg bg-[#A855F7] px-4 py-2 text-xs font-semibold text-[#06020E] transition-colors hover:bg-[#D4CFD9]"
                >
                  <Github className="h-4 w-4" />
                  <span>Open on GitHub</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
