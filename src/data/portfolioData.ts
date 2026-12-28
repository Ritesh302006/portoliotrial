import type { GitHubRepoSummary, ProjectEntry } from '../lib/portfolioLogic';

export const SOCIAL_LINKS = {
  github: 'https://github.com/Ritesh302006',
  linkedin: 'https://www.linkedin.com/in/ritesh-kumar-b88032383/',
  githubUsername: 'Ritesh302006',
};

export const HERO_DISCIPLINES = [
  'AI & Machine Learning',
  'Software Engineering',
  'Computer Vision',
  'Data Science',
  'Open Source',
  'Cloud Computing',
];

export const ABOUT_PARAGRAPHS = [
  'I am Ritesh Kumar, a Computer Science Engineering student at Seth Jai Prakash Mukand Lal Institute of Engineering and Technology (JMIT), Radaur, Haryana.',
  'I am passionate about Artificial Intelligence, Machine Learning, Software Development, Data Science, and emerging technologies.',
  'I enjoy building practical technology solutions, exploring new tools, participating in technical communities, and continuously improving my problem-solving skills.',
  'My goal is to become a skilled software engineer and contribute to impactful technology.',
];

export const ABOUT_STATS = [
  { label: 'Semester 1 SGPA', value: '9.68', context: 'B.Tech CSE · JMIT Radaur' },
  { label: 'Expected Graduation', value: '2029', context: 'Computer Science Engineering' },
  { label: 'AWS Campus Award', value: '₹1,00,000', context: 'Student Builder Recognition' },
  { label: 'Public Repositories', value: '19+', context: 'GitHub · Ritesh302006' },
];

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  badgeKey: 'aws-sbgl' | 'aws-campus' | 'gfg' | 'gdg';
  responsibilities: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'aws-sbgl',
    organization: 'Amazon Web Services (AWS)',
    role: 'AWS Student Builder Group Leader',
    period: '2026 – 2027',
    badgeKey: 'aws-sbgl',
    responsibilities: [
      'Leading a student technology community focused on real-world cloud architecture.',
      'Organizing AWS learning sessions, hands-on workshops, and technical events.',
      'Encouraging cloud computing adoption and collaborative peer learning.',
    ],
  },
  {
    id: 'aws-campus',
    organization: 'AWS Student Builder Program',
    role: 'AWS Student Builder Community Leader',
    period: '2026',
    badgeKey: 'aws-campus',
    responsibilities: [
      'Promoting AWS cloud technologies and developer tooling across campus.',
      'Building student engagement, technical awareness, and project-first cloud skills.',
    ],
  },
  {
    id: 'gfg',
    organization: 'GeeksforGeeks',
    role: 'GeeksforGeeks Campus Ambassador',
    period: '2025 – Present',
    badgeKey: 'gfg',
    responsibilities: [
      'Promoting a structured coding culture, DSA practice, and programming resources.',
      'Connecting peers with coding challenges, workshops, and interview preparation tracks.',
    ],
  },
  {
    id: 'gdg',
    organization: 'Google Developer Groups on Campus',
    role: 'GDG on Campus JMIT Student Organizer',
    period: '2025 – Present',
    badgeKey: 'gdg',
    responsibilities: [
      'Supporting developer community activities and technical study jams at JMIT.',
      'Promoting Google developer technologies and collaborative team building.',
    ],
  },
];

export interface LiveProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  liveUrl: string;
  image: string;
  badge: string;
}

