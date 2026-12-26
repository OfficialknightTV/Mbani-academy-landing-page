import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  Eye,
  FolderGit2,
  KeyRound,
  Layers,
  LayoutDashboard,
  Lock,
  MonitorDown,
  Pause,
  Play,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import {
  PRODUCTION_APP_URL,
  formatTimerSeconds,
  isReadOnlySqlQuery,
} from '../utils/comparison';
import { RevealSection } from './RevealSection';
import { ThemedImage } from './ThemedImage';

type SandboxTabId =
  | 'overview'
  | 'courses'
  | 'practice'
  | 'projects'
  | 'library'
  | 'certificates'
  | 'settings';

interface SandboxTabDef {
  id: SandboxTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  screenshot: string;
  screenshotAlt: string;
}

const SANDBOX_TABS: SandboxTabDef[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard,
    screenshot: './assets/mbani-live/live-overview-night.png',
    screenshotAlt: 'Live Mbani Academy Overview Study Desk capture',
  },
  {
    id: 'courses',
    label: 'Courses',
    icon: BookOpen,
    screenshot: './assets/mbani-live/live-courses-night.png',
    screenshotAlt: 'Live Mbani Academy Courses roadmap capture',
  },
  {
    id: 'practice',
    label: 'Practice',
    icon: Code2,
    screenshot: './assets/mbani-live/live-practice-night.png',
    screenshotAlt: 'Live Mbani Academy WebAssembly SQLite Practice lab capture',
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: FolderGit2,
    screenshot: './assets/mbani-live/live-projects-night.png',
    screenshotAlt: 'Live Mbani Academy Projects and Capstones capture',
  },
  {
    id: 'library',
    label: 'Library',
    icon: Layers,
    screenshot: './assets/mbani-live/live-library-night.png',
    screenshotAlt: 'Live Mbani Academy Library capture',
  },
  {
    id: 'certificates',
    label: 'Certificates',
    icon: Award,
    screenshot: './assets/mbani-live/live-certificates-night.png',
    screenshotAlt: 'Live Mbani Academy Obsidian A4 Certificates capture',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    screenshot: './assets/mbani-live/live-settings-byo-night.png',
    screenshotAlt: 'Live Mbani Academy Settings & BYO API Key Vault capture',
  },
];

interface CourseTrack {
  id: string;
  name: string;
  modules: number;
  lessons: number;
  summary: string;
  items: { num: string; title: string; duration: string; practice: string; locked: boolean }[];
}

const TRACKS: CourseTrack[] = [
  {
    id: 'ds',
    name: 'Data Science',
    modules: 19,
    lessons: 64,
    summary: 'From files, terminals, and Python foundations through modeling and portfolio evidence.',
    items: [
      { num: '01', title: 'Files, folders, and datasets', duration: '30m', practice: '2 ex', locked: false },
      { num: '02', title: 'CSV and JSON: two useful data formats', duration: '30m', practice: '1 ex', locked: false },
      { num: '03', title: 'Using the terminal to navigate a project', duration: '25m', practice: '1 ex', locked: true },
      { num: '04', title: 'Install and run Python on Windows', duration: '35m', practice: '2 ex', locked: true },
      { num: '05', title: 'SQL joins, CTEs & revenue audits', duration: '40m', practice: '4 ex', locked: true },
    ],
  },
  {
    id: 'da',
    name: 'Data Analytics',
    modules: 8,
    lessons: 38,
    summary: 'Spreadsheets, SQL, cleaning, statistics, Python analytics, and decision-ready dashboards.',
    items: [
      { num: '01', title: 'Metric framing & KPI trees', duration: '25m', practice: '2 ex', locked: false },
      { num: '02', title: 'SQL aggregations & window functions', duration: '35m', practice: '3 ex', locked: false },
      { num: '03', title: 'Data quality checks & outlier review', duration: '30m', practice: '2 ex', locked: true },
      { num: '04', title: 'Executive dashboard storytelling', duration: '40m', practice: '3 ex', locked: true },
    ],
  },
  {
    id: 'ai',
    name: 'AI Masterclass',
    modules: 24,
    lessons: 63,
    summary: 'Practical AI, evaluation rubrics, building tools, prompt workflows, and technical foundations.',
    items: [
      { num: '01', title: 'Choosing models, limits & cost checks', duration: '20m', practice: '1 ex', locked: false },
      { num: '02', title: 'Structured prompting & verification', duration: '30m', practice: '2 ex', locked: false },
      { num: '03', title: 'Document grounding & citation audits', duration: '35m', practice: '2 ex', locked: true },
      { num: '04', title: 'Agent safety & human-in-the-loop reviews', duration: '40m', practice: '3 ex', locked: true },
    ],
  },
  {
    id: 'maths',
    name: 'Mathematics for Data & AI',
    modules: 4,
    lessons: 12,
    summary: 'Linear algebra, multivariable calculus, gradient optimization, probability, and attention math.',
    items: [
      { num: '01', title: 'Vectors, dot products & cosine similarity', duration: '30m', practice: '2 ex', locked: false },
      { num: '02', title: 'Matrix transforms & eigen intuition', duration: '35m', practice: '2 ex', locked: false },
      { num: '03', title: 'Gradients & stochastic optimization', duration: '40m', practice: '3 ex', locked: true },
      { num: '04', title: 'Scaled dot-product transformer attention', duration: '45m', practice: '2 ex', locked: true },
    ],
  },
];

