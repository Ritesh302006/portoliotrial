import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateContactPayload,
  filterProjectsByCategory,
  summarizeGitHubRepos,
  groupContributionsByWeek,
  formatRepoUpdatedDate,
  type ProjectEntry,
  type GitHubRepoSummary,
} from './portfolioLogic';

test('validateContactPayload catches empty or invalid fields', () => {
  const invalid = validateContactPayload({
    name: 'R',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactPayload({
    name: 'Ananya Sharma',
    email: 'ananya@example.com',
    subject: 'Internship Opportunity',
    message: 'Hi Ritesh, we loved your computer vision and cloud work!',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('filterProjectsByCategory filters accurately and preserves all mode', () => {
  const sample: ProjectEntry[] = [
    {
      id: '1',
      title: 'Convertly',
      category: 'web-utilities',
      categoryLabel: 'Web Utilities',
      summary: 'Converter',
      details: 'Details',
      stack: ['TypeScript'],
    },
    {
      id: '2',
      title: 'AgriVision',
      category: 'ai-vision',
      categoryLabel: 'AI & Vision',
      summary: 'Vision',
      details: 'Details',
      stack: ['Python'],
    },
  ];

  assert.equal(filterProjectsByCategory(sample, 'all').length, 2);
  assert.equal(filterProjectsByCategory(sample, 'ai-vision').length, 1);
  assert.equal(filterProjectsByCategory(sample, 'ai-vision')[0].id, '2');
  assert.equal(filterProjectsByCategory(sample, 'fitness-web').length, 0);
});

test('summarizeGitHubRepos totals stars, forks, and ranks languages', () => {
  const repos: GitHubRepoSummary[] = [
    {
      name: 'convertly-tool',
      description: 'convertly tool',
      html_url: 'https://github.com/Ritesh302006/convertly-tool',
      homepage: 'https://convertly-tool.vercel.app',
      language: 'TypeScript',
      stargazers_count: 1,
      forks_count: 0,
      updated_at: '2026-09-21T15:22:50Z',
      topics: [],
      fork: false,
      license: null,
    },
    {
      name: 'tool',
      description: null,
      html_url: 'https://github.com/Ritesh302006/tool',
      homepage: null,
      language: 'HTML',
      stargazers_count: 2,
      forks_count: 1,
      updated_at: '2026-06-16T13:09:47Z',
      topics: [],
      fork: false,
      license: null,
    },
    {
      name: 'onion-',
      description: 'quality of onions',
      html_url: 'https://github.com/Ritesh302006/onion-',
      homepage: 'https://onion-sand.vercel.app',
      language: 'TypeScript',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-10-10T13:03:15Z',
      topics: [],
      fork: false,
      license: null,
    },
  ];

  const summary = summarizeGitHubRepos(repos);
  assert.equal(summary.totalRepos, 3);
  assert.equal(summary.totalStars, 3);
  assert.equal(summary.totalForks, 1);
  assert.equal(summary.topLanguages[0].language, 'TypeScript');
  assert.equal(summary.topLanguages[0].count, 2);
});

test('groupContributionsByWeek aligns calendar weeks into 7-day columns', () => {
  const weeks = groupContributionsByWeek([
    { date: '2026-01-01', count: 2, level: 2 },
    { date: '2026-01-02', count: 0, level: 0 },
    { date: '2026-01-03', count: 1, level: 1 },
    { date: '2026-01-04', count: 3, level: 3 },
  ]);
  assert.equal(weeks.length, 2);
  assert.equal(weeks[0].length, 7);
  assert.equal(weeks[1].length, 7);
});

test('formatRepoUpdatedDate handles valid and invalid dates gracefully', () => {
  assert.match(formatRepoUpdatedDate('2026-12-10T15:32:43Z'), /Dec 10, 2026/);
  assert.equal(formatRepoUpdatedDate('invalid-date'), 'Recently updated');
});
