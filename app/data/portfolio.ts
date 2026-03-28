// ══════════════════════════════════════════════════════════
// Centralized Portfolio Data — Single source of truth
// ══════════════════════════════════════════════════════════

export interface Stat {
  value: string
  label: string
  icon: string
}

export interface Experience {
  role: string
  company: string
  period: string
  tag: string
  color: string
  bullets: string[]
}

export interface Project {
  name: string
  tagline: string
  desc: string
  tech: string[]
  gradient: string
  href?: string
  github?: string
}

export interface OSSProject {
  name: string
  desc: string
  icon: string
  href: string
  reactions: number
  installs?: string
}

export interface ContentItem {
  title: string
  desc: string
  views: string
  icon: string
  href?: string
}

export interface SocialLink {
  label: string
  href: string
  icon: string
}

// ── Hero ──
export const HERO = {
  name: { first: 'Ameen', last: 'Mohamed' },
  title: 'Software Engineer',
  subtitle: 'Frontend Developer',
  company: { name: 'neop', color: 'indigo' },
  roles: [
    'CS Student @ Mansoura University',
    'Frontend Head @ CIS Team',
    'Frontend ViceHead @ CAT Reloaded',
  ],
  skills: [
    'Vue.js', 'Nuxt.js', 'Three.js', 'TresJS', 'GSAP',
    'TypeScript', 'Pinia', 'Tailwind CSS', 'Node.js',
    'React.js', 'Next.js', 'Socket.io', 'Chart.js',
    'Laravel Echo', 'REST APIs', 'Git',
  ],
}

export const STATS: Stat[] = [
  { value: '4,389+', label: 'LinkedIn Followers', icon: '👥' },
  { value: '20K+', label: 'Post Impressions', icon: '📊' },
  { value: '500+', label: 'Connections', icon: '🤝' },
  { value: '10+', label: 'Open Source Repos', icon: '⚡' },
]