interface SqlPreset {
  id: string;
  dataset: string;
  label: string;
  sql: string;
  columns: string[];
  rows: (string | number)[][];
}

const SQL_PRESETS: SqlPreset[] = [
  {
    id: 'revenue',
    dataset: 'retail_orders.csv',
    label: 'Revenue by Region',
    sql: `SELECT c.region,
       COUNT(o.order_id) AS orders,
       ROUND(SUM(o.units * p.price), 2) AS revenue
FROM orders o
JOIN customers c USING (customer_id)
JOIN products p USING (product_id)
GROUP BY c.region
ORDER BY revenue DESC;`,
    columns: ['region', 'orders', 'revenue'],
    rows: [
      ['North Europe', 418, '$64,820.50'],
      ['East Africa', 362, '$52,190.00'],
      ['West Coastal', 294, '$41,745.25'],
      ['Central Hub', 211, '$29,480.80'],
    ],
  },
  {
    id: 'churn',
    dataset: 'customer_churn.csv',
    label: 'Churn Risk Cohorts',
    sql: `SELECT plan_tier,
       COUNT(*) AS accounts,
       ROUND(AVG(churned) * 100, 1) AS churn_pct
FROM subscriptions
GROUP BY plan_tier
ORDER BY churn_pct DESC;`,
    columns: ['plan_tier', 'accounts', 'churn_pct'],
    rows: [
      ['Monthly Basic', 640, '18.4%'],
      ['Starter Flex', 428, '11.2%'],
      ['Annual Pro', 512, '4.1%'],
    ],
  },
  {
    id: 'movies',
    dataset: 'movie_catalog.csv',
    label: 'Top Genres',
    sql: `SELECT genre,
       COUNT(*) AS titles,
       ROUND(AVG(rating), 2) AS avg_rating
FROM movies
GROUP BY genre
ORDER BY avg_rating DESC
LIMIT 4;`,
    columns: ['genre', 'titles', 'avg_rating'],
    rows: [
      ['Documentary', 84, '8.14'],
      ['Sci-Fi Drama', 67, '7.92'],
      ['History', 53, '7.76'],
      ['Thriller', 112, '7.48'],
    ],
  },
];

const PROJECTS = [
  { id: 'adv', title: 'Advanced Decision-Ready Analysis', kind: 'Capstone', level: 'Advanced · 8h', reqs: '14/14 checks' },
  { id: 'rev', title: 'Shop Revenue Investigation v1', kind: 'Project', level: 'Intermediate · 5h', reqs: '9 checks' },
  { id: 'churn', title: 'Customer Churn Investigation', kind: 'Project', level: 'Intermediate · 6h', reqs: '11 checks' },
  { id: 'sql', title: 'SQL Historical Price Investigation', kind: 'Project', level: 'Intermediate · 5h', reqs: '8 checks' },
  { id: 'risk', title: 'Credit-Risk Review', kind: 'Capstone', level: 'Advanced · 6h', reqs: '12/12 checks' },
  { id: 'seg', title: 'Customer Segmentation Brief', kind: 'Project', level: 'Intermediate · 6h', reqs: '10 checks' },
];

const LIBRARY_SUBTABS = [
  { id: 'ai', name: 'AI Library', desc: 'Task-based model chooser, verification rules, prompt scenarios, and external reference comparisons.' },
  { id: 'jit', name: 'Just-in-Time AI', desc: 'Context-aware lesson briefings & quiz review prompts powered by your own BYO API key.' },
  { id: 'datasets', name: 'Datasets (25)', desc: 'Bundled synthetic CSV packs for retail, churn, movies, pricing, credit risk, and student metrics.' },
  { id: 'cases', name: 'Applied Case Packs', desc: 'Real-world analytical briefs with clean data dictionaries and synthetic-data disclosures.' },
  { id: 'audit', name: 'Quality Audit', desc: 'Built-in curriculum integrity checker verifying prerequisite links, read-only SQL bounds, and rubrics.' },
  { id: 'maths', name: 'Maths Visualizer', desc: 'Interactive intuition guides covering linear algebra transforms, gradients, and attention scores.' },
];