export const LIVE_PROJECTS: LiveProjectItem[] = [
  {
    id: 'drawing-opencv',
    title: 'Drawing with OpenCV',
    category: 'AI / Computer Vision',
    description:
      'An interactive computer vision project focused on drawing functionality using OpenCV.',
    liveUrl: 'https://dawing-opencv.vercel.app/',
    image: '/src/assets/images/live_drawing_opencv_1798460268555.jpg',
    badge: 'Live Project',
  },
  {
    id: 'image-compressor',
    title: 'Image Compressor',
    category: 'Web Development / Utility Tool',
    description:
      'A web-based image compression tool designed to reduce image file sizes while maintaining image quality.',
    liveUrl: 'https://image-compress-r8k3.vercel.app/',
    image: '/src/assets/images/live_image_compressor_1798460267963.jpg',
    badge: 'Live Project',
  },
  {
    id: 'car-gamers',
    title: 'Car Gamers',
    category: 'Gaming / Web Development',
    description:
      'An interactive car gaming website featuring a gaming-focused user experience.',
    liveUrl: 'https://car-gamers.vercel.app/',
    image: '/src/assets/images/live_car_gamers_1798460272376.jpg',
    badge: 'Live Project',
  },
  {
    id: 'bmi-calculator',
    title: 'BMI Calculator',
    category: 'Web Development / Health Utility',
    description:
      'A responsive BMI calculator that helps users calculate their Body Mass Index using height and weight.',
    liveUrl: 'https://bmi-calculator-five-lake.vercel.app/',
    image: '/src/assets/images/live_bmi_calculator_1798460268843.jpg',
    badge: 'Live Project',
  },
];

