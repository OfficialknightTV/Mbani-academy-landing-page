import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PRODUCTION_APP_URL } from '../utils/comparison';

const NAV_LINKS = [
  { href: '#story', label: 'Story' },
  { href: '#sandbox', label: 'Sandbox' },
  { href: '#compare', label: 'Before & After' },
  { href: '#overhaul', label: 'Craft' },
  { href: '#evolution', label: 'Journey' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-black/92">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          aria-label="MBANI Academy home"
          className="inline-flex items-center transition-opacity hover:opacity-85 whitespace-nowrap shrink-0"
        >
          <img
            src="./assets/brand/mbani-wordmark-silver.svg"
            alt="MBANI"
            referrerPolicy="no-referrer"
            className="brand-asset h-[18px] w-auto"
          />
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100 whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-zinc-200 after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PRODUCTION_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-shimmer hidden items-center gap-1.5 rounded-lg bg-zinc-100 px-4 py-2 text-xs font-semibold text-black shadow-[0_0_24px_rgba(255,255,255,0.14)] transition-all duration-200 hover:bg-white sm:inline-flex whitespace-nowrap shrink-0"
          >
            <span>Start Learning</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-zinc-950 text-zinc-200 transition-colors hover:border-white/25 hover:text-white md:hidden"
          >
            <Menu
              aria-hidden="true"
              className={`h-4 w-4 transition-all duration-200 ease-out ${
                mobileOpen ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
              }`}
            />
            <X
              aria-hidden="true"
              className={`absolute h-4 w-4 transition-all duration-200 ease-out ${
                mobileOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Animated mobile navigation drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          mobileOpen ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0">
          <div
            className={`border-t border-white/[0.08] bg-black/95 px-4 py-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              mobileOpen ? 'translate-y-0' : '-translate-y-2'
            }`}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMobileOpen(false)}
                  style={{ transitionDelay: mobileOpen ? `${idx * 25}ms` : '0ms' }}
                  className={`flex min-h-[42px] items-center rounded-lg px-3 text-sm font-medium text-zinc-300 transition-[background-color,color,opacity,transform] duration-200 hover:bg-white/[0.06] hover:text-white ${
                    mobileOpen ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PRODUCTION_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                style={{ transitionDelay: mobileOpen ? `${NAV_LINKS.length * 25}ms` : '0ms' }}
                className={`mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-black transition-[background-color,opacity,transform] duration-200 hover:bg-white ${
                  mobileOpen ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
                }`}
              >
                <span>Start Learning</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
