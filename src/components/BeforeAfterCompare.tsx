import React, { useEffect, useRef, useState } from 'react';
import { Columns2, MoveHorizontal, SlidersHorizontal } from 'lucide-react';
import { COMPARISON_PAIRS } from '../data/mbaniData';
import { clampPercent, computePointerPercent, stepPercent } from '../utils/comparison';
import { RevealSection } from './RevealSection';
import { ThemedImage } from './ThemedImage';

export function BeforeAfterCompare() {
  const [activeId, setActiveId] = useState(COMPARISON_PAIRS[0].id);
  const [split, setSplit] = useState(50);
  const [targetSplit, setTargetSplit] = useState<number | null>(50);
  const [viewMode, setViewMode] = useState<'slider' | 'split'>('slider');
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const splitRef = useRef(split);
  const animFrameRef = useRef<number | null>(null);

  splitRef.current = split;

  const pair = COMPARISON_PAIRS.find((item) => item.id === activeId) ?? COMPARISON_PAIRS[0];

  const cancelAnimation = () => {
    if (animFrameRef.current !== null) {
      window.cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
  };

  useEffect(() => {
    return () => cancelAnimation();
  }, []);

  const animateSplitTo = (nextValue: number) => {
    const clampedTarget = clampPercent(nextValue);
    cancelAnimation();
    setTargetSplit(clampedTarget);

    const startValue = splitRef.current;
    const distance = clampedTarget - startValue;

    if (
      Math.abs(distance) < 0.25 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      splitRef.current = clampedTarget;
      setSplit(clampedTarget);
      return;
    }

    const duration = Math.max(280, Math.min(540, Math.abs(distance) * 6.5));
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      // Ease-out cubic for natural deceleration left/right
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + distance * eased;
      splitRef.current = current;
      setSplit(current);

      if (progress < 1) {
        animFrameRef.current = window.requestAnimationFrame(step);
      } else {
        animFrameRef.current = null;
        splitRef.current = clampedTarget;
        setSplit(clampedTarget);
      }
    };

    animFrameRef.current = window.requestAnimationFrame(step);
  };

  const updateFromPointer = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = computePointerPercent(clientX, rect.left, rect.width);
    splitRef.current = next;
    setSplit(next);
    setTargetSplit(null);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    cancelAnimation();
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
      cancelAnimation();
      setTargetSplit(null);
      setSplit((prev) => stepPercent(prev, -5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      cancelAnimation();
      setTargetSplit(null);
      setSplit((prev) => stepPercent(prev, 5));
    }
  };

  return (
    <section id="compare" className="section-fade-divider relative py-12 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealSection>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] font-medium tracking-wide text-zinc-400 sm:text-xs">
                Chapter 03 · What We Left Behind
              </div>
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight silver-text sm:mt-3 sm:text-4xl">
                We kept the old screenshots so you can judge the leap.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:mt-3 sm:text-base">
                Most products bury their awkward first draft. Drag the slider between our archived desktop baseline and live captures from <span className="font-mono text-xs text-zinc-200 sm:text-sm">mbani-academy.pages.dev</span> to watch static notes turn into a working studio.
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
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:min-h-[38px] sm:gap-2 sm:px-3.5 ${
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
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:min-h-[38px] sm:gap-2 sm:px-3.5 ${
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
          <div className="mt-6 flex items-center gap-1.5 overflow-x-auto border-b border-white/[0.08] pb-3 sm:mt-10 sm:flex-wrap sm:gap-2 sm:pb-4">
            {COMPARISON_PAIRS.map((item) => {
              const active = item.id === pair.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveId(item.id);
                    animateSplitTo(50);
                  }}
                  aria-pressed={active}
                  className={`min-h-[34px] rounded-lg px-3 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 sm:min-h-[40px] sm:px-4 sm:text-sm ${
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
        <RevealSection delayMs={100} className="mt-5 sm:mt-8">
          <div className="rounded-2xl border border-white/[0.1] bg-[#070709] p-2.5 sm:p-4">
            <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2 px-1 sm:mb-3">
              <h3 className="font-display text-base font-semibold text-zinc-100 sm:text-lg">{pair.title}</h3>
              <span className="font-mono text-[11px] text-zinc-400 tabular-nums sm:text-xs">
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
                <div className="legacy-badge pointer-events-none absolute left-2 top-2 rounded-md border border-white/15 bg-black/90 px-2 py-0.5 text-[10px] font-medium text-zinc-200 sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-xs">
                  {pair.legacyLabel}
                </div>
                <div className="pointer-events-none absolute right-2 top-2 rounded-md border border-white/25 bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-black sm:right-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-xs">
                  {pair.modernLabel}
                </div>

                {/* Metallic divider line & draggable handle */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-px bg-gradient-to-b from-white/40 via-white to-white/40 shadow-[0_0_16px_rgba(255,255,255,0.75)]"
                  style={{ left: `${split}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/92 text-white shadow-[0_0_24px_rgba(255,255,255,0.28)] sm:h-11 sm:w-11">
                    <MoveHorizontal className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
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
                  onChange={(e) => {
                    cancelAnimation();
                    setTargetSplit(null);
                    setSplit(clampPercent(Number(e.target.value)));
                  }}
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
            <div className="mt-3 flex flex-col gap-3 border-t border-white/[0.07] pt-3 sm:mt-4 sm:gap-4 sm:pt-4 md:flex-row md:items-center md:justify-between">
              <p className="max-w-2xl text-xs leading-relaxed text-zinc-400 sm:text-sm">{pair.summary}</p>
              {viewMode === 'slider' && (
                <div className="flex items-center gap-1.5 shrink-0">
                  {[
                    { label: 'Legacy', value: 88 },
                    { label: '50 / 50', value: 50 },
                    { label: 'v3.18.4', value: 12 },
                  ].map((preset) => {
                    const isPresetActive =
                      targetSplit === preset.value || Math.abs(split - preset.value) < 1;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => animateSplitTo(preset.value)}
                        aria-pressed={isPresetActive}
                        className={`min-h-[32px] rounded-md border px-2.5 text-xs font-medium transition-colors sm:min-h-[34px] sm:px-3 whitespace-nowrap shrink-0 ${
                          isPresetActive
                            ? 'border-zinc-200/60 bg-zinc-100 text-black'
                            : 'border-white/[0.1] bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quantified delta strip */}
            <div className="mt-3 grid gap-2 sm:mt-4 sm:grid-cols-3 sm:gap-3">
              {pair.deltas.map((delta) => (
                <div
                  key={delta.label}
                  className="rounded-lg border border-white/[0.07] bg-black/60 px-3 py-2.5 sm:px-4 sm:py-3"
                >
                  <div className="text-[11px] font-medium text-zinc-500 sm:text-xs">{delta.label}</div>
                  <div className="mt-1 flex items-baseline gap-2 text-xs sm:mt-1.5">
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
