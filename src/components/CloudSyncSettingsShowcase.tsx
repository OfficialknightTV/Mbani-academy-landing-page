import React from 'react';
import { ArrowUpRight, Cloud, Download, KeyRound, MonitorDown, ShieldCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PRODUCTION_APP_URL } from '../utils/comparison';
import { RevealSection } from './RevealSection';
import { SpotlightCard } from './SpotlightCard';

export function CloudSyncSettingsShowcase() {
  const { liveImg } = useTheme();
  return (
    <section id="settings-showcase" className="relative overflow-hidden border-t border-white/[0.06] bg-black py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(228,228,231,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <RevealSection className="max-w-3xl">
          <div className="font-mono text-xs font-medium tracking-wide text-zinc-400">
            04. Settings · Cloud Sync &amp; Bring Your Own AI Keys
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight silver-text sm:text-4xl">
            Your progress in the cloud. Your own API key for selective AI models.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Real captures straight from <span className="font-mono text-zinc-300">mbani-academy.pages.dev/#settings</span>. Sign in with Google to sync progress across devices, export JSON or ZIP backups anytime, and choose from 10 free-tier models across Gemini, Groq, and OpenRouter—<strong className="font-medium text-zinc-200">you will need your own API key to access AI features</strong>.
          </p>
        </RevealSection>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <RevealSection delayMs={40}>
            <SpotlightCard maxTiltDeg={3} className="h-full">
              <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-300">
                  <Cloud className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                  Firebase Cloud Sync &amp; Backups
                </span>
                <span className="font-mono text-[11px] text-zinc-500">live-settings</span>
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.1] bg-black">
                <img
                  src={liveImg('/assets/mbani-live/live-settings-night.png')}
                  alt="Mbani Academy v3.18.4 Settings screen showing Firebase Cloud Sync, Google sign-in, and Backup JSON/ZIP exports"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 text-xs text-zinc-400">
                <div className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-300" aria-hidden="true" />
                  <span>Syncs lessons, practice attempts, notes, and certificates via Google sign-in.</span>
                </div>
                <div className="flex items-start gap-2">
                  <Download className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-300" aria-hidden="true" />
                  <span>One-click full <span className="text-zinc-200">Backup JSON</span> &amp; <span className="text-zinc-200">Backup ZIP</span> exports plus built-in Changelog.</span>
                </div>
              </div>
              </div>
            </SpotlightCard>
          </RevealSection>

          <RevealSection delayMs={100}>
            <SpotlightCard maxTiltDeg={3} beam className="h-full">
              <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-300">
                  <KeyRound className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                  BYO API Key Vault &amp; Model Picker
                </span>
                <span className="font-mono text-[11px] text-zinc-500">live-byo-vault</span>
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.1] bg-black">
                <img
                  src={liveImg('/assets/mbani-live/live-settings-byo-night.png')}
                  alt="Mbani Academy v3.18.4 Settings BYO API Key Vault for Google Gemini, Groq LPU, and OpenRouter free models"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              <div className="mt-5 space-y-2.5 text-xs text-zinc-400">
                <p>
                  <strong className="font-semibold text-zinc-100">API Key Required for AI Features:</strong> Add your own key for <span className="font-mono text-zinc-200">GEMINI_API_KEY</span>, <span className="font-mono text-zinc-200">GROQ_API_KEY</span>, or <span className="font-mono text-zinc-200">OPENROUTER_API_KEY</span> to unlock Just-in-Time AI tutoring, briefings, and reviews.
                </p>
                <p className="text-zinc-500">
                  Keys stay in your browser&rsquo;s <span className="font-mono text-zinc-300">localStorage</span> on your device and are sent only per request—never hardcoded or shared.
                </p>
              </div>
              </div>
            </SpotlightCard>
          </RevealSection>
        </div>

        {/* Upcoming Official Windows App Callout Band */}
        <RevealSection delayMs={140} className="mt-6">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.1] bg-[#08080b] p-5 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-zinc-200">
                <MonitorDown className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">
                  Offline Capability Coming Soon — Official Windows App in Progress
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Today, Mbani Academy runs directly in your browser with Firebase cloud sync. There is no official standalone Windows app just yet—full offline capability is planned for the upcoming official Windows release.
                </p>
              </div>
            </div>
            <a
              href={PRODUCTION_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-zinc-100 transition-colors hover:bg-white/[0.1] whitespace-nowrap"
            >
              <span>Use web app now</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
