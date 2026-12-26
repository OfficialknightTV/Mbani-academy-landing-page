export interface ComparisonPair {
  id: string;
  label: string;
  title: string;
  summary: string;
  legacyImage: string;
  legacyAlt: string;
  legacyLabel: string;
  legacyMeta: string;
  legacyNote: string;
  modernImage: string;
  modernAlt: string;
  modernLabel: string;
  modernMeta: string;
  modernNote: string;
  deltas: { label: string; before: string; after: string }[];
}

export interface TimelineRelease {
  id: string;
  version: string;
  phase: string;
  date: string;
  title: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  image: string;
  imageAlt: string;
}

export interface OverhaulCapability {
  id: string;
  index: string;
  title: string;
  description: string;
  detail: string;
  span: 'wide' | 'narrow';
  metric: string;
  metricLabel: string;
  previewType: 'sql' | 'tutor' | 'queue' | 'zip' | 'theme' | 'audit' | 'sync' | 'certs' | 'windows';
}

export interface KeyMetric {
  value: string;
  label: string;
  context: string;
}

export const KEY_METRICS: KeyMetric[] = [
  { value: '108', label: 'Structured Lessons', context: 'Up from 59 in legacy Data Science track' },
  { value: '231', label: 'Graded Exercises', context: 'Verified checks with instant feedback' },
  { value: '71', label: 'Checkpoint Assessments', context: 'Plus 20 rubric-graded portfolio projects' },
  { value: '25', label: 'SQLite CSV Datasets', context: 'Runnable locally in WebAssembly sql.js' },
];