const BYO_MODELS = [
  { id: 'gemini-helium', provider: 'Google Gemini', env: 'GEMINI_API_KEY', name: 'Gemini Helium (Fast + Search)', note: 'Everyday explanations, Q&A & grounded briefings' },
  { id: 'gemini-hydrogen', provider: 'Google Gemini', env: 'GEMINI_API_KEY', name: 'Gemini 4 Hydrogen (Reasoning)', note: 'Deeper Python, SQL, math derivations & rubric reviews' },
  { id: 'groq-oss', provider: 'Groq Free LPU', env: 'GROQ_API_KEY', name: 'Groq · GPT-OSS 120B', note: 'Fast open-weight reasoning on Groq LPU tier' },
  { id: 'groq-qwen', provider: 'Groq Free LPU', env: 'GROQ_API_KEY', name: 'Groq · Qwen 3 32B', note: 'Low-latency Python & SQL code walkthroughs' },
  { id: 'openrouter-auto', provider: 'OpenRouter Free', env: 'OPENROUTER_API_KEY', name: 'OpenRouter · Auto Free Router', note: 'Routes across active zero-cost OpenRouter models' },
];

export function InteractiveSandbox() {
  const [activeTab, setActiveTab] = useState<SandboxTabId>('overview');
  const [showRealShot, setShowRealShot] = useState(false);

  // Overview live clock + focus timer
  const [nowUtc, setNowUtc] = useState(() => new Date().toISOString().slice(11, 19));
  const [focusMins, setFocusMins] = useState(30);
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Courses state
  const [trackId, setTrackId] = useState('ds');
  const [courseQuery, setCourseQuery] = useState('');

  // Practice SQL state
  const [presetId, setPresetId] = useState('revenue');
  const [sqlInput, setSqlInput] = useState(SQL_PRESETS[0].sql);
  const [sqlStatus, setSqlStatus] = useState<{ ok: boolean; msg: string; cols: string[]; rows: (string | number)[][] } | null>({
    ok: true,
    msg: '4 rows returned · 4ms · read-only preview',
    cols: SQL_PRESETS[0].columns,
    rows: SQL_PRESETS[0].rows,
  });

  // Projects state
  const [projectFilter, setProjectFilter] = useState<'All' | 'Project' | 'Capstone'>('All');
  const [zipSelected, setZipSelected] = useState('adv');

  // Library state
  const [libId, setLibId] = useState('ai');

  // Shared personalization + Certificate state
  const { visitorName, firstName, hasName, setVisitorName } = useLearner();
  const [certTrack, setCertTrack] = useState('MBANI Data Academy Complete');

  // Settings state
  const [selectedModel, setSelectedModel] = useState('gemini-helium');

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowUtc(new Date().toISOString().slice(11, 19));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const activeTabDef = SANDBOX_TABS.find((t) => t.id === activeTab) ?? SANDBOX_TABS[0];
  const activeTrack = TRACKS.find((t) => t.id === trackId) ?? TRACKS[0];

  const filteredLessons = useMemo(() => {
    const q = courseQuery.trim().toLowerCase();
    if (!q) return activeTrack.items;
    return activeTrack.items.filter(
      (item) => item.title.toLowerCase().includes(q) || item.num.includes(q)
    );
  }, [activeTrack, courseQuery]);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.kind === projectFilter);
  }, [projectFilter]);

  const runPreviewSql = () => {
    if (!isReadOnlySqlQuery(sqlInput)) {
      setSqlStatus({
        ok: false,
        msg: 'Blocked by read-only sql.js guard. Only SELECT, WITH, PRAGMA, and EXPLAIN are permitted.',
        cols: [],
        rows: [],
      });
      return;
    }
    const lower = sqlInput.toLowerCase();
    const matched =
      lower.includes('churn') || lower.includes('subscription')
        ? SQL_PRESETS[1]
        : lower.includes('movie') || lower.includes('genre')
        ? SQL_PRESETS[2]
        : SQL_PRESETS.find((p) => p.id === presetId) ?? SQL_PRESETS[0];
    setSqlStatus({
      ok: true,
      msg: `${matched.rows.length} rows returned · ${2 + (sqlInput.length % 7)}ms · read-only preview`,
      cols: matched.columns,
      rows: matched.rows,
    });
  };

  const selectPreset = (preset: SqlPreset) => {
    setPresetId(preset.id);
    setSqlInput(preset.sql);
    setSqlStatus({
      ok: true,
      msg: `${preset.rows.length} rows returned · 3ms · read-only preview`,
      cols: preset.columns,
      rows: preset.rows,
    });
  };

  const activeLib = LIBRARY_SUBTABS.find((l) => l.id === libId) ?? LIBRARY_SUBTABS[0];
  const activeModel = BYO_MODELS.find((m) => m.id === selectedModel) ?? BYO_MODELS[0];
  const elapsedPct = focusMins > 0 ? ((focusMins * 60 - secondsLeft) / (focusMins * 60)) * 100 : 0;

  return (
    <section id="sandbox" className="section-fade-divider relative overflow-hidden py-12 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="section-smoke-wash pointer-events-none absolute inset-x-0 top-0 h-[360px] sm:h-[440px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <RevealSection className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] font-medium tracking-wide text-zinc-400 sm:text-xs">
              Chapter 02 · Feel the Difference
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight silver-text sm:mt-3 sm:text-4xl">
              Don&rsquo;t take our word for it. Sit down at the desk.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:mt-3 sm:text-base">
              Spend two minutes inside the rebuilt academy right here. Tap Courses to inspect strict locks, run SQL in Practice, pack a Capstone ZIP, preview your name on an A4 certificate—or flip any tab to its real screenshot from <span className="font-mono text-zinc-300 whitespace-nowrap">mbani-academy.pages.dev</span>.
            </p>
          </div>

          <a
            href={PRODUCTION_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] self-start items-center justify-center gap-1.5 rounded-xl border border-white/[0.15] bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-100 transition-colors hover:border-white/30 hover:bg-white/[0.09] md:self-auto whitespace-nowrap shrink-0"
          >
            <span>Open real studio</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </RevealSection>

        <RevealSection delayMs={90} className="mt-7 sm:mt-10">
          <div className="border-beam-ring rounded-2xl p-[1px]">
            <div className="relative z-10 overflow-hidden rounded-[15px] bg-[#060608] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]">
              {/* Authentic MBANI App Header Replica — full-width scrollable tab row on mobile */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.09] bg-[#0a0a0d] px-3.5 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
                <div className="order-1 flex items-center gap-3">
                  <img
                    src="./assets/brand/mbani-wordmark-silver.svg"
                    alt="MBANI"
                    referrerPolicy="no-referrer"
                    className="brand-asset h-3.5 w-auto opacity-95"
                  />
                  <span className="hidden font-mono text-[10px] text-zinc-500 sm:inline">
                    interactive preview
                  </span>
                </div>

                {/* Clickable Top Navigation Tabs — drops cleanly to full row below sm */}
                <nav
                  role="tablist"
                  aria-label="Interactive sandbox sections"
                  className="order-3 flex w-full items-center gap-1 overflow-x-auto border-t border-white/[0.07] pt-2.5 sm:order-2 sm:w-auto sm:flex-1 sm:justify-center sm:border-t-0 sm:pt-0"
                >
                  {SANDBOX_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap ${
                          active
                            ? 'bg-zinc-100 text-black shadow-[0_0_16px_rgba(255,255,255,0.18)]'
                            : 'text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-100'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>

                {/* Toggle Interactive vs Exact Live Screenshot */}
                <button
                  type="button"
                  onClick={() => setShowRealShot((v) => !v)}
                  aria-pressed={showRealShot}
                  className={`order-2 inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap sm:order-3 ${
                    showRealShot
                      ? 'border-zinc-200/50 bg-white/[0.12] text-white'
                      : 'border-white/[0.12] bg-black/60 text-zinc-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{showRealShot ? 'Interactive View' : 'Real Capture'}</span>
                </button>
              </div>

              {/* Sandbox Body */}
              <div className="min-h-0 bg-[#050507] p-3.5 sm:min-h-[450px] sm:p-6">
                {showRealShot ? (
                  <div key={`shot-${activeTab}`} className="tab-enter">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                      <span className="font-mono">
                        Live capture · https://mbani-academy.pages.dev/#{activeTab}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowRealShot(false)}
                        className="text-zinc-200 underline underline-offset-4 hover:text-white"
                      >
                        Return to interactive controls
                      </button>
                    </div>
                    <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-black">
                      <ThemedImage
                        src={activeTabDef.screenshot}
                        alt={activeTabDef.screenshotAlt}
                        referrerPolicy="no-referrer"
                        className="aspect-[16/10] w-full object-cover object-top"
                      />
                    </div>
                  </div>
                ) : (
                  <div key={`view-${activeTab}`} className="tab-enter">
                    {activeTab === 'overview' && (
                      <div className="grid gap-3 sm:gap-4 lg:grid-cols-12">
                        <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0a0a0e] p-4 sm:p-5 lg:col-span-7">
                          <div>
                            <div className="font-mono text-[10px] text-zinc-500 sm:text-[11px]">
                              {hasName
                                ? `Welcome to your desk, ${firstName} · Data Science · Cloud · Online`
                                : 'MBANI Academy · Data Science · Cloud · Online'}
                            </div>
                            <h3 className="mt-1.5 font-display text-xl font-bold text-zinc-100 sm:mt-2 sm:text-2xl">
                              {hasName ? `${firstName}’s Study Desk` : 'Data & AI Study Desk'}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:mt-2 sm:text-sm">
                              Structured lessons across Data Science, Data Analytics, Mathematics for Data &amp; AI, and AI Engineering—with in-browser SQL labs, Just-in-Time AI briefings (BYO API key), and QR-verified certificates.
                            </p>
                          </div>

                          <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-white/[0.07] pt-4 sm:mt-6 sm:gap-4 sm:pt-5">
                            <div>
                              <div className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                                {nowUtc}
                                <span className="ml-2 text-xs font-normal text-zinc-500">UTC</span>
                              </div>
                              <div className="mt-1 text-[11px] text-zinc-500 sm:text-xs">
                                108 unique lessons · 4 tracks · Up Next queue ready
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => setActiveTab('courses')}
                                className="rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-black hover:bg-white sm:px-3.5 sm:py-2"
                              >
                                Browse Courses
                              </button>
                              <button
                                type="button"
                                onClick={() => setActiveTab('practice')}
                                className="rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/[0.08] sm:px-3.5 sm:py-2"
                              >
                                Open SQL Lab
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0a0a0e] p-4 sm:p-5 lg:col-span-5">
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[11px] text-zinc-500">
                                Focus Session Timer
                              </span>
                              <div className="flex gap-1">
                                {[15, 25, 30, 45].map((m) => (
                                  <button
                                    key={m}
                                    type="button"
                                    onClick={() => {
                                      setTimerRunning(false);
                                      setFocusMins(m);
                                      setSecondsLeft(m * 60);
                                    }}
                                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                                      focusMins === m
                                        ? 'bg-zinc-100 text-black'
                                        : 'bg-white/[0.05] text-zinc-400 hover:text-zinc-200'
                                    }`}
                                  >
                                    {m}m
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="mt-3 font-mono text-3xl font-semibold tracking-tight text-zinc-100 tabular-nums sm:mt-5 sm:text-4xl">
                              {formatTimerSeconds(secondsLeft)}
                            </div>

                            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/[0.08] sm:mt-3">
                              <div
                                className="h-full rounded-full bg-zinc-200 transition-all duration-300"
                                style={{ width: `${Math.max(4, elapsedPct)}%` }}
                              />
                            </div>
                            <p className="mt-2 text-[11px] text-zinc-500 sm:mt-2.5 sm:text-xs">
                              Completed sessions sync across devices with Google sign-in.
                            </p>
                          </div>

                          <div className="mt-4 flex gap-2 sm:mt-5">
                            <button
                              type="button"
                              onClick={() => setTimerRunning((r) => !r)}
                              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-2 text-xs font-semibold text-black hover:bg-white"
                            >
                              {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                              <span>{timerRunning ? 'Pause Focus' : 'Start Focus'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setTimerRunning(false);
                                setSecondsLeft(focusMins * 60);
                              }}
                              aria-label="Reset focus timer"
                              className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 text-zinc-300 hover:text-white"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:col-span-12 lg:grid-cols-4">
                          {TRACKS.map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => {
                                setTrackId(t.id);
                                setActiveTab('courses');
                              }}
                              className="rounded-xl border border-white/[0.08] bg-[#0a0a0e] p-3 text-left transition-colors hover:border-white/25 hover:bg-[#101016] sm:p-4"
                            >
                              <div className="font-mono text-[10px] text-zinc-500">
                                {t.modules} mod · {t.lessons} lessons
                              </div>
                              <div className="mt-1 text-xs font-semibold text-zinc-100 sm:mt-1.5 sm:text-sm">{t.name}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'courses' && (
                      <div>
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex flex-wrap gap-1.5">
                            {TRACKS.map((t) => (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() => setTrackId(t.id)}
                                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                                  t.id === trackId
                                    ? 'border-zinc-200/50 bg-zinc-100 text-black'
                                    : 'border-white/[0.09] bg-[#0a0a0e] text-zinc-400 hover:text-zinc-100'
                                }`}
                              >
                                {t.name}
                              </button>
                            ))}
                          </div>

                          <label className="relative flex items-center">
                            <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-zinc-500" />
                            <input
                              type="search"
                              value={courseQuery}
                              onChange={(e) => setCourseQuery(e.target.value)}
                              placeholder="Filter lessons..."
                              className="w-full rounded-lg border border-white/[0.12] bg-[#0a0a0e] py-1.5 pl-8 pr-3 text-base text-zinc-100 placeholder:text-xs placeholder:text-zinc-500 sm:w-52 sm:text-xs"
                            />
                          </label>
                        </div>

                        <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#0a0a0e] p-4">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-base font-semibold text-zinc-100">{activeTrack.name}</h3>
                            <span className="font-mono text-xs text-zinc-400">
                              {activeTrack.modules} modules · {activeTrack.lessons} lessons
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-zinc-500">{activeTrack.summary}</p>

                          <div className="mt-4 divide-y divide-white/[0.06] border-t border-white/[0.06]">
                            {filteredLessons.length === 0 ? (
                              <div className="py-8 text-center text-xs text-zinc-500">
                                No lessons matched &ldquo;{courseQuery}&rdquo;.
                              </div>
                            ) : (
                              filteredLessons.map((lesson) => (
                                <div
                                  key={lesson.num}
                                  className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs"
                                >
                                  <div className="flex items-center gap-3">
                                    <span className="font-mono text-zinc-500">{lesson.num}</span>
                                    <span className="font-medium text-zinc-100">{lesson.title}</span>
                                  </div>
                                  <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-400">
                                    <span>{lesson.duration}</span>
                                    <span>{lesson.practice}</span>
                                    {lesson.locked ? (
                                      <span className="inline-flex items-center gap-1 text-zinc-500">
                                        <Lock className="h-3 w-3" />
                                        Prereq
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center gap-1 text-zinc-200">
                                        <CheckCircle2 className="h-3 w-3" />
                                        Unlocked
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'practice' && (
                      <div className="grid gap-4 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                          <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
                            <Database className="h-3.5 w-3.5" />
                            <span>Choose a Sample Dataset (25 bundled in live app)</span>
                          </div>
                          <div className="mt-2.5 flex flex-col gap-2">
                            {SQL_PRESETS.map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => selectPreset(p)}
                                className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                                  presetId === p.id
                                    ? 'border-zinc-200/45 bg-white/[0.08] text-white'
                                    : 'border-white/[0.08] bg-[#0a0a0e] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                                }`}
                              >
                                <span className="text-xs font-medium">{p.label}</span>
                                <span className="font-mono text-[10px] text-zinc-500">{p.dataset}</span>
                              </button>
                            ))}
                          </div>

                          <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#0a0a0e] p-3.5 text-xs text-zinc-400">
                            <div className="flex items-center gap-2 font-semibold text-zinc-200">
                              <Terminal className="h-3.5 w-3.5" />
                              <span>Read-only guard active</span>
                            </div>
                            <p className="mt-1 leading-relaxed text-zinc-500">
                              Try editing the SQL query or typing <span className="font-mono text-zinc-300">DROP TABLE orders;</span> to test how Mbani&rsquo;s sql.js sandbox blocks destructive queries.
                            </p>
                          </div>
                        </div>

                        <div className="lg:col-span-7">
                          <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#09090d]">
                            <div className="flex items-center justify-between border-b border-white/[0.07] px-3.5 py-2">
                              <span className="font-mono text-[11px] text-zinc-400">
                                sql.js WASM preview · read-only
                              </span>
                              <button
                                type="button"
                                onClick={runPreviewSql}
                                className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-3 py-1 text-xs font-semibold text-black hover:bg-white"
                              >
                                <Play className="h-3 w-3" />
                                <span>Run Query</span>
                              </button>
                            </div>
                            <textarea
                              value={sqlInput}
                              onChange={(e) => setSqlInput(e.target.value)}
                              rows={8}
                              spellCheck={false}
                              aria-label="Interactive SQL query editor"
                              className="w-full resize-none bg-black px-3.5 py-3 font-mono text-base leading-relaxed text-zinc-200 focus:outline-none sm:text-xs"
                            />
                          </div>

                          {sqlStatus && (
                            <div className="mt-3 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0a0a0e]">
                              <div
                                className={`border-b border-white/[0.06] px-3.5 py-2 font-mono text-[11px] ${
                                  sqlStatus.ok ? 'text-zinc-300' : 'text-zinc-100 bg-white/[0.06]'
                                }`}
                              >
                                {sqlStatus.msg}
                              </div>
                              {sqlStatus.ok && (
                                <div className="overflow-x-auto">
                                  <table className="w-full text-left font-mono text-xs">
                                    <thead>
                                      <tr className="border-b border-white/[0.06] text-zinc-500">
                                        {sqlStatus.cols.map((col) => (
                                          <th key={col} className="px-3.5 py-2 font-medium">{col}</th>
                                        ))}
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/[0.04] text-zinc-200">
                                      {sqlStatus.rows.map((row, rIdx) => (
                                        <tr key={rIdx}>
                                          {row.map((cell, cIdx) => (
                                            <td key={cIdx} className="px-3.5 py-2 tabular-nums">{cell}</td>
                                          ))}
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {activeTab === 'projects' && (
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex gap-1.5">
                            {(['All', 'Project', 'Capstone'] as const).map((filter) => (
                              <button
                                key={filter}
                                type="button"
                                onClick={() => setProjectFilter(filter)}
                                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                                  projectFilter === filter
                                    ? 'border-zinc-200/50 bg-zinc-100 text-black'
                                    : 'border-white/[0.09] bg-[#0a0a0e] text-zinc-400 hover:text-zinc-100'
                                }`}
                              >
                                {filter === 'All' ? 'All (20 total)' : filter === 'Project' ? 'Projects (16)' : 'Capstones (4)'}
                              </button>
                            ))}
                          </div>
                          <span className="font-mono text-[11px] text-zinc-500">
                            Click any brief to inspect GitHub ZIP manifest
                          </span>
                        </div>

                        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                          {filteredProjects.map((proj) => {
                            const selected = zipSelected === proj.id;
                            return (
                              <button
                                key={proj.id}
                                type="button"
                                onClick={() => setZipSelected(proj.id)}
                                className={`rounded-xl border p-4 text-left transition-colors ${
                                  selected
                                    ? 'border-zinc-200/45 bg-white/[0.07]'
                                    : 'border-white/[0.08] bg-[#0a0a0e] hover:border-white/20'
                                }`}
                              >
                                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
                                  <span>{proj.kind}</span>
                                  <span>{proj.reqs}</span>
                                </div>
                                <div className="mt-2 text-sm font-semibold text-zinc-100">{proj.title}</div>
                                <div className="mt-1 text-xs text-zinc-500">{proj.level}</div>
                              </button>
                            );
                          })}
                        </div>

                        <div className="mt-4 rounded-xl border border-white/[0.08] bg-black p-4 font-mono text-[11px] text-zinc-400">
                          <div className="text-zinc-200">
                            {PROJECTS.find((p) => p.id === zipSelected)?.id ?? 'project'}-github-export.zip
                          </div>
                          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-zinc-500">
                            <span>README.md</span>
                            <span>queries/analysis.sql</span>
                            <span>data/starter_pack.csv</span>
                            <span>evidence/rubric_check.json</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'library' && (
                      <div className="grid gap-4 lg:grid-cols-12">
                        <div className="grid gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                          {LIBRARY_SUBTABS.map((sub) => (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => setLibId(sub.id)}
                              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                                libId === sub.id
                                  ? 'border-zinc-200/45 bg-white/[0.08] text-white'
                                  : 'border-white/[0.08] bg-[#0a0a0e] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                              }`}
                            >
                              <span>{sub.name}</span>
                              <ArrowUpRight className="h-3 w-3 opacity-60" />
                            </button>
                          ))}
                        </div>

                        <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0a0a0e] p-5 lg:col-span-7">
                          <div>
                            <div className="font-mono text-[11px] text-zinc-500">
                              Academy Library · 11 Integrated Tabs
                            </div>
                            <h3 className="mt-2 text-xl font-bold text-zinc-100">{activeLib.name}</h3>
                            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{activeLib.desc}</p>
                          </div>
                          <div className="mt-6 rounded-lg border border-white/[0.09] bg-black px-3.5 py-3 text-xs text-zinc-400">
                            <span className="font-semibold text-zinc-200">Note on AI tools: </span>
                            Just-in-Time AI briefings and review features require your own API key configured inside Settings (Gemini, Groq, or OpenRouter).
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'certificates' && (
                      <div className="grid gap-5 lg:grid-cols-12">
                        <div className="space-y-4 lg:col-span-5">
                          <div>
                            <label htmlFor="cert-name-input" className="block font-mono text-[11px] text-zinc-400">
                              Preview your name on the Obsidian A4 credential
                            </label>
                            <input
                              id="cert-name-input"
                              type="text"
                              value={visitorName}
                              onChange={(e) => setVisitorName(e.target.value)}
                              placeholder="Your Name"
                              maxLength={40}
                              className="mt-1.5 w-full rounded-lg border border-white/[0.15] bg-[#0a0a0e] px-3 py-2 text-base text-zinc-100 placeholder:text-sm placeholder:text-zinc-500 sm:text-sm"
                            />
                          </div>

                          <div className="space-y-2">
                            {[
                              'MBANI Data Academy Complete',
                              'Data Science Certificate',
                              'Data Analytics Certificate',
                              'AI Masterclass Certificate',
                              'Mathematics for Data & AI',
                            ].map((c) => (
                              <button
                                key={c}
                                type="button"
                                onClick={() => setCertTrack(c)}
                                className={`block w-full rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                                  certTrack === c
                                    ? 'border-zinc-200/45 bg-white/[0.08] text-white'
                                    : 'border-white/[0.08] bg-[#0a0a0e] text-zinc-400 hover:text-zinc-200'
                                }`}
                              >
                                {c}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center lg:col-span-7">
                          <div className="w-full rounded-xl border border-zinc-400/35 bg-gradient-to-br from-[#0e0e12] via-black to-[#09090b] p-6 sm:p-8 shadow-2xl">
                            <div className="flex items-center justify-between border-b border-white/[0.1] pb-4">
                              <img
                                src="./assets/brand/mbani-wordmark-silver.svg"
                                alt="MBANI"
                                referrerPolicy="no-referrer"
                                className="brand-asset h-3.5 w-auto"
                              />
                              <span className="font-mono text-[10px] text-zinc-500">EDITION v3 · A4</span>
                            </div>
                            <div className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                              Certificate of Completion
                            </div>
                            <div className="mt-2 font-display text-2xl font-bold tracking-tight silver-text sm:text-3xl">
                              {visitorName.trim() || 'Your Name'}
                            </div>
                            <div className="mt-2 text-sm text-zinc-300">{certTrack}</div>
                            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4 font-mono text-[10px] text-zinc-500">
                              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                                <ShieldCheck className="h-3.5 w-3.5" />
                                QR + SHA-256 Digest Verified
                              </span>
                              <span>Curriculum hash: 019019d7e28f…</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'settings' && (
                      <div className="grid gap-4 lg:grid-cols-12">
                        <div className="space-y-3 lg:col-span-5">
                          <div className="rounded-xl border border-white/[0.08] bg-[#0a0a0e] p-4">
                            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-100">
                              <Cloud className="h-4 w-4 text-zinc-300" />
                              <span>Firebase Cloud Sync</span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                              Sign in with Google to save lesson progress, practice attempts, study notes, and certificates across devices. Export full <span className="font-mono text-zinc-200">JSON</span> or <span className="font-mono text-zinc-200">ZIP</span> backups anytime.
                            </p>
                          </div>

                          <div className="rounded-xl border border-white/[0.08] bg-[#0a0a0e] p-4">
                            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-100">
                              <MonitorDown className="h-4 w-4 text-zinc-300" />
                              <span>Windows App &amp; Offline Roadmap</span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                              Mbani Academy runs in your web browser today (no official Windows app yet). Full offline capability is coming soon with the official Windows desktop app.
                            </p>
                          </div>
                        </div>

                        <div className="rounded-xl border border-white/[0.08] bg-[#0a0a0e] p-4 lg:col-span-7">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-100">
                              <KeyRound className="h-4 w-4 text-zinc-300" />
                              <span>BYO API Key Vault · Selective Models</span>
                            </div>
                            <span className="font-mono text-[10px] text-zinc-400">
                              API key required for AI
                            </span>
                          </div>

                          <div className="mt-3 space-y-2">
                            {BYO_MODELS.map((m) => {
                              const picked = m.id === selectedModel;
                              return (
                                <button
                                  key={m.id}
                                  type="button"
                                  onClick={() => setSelectedModel(m.id)}
                                  className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                                    picked
                                      ? 'border-zinc-200/45 bg-white/[0.08]'
                                      : 'border-white/[0.07] bg-black/50 hover:border-white/20'
                                  }`}
                                >
                                  <div>
                                    <div className="text-xs font-medium text-zinc-100">{m.name}</div>
                                    <div className="mt-0.5 text-[11px] text-zinc-500">{m.note}</div>
                                  </div>
                                  <span className="shrink-0 font-mono text-[10px] text-zinc-400">
                                    {m.provider}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          <div className="mt-3 flex items-start gap-2 rounded-lg border border-white/[0.09] bg-black px-3 py-2.5 text-[11px] text-zinc-400">
                            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-300" />
                            <span>
                              Selected: <strong className="text-zinc-100">{activeModel.name}</strong>. Add your own <span className="font-mono text-zinc-200">{activeModel.env}</span> inside the live app&rsquo;s Settings vault (stored in your browser&rsquo;s <span className="font-mono text-zinc-300">localStorage</span> only).
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
