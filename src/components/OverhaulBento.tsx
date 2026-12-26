import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Cloud,
  Database,
  FolderArchive,
  KeyRound,
  MonitorDown,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Timer,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { OVERHAUL_CAPABILITIES, OverhaulCapability } from '../data/mbaniData';
import { RevealSection } from './RevealSection';
import { SpotlightCard } from './SpotlightCard';

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

function useInViewOnce(ref: React.RefObject<HTMLElement | null>): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

const SQL_FULL_QUERY = `SELECT c.region, ROUND(SUM(p.price * o.units), 2) AS rev
FROM orders o JOIN customers c USING (customer_id)
JOIN products p USING (product_id)
GROUP BY c.region ORDER BY rev DESC;`;

const SQL_KEYWORDS = new Set(['SELECT', 'ROUND', 'SUM', 'AS', 'FROM', 'JOIN', 'USING', 'GROUP', 'BY', 'ORDER', 'DESC']);

function highlightSqlSegment(text: string): React.ReactNode {
  return text.split(/(\b[A-Z]+\b)/g).map((part, idx) =>
    SQL_KEYWORDS.has(part) ? (
      <span key={idx} className="font-medium text-zinc-500">
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

function SqlTypingPreview() {
  const reduced = usePrefersReducedMotion();
  const [charCount, setCharCount] = useState(reduced ? SQL_FULL_QUERY.length : 18);
  const [showResult, setShowResult] = useState(reduced);
  const containerRef = useRef<HTMLDivElement>(null);
  const active = useInViewOnce(containerRef);

  useEffect(() => {
    if (reduced) {
      setCharCount(SQL_FULL_QUERY.length);
      setShowResult(true);
      return;
    }
    if (!active) return;

    let timeoutId = 0;
    let current = 0;
    let cancelled = false;

    const step = () => {
      if (cancelled) return;
      if (current < SQL_FULL_QUERY.length) {
        current += 1;
        setCharCount(current);
        setShowResult(false);
        const ch = SQL_FULL_QUERY[current - 1];
        const delay = ch === '\n' ? 180 : ch === ',' || ch === ';' ? 120 : 28 + (current % 3) * 14;
        timeoutId = window.setTimeout(step, delay);
      } else {
        setShowResult(true);
        timeoutId = window.setTimeout(() => {
          if (cancelled) return;
          current = 0;
          setCharCount(0);
          setShowResult(false);
          timeoutId = window.setTimeout(step, 420);
        }, 2800);
      }
    };

    timeoutId = window.setTimeout(step, 260);
    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [active, reduced]);

  const typed = SQL_FULL_QUERY.slice(0, charCount);

  return (
    <div ref={containerRef} className="mt-4 overflow-hidden rounded-xl border border-white/[0.08] bg-black font-mono text-[11px] sm:mt-6 sm:text-xs">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-white/[0.02] px-3.5 py-2 text-[11px] text-zinc-400">
        <span className="inline-flex min-w-0 items-center gap-1.5">
          <Database className="h-3 w-3 shrink-0 text-zinc-300" aria-hidden="true" />
          <span className="truncate">retail_lab.sqlite</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-zinc-500 whitespace-nowrap">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
              showResult ? 'status-dot-green' : 'bg-zinc-500'
            }`}
          />
          <span>{showResult ? '4 rows · 3ms' : 'typing…'}</span>
        </span>
      </div>

      <pre className="min-h-[76px] overflow-x-auto whitespace-pre-wrap break-words px-3 py-2.5 leading-relaxed text-zinc-200 sm:min-h-[96px] sm:whitespace-pre sm:px-3.5 sm:py-3">
        <code>
          {highlightSqlSegment(typed)}
          <span
            aria-hidden="true"
            className="typing-cursor ml-0.5 inline-block h-[13px] w-[7px] translate-y-[2px] bg-zinc-200"
          />
        </code>
      </pre>

      <div className="flex min-h-[34px] items-center justify-between gap-2 border-t border-white/[0.07] bg-white/[0.02] px-3.5 py-2 text-[10px]">
        {showResult ? (
          <span className="status-green tab-enter inline-flex items-center gap-1.5 font-medium">
            <Check className="pop-check h-3 w-3 shrink-0" aria-hidden="true" />
            <span>North Europe $64,820.50 · East Africa $52,190.00</span>
          </span>
        ) : (
          <span className="text-zinc-500">Awaiting query completion…</span>
        )}
        <span className="hidden shrink-0 text-zinc-500 sm:inline">read-only WASM</span>
      </div>
    </div>
  );
}

function AiTutorAnimatedPreview() {
  const reduced = usePrefersReducedMotion();
  // phase: 0 = prompt entering, 1 = thinking dots, 2 = reply visible
  const [phase, setPhase] = useState<0 | 1 | 2>(reduced ? 2 : 0);
  const containerRef = useRef<HTMLDivElement>(null);
  const active = useInViewOnce(containerRef);

  useEffect(() => {
    if (reduced) {
      setPhase(2);
      return;
    }
    if (!active) return;

    let timers: number[] = [];
    let cancelled = false;

    const runCycle = () => {
      if (cancelled) return;
      setPhase(0);
      timers.push(window.setTimeout(() => !cancelled && setPhase(1), 950));
      timers.push(window.setTimeout(() => !cancelled && setPhase(2), 2300));
      timers.push(window.setTimeout(runCycle, 6200));
    };

    runCycle();
    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [active, reduced]);

  return (
    <div ref={containerRef} className="mt-4 rounded-xl border border-white/[0.08] bg-black p-3 sm:mt-6 sm:p-3.5">
      <div className="flex items-center justify-between text-xs text-zinc-400">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-zinc-200" aria-hidden="true" />
          <span>Just-in-Time AI Briefing</span>
        </span>
        <span className="font-mono text-[10px] text-zinc-500">
          {phase === 1 ? 'thinking' : phase === 2 ? 'ready' : 'prompt'}
        </span>
      </div>

      <div className="mt-3 space-y-2">
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-xs text-zinc-300">
          Why does <span className="font-mono text-zinc-100">LEFT JOIN</span> preserve zero-order regions?
        </div>

        {/* Fixed CSS Grid slot: outgoing phase fades out cleanly (140ms) before incoming fades in (delay 150ms) → 0px layout shift & zero ghosting */}
        <div className="grid min-h-[72px] items-center">
          <div
            aria-hidden={phase !== 0}
            className={`col-start-1 row-start-1 flex h-full items-center rounded-lg border border-dashed border-white/[0.08] bg-white/[0.015] px-3 py-2 text-[11px] font-mono text-zinc-500 transition-[opacity,transform] ease-[cubic-bezier(0.4,0,0.2,1)] ${
              phase === 0
                ? 'translate-y-0 opacity-100 delay-150 duration-300'
                : 'pointer-events-none translate-y-1 opacity-0 delay-0 duration-150'
            }`}
          >
            Preparing lesson-grounded response…
          </div>

          <div
            aria-hidden={phase !== 1}
            className={`col-start-1 row-start-1 flex h-full items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-2 text-xs text-zinc-400 transition-[opacity,transform] ease-[cubic-bezier(0.4,0,0.2,1)] ${
              phase === 1
                ? 'translate-y-0 opacity-100 delay-150 duration-300'
                : 'pointer-events-none translate-y-1 opacity-0 delay-0 duration-150'
            }`}
          >
            <span className="ai-dot h-1.5 w-1.5 rounded-full bg-zinc-300" style={{ animationDelay: '0ms' }} />
            <span className="ai-dot h-1.5 w-1.5 rounded-full bg-zinc-300" style={{ animationDelay: '160ms' }} />
            <span className="ai-dot h-1.5 w-1.5 rounded-full bg-zinc-300" style={{ animationDelay: '320ms' }} />
            <span className="ml-1 font-mono text-[10px]">grounding in lesson…</span>
          </div>

          <div
            aria-hidden={phase !== 2}
            className={`col-start-1 row-start-1 flex h-full items-center rounded-lg border border-white/[0.12] bg-zinc-900/90 px-3 py-2 text-xs leading-relaxed text-zinc-200 transition-[opacity,transform] ease-[cubic-bezier(0.4,0,0.2,1)] ${
              phase === 2
                ? 'translate-y-0 opacity-100 delay-150 duration-300'
                : 'pointer-events-none translate-y-1.5 opacity-0 delay-0 duration-150'
            }`}
          >
            <span>
              Unmatched customer rows stay in the result with <span className="font-mono">NULL</span> order units so revenue totals remain auditable.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DailyLoopBarsPreview() {
  const { theme } = useTheme();
  const bars = [
    { day: 'M', pct: 38, mins: 18 },
    { day: 'T', pct: 58, mins: 27 },
    { day: 'W', pct: 46, mins: 22 },
    { day: 'T', pct: 78, mins: 36 },
    { day: 'F', pct: 66, mins: 31 },
    { day: 'S', pct: 96, mins: 45 },
    { day: 'S', pct: 80, mins: 38 },
  ];
  const peakIdx = 5;

  return (
    <div className="mt-6 rounded-xl border border-white/[0.08] bg-black p-3.5">
      <div className="flex items-center justify-between text-xs text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          <Timer className="h-3.5 w-3.5 text-zinc-200" aria-hidden="true" />
          <span>Today&apos;s Study Loop</span>
        </span>
        <span className="font-mono tabular-nums text-zinc-200">45m goal</span>
      </div>

      <div className="mt-4 flex h-[76px] items-end gap-2" aria-hidden="true">
        {bars.map((bar, idx) => {
          const isPeak = idx === peakIdx;
          const peakGrad =
            theme === 'day'
              ? 'linear-gradient(180deg, #18181b 0%, #52525b 100%)'
              : 'linear-gradient(180deg, #ffffff 0%, #71717a 100%)';
          const baseColor =
            theme === 'day' ? 'rgba(24,24,27,0.16)' : 'rgba(255,255,255,0.16)';
          return (
            <div key={idx} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
              <div
                className="bar-wave w-full rounded-t-sm transition-colors duration-300"
                style={{
                  height: `${bar.pct}%`,
                  animationDelay: `${idx * 170}ms`,
                  background: isPeak ? peakGrad : baseColor,
                  boxShadow: isPeak && theme === 'night' ? '0 0 18px rgba(255,255,255,0.22)' : 'none',
                }}
              />
              <span className={`font-mono text-[9px] ${isPeak ? 'text-zinc-200 font-semibold' : 'text-zinc-500'}`}>
                {bar.day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const ZIP_FILES = [
  'customer-churn-review/README.md',
  'customer-churn-review/queries/analysis.sql',
  'customer-churn-review/evidence/rubric_check.json',
  'customer-churn-review/data/starter_churn.csv',
];

function PortfolioZipStepsPreview() {
  const reduced = usePrefersReducedMotion();
  const [doneCount, setDoneCount] = useState(reduced ? ZIP_FILES.length : 0);
  const containerRef = useRef<HTMLDivElement>(null);
  const active = useInViewOnce(containerRef);

  useEffect(() => {
    if (reduced) {
      setDoneCount(ZIP_FILES.length);
      return;
    }
    if (!active) return;

    let timerId = 0;
    let cancelled = false;
    let step = 0;

    const advance = () => {
      if (cancelled) return;
      step += 1;
      if (step <= ZIP_FILES.length) {
        setDoneCount(step);
        timerId = window.setTimeout(advance, 680);
      } else {
        timerId = window.setTimeout(() => {
          if (cancelled) return;
          step = 0;
          setDoneCount(0);
          timerId = window.setTimeout(advance, 500);
        }, 2400);
      }
    };

    timerId = window.setTimeout(advance, 420);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [active, reduced]);

  return (
    <div ref={containerRef} className="mt-6 rounded-xl border border-white/[0.08] bg-black p-3.5 font-mono text-[11px]">
      <div className="mb-2.5 flex items-center justify-between text-zinc-400">
        <span className="inline-flex items-center gap-1.5 text-zinc-200">
          <FolderArchive className="h-3.5 w-3.5" aria-hidden="true" />
          <span>mbani-portfolio-export.zip</span>
        </span>
        <span className={doneCount === ZIP_FILES.length ? 'status-green font-medium' : 'text-zinc-500 tabular-nums'}>
          {doneCount}/{ZIP_FILES.length} {doneCount === ZIP_FILES.length ? 'ready' : 'packing'}
        </span>
      </div>

      <div className="space-y-1.5 border-t border-white/[0.07] pt-2.5">
        {ZIP_FILES.map((file, idx) => {
          const isIncluded = idx < doneCount;
          return (
            <div
              key={file}
              className={`flex items-center justify-between rounded-md px-1.5 py-1 transition-all duration-300 ${
                isIncluded ? 'status-row-green' : ''
              }`}
            >
              <span className={`truncate transition-colors duration-300 ${isIncluded ? 'text-zinc-200' : 'text-zinc-500'}`}>
                {file}
              </span>
              <span
                className={`ml-3 inline-flex shrink-0 items-center gap-1 transition-all duration-300 ${
                  isIncluded ? 'status-green font-medium' : 'text-zinc-600'
                }`}
              >
                {isIncluded ? (
                  <>
                    <Check className="pop-check h-3 w-3" aria-hidden="true" />
                    <span>included</span>
                  </>
                ) : (
                  <span>queued</span>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const AUDIT_CHECKS = [
  'Read-only WebAssembly SQLite execution boundary',
  'Explicit synthetic dataset disclosures on every pack',
  'Browser guest save + opt-in Firebase Google cloud sync',
];

function SecurityAuditAnimatedPreview() {
  const reduced = usePrefersReducedMotion();
  const [checkedCount, setCheckedCount] = useState(reduced ? AUDIT_CHECKS.length : 0);
  const containerRef = useRef<HTMLDivElement>(null);
  const active = useInViewOnce(containerRef);

  useEffect(() => {
    if (reduced) {
      setCheckedCount(AUDIT_CHECKS.length);
      return;
    }
    if (!active) return;

    let timerId = 0;
    let cancelled = false;
    let count = 0;

    const tick = () => {
      if (cancelled) return;
      count += 1;
      if (count <= AUDIT_CHECKS.length) {
        setCheckedCount(count);
        timerId = window.setTimeout(tick, 760);
      } else {
        timerId = window.setTimeout(() => {
          if (cancelled) return;
          count = 0;
          setCheckedCount(0);
          timerId = window.setTimeout(tick, 520);
        }, 2500);
      }
    };

    timerId = window.setTimeout(tick, 380);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [active, reduced]);

  const allPassed = checkedCount === AUDIT_CHECKS.length;

  return (
    <div ref={containerRef} className="mt-6 rounded-xl border border-white/[0.08] bg-black p-3.5">
      <div className="mb-2.5 flex items-center justify-between text-xs text-zinc-300">
        <span className="inline-flex items-center gap-2">
          <ShieldCheck className={`h-3.5 w-3.5 transition-colors duration-300 ${allPassed ? 'status-green' : 'text-zinc-200'}`} aria-hidden="true" />
          <span>Quality Audit Checklist</span>
        </span>
        <span className={`font-mono text-[10px] tabular-nums ${allPassed ? 'status-green font-medium' : 'text-zinc-500'}`}>
          {checkedCount}/{AUDIT_CHECKS.length} passed
        </span>
      </div>

      <ul className="space-y-2">
        {AUDIT_CHECKS.map((check, idx) => {
          const passed = idx < checkedCount;
          return (
            <li
              key={check}
              className={`flex items-start gap-2 rounded-md px-1.5 py-1 text-xs transition-all duration-300 ${
                passed ? 'text-zinc-200 status-row-green' : 'text-zinc-500'
              }`}
            >
              {passed ? (
                <CheckCircle2 className="pop-check status-green mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-block h-3.5 w-3.5 shrink-0 rounded-full border border-zinc-600/70"
                />
              )}
              <span>{check}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function GlobalThemeTogglePreview() {
  const { theme, setTheme } = useTheme();
  const isNight = theme === 'night';

  return (
    <div className="mt-4 sm:mt-6">
      <div
        role="group"
        aria-label="Toggle site theme between Night and Day"
        className="grid grid-cols-2 gap-2.5"
      >
        <button
          type="button"
          onClick={() => setTheme('night')}
          aria-pressed={isNight}
          data-testid="bento-theme-night"
          className={`theme-card-night group/btn flex flex-col items-start rounded-xl border p-3.5 text-left transition-all duration-300 active:scale-[0.98] ${
            isNight
              ? 'border-zinc-100/70 bg-zinc-950 shadow-[0_0_24px_rgba(255,255,255,0.14)] ring-1 ring-white/30'
              : 'border-white/[0.14] bg-zinc-950 opacity-85 hover:opacity-100'
          }`}
        >
          <div className="flex w-full items-center justify-between">
            <Moon className="night-label h-4 w-4 text-zinc-100" aria-hidden="true" />
            {isNight && (
              <span className="status-green inline-flex items-center gap-1 font-mono text-[10px] font-medium">
                <Check className="pop-check h-3 w-3" aria-hidden="true" />
                Active
              </span>
            )}
          </div>
          <div className="night-label mt-3 text-xs font-semibold text-zinc-100">Night</div>
          <div className="night-sub mt-0.5 text-[11px] text-zinc-400">OLED black &amp; silver</div>
        </button>

        <button
          type="button"
          onClick={() => setTheme('day')}
          aria-pressed={!isNight}
          data-testid="bento-theme-day"
          className={`theme-card-day group/btn flex flex-col items-start rounded-xl border p-3.5 text-left transition-all duration-300 active:scale-[0.98] ${
            !isNight
              ? 'border-zinc-900 bg-[#f2efe9] shadow-[0_10px_28px_rgba(24,24,27,0.18)] ring-1 ring-zinc-900/40'
              : 'border-zinc-300/60 bg-[#f2efe9] opacity-90 hover:opacity-100'
          }`}
        >
          <div className="flex w-full items-center justify-between">
            <Sun className="h-4 w-4 text-zinc-900" aria-hidden="true" />
            {!isNight && (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-emerald-700">
                <Check className="pop-check h-3 w-3" aria-hidden="true" />
                Active
              </span>
            )}
          </div>
          <div className="mt-3 text-xs font-semibold text-zinc-900">Day</div>
          <div className="mt-0.5 text-[11px] text-zinc-600">Warm paper</div>
        </button>
      </div>
      <p className="mt-2.5 text-[11px] text-zinc-500">
        Switches the entire page &amp; live v3.18.4 captures. Legacy academy screenshots stay unchanged.
      </p>
    </div>
  );
}

const BYO_PROVIDERS = ['Gemini', 'Groq LPU', 'OpenRouter'];

function CloudByoPreview() {
  const reduced = usePrefersReducedMotion();
  const [providerIdx, setProviderIdx] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setProviderIdx((prev) => (prev + 1) % BYO_PROVIDERS.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div className="mt-4 grid gap-2 sm:mt-6 sm:grid-cols-2 sm:gap-2.5">
      <div className="rounded-xl border border-white/[0.08] bg-black p-3 sm:p-3.5">
        <div className="flex items-center justify-between text-xs font-medium text-zinc-200">
          <span className="inline-flex items-center gap-2">
            <Cloud className="h-3.5 w-3.5 text-zinc-200" aria-hidden="true" />
            <span>Firebase Cloud Sync</span>
          </span>
          <span aria-hidden="true" className="status-dot-green h-1.5 w-1.5 rounded-full animate-pulse" />
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-500">
          Google sign-in syncs lessons, quizzes, notes &amp; certs, plus JSON/ZIP backups.
        </p>
      </div>

      <div className="rounded-xl border border-white/[0.1] bg-black p-3 sm:p-3.5">
        <div className="flex items-center justify-between text-xs font-medium text-zinc-200">
          <span className="inline-flex items-center gap-2">
            <KeyRound className="h-3.5 w-3.5 text-zinc-200" aria-hidden="true" />
            <span>BYO API Key Vault</span>
          </span>
          <span className="font-mono text-[10px] text-zinc-400">{BYO_PROVIDERS[providerIdx]}</span>
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-500">
          Gemini, Groq &amp; OpenRouter keys required to unlock AI features.
        </p>
      </div>
    </div>
  );
}

function CertsAnimatedPreview() {
  return (
    <div className="cert-sheen mt-6 rounded-xl border border-white/[0.1] bg-black p-3.5">
      <div className="flex items-center justify-between text-xs text-zinc-200">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Award className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Edition v3 · A4</span>
        </span>
        <span className="status-green font-mono text-[10px]">SHA-256</span>
      </div>
      <div className="mt-2.5 text-[11px] leading-relaxed text-zinc-400">
        4 track credentials + Whole-Academy Award with QR code verification digests.
      </div>
    </div>
  );
}

function WindowsRoadmapPreview() {
  return (
    <div className="mt-6 rounded-xl border border-white/[0.08] bg-black p-3.5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <MonitorDown className="h-4 w-4 shrink-0 text-zinc-200" aria-hidden="true" />
          <div className="text-xs">
            <div className="font-medium text-zinc-100">Official Windows Desktop App</div>
            <div className="text-[11px] text-zinc-500">Full offline capability arriving soon (web studio live now)</div>
          </div>
        </div>
        <span className="self-start rounded-md border border-white/[0.14] bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-300 sm:self-auto whitespace-nowrap">
          Coming Soon
        </span>
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.08]" aria-hidden="true">
        <div className="roadmap-bar h-full w-1/3 rounded-full bg-zinc-300/75" />
      </div>
    </div>
  );
}

function CapabilityPreview({ type }: { type: OverhaulCapability['previewType'] }) {
  switch (type) {
    case 'sql':
      return <SqlTypingPreview />;
    case 'tutor':
      return <AiTutorAnimatedPreview />;
    case 'queue':
      return <DailyLoopBarsPreview />;
    case 'zip':
      return <PortfolioZipStepsPreview />;
    case 'audit':
      return <SecurityAuditAnimatedPreview />;
    case 'sync':
      return <CloudByoPreview />;
    case 'certs':
      return <CertsAnimatedPreview />;
    case 'windows':
      return <WindowsRoadmapPreview />;
    default:
      return <GlobalThemeTogglePreview />;
  }
}

const DESKTOP_ONLY_CAPABILITY_IDS = new Set([
  'today-queue',
  'portfolio-zip',
  'security-audit',
  'verified-certs',
  'windows-app',
]);

export function OverhaulBento() {
  return (
    <section id="overhaul" className="section-fade-divider relative overflow-x-clip py-12 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-smoke-wash pointer-events-none absolute inset-x-0 top-0 h-[360px] sm:h-[460px]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <RevealSection className="max-w-2xl">
          <div className="font-mono text-[11px] font-medium tracking-wide text-zinc-400 sm:text-xs">
            Chapter 04 · Built for Momentum
          </div>
          <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight silver-text sm:mt-3 sm:text-4xl">
            Nine decisions that turn good intentions into finished work.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:mt-3 sm:text-base">
            Every feature exists to remove a reason learners quit—from zero-install SQLite labs and Just-in-Time AI briefings to stepped GitHub exports, security ticks, and the global Day/Night theme switch below.
          </p>
        </RevealSection>

        <div className="mt-7 grid gap-3 sm:mt-12 sm:gap-4 md:grid-cols-3">
          {OVERHAUL_CAPABILITIES.map((cap, idx) => {
            const desktopOnly = DESKTOP_ONLY_CAPABILITY_IDS.has(cap.id);
            return (
              <RevealSection
                key={cap.id}
                delayMs={idx * 55}
                className={`min-w-0 ${desktopOnly ? 'hidden md:block ' : ''}${
                  cap.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1'
                }`}
              >
              <SpotlightCard className="h-full min-w-0" maxTiltDeg={3.5}>
                <div className="flex h-full min-w-0 flex-col justify-between p-4 sm:p-7">
                  <div className="min-w-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="truncate font-mono text-[11px] text-zinc-500 tabular-nums sm:text-xs">
                        {cap.index} · {cap.detail}
                      </span>
                      <span className="font-mono text-[11px] font-medium text-zinc-200 tabular-nums whitespace-nowrap shrink-0 sm:text-xs">
                        {cap.metric}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-semibold tracking-tight text-zinc-100 sm:mt-4 sm:text-xl">
                      {cap.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-zinc-400 sm:mt-2.5 sm:text-sm">
                      {cap.description}
                    </p>
                  </div>

                  <CapabilityPreview type={cap.previewType} />
                </div>
              </SpotlightCard>
            </RevealSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
