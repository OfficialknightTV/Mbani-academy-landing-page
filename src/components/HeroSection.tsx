import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Moon, ShieldCheck, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { KEY_METRICS, MARQUEE_ADVANTAGES } from '../data/mbaniData';
import { PRODUCTION_APP_URL, computeTiltTransform } from '../utils/comparison';

function AnimatedMetric({ raw }: { raw: string }) {
  const target = parseInt(raw, 10);
  const [display, setDisplay] = useState(Number.isNaN(target) ? raw : '0');
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (Number.isNaN(target)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(String(target));
      return;
    }
    const el = elRef.current;
    if (!el) return;
    let started = false;
    let rafId = 0;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started) {
          started = true;
          const startTs = performance.now();
          const duration = 950;
          const tick = (now: number) => {
            const p = Math.min(1, (now - startTs) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(String(Math.round(eased * target)));
            if (p < 1) {
              rafId = requestAnimationFrame(tick);
            }
          };
          rafId = requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target]);

  return (
    <div
      ref={elRef}
      className="font-mono text-3xl font-semibold tracking-tight text-zinc-100 tabular-nums sm:text-4xl"
    >
      {display}
    </div>
  );
}

export function HeroSection() {
  const { theme, liveImg } = useTheme();
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 4, rotateY: 0, glowX: 50, glowY: 20, hovering: false });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const next = computeTiltTransform(
      event.clientX - rect.left,
      event.clientY - rect.top,
      rect.width,
      rect.height,
      3.5
    );
    setTilt({ ...next, hovering: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 4, rotateY: 0, glowX: 50, glowY: 20, hovering: false });
  };

  const activeImage = liveImg('/assets/mbani-live/live-overview-night.png');

  return (
    <section id="top" className="relative overflow-hidden bg-black pt-14 pb-20 sm:pt-20 sm:pb-24">
      {/* Architectural OLED grid + top brushed silver radial wash */}
      <div aria-hidden="true" className="oled-grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_18%,#000_40%,transparent_100%)]" />
      <div aria-hidden="true" className="oled-spotlight-top pointer-events-none absolute inset-x-0 top-0 h-[580px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Centered proposition */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="reveal-up mb-6 flex justify-center">
            <img
              src="/assets/brand/mbani-lockup-silver.svg"
              alt="MBANI"
              referrerPolicy="no-referrer"
              className="brand-asset h-20 w-auto drop-shadow-[0_0_28px_rgba(255,255,255,0.12)] sm:h-24"
            />
          </div>

          <div className="reveal-up flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-zinc-400">
            <span className="font-mono text-zinc-200 tabular-nums whitespace-nowrap">v3.18.4</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span className="whitespace-nowrap">Complete Platform Overhaul</span>
            <span aria-hidden="true" className="hidden text-zinc-600 sm:inline">·</span>
            <span className="w-full text-zinc-500 sm:w-auto sm:text-zinc-400">Data Science, Analytics, Maths &amp; AI</span>
          </div>

          <h1
            className="reveal-up mt-6 font-display font-bold tracking-[-0.035em] silver-text"
            style={{
              fontSize: 'clamp(2.5rem, 5.4vw, 4.5rem)',
              lineHeight: 1.05,
              animationDelay: '60ms',
            }}
          >
            From static notes to an enterprise study studio.
          </h1>

          <p
            className="reveal-up mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            style={{ animationDelay: '120ms' }}
          >
            Mbani Academy has been rebuilt from the ground up into a web-native learning workspace—pairing 108 structured lessons with in-browser WebAssembly SQLite labs, Just-in-Time AI tutoring, guided daily study loops, and GitHub portfolio exports.
          </p>

          {/* Primary & secondary CTAs */}
          <div
            className="reveal-up mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
            style={{ animationDelay: '180ms' }}
          >
            <a
              href={PRODUCTION_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-shimmer inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-zinc-100 px-7 py-3 text-sm font-semibold text-black shadow-[0_0_40px_rgba(255,255,255,0.16)] transition-all duration-200 hover:bg-white sm:w-auto whitespace-nowrap"
            >
              <span>Open Live Academy</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#sandbox"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/[0.14] bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-200 backdrop-blur-sm transition-all duration-200 hover:border-white/30 hover:bg-white/[0.07] hover:text-white sm:w-auto whitespace-nowrap"
            >
              <span>Try Interactive Sandbox</span>
              <ArrowDownRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
            </a>
          </div>

          <p className="reveal-up mt-4 text-xs text-zinc-500 font-mono" style={{ animationDelay: '220ms' }}>
            mbani-academy.pages.dev · Web-native today · Offline capability coming soon with official Windows app
          </p>
        </div>

        {/* Live Product Preview Frame with 3D Silver Specular Tilt */}
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="reveal-up relative mx-auto mt-14 max-w-5xl"
          style={{ animationDelay: '260ms' }}
        >
          {/* Floating architectural callouts clear of the screenshot chrome */}
          <div className="float-slow pointer-events-none absolute -left-8 -top-5 z-20 hidden rounded-xl border border-white/[0.14] bg-zinc-950/95 px-4 py-2.5 shadow-2xl backdrop-blur-md xl:block">
            <div className="font-mono text-[10px] text-zinc-500">Live Engine</div>
            <div className="mt-0.5 text-xs font-semibold text-zinc-100">WebAssembly sql.js Sandbox</div>
          </div>

          <div className="float-slower pointer-events-none absolute -right-8 bottom-12 z-20 hidden items-center gap-2.5 rounded-xl border border-white/[0.14] bg-zinc-950/95 px-4 py-2.5 shadow-2xl backdrop-blur-md xl:flex">
            <ShieldCheck className="h-4 w-4 text-zinc-300" aria-hidden="true" />
            <div>
              <div className="font-mono text-[10px] text-zinc-500">Release v3.18.4</div>
              <div className="text-xs font-semibold text-zinc-100">Security Audited &amp; Verified</div>
            </div>
          </div>

          {/* Backlit silver ambient aura behind frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -top-6 h-40 rounded-full bg-gradient-to-b from-zinc-300/[0.12] via-zinc-500/[0.04] to-transparent blur-3xl"
          />

          <div
            className="border-beam-ring rounded-2xl p-[1px]"
            style={{
              transform: `perspective(1400px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: tilt.hovering
                ? 'transform 140ms cubic-bezier(0.16, 1, 0.3, 1)'
                : 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="relative z-10 overflow-hidden rounded-[15px] bg-[#070709] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]">
              {/* Top window chrome with functional Night/Day live capture switch */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0a0a0d] px-4 py-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-500" />
                  </div>
                  <span className="truncate font-mono text-xs text-zinc-400">
                    https://mbani-academy.pages.dev
                  </span>
                </div>

                {/* Quiet readout pointing to the single theme switch inside Section 03 */}
                <a
                  href="#overhaul"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-black/70 px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-zinc-100 whitespace-nowrap shrink-0"
                >
                  {theme === 'night' ? (
                    <Moon className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Sun className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span>{theme === 'night' ? 'Night theme' : 'Day theme'} · toggle in 03</span>
                </a>
              </div>

              {/* Real captured screenshot from https://mbani-academy.pages.dev */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                <img
                  src={activeImage}
                  alt={
                    theme === 'night'
                      ? 'Mbani Academy v3.18.4 live Study Desk in Night mode'
                      : 'Mbani Academy v3.18.4 live Study Desk in Day mode'
                  }
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-opacity duration-300"
                />
                {/* Soft bottom vignette grounding frame into OLED black */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 to-transparent"
                />
                {/* Cursor specular sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: tilt.hovering ? 1 : 0,
                    background: `radial-gradient(600px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(255,255,255,0.06), transparent 60%)`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column quantified metrics strip with animated counters */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] lg:grid-cols-4">
          {KEY_METRICS.map((item) => (
            <div key={item.label} className="bg-[#060608] px-6 py-7 transition-colors hover:bg-[#0c0c10]">
              <AnimatedMetric raw={item.value} />
              <div className="mt-2 text-sm font-medium text-zinc-200">{item.label}</div>
              <div className="mt-1 text-xs leading-relaxed text-zinc-500">{item.context}</div>
            </div>
          ))}
        </div>

        {/* Continuous brushed silver overhaul highlights marquee */}
        <div className="marquee-viewport relative mt-10 overflow-hidden border-y border-white/[0.07] py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="marquee-track items-center gap-8 text-xs font-mono tracking-wide text-zinc-400">
            {[...MARQUEE_ADVANTAGES, ...MARQUEE_ADVANTAGES].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex shrink-0 items-center gap-8 whitespace-nowrap">
                <span className="transition-colors hover:text-zinc-100">{item}</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-zinc-600" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
