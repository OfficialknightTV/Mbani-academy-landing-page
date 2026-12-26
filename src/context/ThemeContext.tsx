import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type SiteTheme = 'night' | 'day';

const NIGHT_TO_DAY_MAP: Record<string, string> = {
  '/assets/mbani-live/live-overview-night.png': '/assets/mbani-live/live-home.png',
  '/assets/mbani-live/live-courses-night.png': '/assets/mbani-live/live-courses-day.png',
  '/assets/mbani-live/live-practice-night.png': '/assets/mbani-live/live-practice-day.png',
  '/assets/mbani-live/live-projects-night.png': '/assets/mbani-live/live-projects-day.png',
  '/assets/mbani-live/live-library-night.png': '/assets/mbani-live/live-library-day.png',
  '/assets/mbani-live/live-certificates-night.png': '/assets/mbani-live/live-certificates-day.png',
  '/assets/mbani-live/live-settings-night.png': '/assets/mbani-live/live-settings-day.png',
  '/assets/mbani-live/live-settings-byo-night.png': '/assets/mbani-live/live-settings-byo-day.png',
};

interface ThemeContextValue {
  theme: SiteTheme;
  setTheme: (next: SiteTheme) => void;
  /** Returns the real Day capture when Day theme is active, leaving legacy screenshots untouched. */
  liveImg: (src: string) => string;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<SiteTheme>('night');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'day') {
      root.classList.remove('dark');
      root.classList.add('day-theme');
      root.style.colorScheme = 'light';
    } else {
      root.classList.add('dark');
      root.classList.remove('day-theme');
      root.style.colorScheme = 'dark';
    }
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
    [theme]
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