export const COMPARISON_PAIRS: ComparisonPair[] = [
  {
    id: 'overview',
    label: 'Study Desk',
    title: 'From static dashboard to live command desk',
    summary:
      'Legacy Mbani shipped a wrapped desktop shell with passive lesson counts. Version 3.18.4 opens into a real-time Data & AI Study Desk featuring a mastery arc, live UTC study clock, quick-start loop, and Auto/Day/Night theme engine.',
    legacyImage: './assets/aistudio/Screenshot_2026-12-21_150329_a8946a2d.png',
    legacyAlt: 'Legacy Mbani Academy dashboard showing a dark sidebar, amber card, and 59 lessons',
    legacyLabel: 'Legacy Baseline',
    legacyMeta: 'Wrapped desktop shell · 3 courses · no live loop',
    legacyNote: 'Static reading position marker with zero daily study queue or keyboard jump bar.',
    modernImage: './assets/mbani-live/live-overview-night.png',
    modernAlt: 'Mbani Academy v3.18.4 Night Mode Study Desk with mastery arc, live clock, and 108 lessons',
    modernLabel: 'Mbani v3.18.4',
    modernMeta: 'Web-native SPA · 4 tracks · Ctrl+K jump · Mastery Arc',
    modernNote: 'Live session clock, Today queue, browser saves, and optional Firebase cloud sync via Google.',
    deltas: [
      { label: 'Core Tracks', before: '3 tracks', after: '4 tracks (+ Maths for Data & AI)' },
      { label: 'Navigation', before: 'Sidebar drawer', after: 'Top bar + Ctrl+K Quick Jump' },
      { label: 'Appearance', before: 'Single dark skin', after: 'Auto / Day / Night time-matched' },
    ],
  },
  {
    id: 'courses',
    label: 'Courses',
    title: 'Strict curriculum roadmap with module prerequisites',
    summary:
      'Three flat overview cards became an interactive, searchable syllabus spanning 108 lessons across Data Science, Data Analytics, AI Masterclass, and Mathematics for Data & AI with enforced requirement gating.',
    legacyImage: './assets/aistudio/Screenshot_2026-12-21_150347_636f70af.png',
    legacyAlt: 'Legacy Mbani Academy courses page displaying three static course cards',
    legacyLabel: 'Legacy Baseline',
    legacyMeta: 'Flat 3-card catalogue · no search or prerequisites',
    legacyNote: 'No inline track filter, no lesson duration metadata, no strict mastery gating.',
    modernImage: './assets/mbani-live/live-courses-night.png',
    modernAlt: 'Mbani Academy v3.18.4 Courses roadmap with filter tabs, search input, and requirement gates',
    modernLabel: 'Mbani v3.18.4',
    modernMeta: '19 DS modules · Search filter · Strict requirements',
    modernNote: 'Every lesson displays video duration, practice count, and exact unlock requirements.',
    deltas: [
      { label: 'Data Science Track', before: '59 lessons', after: '64 lessons across 19 modules' },
      { label: 'Filtering', before: 'None', after: 'Track switcher + live lesson filter' },
      { label: 'Mastery Rules', before: 'Unchecked progress', after: 'Strict requirement lock states' },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    title: 'Structured portfolio & capstone rubric engine',
    summary:
      'Flat project tiles were rebuilt into a dedicated Applied Portfolio workspace featuring 16 Projects and 4 Capstones with explicit requirement counts, transparent synthetic datasets, and GitHub-ready ZIP export.',
    legacyImage: './assets/aistudio/Screenshot_2026-12-21_150432_03740267.png',
    legacyAlt: 'Legacy Mbani Academy project workspace grid with basic cards',
    legacyLabel: 'Legacy Baseline',
    legacyMeta: 'Basic project cards · no rubric preview',
    legacyNote: 'No capstone separation, no prerequisite tracking, no automated portfolio packaging.',
    modernImage: './assets/mbani-live/live-projects-night.png',
    modernAlt: 'Mbani Academy v3.18.4 Projects and Capstones view with filters and rubric metadata',
    modernLabel: 'Mbani v3.18.4',
    modernMeta: '16 Projects · 4 Capstones · Rubric criteria',
    modernNote: 'Inspectable deliverables with exact requirement checklists and ZIP export workflows.',
    deltas: [
      { label: 'Portfolio Split', before: 'Unfiltered grid', after: 'All (20) · Projects (16) · Capstones (4)' },
      { label: 'Readiness Checks', before: 'Manual text badge', after: 'Requirement counts & prerequisite lock' },
      { label: 'Export Workflow', before: 'Copy manually', after: 'One-click GitHub portfolio ZIP' },
    ],
  },
  {
    id: 'library',
    label: 'AI & Labs',
    title: 'From "No AI calls" modal to in-browser SQLite & AI tutoring',
    summary:
      'The old AI library modal explicitly stated "No AI calls, video playback, model downloads or installations start here." The v3.18.4 overhaul replaces it with an 11-tab Academy Library, Just-in-Time AI tutoring, Quality Audit, and live WebAssembly SQLite sandbox.',
    legacyImage: './assets/aistudio/Screenshot_2026-12-21_150709_24c59c98.png',
    legacyAlt: 'Legacy Mbani Academy workspace modal above static AI tool text library',
    legacyLabel: 'Legacy Baseline',
    legacyMeta: 'Modal menu · static written tool descriptions',
    legacyNote: 'Explicitly no live AI calls, no in-browser execution sandbox, and no audit tools.',
    modernImage: './assets/mbani-live/live-practice-night.png',
    modernAlt: 'Mbani Academy v3.18.4 live in-browser WebAssembly SQLite sandbox with 25 CSV datasets',
    modernLabel: 'Mbani v3.18.4',
    modernMeta: 'Live sql.js WASM · 25 CSV datasets · Upload CSV',
    modernNote: 'Execute read-only SELECT, WITH, and PRAGMA queries directly inside your browser.',
    deltas: [
      { label: 'Code Execution', before: 'External tools only', after: 'In-browser WebAssembly SQLite' },
      { label: 'AI Assistance', before: 'Static text table', after: 'Just-in-Time AI (BYO API key)' },
      { label: 'Library Modules', before: '3 buried items', after: '11 integrated tabs incl. Quality Audit' },
    ],
  },
  {
    id: 'settings',
    label: 'Settings & AI Keys',
    title: 'Firebase Cloud Sync & Selective BYO API Key Vault',
    summary:
      'Legacy Mbani kept progress trapped on one machine with "Cloud sync - not configured" and no live AI provider controls. Version 3.18.4 introduces Google/Firebase Cloud Sync, JSON & ZIP backups, and a Multi-Provider AI Hub where learners plug in their own API keys for Gemini, Groq, or OpenRouter.',
    legacyImage: './assets/aistudio/Screenshot_2026-12-21_150709_24c59c98.png',
    legacyAlt: 'Legacy Mbani Academy footer showing Cloud sync not configured and static AI tool table',
    legacyLabel: 'Legacy Baseline',
    legacyMeta: 'Cloud sync not configured · no API key controls',
    legacyNote: 'No cloud account sync, no full backup ZIP exports, and no selectable AI models.',
    modernImage: './assets/mbani-live/live-settings-byo-night.png',
    modernAlt: 'Mbani Academy v3.18.4 Settings page showcasing Bring Your Own API Key Vault and selective models',
    modernLabel: 'Mbani v3.18.4',
    modernMeta: 'Firebase Cloud Sync · Gemini / Groq / OpenRouter BYO Keys',
    modernNote: 'Your own API key is required to enable AI tutoring, briefings, and rubric reviews.',
    deltas: [
      { label: 'Cloud Persistence', before: 'Not configured', after: 'Google Sign-In + Firebase sync + ZIP backup' },
      { label: 'AI Model Choice', before: 'None (written only)', after: '10 free-tier models (Gemini · Groq · OpenRouter)' },
      { label: 'Key Privacy', before: 'N/A', after: 'BYO keys saved in localStorage per device' },
    ],
  },
];

export const TIMELINE_RELEASES: TimelineRelease[] = [
  {
    id: 'v1.0',
    version: 'v1.0',
    phase: 'Origin Baseline',
    date: 'Phase 01',
    title: 'Static Notes & Local Files',
    summary:
      'Initial local reading archive built around written Data Science notes, manual progress checkboxes, and a desktop-wrapped sidebar.',
    highlights: [
      'Static markdown-style lesson reader with local reading position bookmarking',
      'Basic Data Science outline covering 59 foundational topics',
      'Manual links out to external calculators and spreadsheet tools',
    ],
    metrics: [
      { label: 'Tracks', value: '1–3' },
      { label: 'In-Browser Labs', value: '0' },
      { label: 'Cloud Sync', value: 'None' },
    ],
    image: './assets/aistudio/Screenshot_2026-12-21_150329_a8946a2d.png',
    imageAlt: 'Legacy v1.0 baseline dashboard',
  },
  {
    id: 'v1.8',
    version: 'v1.8',
    phase: 'Multi-Track Expansion',
    date: 'Phase 02',
    title: 'Data Analytics & AI Masterclass',
    summary:
      'Expanded catalogue into three parallel tracks with shared completion records and a written AI tool chooser inside a secondary modal.',
    highlights: [
      'Introduced Data Analytics and AI Masterclass alongside Data Science',
      'Shared completion records prevented duplicate work across overlapping modules',
      'Added basic written prompt scenarios and static tool reference cards',
    ],
    metrics: [
      { label: 'Courses', value: '3' },
      { label: 'Modal Tools', value: 'Static' },
      { label: 'Theme Modes', value: '1' },
    ],
    image: './assets/aistudio/Screenshot_2026-12-21_150347_636f70af.png',
    imageAlt: 'Mbani v1.8 courses layout',
  },
  {
    id: 'v2.4',
    version: 'v2.4',
    phase: 'Practice Foundations',
    date: 'Phase 03',
    title: 'Graded Exercises & Portfolio Briefs',
    summary:
      'Shifted from passive reading toward applied verification with structured project prompts, starter CSV packs, and checkpoint quizzes.',
    highlights: [
      'Added synthetic starter datasets for retail, movie catalogs, churn, and credit risk',
      'Launched early project workspace separating guided and independent briefs',
      'Built initial assessment rubric tracking for certificate eligibility',
    ],
    metrics: [
      { label: 'Projects', value: '12+' },
      { label: 'Datasets', value: 'Starter' },
      { label: 'Rubrics', value: 'Draft' },
    ],
    image: './assets/aistudio/Screenshot_2026-12-21_150432_03740267.png',
    imageAlt: 'Mbani v2.4 project workspace baseline',
  },
  {
    id: 'v3.0',
    version: 'v3.0',
    phase: 'Platform Architecture',
    date: 'Phase 04',
    title: 'Web-Native Studio & WebAssembly SQLite',
    summary:
      'Ground-up rewrite onto a crisp web-native SPA architecture featuring an in-browser SQLite sandbox (sql.js), Maths Visualizer, and 4th Mathematics track.',
    highlights: [
      'Eliminated the cramped local wrapper in favor of Cloudflare Pages edge delivery',
      'Embedded read-only WebAssembly SQLite editor with custom CSV upload support',
      'Launched Mathematics for Data & AI as a dedicated fourth learning track',
    ],
    metrics: [
      { label: 'Lessons', value: '108' },
      { label: 'SQLite Engine', value: 'WASM' },
      { label: 'Exercises', value: '231' },
    ],
    image: './assets/mbani-live/live-practice-night.png',
    imageAlt: 'Mbani v3.0 WebAssembly SQLite sandbox',
  },
  {
    id: 'v3.12',
    version: 'v3.12',
    phase: 'Guided Intelligence',
    date: 'Phase 05',
    title: 'Just-in-Time AI Tutoring & Study Logging',
    summary:
      'Transformed static learning blocks into an active daily study loop with AI-assisted explanations, focus timer logging, streaks, and activity heatmaps.',
    highlights: [
      'Introduced Today Study Loop with chained sessions and daily goal progress bar',
      'Integrated Just-in-Time AI briefings and quiz explanation workflows',
      'Added local-first focus timer logging with streak heatmap and Google cloud sync',
    ],
    metrics: [
      { label: 'Assessments', value: '71' },
      { label: 'Daily Loop', value: 'Active' },
      { label: 'AI Tutor', value: 'JIT' },
    ],
    image: './assets/mbani-live/live-library-night.png',
    imageAlt: 'Mbani v3.12 Academy Library and AI tools',
  },
  {
    id: 'v3.18.4',
    version: 'v3.18.4',
    phase: 'Enterprise Grade Release',
    date: 'Current Live',
    title: 'Security Audit, GitHub ZIP Export & Time-Matched Theme',
    summary:
      'Hardened release featuring strict requirement gating, built-in Quality Audit, one-click GitHub portfolio ZIP exports, Ctrl+K quick jump, and Auto Day/Night theming.',
    highlights: [
      'Completed security audit across client-side storage, read-only SQLite sandbox, and sync boundaries',
      'Shipped GitHub portfolio ZIP packaging directly from rubric-verified project deliverables',
      'Added solar/time-matched Auto · Day · Night appearance modes and Motion toggle',
    ],
    metrics: [
      { label: 'Release', value: 'v3.18.4' },
      { label: 'Capstones', value: '4' },
      { label: 'Themes', value: 'Auto / 2' },
    ],
    image: './assets/mbani-live/live-overview-night.png',
    imageAlt: 'Mbani Academy v3.18.4 live Study Desk',
  },
];

export const OVERHAUL_CAPABILITIES: OverhaulCapability[] = [
  {
    id: 'sql-sandbox',
    index: '01',
    title: 'In-Browser SQLite & Maths Labs',
    description:
      'Run SELECT, WITH, and PRAGMA queries across 25 bundled CSV datasets—or upload your own CSV—powered by WebAssembly sql.js with zero local installs.',
    detail: 'Read-only sandboxed execution',
    span: 'wide',
    metric: '25 datasets',
    metricLabel: 'Instant browser execution',
    previewType: 'sql',
  },
  {
    id: 'ai-tutor',
    index: '02',
    title: 'Just-in-Time AI Tutoring',
    description:
      'Context-aware explanations right after every lesson quiz and inside the dedicated AI Library tab—replacing static text tables.',
    detail: 'Briefings & reviews',
    span: 'narrow',
    metric: '108 lessons',
    metricLabel: 'Guided explanations',
    previewType: 'tutor',
  },
  {
    id: 'today-queue',
    index: '03',
    title: 'Guided Today Queue & Study Logging',
    description:
      'Chained daily sessions, focus timer logs, mastery arcs, and activity heatmaps keep momentum visible—saved locally and synced when signed in.',
    detail: 'Browser + Cloud sync',
    span: 'narrow',
    metric: 'Daily loop',
    metricLabel: 'Tracked focus history',
    previewType: 'queue',
  },
  {
    id: 'portfolio-zip',
    index: '04',
    title: 'GitHub Portfolio ZIP Export',
    description:
      'Package rubric-checked analyses, datasets, READMEs, and deliverable evidence into clean repository-ready archives for employers.',
    detail: '16 projects · 4 capstones',
    span: 'wide',
    metric: '20 builds',
    metricLabel: 'Inspectable rubrics',
    previewType: 'zip',
  },
  {
    id: 'security-audit',
    index: '05',
    title: 'Security & Quality Audit',
    description:
      'Dedicated Library Quality Audit module plus hardened read-only WASM query boundaries and transparent synthetic-data disclaimers.',
    detail: 'Strict requirement gating',
    span: 'wide',
    metric: 'Hardened',
    metricLabel: 'Zero arbitrary writes',
    previewType: 'audit',
  },
  {
    id: 'time-theme',
    index: '06',
    title: 'Time-Matched Day & Night Theme',
    description:
      'Switch seamlessly between Auto, warm architectural Day paper, and OLED-friendly Night mode—with full Ctrl+K jump and Motion controls.',
    detail: 'Auto · Day · Night modes',
    span: 'narrow',
    metric: '3 modes',
    metricLabel: 'Reduced-motion ready',
    previewType: 'theme',
  },
  {
    id: 'cloud-sync-byo',
    index: '07',
    title: 'Firebase Cloud Sync & BYO API Key Vault',
    description:
      'Sign in with Google to sync lessons, quizzes, notes, and certificates across devices, export JSON/ZIP backups, and bring your own key for Gemini, Groq, or OpenRouter. You need your own API key to unlock AI features.',
    detail: '10 free-tier models selectable',
    span: 'wide',
    metric: 'BYO Keys',
    metricLabel: 'Stored per device only',
    previewType: 'sync',
  },
  {
    id: 'verified-certs',
    index: '08',
    title: 'Obsidian A4 Certificates (Edition v3)',
    description:
      'Earn track credentials and the Whole-Academy Award with inspectable completion evidence, QR codes, and SHA-256 verification digests.',
    detail: 'QR + SHA-256 verified',
    span: 'narrow',
    metric: '5 awards',
    metricLabel: '4 tracks + academy complete',
    previewType: 'certs',
  },
  {
    id: 'windows-app',
    index: '09',
    title: 'Official Windows App & Offline Mode',
    description:
      'Use Mbani Academy right in your browser today. We are building the official standalone Windows desktop app with full offline capability—coming soon.',
    detail: 'Roadmap · Coming soon',
    span: 'wide',
    metric: 'Soon',
    metricLabel: 'Official Windows release',
    previewType: 'windows',
  },
];

export const MARQUEE_ADVANTAGES: string[] = [
  '108 Unique Structured Lessons',
  '4 Core Tracks · DS, Analytics, AI & Maths',
  'WebAssembly sql.js Sandbox',
  '25 Bundled CSV Datasets + Upload CSV',
  '231 Graded Exercises',
  '71 Checkpoint Assessments',
  '16 Projects · 4 Rubric Capstones',
  'GitHub Portfolio ZIP Export',
  'Firebase Cloud Sync via Google',
  'JSON & Full Workspace ZIP Backups',
  'BYO API Key Vault (Gemini · Groq · OpenRouter)',
  '10 Selectable Free-Tier AI Models',
  'Just-in-Time AI Briefings (Key Required)',
  'QR & SHA-256 Verified A4 Certificates',
  'Focus Timer & Study Activity Heatmap',
  'Auto · Day · Night Solar Theme',
  'Ctrl+K Instant Quick Jump',
  'Security & Quality Audit Module',
  'Offline Capability Coming Soon (Windows App)',
];


