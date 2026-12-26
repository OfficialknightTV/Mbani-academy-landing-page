import React, { useRef, useState } from 'react';
import { Columns2, MoveHorizontal, SlidersHorizontal } from 'lucide-react';
import { COMPARISON_PAIRS } from '../data/mbaniData';
import { clampPercent, computePointerPercent, stepPercent } from '../utils/comparison';
import { RevealSection } from './RevealSection';
import { ThemedImage } from './ThemedImage';

export function BeforeAfterCompare() {
  const [activeId, setActiveId] = useState(COMPARISON_PAIRS[0].id);
  const [split, setSplit] = useState(50);
  const [viewMode, setViewMode] = useState<'slider' | 'split'>('slider');
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const pair = COMPARISON_PAIRS.find((item) => item.id === activeId) ?? COMPARISON_PAIRS[0];

  const updateFromPointer = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSplit(computePointerPercent(clientX, rect.left, rect.width));
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromPointer(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromPointer(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      setDragging(false);
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSplit((prev) => stepPercent(prev, -5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSplit((prev) => stepPercent(prev, 5));
    }
  };

  return (
    <section id="compare" className="section-fade-divider relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <RevealSection>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-medium tracking-wide text-zinc-400">
                Chapter 03 · What We Left Behind
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight silver-text sm:text-4xl">
                We kept the old screenshots so you can judge the leap.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-400">
                Most products bury their awkward first draft. Drag the slider between our archived desktop baseline and live captures from <span className="font-mono text-sm text-zinc-200">mbani-academy.pages.dev</span> to watch static notes turn into a working studio.
              </p>
            </div>

            {/* Interactive view mode segmented control */}
            <div
              role="group"
              aria-label="Comparison view mode"
              className="inline-flex self-start rounded-xl border border-white/[0.1] bg-[#0a0a0d] p-1 lg:self-auto"
            >
              <button
                type="button"
                onClick={() => setViewMode('slider')}
                aria-pressed={viewMode === 'slider'}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'slider'
                    ? 'bg-zinc-100 text-black'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Slider</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('split')}
                aria-pressed={viewMode === 'split'}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'split'
                    ? 'bg-zinc-100 text-black'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Side by side</span>
              </button>
            </div>
          </div>

          {/* Interactive view switcher tabs */}
          <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-4">
            {COMPARISON_PAIRS.map((item) => {
              const active = item.id === pair.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveId(item.id);
                    setSplit(50);
                  }}
                  aria-pressed={active}
                  className={`min-h-[40px] rounded-lg px-4 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'border border-white/25 bg-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                      : 'border border-transparent text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </RevealSection>

        {/* Comparison Viewport */}
        <RevealSection delayMs={100} className="mt-8">
          <div className="rounded-2xl border border-white/[0.1] bg-[#070709] p-3 sm:p-4">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 px-1">
              <h3 className="font-display text-lg font-semibold text-zinc-100">{pair.title}</h3>
              <span className="font-mono text-xs text-zinc-400 tabular-nums">
                {viewMode === 'slider' ? `Split ${Math.round(split)}% · Drag or use arrow keys` : 'Parallel comparison'}
              </span>
            </div>

            {viewMode === 'slider' ? (
              <div
                ref={frameRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative aspect-[16/9] w-full select-none overflow-hidden rounded-xl border border-white/[0.08] bg-black touch-none cursor-ew-resize"
              >
                {/* Modern v3.18.4 underneath (full width, revealed on the right) */}
                <div className="pointer-events-none absolute inset-0 h-full w-full">
                  <ThemedImage
                    src={pair.modernImage}
                    alt={pair.modernAlt}
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Legacy baseline clipped from right to split% */}
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                >
                  <img
                    src={pair.legacyImage}
                    alt={pair.legacyAlt}
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top grayscale-[28%] contrast-[0.96]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/25"
                  />
                </div>

                {/* Top corner labels */}
                <div className="legacy-badge pointer-events-none absolute left-3 top-3 rounded-md border border-white/15 bg-black/90 px-2.5 py-1 text-xs font-medium text-zinc-200">
                  {pair.legacyLabel}
                </div>
                <div className="pointer-events-none absolute right-3 top-3 rounded-md border border-white/25 bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-black">
                  {pair.modernLabel}
                </div>

                {/* Metallic divider line & draggable handle */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-px bg-gradient-to-b from-white/40 via-white to-white/40 shadow-[0_0_16px_rgba(255,255,255,0.75)]"
                  style={{ left: `${split}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/92 text-white shadow-[0_0_24px_rgba(255,255,255,0.28)]">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>

                {/* Accessible keyboard/range scrubber overlay */}
                <label className="sr-only" htmlFor="comparison-range-slider">
                  Adjust before and after split percentage for {pair.label}
                </label>
                <input
                  id="comparison-range-slider"
                  type="range"
                  min={2}
                  max={98}
                  value={Math.round(split)}
                  onChange={(e) => setSplit(clampPercent(Number(e.target.value)))}
                  onKeyDown={handleKeyDown}
                  className="compare-range absolute inset-0 h-full w-full opacity-0"
                />
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                <figure className="overflow-hidden rounded-xl border border-white/[0.08] bg-black">
                  <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0c0c10] px-3.5 py-2 text-xs">
                    <span className="font-medium text-zinc-300">{pair.legacyLabel}</span>
                    <span className="text-zinc-500">{pair.legacyMeta}</span>
                  </div>
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={pair.legacyImage}
                      alt={pair.legacyAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top grayscale-[22%]"
                    />
                  </div>
                  <figcaption className="px-3.5 py-2.5 text-xs leading-relaxed text-zinc-400">
                    {pair.legacyNote}
                  </figcaption>
                </figure>

                <figure className="overflow-hidden rounded-xl border border-white/20 bg-black">
                  <div className="flex items-center justify-between border-b border-white/[0.1] bg-zinc-900 px-3.5 py-2 text-xs">
                    <span className="font-semibold text-white">{pair.modernLabel}</span>
                    <span className="text-zinc-300">{pair.modernMeta}</span>
                  </div>
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <ThemedImage
                      src={pair.modernImage}
                      alt={pair.modernAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="px-3.5 py-2.5 text-xs leading-relaxed text-zinc-300">
                    {pair.modernNote}
                  </figcaption>
                </figure>
              </div>
            )}

            {/* Quick preset snap buttons + summary */}
            <div className="mt-4 flex flex-col gap-4 border-t border-white/[0.07] pt-4 md:flex-row md:items-center md:justify-between">
              <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">{pair.summary}</p>
              {viewMode === 'slider' && (
                <div className="flex items-center gap-1.5 shrink-0">
                  {[
                    { label: 'Legacy', value: 88 },
                    { label: '50 / 50', value: 50 },
                    { label: 'v3.18.4', value: 12 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setSplit(preset.value)}
                      className="min-h-[34px] rounded-md border border-white/[0.1] bg-white/[0.03] px-3 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white whitespace-nowrap shrink-0"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quantified delta strip */}
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {pair.deltas.map((delta) => (
                <div
                  key={delta.label}
                  className="rounded-lg border border-white/[0.07] bg-black/60 px-4 py-3"
                >
                  <div className="text-xs font-medium text-zinc-500">{delta.label}</div>
                  <div className="mt-1.5 flex items-baseline gap-2 text-xs">
                    <span className="text-zinc-500 line-through">{delta.before}</span>
                    <span aria-hidden="true" className="text-zinc-600">&rarr;</span>
                    <span className="font-medium text-zinc-100">{delta.after}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