export const FEATURED_PROJECTS: ProjectEntry[] = [
  {
    id: 'convertly-tool',
    title: 'Convertly Tool',
    category: 'web-utilities',
    categoryLabel: 'Web Utilities',
    summary: 'Free online productivity suite for file conversion, image compression, and everyday workflow utilities.',
    details:
      'Designed as a fast, zero-friction web utility suite enabling instant file transformations, image optimization, and document utilities directly in the browser.',
    stack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
    image: '/src/assets/images/project_convertly_tool_1797081513877.jpg',
    liveUrl: 'https://convertlytool.com',
    repoUrl: 'https://github.com/Ritesh302006/convertly-tool',
    highlight: 'Live Product',
  },
  {
    id: 'agrivision',
    title: 'AgriVision',
    category: 'ai-vision',
    categoryLabel: 'AI & Computer Vision',
    summary: 'AI-powered agricultural produce quality detection concept leveraging computer vision inspection.',
    details:
      'Applies computer vision classification and visual inspection pipelines to evaluate produce quality (including onion grading in the public prototype) for faster agricultural screening.',
    stack: ['Python', 'OpenCV', 'TypeScript', 'Computer Vision'],
    image: '/src/assets/images/project_agrivision_ai_1797081512439.jpg',
    liveUrl: 'https://onion-sand.vercel.app',
    repoUrl: 'https://github.com/Ritesh302006/onion-',
    highlight: 'Computer Vision',
  },
  {
    id: 'safeher',
    title: 'SafeHer / She-Safe-AI',
    category: 'safety-social',
    categoryLabel: 'Safety & AI Concept',
    summary: 'Women-safety-focused solution featuring rapid SOS dispatch, emergency contacts, and real-time assistance.',
    details:
      'Built around immediate accessibility under stress: one-tap emergency SOS alerts, trusted contact notification workflows, and AI-guided safety assistance.',
    stack: ['React', 'JavaScript', 'Geolocation API', 'Firebase'],
    image: '/src/assets/images/project_safeher_ai_1797081512901.jpg',
    repoStatusLabel: 'Concept Architecture',
    highlight: 'Social Impact',
  },
  {
    id: 'jarvis-ai',
    title: 'JARVIS AI Assistant',
    category: 'ai-vision',
    categoryLabel: 'AI & Voice Systems',
    summary: 'Python-based personal voice assistant integrating speech recognition, TTS, and AI API workflows.',
    details:
      'Captures natural voice commands, processes intent via AI APIs, automates routine desktop actions, and delivers spoken responses with low-latency audio feedback.',
    stack: ['Python', 'SpeechRecognition', 'AI APIs', 'Automation'],
    image: '/src/assets/images/project_jarvis_assistant_1797081513920.jpg',
    repoStatusLabel: 'Local Python Project',
    highlight: 'Voice AI',
  },
  {
    id: 'peakfuel',
    title: 'PeakFuel',
    category: 'fitness-web',
    categoryLabel: 'Web Engineering',
    summary: 'Performance fitness and nutrition web experience awarded 2nd Position at JMIT Technovanza.',
    details:
      'Crafted with semantic HTML, modern CSS, and interactive JavaScript to present structured workout routines, nutrition tracking cues, and responsive athletic UI.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: '/src/assets/images/project_peakfuel_fitness_1797081513546.jpg',
    repoStatusLabel: 'Technovanza 2nd Place',
    highlight: '2nd at Technovanza',
  },
  {
    id: 'calculator-pro',
    title: 'Calculator Pro',
    category: 'web-utilities',
    categoryLabel: 'Web Utilities',
    summary: 'Multi-mode interactive calculator suite combining scientific, programmer, financial, and unit tools.',
    details:
      'Unifies standard arithmetic, scientific functions, programmer base conversions, financial formulas, and unit/currency utilities in one responsive interface.',
    stack: ['TypeScript', 'HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://calculator-pro-kappa.vercel.app',
    repoUrl: 'https://github.com/Ritesh302006/calculator-pro',
    highlight: 'All-in-One Utility',
  },
];

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  accent: string;
  items: {
    name: string;
    levelLabel: 'Applied in Projects' | 'Intermediate' | 'Foundational' | 'Currently Exploring';
    progress: number;
  }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    label: 'Programming Languages',
    description: 'Core languages used for software engineering, algorithms, and automation.',
    accent: '#A855F7',
    items: [
      { name: 'Python', levelLabel: 'Applied in Projects', progress: 80 },
      { name: 'JavaScript', levelLabel: 'Applied in Projects', progress: 82 },
      { name: 'TypeScript', levelLabel: 'Applied in Projects', progress: 76 },
      { name: 'C++', levelLabel: 'Intermediate', progress: 72 },
      { name: 'C', levelLabel: 'Intermediate', progress: 74 },
      { name: 'Java', levelLabel: 'Foundational', progress: 62 },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    description: 'Responsive interfaces, modern component systems, and fluid interactions.',
    accent: '#A855F7',
    items: [
      { name: 'HTML & CSS', levelLabel: 'Applied in Projects', progress: 88 },
      { name: 'React', levelLabel: 'Applied in Projects', progress: 78 },
      { name: 'Next.js', levelLabel: 'Applied in Projects', progress: 74 },
      { name: 'Tailwind CSS', levelLabel: 'Applied in Projects', progress: 84 },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    description: 'APIs, server-side workflows, databases, and application integration.',
    accent: '#A855F7',
    items: [
      { name: 'Node.js & Express', levelLabel: 'Intermediate', progress: 70 },
      { name: 'REST APIs', levelLabel: 'Applied in Projects', progress: 74 },
      { name: 'Firebase', levelLabel: 'Intermediate', progress: 68 },
      { name: 'SQL', levelLabel: 'Foundational', progress: 62 },
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    description: 'Computer vision pipelines, data fundamentals, and intelligent prototypes.',
    accent: '#A855F7',
    items: [
      { name: 'Artificial Intelligence', levelLabel: 'Intermediate', progress: 72 },
      { name: 'Machine Learning', levelLabel: 'Intermediate', progress: 68 },
      { name: 'Computer Vision', levelLabel: 'Applied in Projects', progress: 74 },
      { name: 'OpenCV', levelLabel: 'Applied in Projects', progress: 72 },
      { name: 'NumPy & Pandas', levelLabel: 'Intermediate', progress: 68 },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud Computing',
    description: 'Cloud foundations, deployment platforms, and AWS community leadership.',
    accent: '#A855F7',
    items: [
      { name: 'AWS Fundamentals', levelLabel: 'Intermediate', progress: 74 },
      { name: 'Vercel Deployment', levelLabel: 'Applied in Projects', progress: 82 },
      { name: 'Cloud Architecture Basics', levelLabel: 'Currently Exploring', progress: 64 },
      { name: 'Serverless Concepts', levelLabel: 'Currently Exploring', progress: 60 },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Technologies',
    description: 'Daily developer tooling, version control, and collaborative engineering.',
    accent: '#A855F7',
    items: [
      { name: 'Git & GitHub', levelLabel: 'Applied in Projects', progress: 84 },
      { name: 'VS Code', levelLabel: 'Applied in Projects', progress: 90 },
      { name: 'Data Structures & Algorithms', levelLabel: 'Intermediate', progress: 70 },
      { name: 'Responsive UI & Accessibility', levelLabel: 'Applied in Projects', progress: 80 },
    ],
  },
];

export const EXPLORING_TOPICS = [
  {
    title: 'Artificial Intelligence & Machine Learning',
    description: 'Deepening mathematical intuition across supervised models, evaluation metrics, and practical inference.',
  },
  {
    title: 'Agentic AI',
    description: 'Exploring tool-using reasoning loops, structured planning, and autonomous multi-step developer workflows.',
  },
  {
    title: 'Cloud Computing (AWS)',
    description: 'Designing scalable serverless and compute patterns while mentoring peers in AWS Student Builder groups.',
  },
  {
    title: 'Computer Vision & NLP',
    description: 'Applying OpenCV pipelines, object classification, and natural language interfaces to real-world problems.',
  },
  {
    title: 'Data Structures & Cybersecurity',
    description: 'Strengthening algorithmic problem solving in C++/Python alongside secure software engineering fundamentals.',
  },
];

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: 'Leadership' | 'Hackathon & Tech' | 'Academic & Science';
  summary: string;
  credentialCode: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'aws-award',
    title: '₹1,00,000 AWS Student Builder Campus Leader Award',
    issuer: 'Amazon Web Services (AWS)',
    year: '2026',
    category: 'Leadership',
    summary: 'Awarded ₹1,00,000 in recognition of impactful campus cloud leadership and technical community building.',
    credentialCode: 'AWS-SBCL-2026',
  },
  {
    id: 'aws-sbgl-ach',
    title: 'AWS Student Builder Group Leader',
    issuer: 'AWS Student Community',
    year: '2026–2027',
    category: 'Leadership',
    summary: 'Selected to lead student cloud study groups, workshops, and builder cohorts.',
    credentialCode: 'AWS-SBGL-2026',
  },
  {
    id: 'aws-campus-ach',
    title: 'AWS Student Builder Campus Leader Recognition',
    issuer: 'Amazon Web Services (AWS)',
    year: '2026',
    category: 'Leadership',
    summary: 'Recognized for driving hands-on AWS adoption and peer technical mentorship on campus.',
    credentialCode: 'AWS-CAMPUS-26',
  },
  {
    id: 'technovanza',
    title: 'JMIT Technovanza — 2nd Position (PeakFuel)',
    issuer: 'JMIT, Radaur',
    year: '2026',
    category: 'Hackathon & Tech',
    summary: 'Secured 2nd Position in technical project showcase for building the PeakFuel fitness web platform.',
    credentialCode: 'JMIT-TECH-02',
  },
  {
    id: 'sih-2026',
    title: 'Smart India Hackathon 2026 Participation',
    issuer: 'Ministry of Education / SIH',
    year: '2026',
    category: 'Hackathon & Tech',
    summary: 'Collaborated in a team engineering rapid software prototypes for national problem statements.',
    credentialCode: 'SIH-2026-PART',
  },
  {
    id: 'science-district',
    title: 'Science Quiz District Winner',
    issuer: 'District Academic Board',
    year: 'Academic Honors',
    category: 'Academic & Science',
    summary: 'First place at the district level for scientific reasoning, physics, and analytical problem solving.',
    credentialCode: 'SCI-DIST-01',
  },
  {
    id: 'science-state',
    title: 'State-Level Science Quiz Certificate',
    issuer: 'State Science Council',
    year: 'Academic Honors',
    category: 'Academic & Science',
    summary: 'Represented the district at the state-level science quiz competition.',
    credentialCode: 'SCI-STATE-CERT',
  },
  {
    id: 'olympiad',
    title: 'Olympiad Achievement',
    issuer: 'National Olympiad Foundation',
    year: 'Academic Honors',
    category: 'Academic & Science',
    summary: 'Recognized for analytical and mathematical aptitude in competitive Olympiad examination.',
    credentialCode: 'OLY-MERIT',
  },
];

export const VERIFIED_GITHUB_FALLBACK_PROFILE = {
  login: 'Ritesh302006',
  name: 'Ritesh',
  bio: 'B.Tech CSE Student | AWS Student Builder Group Leader · Full Stack & Python Developer · Learning Cloud, AI & Open Source',
  location: 'Yamuna Nagar, Haryana, India',
  followers: 1,
  following: 0,
  public_repos: 19,
  avatar_url: '/src/assets/images/ritesh_profile_portrait_1797081512955.jpg',
  html_url: 'https://github.com/Ritesh302006',
};

export const VERIFIED_GITHUB_FALLBACK_REPOS: GitHubRepoSummary[] = [
  {
    name: 'convertly-tool',
    description: 'Convertly Tool — free online productivity and conversion utilities.',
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
    name: 'onion-',
    description: 'Agricultural quality detection prototype using computer vision.',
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
  {
    name: 'calculator-pro',
    description: 'All-in-One Calculator combining Basic, Scientific, Programmer, Financial, and Unit tools.',
    html_url: 'https://github.com/Ritesh302006/calculator-pro',
    homepage: 'https://calculator-pro-kappa.vercel.app',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-09-08T14:50:44Z',
    topics: [],
    fork: false,
    license: null,
  },
  {
    name: 'snake-gamer',
    description: 'AI-powered Snake Game with manual gameplay and A* pathfinding mode.',
    html_url: 'https://github.com/Ritesh302006/snake-gamer',
    homepage: 'https://snake-gamer-nine.vercel.app',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-09-08T14:51:38Z',
    topics: [],
    fork: false,
    license: null,
  },
  {
    name: 'dawing-opencv',
    description: 'Interactive OpenCV computer vision drawing experiment.',
    html_url: 'https://github.com/Ritesh302006/dawing-opencv',
    homepage: 'https://dawing-opencv.vercel.app',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-09-08T14:55:03Z',
    topics: [],
    fork: false,
    license: null,
  },
  {
    name: 'OneCalculator',
    description: 'Clean web calculator utility.',
    html_url: 'https://github.com/Ritesh302006/OneCalculator',
    homepage: 'https://onecalculator-flame.vercel.app',
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-12-10T15:32:43Z',
    topics: [],
    fork: false,
    license: null,
  },
  {
    name: 'image-compress',
    description: 'Client-side image compression web application.',
    html_url: 'https://github.com/Ritesh302006/image-compress',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-12-05T15:22:22Z',
    topics: [],
    fork: false,
    license: null,
  },
  {
    name: 'sih',
    description: 'Smart India Hackathon web prototype.',
    html_url: 'https://github.com/Ritesh302006/sih',
    homepage: 'https://sih-blush-zeta.vercel.app',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-09-08T14:53:35Z',
    topics: [],
    fork: false,
    license: null,
  },
  {
    name: 'sign-words',
    description: 'Sign language words exploration web app.',
    html_url: 'https://github.com/Ritesh302006/sign-words',
    homepage: 'https://sign-words.vercel.app',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-09-08T14:50:56Z',
    topics: [],
    fork: false,
    license: null,
  },
  {
    name: 'car-gamers',
    description: 'Browser-based car racing game.',
    html_url: 'https://github.com/Ritesh302006/car-gamers',
    homepage: 'https://car-gamers.vercel.app',
    language: 'JavaScript',
    stargazers_count: 1,
    forks_count: 0,
    updated_at: '2026-09-08T14:50:29Z',
    topics: [],
    fork: false,
    license: null,
  },
  {
    name: 'personal-portfolio',
    description: 'Previous web resume and portfolio exploration.',
    html_url: 'https://github.com/Ritesh302006/personal-portfolio',
    homepage: 'https://personal-portfolio-phi-ochre-25.vercel.app',
    language: 'TypeScript',
    stargazers_count: 1,
    forks_count: 0,
    updated_at: '2026-09-08T14:52:23Z',
    topics: [],
    fork: false,
    license: null,
  },
  {
    name: 'tool',
    description: 'Early web utilities repository.',
    html_url: 'https://github.com/Ritesh302006/tool',
    homepage: null,
    language: 'HTML',
    stargazers_count: 2,
    forks_count: 0,
    updated_at: '2026-06-16T13:09:47Z',
    topics: [],
    fork: false,
    license: null,
  },
];
