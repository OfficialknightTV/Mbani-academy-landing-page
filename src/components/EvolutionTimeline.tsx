import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { TIMELINE_RELEASES } from '../data/mbaniData';
import { computeEvolutionProgress, getAdjacentIndex } from '../utils/comparison';
import { RevealSection } from './RevealSection';
import { SpotlightCard } from './SpotlightCard';
import { ThemedImage } from './ThemedImage';

export function EvolutionTimeline() {
  const [selectedIndex, setSelectedIndex] = useState(TIMELINE_RELEASES.length - 1);
  const active = TIMELINE_RELEASES[selectedIndex];
  const progress = computeEvolutionProgress(selectedIndex, TIMELINE_RELEASES.length);

  return (
    <section id="evolution" className="section-fade-divider relative py-24 sm:py-32">
      <div aria-hidden="true" className="section-smoke-wash pointer-events-none absolute inset-x-0 top-0 h-96" />
      <div className="relative mx-auto max-w-6xl px-6">
        <RevealSection>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-medium tracking-wide text-zinc-400">
                Chapter 06 · How We Got Here
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight silver-text sm:text-4xl">
                Six chapters of rebuilding until the studio matched the ambition.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-400">
                We didn&rsquo;t ship v3.18.4 overnight. Step through every phase—from a quiet folder of written notes to the hardened learning studio running live today.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedIndex((prev) => getAdjacentIndex(prev, 'prev', TIMELINE_RELEASES.length))}
                disabled={selectedIndex === 0}
                aria-label="Previous release version"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-zinc-950 text-zinc-200 transition-colors hover:border-white/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedIndex((prev) => getAdjacentIndex(prev, 'next', TIMELINE_RELEASES.length))}
                disabled={selectedIndex === TIMELINE_RELEASES.length - 1}
                aria-label="Next release version"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-zinc-950 text-zinc-200 transition-colors hover:border-white/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Animated Metallic Progress Rail */}
          <div className="mt-12">
            <div className="relative h-px w-full bg-white/[0.12]">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-zinc-500 via-zinc-200 to-white shadow-[0_0_12px_rgba(255,255,255,0.65)] transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div
              role="tablist"
              aria-label="Mbani Academy release history"
              className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6"
            >
              {TIMELINE_RELEASES.map((release, idx) => {
                const isSelected = idx === selectedIndex;
                const isPast = idx < selectedIndex;
                return (
                  <button
                    key={release.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIndex(idx)}
                    className={`group flex min-h-[60px] flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-white/30 bg-white/[0.08] text-white'
                        : isPast
                        ? 'border-white/[0.08] bg-white/[0.02] text-zinc-300 hover:border-white/20'
                        : 'border-transparent bg-transparent text-zinc-500 hover:border-white/[0.08] hover:text-zinc-300'
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums">
                      {release.version}
                    </span>
                    <span className="mt-1 line-clamp-1 text-[11px] opacity-80">
                      {release.date}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </RevealSection>

        {/* Active Milestone Detail Card */}
        <RevealSection delayMs={100} className="mt-8">
          <SpotlightCard tilt={false} beam={active.id === 'v3.18.4'}>
            <div className="grid items-stretch gap-8 p-6 sm:p-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                    <span className="text-zinc-100">{active.version}</span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span>{active.phase}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {active.summary}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-5">
                    {active.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-zinc-200" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-5">
                  {active.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-mono text-lg font-semibold text-zinc-100 tabular-nums">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-xs text-zinc-500">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex min-w-0 items-center lg:col-span-7">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.1] bg-black">
                  <ThemedImage
                    src={active.image}
                    alt={active.imageAlt}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover object-top transition-all duration-500 ${
                      selectedIndex < 3 ? 'grayscale-[24%]' : ''
                    }`}
                  />
                </div>
              </div>
            </div>
          </SpotlightCard>
        </RevealSection>
      </div>
    </section>
  );
}
