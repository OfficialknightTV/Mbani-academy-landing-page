import React, { useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import { useTheme } from '../context/ThemeContext';
import { PRODUCTION_APP_URL } from '../utils/comparison';
import { RevealSection } from './RevealSection';
import { SpotlightCard } from './SpotlightCard';
import { ThemedImage } from './ThemedImage';

interface LiveScreenItem {
  id: string;
  title: string;
  meta: string;
  src: string;
  alt: string;
  pinned?: boolean;
  desktopOnly?: boolean;
}

const LIVE_SCREENS: LiveScreenItem[] = [
  {
    id: 'night-desk',
    title: 'Study Desk · Night',
    meta: 'Mastery Arc · Live Clock · Ctrl+K',
    src: './assets/mbani-live/live-overview-night.png',
    alt: 'Mbani Academy v3.18.4 Night Mode overview desk',
    pinned: true,
  },
  {
    id: 'day-desk',
    title: 'Study Desk · Day',
    meta: 'Warm Architectural Paper Mode',
    src: './assets/mbani-live/live-home.png',
    alt: 'Mbani Academy v3.18.4 Day Mode overview desk',
    pinned: true,
    desktopOnly: true,
  },
  {
    id: 'courses',
    title: 'Curriculum Roadmap',
    meta: '4 Tracks · Strict Prerequisites',
    src: './assets/mbani-live/live-courses-night.png',
    alt: 'Mbani Academy v3.18.4 courses syllabus roadmap',
    desktopOnly: true,
  },
  {
    id: 'sql',
    title: 'WebAssembly SQLite Sandbox',
    meta: '25 CSV Datasets · Upload CSV',
    src: './assets/mbani-live/live-practice-night.png',
    alt: 'Mbani Academy v3.18.4 live in-browser SQLite editor',
  },
  {
    id: 'projects',
    title: 'Projects & Capstones',
    meta: '16 Projects · 4 Rubric Capstones',
    src: './assets/mbani-live/live-projects-night.png',
    alt: 'Mbani Academy v3.18.4 projects and capstones workspace',
  },
  {
    id: 'library',
    title: 'Academy Library',
    meta: '11 Tabs · AI Library · Quality Audit',
    src: './assets/mbani-live/live-library-night.png',
    alt: 'Mbani Academy v3.18.4 Academy Library with datasets and audit tools',
    desktopOnly: true,
  },
  {
    id: 'certificates',
    title: 'Obsidian A4 Certificates',
    meta: 'Edition v3 · QR & SHA-256 Digest',
    src: './assets/mbani-live/live-certificates-night.png',
    alt: 'Mbani Academy v3.18.4 Obsidian A4 certificates and completion tracker',
  },
  {
    id: 'settings-sync',
    title: 'Settings · Cloud Sync',
    meta: 'Firebase · Google Sign-In · JSON/ZIP Backup',
    src: './assets/mbani-live/live-settings-night.png',
    alt: 'Mbani Academy v3.18.4 Settings screen with Firebase Cloud Sync and backup exports',
    desktopOnly: true,
  },
  {
    id: 'settings-byo',
    title: 'Settings · BYO API Key Vault',
    meta: 'Gemini · Groq · OpenRouter (Key Required)',
    src: './assets/mbani-live/live-settings-byo-night.png',
    alt: 'Mbani Academy v3.18.4 Settings BYO API Key Vault and selective free-tier AI models',
    desktopOnly: true,
  },
];

export function LiveGalleryAndCta() {
  const { liveImg } = useTheme();
  const { firstName, hasName } = useLearner();
  const [expanded, setExpanded] = useState<LiveScreenItem | null>(null);
  const resolveSrc = (item: LiveScreenItem) => (item.pinned ? item.src : liveImg(item.src));

  return (
    <>
      <section id="screens" className="section-fade-divider relative py-12 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <RevealSection className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-4">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] font-medium tracking-wide text-zinc-400 sm:text-xs">
                Chapter 07 · Unretouched Proof
              </div>
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight silver-text sm:mt-3 sm:text-4xl">
                Every screen in this story is running live right now.
              </h2>
            </div>
            <a
              href={PRODUCTION_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 transition-colors hover:text-white sm:text-sm whitespace-nowrap shrink-0"
            >
              <span>Visit live platform</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </RevealSection>

          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-4 lg:grid-cols-3">
            {LIVE_SCREENS.map((screen, idx) => (
              <RevealSection
                key={screen.id}
                delayMs={idx * 45}
                className={screen.desktopOnly ? 'hidden md:block' : undefined}
              >
                <SpotlightCard maxTiltDeg={3} className="h-full">
                  <button
                    type="button"
                    onClick={() => setExpanded(screen)}
                    aria-label={`Expand ${screen.title} screenshot`}
                    className="flex h-full w-full flex-col text-left"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.07] bg-zinc-950">
                      {screen.pinned ? (
                        <img
                          src={screen.src}
                          alt={screen.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <ThemedImage
                          src={screen.src}
                          alt={screen.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      )}
                      <span
                        aria-hidden="true"
                        className="absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-black/85 text-zinc-200 opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:right-2.5 sm:bottom-2.5 sm:h-8 sm:w-8"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="px-2.5 py-2.5 sm:px-4 sm:py-3.5">
                      <div className="truncate text-xs font-semibold text-zinc-100 sm:text-sm">{screen.title}</div>
                      <div className="mt-0.5 truncate text-[10px] text-zinc-500 sm:text-xs">{screen.meta}</div>
                    </div>
                  </button>
                </SpotlightCard>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Final Conversion CTA */}
      <section className="section-fade-divider relative overflow-hidden py-14 sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="section-smoke-wash pointer-events-none absolute inset-x-0 top-0 h-[340px] sm:h-[440px]"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <RevealSection>
            <img
              src="./assets/brand/mbani-icon-silver.svg"
              alt="MBANI emblem"
              referrerPolicy="no-referrer"
              className="brand-asset mx-auto mb-4 h-12 w-auto opacity-95 drop-shadow-[0_0_24px_rgba(255,255,255,0.12)] sm:mb-5 sm:h-16"
            />
            <div className="font-mono text-[11px] font-medium tracking-wide text-zinc-400 sm:text-xs">
              {hasName
                ? `Ready When You Are, ${firstName} · MBANI Academy v3.18.4`
                : 'Your Turn · MBANI Academy v3.18.4'}
            </div>
            <h2
              className="mt-3 font-display font-bold tracking-[-0.03em] silver-text sm:mt-4"
              style={{ fontSize: 'clamp(1.65rem, 4.4vw, 3.6rem)', lineHeight: 1.1 }}
            >
              {hasName
                ? `${firstName}, your next chapter shouldn’t live in another bookmark folder.`
                : 'Your next chapter shouldn’t live in another bookmark folder.'}
            </h2>
            <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:mt-5 sm:text-base">
              Open a real study desk with structured tracks, live SQLite labs, cloud-synced progress, and credentials people can verify. Bring your own API key when you want AI tutoring—and watch for the official Windows app with full offline capability.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-3.5">
              <a
                href={PRODUCTION_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-shimmer inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-zinc-100 px-7 py-2.5 text-sm font-semibold text-black shadow-[0_0_45px_rgba(255,255,255,0.18)] transition-all duration-200 hover:bg-white sm:min-h-[50px] sm:w-auto sm:px-8 sm:py-3 whitespace-nowrap"
              >
                <span>{hasName ? `Begin Your First Lesson, ${firstName}` : 'Begin Your First Lesson'}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-3.5 font-mono text-[11px] text-zinc-500 sm:mt-4 sm:text-xs">
              https://mbani-academy.pages.dev
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="section-fade-divider py-8 sm:py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-3 text-xs text-zinc-500">
            <img
              src="./assets/brand/mbani-wordmark-silver.svg"
              alt="MBANI"
              referrerPolicy="no-referrer"
              className="brand-asset h-3.5 w-auto opacity-90"
            />
            <span aria-hidden="true">·</span>
            <span>Learn. Practise. Build.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-zinc-400 sm:gap-6">
            <a href="#story" className="transition-colors hover:text-zinc-100">Story</a>
            <a href="#sandbox" className="transition-colors hover:text-zinc-100">Sandbox</a>
            <a href="#compare" className="transition-colors hover:text-zinc-100">Before &amp; After</a>
            <a href="#overhaul" className="transition-colors hover:text-zinc-100">Craft</a>
            <a href="#evolution" className="transition-colors hover:text-zinc-100">Journey</a>
            <a
              href={PRODUCTION_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-zinc-200 transition-colors hover:text-white"
            >
              <span>mbani-academy.pages.dev</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal for Live Screenshots */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={expanded.title}
          onClick={() => setExpanded(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/94 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#09090b] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3">
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">{expanded.title}</h3>
                <p className="text-xs text-zinc-500">{expanded.meta}</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PRODUCTION_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.1] sm:inline-flex"
                >
                  <span>Open Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setExpanded(null)}
                  aria-label="Close expanded screenshot"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-zinc-900 text-zinc-200 transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="bg-black">
              <img
                src={resolveSrc(expanded)}
                alt={expanded.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