// ── Experience ──
export const EXPERIENCE: Experience[] = [
  {
    role: 'Frontend Developer',
    company: 'neop',
    period: '12/2025 — Present',
    tag: 'CURRENT',
    color: 'indigo',
    bullets: [
      'Working on frontend development using Vue.js and Nuxt.js',
      'Creating responsive, user-focused interfaces with Tailwind CSS',
      'Managing application state with Pinia and integrating APIs',
      'Supporting multilingual and RTL/LTR layouts',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Azzrk - أزرك',
    period: '10/2025 — 12/2025',
    tag: 'PREVIOUS',
    color: 'amber',
    bullets: [
      'Developing and customizing e-commerce themes using Twig, Salla, Tailwind CSS, Sass, and JavaScript',
      'Building responsive, user-friendly interfaces optimized for performance and accessibility',
      'Collaborating with designers and back-end developers to deliver scalable UI solutions',
      'Contributing to reusable component libraries',
    ],
  },
  {
    role: 'PHP Back End Developer Intern',
    company: 'Information Technology Institute (ITI)',
    period: '07/2025 — 08/2025',
    tag: 'FOUNDATION',
    color: 'emerald',
    bullets: [
      'Completed intensive training focused on PHP and Laravel fundamentals',
      'Built and deployed RESTful APIs following security and scalability best practices',
      'Collaborated in team-based projects simulating real-world development',
    ],
  },
]

// ── Projects ──
export const PROJECTS: Project[] = [
  {
    name: 'Saaf',
    tagline: 'Fintech Investment Platform',
    desc: 'Investment platform for real estate & equity with RBAC, real-time fund updates via Pusher/Laravel Echo, interactive financial dashboards with Chart.js, and full i18n compliance with Saudi regulations.',
    tech: ['Vue.js', 'Pinia', 'Chart.js', 'Pusher', 'Laravel Echo', 'i18n', 'Bootstrap', 'Sass'],
    gradient: 'from-emerald-500/20 to-emerald-900/5',
  },
  {
    name: 'Nabeeh Website',
    tagline: 'Real-Time Gaming Platform',
    desc: 'Competitive gaming platform featuring real-time multiplayer via WebSockets (Socket.io), enabling users to compete simultaneously with live score updates and complex state synchronization.',
    tech: ['Nuxt.js', 'NuxtUI', 'Socket.io', 'Tailwind CSS'],
    gradient: 'from-indigo-500/20 to-indigo-900/5',
  },
  {
    name: 'Exclusive',
    tagline: 'Multi-Role E-Commerce',
    desc: 'Multi-role e-commerce platform (User, Company, Admin) with full CRUD, authentication & role-based permissions, responsive UI, real API integration, data validation, and smooth transitions.',
    tech: ['Vue.js', 'Tailwind CSS', 'Axios', 'Pinia', 'GSAP'],
    gradient: 'from-pink-500/20 to-pink-900/5',
    github: 'https://github.com/ameenmv/exclusive',
  },
  {
    name: 'MVLib',
    tagline: 'Library Management System',
    desc: 'ITI final project — Online Library Management System. Designed the entire UI/UX from scratch with admin dashboard, role-based permissions, book management, borrowing activities, and student profiles.',
    tech: ['Vue.js', 'Tailwind CSS', 'Pinia', 'Axios', 'Vuelidate'],
    gradient: 'from-amber-500/20 to-amber-900/5',
    github: 'https://github.com/ameenmv/mvlib',
  },
]

// ── MV Hub ──
export const MVHUB = {
  tagline: 'The AI-Powered Engineering Operating System',
  desc: 'A B2B SaaS platform replacing the fragmented Jira + CodeRabbit + Confluence stack with a single, intelligent system.',
  loop: [
    { icon: '📋', label: 'Plan', desc: 'AI-assisted sprint planning & task decomposition' },
    { icon: '💻', label: 'Code', desc: 'Context-aware code generation & smart scaffolding' },
    { icon: '🔍', label: 'Review', desc: 'Automated code review with codebase learning' },
    { icon: '🧠', label: 'Learn', desc: 'Continuous intelligence from every engineering cycle' },
  ],
  features: [
    { title: 'Replaces Jira', desc: 'Project management with AI context awareness and automated sprint generation from documents' },
    { title: 'Replaces CodeRabbit', desc: 'Intelligent automated code review engine that learns from team patterns and codebase conventions' },
    { title: 'Replaces Confluence', desc: 'Self-writing documentation generated automatically from code changes with full version history' },
    { title: 'Developer Experience', desc: 'CLI tools, IDE extensions, and SDKs for seamless integration into existing workflows' },
    { title: 'Engineering Intelligence', desc: 'Analytics and insights on team velocity, code quality trends, and bottleneck detection' },
    { title: 'Real-Time Collaboration', desc: 'Multiplayer editing, live cursors, and instant sync across all connected workspaces' },
  ],
}

// ── Open Source ──
export const OSS_PROJECTS: OSSProject[] = [
  {
    name: 'Sa5er CLI',
    desc: 'AI-powered NPM CLI with a sarcastic Egyptian persona. 3-Tier Error Handling: Pre-loaded DB → Local Cache → Gemini/Grok AI. Intercepts terminal errors and explains them in plain Arabic + provides technical fixes.',
    icon: '🔥',
    href: 'https://www.npmjs.com/package/sa5er-cli',
    reactions: 93,
    installs: 'npm i -g sa5er-cli',
  },
  {
    name: 'Frontend Performance Playbook',
    desc: 'Comprehensive performance guide: reduced assets from 149MB → 27MB. 40+ checklist items covering Web Vitals, image optimization, bundle analysis, runtime perf, and Nuxt/Vue-specific optimizations.',
    icon: '⚡',
    href: 'https://github.com/ameenmv/performance',
    reactions: 97,
  },
  {
    name: 'AI-Driven Dev Lifecycle',
    desc: 'A full technical reference on AI-assisted engineering: Build in Steps methodology, Context Injection, Vue.js composable patterns, model selection strategy (Gemini vs Claude), and 75% routine task reduction.',
    icon: '🤖',
    href: 'https://github.com/ameenmv/AI-Driven-Development-Lifecycle',
    reactions: 37,
  },
  {
    name: 'Vue API Masterclass',
    desc: 'Production-ready API layer patterns: Inline → Composables → TanStack Query progression. Axios Interceptors, request deduplication, error handling, and full architectural guide.',
    icon: '🔌',
    href: 'https://github.com/ameenmv/vue-api-masterclass',
    reactions: 51,
  },
]

// ── Content Creation ──
export const CONTENT: ContentItem[] = [
  {
    title: 'Git & GitHub from Zero to Pro',
    desc: 'Intensive crash course: Working Directory → Staging → SSH Keys. Branching, stash, merge strategies, and team workflows.',
    views: '5,312 impressions · 92 reactions',
    icon: '🎬',
  },
  {
    title: '20 Software Engineering Concepts',
    desc: 'Masterclass on production concepts: Idempotency, Hydration Mismatch, Tree Shaking, Race Conditions, Optimistic UI, CORS, JWT, WebSockets, Event Loop, Micro-frontends.',
    views: '3,937 impressions · 58 reactions',
    icon: '🧠',
  },
  {
    title: 'Vue.js Performance: 74 → 98',
    desc: 'Real-world Lighthouse optimization of my portfolio with Vue.js — image compression, lazy loading, bundle splitting, render-blocking CSS elimination.',
    views: '3,366 impressions · 55 reactions',
    icon: '🚀',
  },
]

// ── Social Links ──
export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/ameenmv', icon: '⚡' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/ameenmv', icon: '💼' },
  { label: 'YouTube', href: 'https://youtube.com/@ameenmv', icon: '🎬' },
  { label: 'npm', href: 'https://npmjs.com/~ameenmv', icon: '📦' },
  { label: 'Email', href: 'mailto:ameenmv@gmail.com', icon: '✉️' },
]

// ── Education ──
export const EDUCATION = [
  {
    school: 'Faculty of Computer & Information Sciences',
    university: 'Mansoura University',
    period: '10/2023 — 10/2026',
    focus: 'Software Engineering, Algorithms, Databases, AI, and Web Development',
    activities: 'Active in CIS Team and CAT Reloaded',
  },
  {
    school: 'Faculty of Computer & Artificial Intelligence',
    university: 'Beni-Suef University',
    period: '10/2022 — 06/2023',
    focus: 'Programming, math, and computer systems using C++ and OOP',
  },
]

export const VOLUNTEERING = [
  {
    role: 'Frontend Head',
    org: 'CIS Team',
    period: '10/2025 — Present',
    bullets: [
      'Leading the front-end development team and overseeing UI implementation',
      'Creating detailed learning roadmaps for fundamentals and advanced topics',
      'Conducting code reviews, mentoring developers, ensuring high-quality code',
    ],
  },
  {
    role: 'Frontend ViceHead',
    org: 'CAT Reloaded',
    period: '10/2025 — Present',
    bullets: [
      'Organizing and leading training sessions and workshops for junior developers',
      'Designing structured learning paths to improve members\' technical progression',
      'Contributing to real projects that enhance the community\'s visibility',
    ],
  },
]
