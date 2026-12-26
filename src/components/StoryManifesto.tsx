import React, { useState } from 'react';
import { ArrowRight, UserRound, X } from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import { RevealSection } from './RevealSection';
import { SpotlightCard } from './SpotlightCard';

interface StoryBeat {
  chapter: string;
  label: string;
  headline: string;
  body: string;
  evidence: string;
}

const STORY_BEATS: StoryBeat[] = [
  {
    chapter: 'I',
    label: 'The Trap',
    headline: 'Where self-teaching quietly breaks.',
    body: 'It rarely fails on day one. It fails on week three—when twenty browser tabs, passive videos, and zero checkpoints leave you wondering if you actually learned anything.',
    evidence: 'Passive watching builds familiarity, not employable skill.',
  },
  {
    chapter: 'II',
    label: 'The Confession',
    headline: 'Our first version wasn’t enough either.',
    body: 'Legacy Mbani was a dark desktop wrapper holding written notes. Its own modal admitted “No AI calls.” Progress stopped on one machine with “Cloud sync — not configured.”',
    evidence: 'We archived those screenshots right below so nothing is hidden.',
  },
  {
    chapter: 'III',
    label: 'The Rebuild',
    headline: 'So we tore it down and built a real desk.',
    body: 'A web-native studio where SQLite runs inside your browser, strict prerequisites earn every unlock, daily focus logs build streaks, and finished work exports straight to GitHub.',
    evidence: '108 lessons · 25 CSV datasets · 20 rubric builds · live at v3.18.4.',
  },
];

interface JourneyStage {
  id: string;
  stage: string;
  timeframe: string;
  title: string;
  narrative: string;
  outcome: string;
  metric: string;
  metricLabel: string;
}

const LEARNER_JOURNEY: JourneyStage[] = [
  {
    id: 'day-1',
    stage: 'Day 1',
    timeframe: 'First 30 minutes',
    title: 'Stop setting up. Start querying.',
    narrative:
      'Open your browser straight into the Study Desk. No broken installs, no hunting for sample spreadsheets—your first SQLite query runs inside WebAssembly on real retail rows before your coffee cools.',
    outcome: 'First passing SQL result & active daily streak started',
    metric: '0',
    metricLabel: 'local installs needed',
  },
  {
    id: 'week-2',
    stage: 'Week 2',
    timeframe: 'Building the habit',
    title: 'Momentum that actually survives busy weeks.',
    narrative:
      'The Guided Today Queue picks your next lesson and hands you a timed focus loop. Every quiz unlocks contextual AI briefings (using your own Gemini, Groq, or OpenRouter key) so you fix gaps right when they happen.',
    outcome: 'Strict prerequisite gating keeps foundations rock-solid',
    metric: '231',
    metricLabel: 'graded exercises waiting',
  },
  {
    id: 'week-6',
    stage: 'Month 2',
    timeframe: 'Proof over promises',
    title: 'Build projects a hiring manager can inspect.',
    narrative:
      'No copy-pasted toy exercises. Work through 16 applied projects and 4 rubric-checked capstones—revenue audits, churn risk, credit review—and export a clean GitHub-ready ZIP package in one click.',
    outcome: 'README, SQL queries, starter CSV & rubric evidence bundled',
    metric: '20',
    metricLabel: 'portfolio builds & capstones',
  },
  {
    id: 'finish',
    stage: 'Graduate',
    timeframe: 'Own the outcome',
    title: 'Walk away with proof anyone can verify.',
    narrative:
      'Your lessons, attempts, notes, and certificates sync through Google sign-in and export to JSON or ZIP backups anytime. Track credentials and the Whole-Academy Award carry QR codes and SHA-256 verification digests.',
    outcome: 'Obsidian A4 Edition v3 credentials · yours forever',
    metric: '5',
    metricLabel: 'SHA-256 verified awards',
  },
];

