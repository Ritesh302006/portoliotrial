export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactPayload, string>>;
}

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
  fork: boolean;
  license: string | null;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ProjectEntry {
  id: string;
  title: string;
  category: 'ai-vision' | 'web-utilities' | 'safety-social' | 'fitness-web';
  categoryLabel: string;
  summary: string;
  details: string;
  stack: string[];
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
  repoStatusLabel?: string;
  highlight?: string;
}

export function validateContactPayload(payload: ContactPayload): ContactValidationResult {
  const errors: Partial<Record<keyof ContactPayload, string>> = {};
  const name = payload.name.trim();
  const email = payload.email.trim();
  const subject = payload.subject.trim();
  const message = payload.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }
  if (message.length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterProjectsByCategory(
  projects: ProjectEntry[],
  category: 'all' | ProjectEntry['category'],
): ProjectEntry[] {
  if (category === 'all') return projects;
  return projects.filter((p) => p.category === category);
}

export function summarizeGitHubRepos(repos: GitHubRepoSummary[]) {
  const totalStars = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
  const totalForks = repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0);
  const languageCounts: Record<string, number> = {};

  for (const repo of repos) {
    if (repo.language) {
      languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
    }
  }

  const topLanguages = Object.entries(languageCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([language, count]) => ({ language, count }));

  return {
    totalRepos: repos.length,
    totalStars,
    totalForks,
    topLanguages,
  };
}

export function groupContributionsByWeek(days: ContributionDay[]): ContributionDay[][] {
  if (days.length === 0) return [];
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  const firstDayOfWeek = new Date(`${sorted[0].date}T00:00:00Z`).getUTCDay();
  for (let i = 0; i < firstDayOfWeek; i++) {
    currentWeek.push({ date: '', count: 0, level: 0 });
  }

  for (const day of sorted) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push({ date: '', count: 0, level: 0 });
    }
    weeks.push(currentWeek);
  }

  return weeks;
}

export function formatRepoUpdatedDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return 'Recently updated';
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
