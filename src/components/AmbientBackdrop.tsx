import React from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * Ultra-lightweight GPU-friendly full-bleed atmospheric backdrop.
 * Uses pure multi-stop radial gradients (ZERO CSS filter: blur or SVG feTurbulence)
 * so scrolling stays locked at 60–120fps on all devices.
 */
export function AmbientBackdrop() {
  const { theme } = useTheme();
  const isDay = theme === 'day';

  return (
    <div
      aria-hidden="true"
      className={`ambient-backdrop-root pointer-events-none fixed inset-0 z-0 overflow-hidden ${
        isDay ? 'ambient-day-layer' : 'ambient-night-layer'
      }`}
    >
      <div className={isDay ? 'ambient-dot-field-day absolute inset-0 opacity-55' : 'ambient-dot-field absolute inset-0 opacity-45'} />
    </div>
  );
}