export function StoryManifesto() {
  const { visitorName, firstName, hasName, setVisitorName, clearVisitorName } = useLearner();
  const [stageIdx, setStageIdx] = useState(0);
  const current = LEARNER_JOURNEY[stageIdx];

  const personalizedTitle =
    hasName && current.id === 'day-1'
      ? `Stop setting up, ${firstName}. Start querying.`
      : hasName && current.id === 'finish'
      ? `Walk away with proof, ${firstName}.`
      : current.title;

  return (
    <section id="story" className="section-fade-divider relative overflow-x-clip py-12 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="section-smoke-wash pointer-events-none absolute inset-x-0 top-0 h-[400px] sm:h-[520px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Opening narrative thesis */}
        <RevealSection className="mx-auto max-w-3xl text-center">
          <div className="font-mono text-[11px] font-medium tracking-wide text-zinc-400 sm:text-xs">
            Chapter 01 · Why We Rebuilt Everything
          </div>
          <h2
            className="mt-2.5 font-display font-bold tracking-[-0.03em] silver-text sm:mt-4"
            style={{ fontSize: 'clamp(1.5rem, 4.2vw, 3.25rem)', lineHeight: 1.12 }}
          >
            People don&rsquo;t quit data science because they aren&rsquo;t smart.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:mt-5 sm:text-lg">
            They quit because scattered tutorials never give them a desk, a rhythm, or proof they can point to. This is the story of how Mbani Academy stopped being a folder of notes and became a place to finish what you start.
          </p>
        </RevealSection>

        {/* Three-act editorial narrative row */}
        <div className="mt-8 grid gap-3 sm:mt-16 sm:gap-5 lg:grid-cols-3">
          {STORY_BEATS.map((beat, idx) => (
            <RevealSection key={beat.chapter} delayMs={idx * 70} className="h-full">
              <SpotlightCard maxTiltDeg={2.5} className="h-full">
                <div className="flex h-full flex-col justify-between p-4 sm:p-7">
                  <div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-3 font-mono text-[11px] text-zinc-400 sm:pb-4 sm:text-xs">
                      <span>Act {beat.chapter}</span>
                      <span className="text-zinc-500">{beat.label}</span>
                    </div>
                    <h3 className="mt-3.5 font-display text-lg font-semibold leading-snug tracking-tight text-zinc-100 sm:mt-6 sm:text-xl">
                      {beat.headline}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:mt-3 sm:text-sm">
                      {beat.body}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-white/[0.07] pt-3 text-[11px] leading-relaxed text-zinc-500 sm:mt-7 sm:pt-4 sm:text-xs">
                    {beat.evidence}
                  </p>
                </div>
              </SpotlightCard>
            </RevealSection>
          ))}
        </div>

        {/* Interactive Learner Arc: picture yourself moving from Day 1 to Graduation */}
        <RevealSection delayMs={120} className="mt-8 sm:mt-16">
          <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#070709]">
            <div className="flex flex-col gap-3 border-b border-white/[0.08] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-5">
              <div>
                <div className="font-mono text-[11px] text-zinc-500">
                  The Arc of a Learner Inside v3.18.4
                </div>
                <div className="mt-1 font-display text-base font-semibold text-zinc-100 sm:text-lg">
                  {hasName
                    ? `Picture yourself here, ${firstName} — from first click to final credential.`
                    : 'What changes between your first click and your final credential.'}
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Learner journey chapters"
                className="flex items-center gap-1 overflow-x-auto pb-0.5 sm:pb-0"
              >
                {LEARNER_JOURNEY.map((item, idx) => {
                  const active = idx === stageIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setStageIdx(idx)}
                      className={`min-h-[34px] shrink-0 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap sm:min-h-[38px] sm:px-3.5 ${
                        active
                          ? 'bg-zinc-100 text-black'
                          : 'text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-100'
                      }`}
                    >
                      {item.stage}
                    </button>
                  );
                })}
              </div>
            </div>

            <div key={current.id} className="tab-enter grid items-stretch gap-4 p-4 sm:gap-8 sm:p-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-8">
                <div>
                  <div className="font-mono text-[11px] text-zinc-400 sm:text-xs">
                    {current.stage} · {current.timeframe}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-zinc-100 sm:mt-3 sm:text-3xl">
                    {personalizedTitle}
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-zinc-400 sm:mt-4 sm:text-base">
                    {current.narrative}
                  </p>

                  {/* Optional inline personalization input — zero friction, no gate */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5">
                    <label htmlFor="story-learner-name" className="sr-only">
                      Your first name (optional) to personalize this walkthrough
                    </label>
                    <div className="relative flex w-full max-w-xs items-center">
                      <UserRound className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                      <input
                        id="story-learner-name"
                        type="text"
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        placeholder="Type your name to personalize…"
                        maxLength={40}
                        className="min-h-[42px] w-full rounded-lg border border-white/[0.12] bg-[#0a0a0e] py-1.5 pl-8 pr-8 text-base text-zinc-100 placeholder:text-sm placeholder:text-zinc-500 transition-colors focus:border-white/30 focus:outline-none sm:min-h-[38px] sm:text-xs sm:placeholder:text-xs"
                      />
                      {visitorName && (
                        <button
                          type="button"
                          onClick={clearVisitorName}
                          aria-label="Clear saved name"
                          className="absolute right-2 inline-flex h-6 w-6 items-center justify-center rounded-md text-zinc-500 transition-colors hover:text-zinc-200"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    {hasName && (
                      <span className="font-mono text-[11px] text-zinc-500">
                        Desk &amp; certificate updated for {firstName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 sm:mt-7 sm:gap-4 sm:pt-5">
                  <span className="text-xs font-medium text-zinc-300">
                    Outcome: <span className="font-normal text-zinc-400">{current.outcome}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => setStageIdx((prev) => (prev + 1) % LEARNER_JOURNEY.length)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-100 transition-colors hover:text-white whitespace-nowrap shrink-0"
                  >
                    <span>
                      {stageIdx < LEARNER_JOURNEY.length - 1
                        ? `Next: ${LEARNER_JOURNEY[stageIdx + 1].stage}`
                        : 'Replay from Day 1'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex flex-row items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-black px-4 py-3.5 text-left sm:flex-col sm:justify-center sm:p-6 sm:text-center lg:col-span-4">
                <div className="font-mono text-3xl font-semibold tracking-tight text-zinc-100 tabular-nums sm:text-6xl">
                  {current.metric}
                </div>
                <div className="text-xs font-medium text-zinc-400 sm:mt-3">
                  {current.metricLabel}
                </div>
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
