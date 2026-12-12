import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import {
  validateContactPayload,
  type ContactPayload,
  type ContributionDay,
  type GitHubRepoSummary,
} from './src/lib/portfolioLogic';
import {
  VERIFIED_GITHUB_FALLBACK_PROFILE,
  VERIFIED_GITHUB_FALLBACK_REPOS,
} from './src/data/portfolioData';

dotenv.config();

const PORT = 3000;
const GITHUB_USERNAME = 'Ritesh302006';

interface CachedGitHubData {
  fetchedAt: number;
  profile: typeof VERIFIED_GITHUB_FALLBACK_PROFILE;
  repos: GitHubRepoSummary[];
  contributions: {
    total: Record<string, number>;
    contributions: ContributionDay[];
  };
  source: 'live' | 'cached';
}

let githubCache: CachedGitHubData | null = null;
const contactSubmissions: Array<ContactPayload & { id: string; submittedAt: string }> = [];

async function fetchGitHubOverview(): Promise<CachedGitHubData> {
  const now = Date.now();
  if (githubCache && now - githubCache.fetchedAt < 10 * 60 * 1000) {
    return githubCache;
  }

  try {
    const headers = {
      'User-Agent': 'ritesh-kumar-portfolio',
      Accept: 'application/vnd.github+json',
    };

    const [userRes, reposRes, contribRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`, {
        headers,
      }),
      fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}`),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API responded ${userRes.status}/${reposRes.status}`);
    }

    const userJson = (await userRes.json()) as Record<string, unknown>;
    const reposJson = (await reposRes.json()) as Array<Record<string, unknown>>;
    const contribJson = contribRes.ok
      ? ((await contribRes.json()) as {
          total: Record<string, number>;
          contributions: ContributionDay[];
        })
      : { total: { '2025': 9, '2026': 84 }, contributions: [] };

    const profile = {
      login: String(userJson.login || GITHUB_USERNAME),
      name: String(userJson.name || 'Ritesh Kumar'),
      bio: String(userJson.bio || VERIFIED_GITHUB_FALLBACK_PROFILE.bio),
      location: String(userJson.location || 'Yamuna Nagar, Haryana, India'),
      followers: Number(userJson.followers ?? 1),
      following: Number(userJson.following ?? 0),
      public_repos: Number(userJson.public_repos ?? 19),
      avatar_url: String(userJson.avatar_url || VERIFIED_GITHUB_FALLBACK_PROFILE.avatar_url),
      html_url: String(userJson.html_url || VERIFIED_GITHUB_FALLBACK_PROFILE.html_url),
    };

    const repos: GitHubRepoSummary[] = reposJson.map((r) => ({
      name: String(r.name || ''),
      description: r.description ? String(r.description) : null,
      html_url: String(r.html_url || ''),
      homepage: r.homepage ? String(r.homepage) : null,
      language: r.language ? String(r.language) : null,
      stargazers_count: Number(r.stargazers_count ?? 0),
      forks_count: Number(r.forks_count ?? 0),
      updated_at: String(r.updated_at || ''),
      topics: Array.isArray(r.topics) ? r.topics.map(String) : [],
      fork: Boolean(r.fork),
      license:
        r.license && typeof r.license === 'object' && 'spdx_id' in r.license
          ? String((r.license as { spdx_id?: string }).spdx_id || '')
          : null,
    }));

    githubCache = {
      fetchedAt: now,
      profile,
      repos,
      contributions: contribJson,
      source: 'live',
    };
    return githubCache;
  } catch {
    return {
      fetchedAt: now,
      profile: VERIFIED_GITHUB_FALLBACK_PROFILE,
      repos: VERIFIED_GITHUB_FALLBACK_REPOS,
      contributions: {
        total: { '2025': 9, '2026': 84 },
        contributions: [],
      },
      source: 'cached',
    };
  }
}

function buildResumeDocumentHtml(): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Ritesh Kumar — Resume</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; max-width: 820px; margin: 40px auto; padding: 0 24px; line-height: 1.5; }
    h1 { font-size: 28px; margin: 0 0 4px; }
    .subtitle { color: #334155; font-size: 14px; margin-bottom: 16px; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 24px; color: #0f172a; }
    .row { display: flex; justify-content: space-between; align-items: baseline; font-weight: 600; margin-top: 10px; }
    .meta { color: #475569; font-weight: 400; font-size: 13px; }
    ul { margin: 6px 0 12px 18px; padding: 0; font-size: 14px; }
    p { font-size: 14px; margin: 6px 0; }
  </style>
</head>
<body>
  <h1>Ritesh Kumar</h1>
  <div class="subtitle">
    Computer Science Engineering Student · AI &amp; ML Enthusiast · Software Developer · AWS Student Leader<br/>
    Yamuna Nagar, Haryana, India · GitHub: github.com/Ritesh302006 · LinkedIn: linkedin.com/in/ritesh-kumar-b88032383
  </div>

  <h2>Education</h2>
  <div class="row">
    <span>B.Tech in Computer Science Engineering — JMIT, Radaur</span>
    <span class="meta">Expected Graduation: 2029</span>
  </div>
  <p>Seth Jai Prakash Mukand Lal Institute of Engineering and Technology (JMIT), Radaur, Haryana · First Semester SGPA: <strong>9.68</strong></p>

  <h2>Leadership &amp; Community Experience</h2>
  <div class="row"><span>AWS Student Builder Group Leader</span><span class="meta">2026 – 2027</span></div>
  <ul>
    <li>Leading a student technology community and organizing AWS learning sessions and technical events.</li>
    <li>Encouraging cloud computing adoption and hands-on learning across campus.</li>
  </ul>
  <div class="row"><span>AWS Student Builder Campus Leader</span><span class="meta">2026 · ₹1,00,000 Award Recipient</span></div>
  <ul>
    <li>Promoted AWS technologies among students, building technical awareness and community engagement.</li>
  </ul>
  <div class="row"><span>GeeksforGeeks Campus Ambassador</span><span class="meta">2025 – Present</span></div>
  <ul>
    <li>Promoted coding culture, DSA practice, and programming resources for students.</li>
  </ul>
  <div class="row"><span>GDG on Campus JMIT Student Organizer</span><span class="meta">2025 – Present</span></div>
  <ul>
    <li>Supported developer community workshops, Google technologies sessions, and collaborative learning.</li>
  </ul>

  <h2>Selected Projects</h2>
  <ul>
    <li><strong>Convertly Tool</strong> (convertlytool.com) — Collection of free online utilities for file conversion and compression (TypeScript, React, Next.js).</li>
    <li><strong>AgriVision</strong> — AI-powered agricultural produce quality detection using computer vision (Python, OpenCV, TypeScript).</li>
    <li><strong>SafeHer / She-Safe-AI</strong> — Personal safety concept with emergency SOS, trusted contacts, and safety assistance.</li>
    <li><strong>JARVIS AI Assistant</strong> — Python personal voice assistant integrating AI APIs and speech capabilities.</li>
    <li><strong>PeakFuel</strong> — Fitness-focused web platform (HTML, CSS, JavaScript) — 2nd Position at JMIT Technovanza.</li>
    <li><strong>Calculator Pro</strong> — Interactive multi-mode scientific, programmer, financial, and unit calculator.</li>
  </ul>

  <h2>Technical Skills</h2>
  <p><strong>Languages:</strong> Python, C, C++, Java, JavaScript &nbsp;|&nbsp; <strong>Frontend:</strong> HTML, CSS, React, Next.js, Tailwind CSS</p>
  <p><strong>AI &amp; Data:</strong> Artificial Intelligence, Machine Learning, Computer Vision, OpenCV, NumPy, Pandas</p>
  <p><strong>Tools &amp; Exploring:</strong> Git, GitHub, VS Code, Firebase, SQL, DSA, Cloud Computing, Cybersecurity, Agentic AI, NLP</p>

  <h2>Achievements</h2>
  <ul>
    <li>₹1,00,000 AWS Student Builder Campus Leader Award &amp; Group Leader Recognition</li>
    <li>JMIT Technovanza — 2nd Position (PeakFuel) &amp; Smart India Hackathon 2026 Participation</li>
    <li>Science Quiz District Winner, State-Level Science Quiz Certificate, and Olympiad Achievement</li>
  </ul>
</body>
</html>`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/github', async (_req, res) => {
    const data = await fetchGitHubOverview();
    res.json(data);
  });

  app.get('/api/github/contributions', async (req, res) => {
    const yearParam = String(req.query.year || '2026');
    const safeYear = /^\d{4}$/.test(yearParam) ? yearParam : '2026';
    try {
      const response = await fetch(
        `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=${safeYear}`,
      );
      if (!response.ok) {
        throw new Error(`Status ${response.status}`);
      }
      const json = await response.json();
      res.json(json);
    } catch {
      res.json({ total: { [safeYear]: 0 }, contributions: [] });
    }
  });

  app.get('/api/github/readme/:repo', async (req, res) => {
    const repo = String(req.params.repo || '').replace(/[^a-zA-Z0-9._-]/g, '');
    if (!repo) {
      res.status(400).json({ error: 'Invalid repository name.' });
      return;
    }

    try {
      const response = await fetch(
        `https://api.github.com/repos/${GITHUB_USERNAME}/${repo}/readme`,
        {
          headers: {
            'User-Agent': 'ritesh-kumar-portfolio',
            Accept: 'application/vnd.github.raw+json',
          },
        },
      );
      if (!response.ok) {
        res.json({
          repo,
          content: `# ${repo}\n\nPublic repository by @${GITHUB_USERNAME}.\n\nVisit https://github.com/${GITHUB_USERNAME}/${repo} to inspect the source code and commit history.`,
        });
        return;
      }
      const text = await response.text();
      res.json({ repo, content: text.slice(0, 5000) });
    } catch {
      res.json({
        repo,
        content: `# ${repo}\n\nPublic repository by @${GITHUB_USERNAME}.`,
      });
    }
  });

  app.post('/api/contact', (req, res) => {
    const payload: ContactPayload = {
      name: String(req.body?.name ?? ''),
      email: String(req.body?.email ?? ''),
      subject: String(req.body?.subject ?? ''),
      message: String(req.body?.message ?? ''),
    };

    const validation = validateContactPayload(payload);
    if (!validation.valid) {
      res.status(400).json({
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        errors: validation.errors,
      });
      return;
    }

    const entry = {
      id: `msg_${Date.now()}`,
      name: payload.name.trim(),
      email: payload.email.trim(),
      subject: payload.subject.trim(),
      message: payload.message.trim(),
      submittedAt: new Date().toISOString(),
    };
    contactSubmissions.push(entry);

    res.status(200).json({
      ok: true,
      id: entry.id,
      message: `Thank you, ${entry.name}! Your message has been received and logged for Ritesh Kumar.`,
    });
  });

  app.get('/api/resume', (_req, res) => {
    const html = buildResumeDocumentHtml();
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="Ritesh_Kumar_Resume.html"');
    res.send(html);
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
