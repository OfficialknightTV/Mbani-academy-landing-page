import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';

export type SiteTheme = 'night' | 'day';

export const NIGHT_TO_DAY_MAP: Record<string, string> = {
  './assets/mbani-live/live-overview-night.png': './assets/mbani-live/live-home.png',
  './assets/mbani-live/live-courses-night.png': './assets/mbani-live/live-courses-day.png',
  './assets/mbani-live/live-practice-night.png': './assets/mbani-live/live-practice-day.png',
  './assets/mbani-live/live-projects-night.png': './assets/mbani-live/live-projects-day.png',
  './assets/mbani-live/live-library-night.png': './assets/mbani-live/live-library-day.png',
  './assets/mbani-live/live-certificates-night.png': './assets/mbani-live/live-certificates-day.png',
  './assets/mbani-live/live-settings-night.png': './assets/mbani-live/live-settings-day.png',
  './assets/mbani-live/live-settings-byo-night.png': './assets/mbani-live/live-settings-byo-day.png',
};

export function getDayCounterpart(src: string): string | null {
  return NIGHT_TO_DAY_MAP[src] ?? null;
}

function applyRootTheme(next: SiteTheme) {
  const root = document.documentElement;
  if (next === 'day') {
    root.classList.remove('dark');
    root.classList.add('day-theme');
    root.style.colorScheme = 'light';
  } else {
    root.classList.add('dark');
    root.classList.remove('day-theme');
    root.style.colorScheme = 'dark';
  }
}

interface ThemeContextValue {
  theme: SiteTheme;
  setTheme: (next: SiteTheme) => void;
  liveImg: (src: string) => string;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<SiteTheme>('night');

  // Preload and decode all Day captures off the main paint path so switching is instant
  useEffect(() => {
    const timer = window.setTimeout(() => {
      Object.values(NIGHT_TO_DAY_MAP).forEach((url) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = url;
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {});
        }
      });
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

  const setTheme = useCallback(
    (next: SiteTheme) => {
      if (next === theme) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Single-layer GPU View Transition crossfades the ENTIRE rendered viewport
      // (gradients, silver-text headings, cards, borders, SVGs, and screenshots) as one layer.
      // Temporarily suspend element-level CSS transitions (vt-snap) while snapshotting the target
      // theme so Chromium never snapshots half-transitioned cards or double-snaps at the end.
      if (!reduced && typeof document.startViewTransition === 'function') {
        const root = document.documentElement;
        root.classList.add('vt-snap');
        const vt = document.startViewTransition(() => {
          flushSync(() => {
            applyRootTheme(next);
            setThemeState(next);
          });
        });
        vt.finished.finally(() => {
          root.classList.remove('vt-snap');
        });
        return;
      }

      applyRootTheme(next);
      setThemeState(next);
    },
    [theme]
  );

  useEffect(() => {
    applyRootTheme(theme);
  }, [theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      liveImg: (src: string) => {
        if (theme === 'day' && src in NIGHT_TO_DAY_MAP) {
          return NIGHT_TO_DAY_MAP[src];
        }
        return src;
      },
    }),
    [theme, setTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
